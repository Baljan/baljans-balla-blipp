import Link from "next/link";
import {
  FormEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import BallaBlippen from "../components/BallaBlippen";
import { themeNames, themeOn } from "../themes";
import { toDayString } from "../utils/utils";
import {
  AdminBlipp,
  AdminEntry,
  AdminTheme,
  deleteEntry,
  deleteTheme,
  EntryInput,
  loadOverview,
  loginUrl,
  Overview,
  OverviewResult,
  reloadBlipp,
  saveBlipp,
  saveEntry,
} from "./adminApi";
import {
  AssetMap,
  buildTheme,
  DraftTheme,
  emptyDraft,
  referencedAssetPaths,
  shownTexts,
  soundPaths,
  summarizeDraft,
} from "./draft";
import PreviewFrame from "./PreviewFrame";
import PublishTheme from "./PublishTheme";
import { downloadTheme, readThemeZip, ThemeFiles } from "./themeZip";
import styles from "./BlippAdmin.module.css";

const COMING_DAYS = 90;
// How often to look for whether a theme being published is ready
const PUBLISHING_INTERVAL = 5000;
const STATUS_INTERVAL = 60 * 1000;

const formatDay = (day: string) =>
  new Date(`${day}T12:00`).toLocaleDateString("sv-SE", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const formatPeriod = (start: string, end: string) =>
  start === end ? formatDay(start) : `${formatDay(start)} – ${formatDay(end)}`;

const previewUrl = (theme: string, showRank: boolean) =>
  `/?testing${showRank ? "" : "&norank"}&theme=${encodeURIComponent(theme)}`;

const formatAgo = (seconds: number) => {
  const minutes = Math.floor(seconds / 60);
  if (minutes < 1) return "nyss";
  if (minutes < 60) return `för ${minutes} min sedan`;
  const hours = Math.floor(minutes / 60);
  if (hours < 48) return `för ${hours} h sedan`;
  return `för ${Math.floor(hours / 24)} dagar sedan`;
};

type Period = { theme: string; scheduled: boolean; start: string; end: string };

// What a blipp will show the coming days, with equal days in a row merged.
function comingPeriods(
  { coming, themes }: Overview,
  blipp: number | null
): Period[] {
  // Only the names matter here.
  const uploaded = themes
    .filter((t) => t.live)
    .map(({ name }) => buildTheme({ ...emptyDraft(), name }));
  const applies = coming.filter((e) => e.blipp === null || e.blipp === blipp);
  const periods: Period[] = [];
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  for (let i = 0; i < COMING_DAYS; i++) {
    const { theme, scheduled } = themeOn(date, {
      schedule: applies,
      themes: uploaded,
    });
    const day = toDayString(date);
    const last = periods[periods.length - 1];
    if (last && last.theme === theme.name && last.scheduled === scheduled)
      last.end = day;
    else periods.push({ theme: theme.name, scheduled, start: day, end: day });
    date.setDate(date.getDate() + 1);
  }
  return periods;
}

function ThemeOptions({
  current,
  uploaded,
}: {
  current: string;
  uploaded: string[];
}) {
  const known = themeNames.includes(current) || uploaded.includes(current);
  return (
    <>
      {current && !known ? (
        <option value={current}>{current} (finns inte)</option>
      ) : null}
      {uploaded.length ? (
        <optgroup label="Uppladdade">
          {uploaded.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </optgroup>
      ) : null}
      <optgroup label="Inbyggda">
        {themeNames.map((name) => (
          <option key={name}>{name}</option>
        ))}
      </optgroup>
    </>
  );
}

const SCREENS = [
  { hold: null, label: "Startskärm" },
  { hold: "success", label: "Godkänd" },
  { hold: "error", label: "Nekad" },
] as const;

// Everything the theme can show or play. The preview only gets to some of it,
// as a screen with several images picks one by chance.
function ThemeContents({
  draft,
  urls,
  animated,
}: {
  draft: DraftTheme;
  urls: AssetMap;
  animated: string[];
}) {
  const sounds = soundPaths(draft).filter((path) => urls[path]);
  const images = referencedAssetPaths(draft).filter(
    (path) => urls[path] && !sounds.includes(path)
  );
  const texts = shownTexts(draft);
  const name = (path: string) => path.split("/").pop();
  return (
    <div className={styles.contents}>
      <h3>Allt i temat</h3>
      <p className={styles.note}>
        Titta igenom innan du publicerar, en skärm med flera bilder slumpar
        vilken som visas.
      </p>
      {images.length ? (
        <ul className={styles.images}>
          {images.map((path) => (
            <li key={path}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={urls[path]} alt={name(path)} />
              <span>{name(path)}</span>
              {animated.includes(path) ? (
                <b className={styles.warning}>Rörlig, se hela</b>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
      {sounds.map((path) => (
        <div key={path} className={styles.sound}>
          <span>{name(path)}</span>
          <audio controls preload="metadata" src={urls[path]} />
        </div>
      ))}
      {texts.length ? (
        <ul>
          {texts.map((text) => (
            <li key={text}>{text}</li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

// Opens a zip from Temabyggaren, shows it and lets the user publish it.
function UploadTheme({
  showRank,
  onPublished,
}: {
  showRank: boolean;
  onPublished: (draft: DraftTheme) => void;
}) {
  const [opened, setOpened] = useState<{
    draft: DraftTheme;
    files: ThemeFiles;
    animated: string[];
    urls: AssetMap;
  } | null>(null);
  const [opening, setOpening] = useState(false);
  const [hold, setHold] = useState<"success" | "error" | null>(null);
  const [error, setError] = useState("");

  const urls = opened?.urls;
  // The preview needs the files as URLs, which have to be given back.
  useEffect(
    () => () =>
      Object.values(urls ?? {}).forEach((url) => URL.revokeObjectURL(url)),
    [urls]
  );

  const theme = useMemo(
    () => (opened ? buildTheme(opened.draft, opened.urls) : null),
    [opened]
  );

  const onFile = async (file: File | undefined) => {
    if (!file) return;
    setError("");
    setHold(null);
    setOpening(true);
    setOpened(null); // or that one could be published by mistake
    try {
      const { draft, files, animated } = await readThemeZip(file);
      const urls = Object.fromEntries(
        Object.entries(files).map(([path, blob]) => [
          path,
          URL.createObjectURL(blob),
        ])
      );
      setOpened({ draft, files, animated, urls });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Kunde inte läsa zip-filen.");
    } finally {
      setOpening(false);
    }
  };

  return (
    <>
      <label className={styles.inline}>
        Zip-fil från Temabyggaren
        <input
          type="file"
          accept=".zip,application/zip"
          disabled={opening}
          onChange={(e) => {
            void onFile(e.target.files?.[0]);
            e.target.value = ""; // the same file can be opened again
          }}
        />
      </label>
      {opening ? <p role="status">Öppnar…</p> : null}
      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}
      {opened && theme ? (
        <div className={styles.upload}>
          <PreviewFrame className={styles.preview}>
            <BallaBlippen
              theme={theme}
              testing
              showRank={showRank}
              setThemeOverride={() => {}}
              holdStatus={hold}
            />
          </PreviewFrame>
          <div>
            <label className={styles.name}>
              Namn
              <input
                maxLength={64}
                value={opened.draft.name}
                onChange={(e) => {
                  const draft = { ...opened.draft, name: e.target.value };
                  setOpened({ ...opened, draft });
                }}
              />
            </label>
            <div className={styles.actions} data-start>
              {SCREENS.map((s) => (
                <button
                  key={s.label}
                  type="button"
                  aria-pressed={hold === s.hold}
                  onClick={() => setHold(s.hold)}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <ul>
              {summarizeDraft(opened.draft).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <ThemeContents
              draft={opened.draft}
              urls={opened.urls}
              animated={opened.animated}
            />
            <PublishTheme
              // Start over with the messages for every new file
              key={Object.values(opened.urls)[0] ?? opened.draft.name}
              draft={opened.draft}
              files={opened.files}
              className={styles.primary}
              noteClassName={styles.note}
              onPublished={() => onPublished(opened.draft)}
            />
          </div>
        </div>
      ) : null}
    </>
  );
}

function BlippStatus({ blipp }: { blipp: AdminBlipp }) {
  const { seen_ago, offline, showing, version, good, price } = blipp;
  const state = seen_ago === null ? "unknown" : offline ? "offline" : "online";
  return (
    <div>
      <div className={styles.status} data-state={state}>
        {seen_ago === null
          ? "Ingen kontakt än"
          : `${offline ? "Tyst" : "Igång"}, senaste kontakt ${formatAgo(
              seen_ago
            )}`}
      </div>
      <div className={styles.muted}>
        {showing ? `Visar ${showing}. ` : null}
        {seen_ago !== null && version !== process.env.BLIPP_VERSION
          ? "Kör en annan version än den här sidan. "
          : null}
        {price === null ? (
          <b className={styles.warning}>
            Saknar vara eller pris, går inte att blippa på.
          </b>
        ) : (
          `${good} ${price} kr.`
        )}
      </div>
    </div>
  );
}

// The value of a datetime-local input, which is in local time.
const toInput = (iso: string | null) => {
  if (!iso) return "";
  const date = new Date(iso);
  return `${toDayString(date)}T${date.toTimeString().slice(0, 5)}`;
};

function BlippMessage({
  blipp,
  busy,
  onSave,
}: {
  blipp: AdminBlipp;
  busy: boolean;
  onSave: (message: string, until: string | null) => Promise<boolean>;
}) {
  const [message, setMessage] = useState(blipp.message);
  const [until, setUntil] = useState(toInput(blipp.message_until));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void onSave(message.trim(), until ? new Date(until).toISOString() : null);
  };
  const onRemove = async () => {
    if (!(await onSave("", null))) return;
    setMessage("");
    setUntil("");
  };

  return (
    <details className={styles.message}>
      <summary>
        {blipp.message
          ? `Meddelande: ${blipp.message}`
          : "Lägg till meddelande"}
      </summary>
      <form className={styles.form} onSubmit={onSubmit}>
        <label>
          Meddelande
          <input
            required
            maxLength={200}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>
        <label>
          Visa till (valfritt)
          <input
            type="datetime-local"
            value={until}
            onChange={(e) => setUntil(e.target.value)}
          />
        </label>
        <div className={styles.actions}>
          <button className={styles.primary} disabled={busy}>
            Visa
          </button>
          {blipp.message ? (
            <button type="button" disabled={busy} onClick={onRemove}>
              Ta bort
            </button>
          ) : null}
        </div>
      </form>
    </details>
  );
}

const REPEATS = {
  "": "Nej",
  yearly: "Varje år",
  easter: "Varje år, följer påsken",
};

const formatEntry = ({ next, repeat }: AdminEntry) =>
  formatPeriod(next.start, next.end) +
  (repeat ? ` (${REPEATS[repeat].toLowerCase()})` : "");

const emptyEntry = (): EntryInput => {
  const today = toDayString(new Date());
  return { theme: "", start: today, end: today, blipp: null, repeat: "" };
};

function Manager({
  overview,
  reload,
}: {
  overview: Overview;
  reload: () => Promise<void>;
}) {
  const { blipps, schedule, themes, csrf_token: csrf } = overview;
  const uploaded = themes.map((t) => t.name);
  const showRank = blipps.some((b) => b.show_rank); // in the previews
  const publishing = themes.some((t) => t.status === "publishing");
  const scheduleForm = useRef<HTMLElement>(null);
  const [entry, setEntry] = useState<EntryInput>(emptyEntry);
  const [editing, setEditing] = useState<number | null>(null);
  const [shownBlipp, setShownBlipp] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const today = toDayString(new Date());
  const byStart = [...schedule].sort((a, b) =>
    a.next.start.localeCompare(b.next.start)
  );
  const current = byStart.filter((e) => e.next.end >= today);
  const past = byStart.filter((e) => e.next.end < today).reverse();

  const locked = blipps.find((b) => b.id === shownBlipp)?.theme_override;

  const blippName = (id: number | null) =>
    id === null
      ? "Alla blippar"
      : blipps.find((b) => b.id === id)?.name ?? "Okänd blipp";

  // Returns whether it worked.
  const run = async (action: () => Promise<unknown>) => {
    setBusy(true);
    setError("");
    setNotice("");
    try {
      await action();
      await reload();
      return true;
    } catch (e) {
      setError(e instanceof Error ? e.message : "Något gick fel.");
      return false;
    } finally {
      setBusy(false);
    }
  };

  const stopEditing = () => {
    setEditing(null);
    setEntry(emptyEntry());
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (await run(() => saveEntry(csrf, entry, editing))) stopEditing();
  };

  const onDelete = async (e: AdminEntry) => {
    const { id, theme } = e;
    if (!window.confirm(`Ta bort ${theme}, ${formatEntry(e)}?`)) return;
    if ((await run(() => deleteEntry(csrf, id))) && editing === id)
      stopEditing();
  };

  const onDeleteTheme = async ({ id, name }: AdminTheme) => {
    if (!window.confirm(`Ta bort det uppladdade temat ${name}?`)) return;
    await run(() => deleteTheme(csrf, id));
  };

  const onReload = async (b: AdminBlipp) => {
    if (await run(() => reloadBlipp(csrf, b.id)))
      setNotice(`${b.name} laddas om inom fem minuter.`);
  };

  // Next, the user most likely wants to schedule it.
  const onPublished = async ({ name, dateStart, dateEnd }: DraftTheme) => {
    await reload();
    const isDay = (day: string) => /^\d{4}-\d{2}-\d{2}$/.test(day);
    const start = isDay(dateStart) ? dateStart : today;
    const end = isDay(dateEnd) && dateEnd >= start ? dateEnd : start;
    setEditing(null);
    setEntry({ theme: name.trim(), start, end, blipp: null, repeat: "" });
    scheduleForm.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    const timer = setInterval(
      reload,
      publishing ? PUBLISHING_INTERVAL : STATUS_INTERVAL
    );
    return () => clearInterval(timer);
  }, [publishing, reload]);

  const entryRow = (e: AdminEntry) => (
    <tr key={e.id} data-editing={e.id === editing}>
      <td>
        <a
          href={previewUrl(e.theme, showRank)}
          target="_blank"
          rel="noreferrer"
        >
          {e.theme}
        </a>
        {themeNames.includes(e.theme) || uploaded.includes(e.theme)
          ? null
          : " (finns inte)"}
      </td>
      <td>{formatEntry(e)}</td>
      <td>{blippName(e.blipp)}</td>
      <td className={styles.muted}>{e.by}</td>
      <td className={styles.actions}>
        <button
          type="button"
          disabled={busy}
          onClick={() => {
            const { theme, start, end, blipp, repeat } = e;
            setEditing(e.id);
            setEntry({ theme, start, end, blipp, repeat });
          }}
        >
          Ändra
        </button>
        <button type="button" disabled={busy} onClick={() => onDelete(e)}>
          Ta bort
        </button>
      </td>
    </tr>
  );

  return (
    <>
      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      <section className={styles.section}>
        <h2>Blippar</h2>
        {notice ? <p role="status">{notice}</p> : null}
        {blipps.map((b) => (
          <div key={b.id} className={styles.blipp}>
            <div>
              <b>{b.name}</b> <span className={styles.muted}>{b.location}</span>
              <BlippStatus blipp={b} />
            </div>
            <div>
              <label className={styles.inline}>
                <input
                  type="checkbox"
                  checked={b.show_rank}
                  disabled={busy}
                  onChange={(e) =>
                    run(() =>
                      saveBlipp(csrf, b.id, { show_rank: e.target.checked })
                    )
                  }
                />
                Visa topplisteplats
              </label>
              <label className={styles.inline}>
                <input
                  type="checkbox"
                  checked={b.show_challenge}
                  disabled={busy}
                  onChange={(e) =>
                    run(() =>
                      saveBlipp(csrf, b.id, {
                        show_challenge: e.target.checked,
                      })
                    )
                  }
                />
                Visa kaffeutmaningen
              </label>
            </div>
            <label className={styles.inline}>
              Lås tema
              <select
                value={b.theme_override}
                disabled={busy}
                onChange={(e) =>
                  run(() =>
                    saveBlipp(csrf, b.id, { theme_override: e.target.value })
                  )
                }
              >
                <option value="">Följ schemat</option>
                <ThemeOptions current={b.theme_override} uploaded={uploaded} />
              </select>
            </label>
            <div className={styles.actions} data-start>
              <button type="button" disabled={busy} onClick={() => onReload(b)}>
                Ladda om blippen
              </button>
            </div>
            <BlippMessage
              blipp={b}
              busy={busy}
              onSave={(message, message_until) =>
                run(() => saveBlipp(csrf, b.id, { message, message_until }))
              }
            />
          </div>
        ))}
        <p className={styles.note}>
          Ändringar når blippen inom fem minuter. Ett låst tema går före
          schemat. En blipp räknas som tyst efter 15 minuter.
        </p>
      </section>

      <section className={styles.section} ref={scheduleForm}>
        <h2>{editing === null ? "Schemalägg ett tema" : "Ändra i schemat"}</h2>
        <form className={styles.form} onSubmit={onSubmit}>
          <label>
            Tema
            <select
              required
              value={entry.theme}
              onChange={(e) => setEntry({ ...entry, theme: e.target.value })}
            >
              <option value="">Välj tema</option>
              <ThemeOptions current={entry.theme} uploaded={uploaded} />
            </select>
          </label>
          <label>
            Första dag
            <input
              type="date"
              required
              value={entry.start}
              onChange={(e) => {
                const start = e.target.value;
                const end = entry.end < start ? start : entry.end;
                setEntry({ ...entry, start, end });
              }}
            />
          </label>
          <label>
            Sista dag
            <input
              type="date"
              required
              min={entry.start}
              value={entry.end}
              onChange={(e) => setEntry({ ...entry, end: e.target.value })}
            />
          </label>
          <label>
            Blipp
            <select
              value={entry.blipp ?? ""}
              onChange={(e) =>
                setEntry({
                  ...entry,
                  blipp: e.target.value ? Number(e.target.value) : null,
                })
              }
            >
              <option value="">Alla blippar</option>
              {blipps.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Upprepa
            <select
              value={entry.repeat}
              onChange={(e) => {
                const repeat = e.target.value as EntryInput["repeat"];
                setEntry({ ...entry, repeat });
              }}
            >
              {Object.entries(REPEATS).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <div className={styles.actions}>
            <button className={styles.primary} disabled={busy}>
              {editing === null ? "Lägg till" : "Spara"}
            </button>
            {editing === null ? null : (
              <button type="button" onClick={stopEditing}>
                Avbryt
              </button>
            )}
          </div>
        </form>
        <p className={styles.note}>
          Överlappar flera rader vinner den som gäller en viss blipp, sedan den
          som inte upprepas och sist den som börjar senast. Välj <b>default</b>{" "}
          för att stänga av ett tema vissa dagar.
        </p>

        <div className={styles.tableWrapper}>
          <table>
            <thead>
              <tr>
                <th>Tema</th>
                <th>Dagar</th>
                <th>Blipp</th>
                <th>Av</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {current.map(entryRow)}
              <tr>
                <td>
                  <a
                    href={previewUrl("default", showRank)}
                    target="_blank"
                    rel="noreferrer"
                  >
                    default
                  </a>
                </td>
                <td>Resten av tiden</td>
                <td>Alla blippar</td>
                <td />
                <td />
              </tr>
            </tbody>
          </table>
        </div>
        {past.length ? (
          <details>
            <summary>Tidigare ({past.length})</summary>
            <div className={styles.tableWrapper}>
              <table>
                <tbody>{past.map(entryRow)}</tbody>
              </table>
            </div>
          </details>
        ) : null}
      </section>

      <section className={styles.section}>
        <h2>Uppladdade teman</h2>
        {overview.uploads ? (
          <UploadTheme showRank={showRank} onPublished={onPublished} />
        ) : (
          <p>
            Uppladdning är inte påslaget. Cafesys behöver{" "}
            <code>BLIPP_THEMES_TOKEN</code>.
          </p>
        )}
        {themes.length ? (
          <div className={styles.tableWrapper}>
            <table>
              <tbody>
                {themes.map((t) => (
                  <tr key={t.id}>
                    <td>
                      {t.live ? (
                        <a
                          href={previewUrl(t.name, showRank)}
                          target="_blank"
                          rel="noreferrer"
                        >
                          {t.name}
                        </a>
                      ) : (
                        t.name
                      )}
                    </td>
                    <td>
                      {t.status === "live"
                        ? "Klart"
                        : t.status === "publishing"
                        ? "Publiceras…"
                        : "Misslyckades, publicera igen"}
                      {t.status !== "live" && t.live
                        ? " (förra versionen visas)"
                        : null}
                    </td>
                    <td className={styles.muted}>{t.by}</td>
                    <td className={styles.actions}>
                      {t.live ? (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => run(() => downloadTheme(t.name))}
                        >
                          Ladda ner
                        </button>
                      ) : null}
                      <button
                        type="button"
                        disabled={busy}
                        onClick={() => onDeleteTheme(t)}
                      >
                        Ta bort
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : null}
      </section>

      <section className={styles.section}>
        <h2>Det här visas</h2>
        <label className={styles.inline}>
          Blipp
          <select
            value={shownBlipp ?? ""}
            onChange={(e) =>
              setShownBlipp(e.target.value ? Number(e.target.value) : null)
            }
          >
            <option value="">Utan egna rader</option>
            {blipps.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>
        </label>
        {locked ? (
          <p>
            Blippen är låst till <b>{locked}</b>. Det här gäller när låset tas
            bort:
          </p>
        ) : null}
        <div className={styles.tableWrapper}>
          <table>
            <tbody>
              {comingPeriods(overview, shownBlipp).map((p) => (
                <tr key={p.start}>
                  <td>{formatPeriod(p.start, p.end)}</td>
                  <td>
                    <a
                      href={previewUrl(p.theme, showRank)}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {p.theme}
                    </a>
                  </td>
                  <td>{p.scheduled ? "Schemat" : "Inget schemalagt"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.note}>
          De närmaste {COMING_DAYS} dagarna. Blipparna hämtar schemat var femte
          minut.
        </p>
      </section>
    </>
  );
}

export default function BlippAdmin() {
  const [result, setResult] = useState<OverviewResult | null>(null);

  const load = useCallback(async () => {
    const next = await loadOverview();
    // Do not throw away the page, and what is filled in, for a short hiccup.
    setResult((prev) =>
      next.status === "error" && prev?.status === "ok" ? prev : next
    );
  }, []);
  useEffect(() => {
    void load();
  }, [load]);

  return (
    // The preview listens for a card reader, which typing here is not.
    <div className={styles.page} onKeyDownCapture={(e) => e.stopPropagation()}>
      <main className={styles.content}>
        <header className={styles.header}>
          <h1>Blippens admin</h1>
          {result?.status === "ok" ? (
            <span className={styles.muted}>{result.overview.user}</span>
          ) : null}
          <Link href="/temabyggare">Temabyggaren</Link>
        </header>

        {result === null ? <p>Laddar…</p> : null}
        {result?.status === "login" ? (
          <p>
            Logga in för att ändra vad blippen visar.{" "}
            <a href={loginUrl()}>Logga in med LiU-id</a>
          </p>
        ) : null}
        {result?.status === "forbidden" ? (
          <p>
            Ditt konto saknar behörigheten <code>baljan.manage_blipp</code>. Den
            delas ut i cafesys admin.
          </p>
        ) : null}
        {result?.status === "error" ? (
          <p>
            Kunde inte nå cafesys.{" "}
            <button type="button" onClick={load}>
              Försök igen
            </button>
          </p>
        ) : null}
        {result?.status === "ok" ? (
          <Manager overview={result.overview} reload={load} />
        ) : null}
      </main>
    </div>
  );
}
