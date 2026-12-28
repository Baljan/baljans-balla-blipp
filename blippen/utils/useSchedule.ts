import { useEffect, useMemo, useRef, useState } from "react";
import { buildTheme, normalizeDraft } from "../admin/draft";
import { SCHEDULE_KEY_LS } from "../constants";
import { fetchSchedule } from "./blippApi";
import { BlippInfo, Theme } from "./types";

const FETCH_INTERVAL = 5 * 60 * 1000;
const TICK_INTERVAL = 60 * 1000;

const NOTHING: BlippInfo = {
  schedule: [],
  themes: [],
  themeOverride: "",
  message: "",
  messageUntil: null,
  reloadCount: 0,
};

function parse(answer: string): BlippInfo {
  try {
    const data = JSON.parse(answer);
    if (Array.isArray(data.schedule) && Array.isArray(data.themes)) {
      const themes: Theme[] = [];
      for (const { name, draft, files } of data.themes) {
        try {
          themes.push({ ...buildTheme(normalizeDraft(draft), files), name });
        } catch {
          // One broken theme should not take the others with it.
        }
      }
      return {
        schedule: data.schedule,
        themes,
        themeOverride: data.theme_override ?? "",
        message: data.message ?? "",
        messageUntil: data.message_until ?? null,
        reloadCount: data.reload_count ?? 0,
      };
    }
  } catch {
    // Nothing usable, same as below.
  }
  return NOTHING;
}

type Options = {
  theme?: string; // to include even if it is not scheduled
  ready: boolean; // whether to start fetching
  inUse: boolean; // whether this is a real blipp, that should show on /admin
};

// What is set on /admin. The last answer is kept in localStorage, so the blipp
// shows the right theme from the start and when the network is down.
//
// Also rerenders every minute, so that themes change at midnight.
export default function useSchedule({ theme, ready, inUse }: Options) {
  // Kept as text: an answer equal to the last one then leaves the themes as
  // they are, instead of restarting the animations every time.
  const [answer, setAnswer] = useState("");
  // Comes with every blipp too, so whichever was heard last applies.
  const [themeOverride, setThemeOverride] = useState("");
  const [reloadAsked, setReloadAsked] = useState(false);
  const firstReloadCount = useRef<number | null>(null);
  const [showing, setShowing] = useState(""); // the theme, set by the page
  const [, setTick] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem(SCHEDULE_KEY_LS) ?? "";
    setAnswer(saved);
    setThemeOverride(parse(saved).themeOverride);
    const tickTimer = setInterval(() => setTick((t) => t + 1), TICK_INTERVAL);
    return () => clearInterval(tickTimer);
  }, []);

  useEffect(() => {
    if (!ready || (inUse && !showing)) return;
    let cancelled = false;
    const update = async () => {
      try {
        const fetched = await fetchSchedule(theme, inUse ? showing : undefined);
        const { theme_override, reload_count } = JSON.parse(fetched); // an error page is no schedule
        if (cancelled) return;
        setAnswer(fetched);
        setThemeOverride(theme_override ?? "");
        // Compared with the first one since the page was loaded, so that it
        // reloads once.
        if (typeof reload_count === "number") {
          firstReloadCount.current ??= reload_count;
          if (reload_count !== firstReloadCount.current) setReloadAsked(true);
        }
        localStorage.setItem(SCHEDULE_KEY_LS, fetched);
      } catch {
        // Keep what we have and try again later.
      }
    };

    void update();
    const fetchTimer = setInterval(update, FETCH_INTERVAL);
    return () => {
      cancelled = true;
      clearInterval(fetchTimer);
    };
    // Also when the theme changes, so that /admin knows at once.
  }, [theme, ready, inUse, showing]);

  const info = useMemo(() => parse(answer), [answer]);
  return { info, themeOverride, setThemeOverride, reloadAsked, setShowing };
}
