import { fetchSchedule } from "../utils/blippApi";
import {
  DraftTheme,
  normalizeDraft,
  referencedAssetPaths,
  slugify,
  soundPaths,
  usesOtherSites,
} from "./draft";
import { prepareMedia } from "./mediaFile";
import { createZip, readZip, ZipEntry } from "./zip";

// Machine-readable copy of the draft shipped inside the zip so a downloaded
// theme can be opened again in the builder ("Öppna tema") or on /admin.
export const DRAFT_FILE = "tema.json";
export const DRAFT_FILE_VERSION = 1;

// The bundled images/sounds, keyed by the path the draft uses for them.
export type ThemeFiles = Record<string, Blob>;

// Read a zip, with the files made ready so that what is seen in the preview is
// what gets published. `animated` are the paths of images that move.
// Throws an Error with a message for the user if it is not a theme.
export async function readThemeZip(
  file: File
): Promise<{ draft: DraftTheme; files: ThemeFiles; animated: string[] }> {
  const entries = await readZip(await file.arrayBuffer());

  // Allow a folder prefix in case the zip was unpacked and re-zipped.
  const draftEntry = entries.find(
    (e) => e.path === DRAFT_FILE || e.path.endsWith(`/${DRAFT_FILE}`)
  );
  if (!draftEntry)
    throw new Error(
      `Den här zip-filen innehåller ingen ${DRAFT_FILE} — den är troligen ` +
        "skapad med en äldre version av Temabyggaren och går inte att öppna."
    );
  const prefix = draftEntry.path.slice(0, -DRAFT_FILE.length);

  let raw: unknown;
  let draft: DraftTheme;
  try {
    const parsed = JSON.parse(new TextDecoder().decode(draftEntry.data));
    raw = parsed?.draft ?? parsed;
    draft = normalizeDraft(raw);
  } catch {
    throw new Error(`${DRAFT_FILE} i zip-filen gick inte att tolka.`);
  }
  if (usesOtherSites(raw))
    throw new Error(
      "Temat hämtar en bakgrund, en bild eller ett ljud från en annan " +
        "webbplats. Allt måste följa med i zip-filen, ladda upp det i " +
        "Temabyggaren istället."
    );

  const files: ThemeFiles = {};
  const animated: string[] = [];
  const sounds = soundPaths(draft);
  for (const path of referencedAssetPaths(draft)) {
    const entry = entries.find((e) => e.path === `${prefix}public${path}`);
    if (!entry) continue; // told about by those who need it
    try {
      const kind = sounds.includes(path) ? "sound" : "image";
      const media = await prepareMedia(new Blob([entry.data]), kind);
      files[path] = media.blob;
      if (media.animated) animated.push(path);
    } catch (e) {
      const reason =
        e instanceof Error ? e.message : "Filen går inte att läsa.";
      throw new Error(`${path.split("/").pop()}: ${reason}`);
    }
  }
  return { draft, files, animated };
}

export const draftEntry = (draft: DraftTheme): ZipEntry => ({
  path: DRAFT_FILE,
  data: new TextEncoder().encode(
    JSON.stringify({ version: DRAFT_FILE_VERSION, draft }, null, 2)
  ),
});

export function saveZip(entries: ZipEntry[], slug: string) {
  const url = URL.createObjectURL(createZip(entries));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${slug}-theme.zip`;
  a.click();
  URL.revokeObjectURL(url);
}

// Save an uploaded theme as a zip that Temabyggaren and /admin can open.
export async function downloadTheme(name: string) {
  const { themes } = JSON.parse(await fetchSchedule(name));
  const theme = themes.find((t: { name: string }) => t.name === name);
  if (!theme) throw new Error("Temat finns inte längre, ladda om sidan.");

  const files = await Promise.all(
    Object.entries<string>(theme.files).map(async ([path, url]) => {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`Kunde inte hämta ${path}.`);
      return {
        path: `public${path}`,
        data: new Uint8Array(await res.arrayBuffer()),
      };
    })
  );
  const draft = { ...normalizeDraft(theme.draft), name };
  saveZip([...files, draftEntry(draft)], slugify(name));
}
