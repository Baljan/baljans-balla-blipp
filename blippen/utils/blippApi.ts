import {
  ANIMATION_DURATION,
  TOKEN_KEY_LS,
  BLIPP_API_URL,
  SCHEDULE_URL,
} from "../constants";
import { ApiResult, Rank } from "./types";
import { getRandomNumberBetween } from "./utils";

// Whether cafesys says no to the token. Without a card nothing can be bought.
async function isRefused(token: string): Promise<boolean> {
  try {
    const res = await fetch(BLIPP_API_URL, {
      method: "POST",
      headers: { Authorization: `Token ${token}` },
    });
    return res.status === 403;
  } catch {
    return false; // offline, which says nothing about the token
  }
}

let isPWA = false;
let checkingToken = false;

// Token for auth in PWA version, saved in localStorage as cookies are time-limited on iOS.
// Asks for it if it is missing or wrong. A wrong answer is never saved, since a
// card read while the question is open ends up as the answer.
async function ensureToken() {
  if (!isPWA || checkingToken) return;
  checkingToken = true;
  try {
    let token = localStorage.getItem(TOKEN_KEY_LS) ?? "";
    let question = "Ange token för den här blippen.";
    while (!token || (await isRefused(token))) {
      if (token) question = "Fel token. Ange token för den här blippen.";
      token = window.prompt(question)?.trim() ?? "";
      if (!token) return;
    }
    localStorage.setItem(TOKEN_KEY_LS, token);
  } finally {
    checkingToken = false;
  }
}

export function setToken(pwa: boolean) {
  isPWA = pwa;
  void ensureToken();
}

const authorization = () => ({
  Authorization: `Token ${localStorage.getItem(TOKEN_KEY_LS) ?? ""}`,
});

// Heroku gives up after 30 seconds, nobody waits that long for coffee.
const TIMEOUT = 20 * 1000;

// Runs a request, the reading of the answer included, for at most TIMEOUT.
async function withTimeout<T>(
  request: (signal: AbortSignal) => Promise<T>
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);
  try {
    return await request(controller.signal);
  } finally {
    clearTimeout(timer);
  }
}

const stringOrUndefined = (value: unknown) =>
  typeof value === "string" ? value : undefined;

export async function sendBlipp(input: string): Promise<ApiResult> {
  const body = new FormData();
  body.append("id", input);

  let res: Response;
  let data;
  try {
    [res, data] = await withTimeout(async (signal) => {
      const answer = await fetch(BLIPP_API_URL, {
        method: "POST",
        headers: authorization(),
        body,
        signal,
      });
      const json = await answer.json().catch((e) => {
        if (signal.aborted) throw e;
        return null;
      });
      return [answer, json] as const;
    });
  } catch (e) {
    if (e instanceof Error && e.name === "AbortError")
      return {
        success: false,
        message: "Inget svar",
        // It may have gone through anyway.
        help_text: "Kolla ditt saldo på baljan.org innan du blippar igen",
      };
    return { success: false, message: "Nätverksfel" };
  }

  // Ask for a new token once the error has been shown.
  if (res.status === 403) setTimeout(ensureToken, ANIMATION_DURATION);

  if (res.ok && data) {
    return {
      success: true,
      balance: data.balance,
      paid: data.paid,
      themeOverride: data.theme_override ?? "",
      rank: data.rank ?? undefined,
      challenge: stringOrUndefined(data.challenge)?.trim(),
    };
  }
  return {
    success: false,
    message: stringOrUndefined(data?.message) ?? "Ett fel inträffade",
    help_text: stringOrUndefined(data?.help_text),
    signedRfid: stringOrUndefined(data?.signed_rfid),
  };
}

// Returns the answer as it is, see useSchedule. `theme` is the name of a theme
// to include even if it is not scheduled. `showing` is the theme on the screen
// of a blipp in use, which is then seen on /admin. Throws if it cannot be
// fetched.
export async function fetchSchedule(
  theme?: string,
  showing?: string
): Promise<string> {
  const query = new URLSearchParams();
  if (theme) query.set("theme", theme);
  if (showing !== undefined) {
    query.set("version", process.env.BLIPP_VERSION ?? "");
    query.set("showing", showing);
  }
  return withTimeout(async (signal) => {
    const res = await fetch(`${SCHEDULE_URL}?${query}`, {
      headers: authorization(),
      signal,
    });
    if (!res.ok) throw new Error(`Schedule: ${res.status}`);
    return res.text();
  });
}

// One of each kind, shown in turn when testing.
const MOCK_RANKS: Rank[] = [
  { position: 4, count: 2, behind: 2, ahead: 1, tied: false },
  { position: 2, count: 4, behind: 1, ahead: 2, tied: false },
  { position: 1, count: 5, behind: null, ahead: null, tied: true },
  { position: 1, count: 6, behind: null, ahead: 1, tied: false },
  { position: 1, count: 1, behind: null, ahead: null, tied: false },
].map((rank) => ({ ...rank, group: "customers" }));
let mockCount = 0;

export async function mockBlipp(input: string): Promise<ApiResult> {
  await new Promise((resolve) =>
    setTimeout(resolve, getRandomNumberBetween(50, 400))
  );

  if (input.length) {
    return {
      success: true,
      paid: 0,
      balance: "unlimited",
      themeOverride: "",
      rank: MOCK_RANKS[mockCount++ % MOCK_RANKS.length],
    };
  }
  return {
    success: false,
    message: "Ett fel inträffade",
    help_text: undefined,
  };
}
