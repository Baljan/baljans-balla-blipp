import { ADMIN_API_URL, BLIPP_API_DOMAIN } from "../constants";
import { ScheduleEntry } from "../utils/types";
import { DraftTheme } from "./draft";

export type AdminEntry = ScheduleEntry & {
  id: number;
  blipp: number | null; // null means every blipp
  repeat: "" | "yearly" | "easter"; // easter: as far from Easter every year
  next: ScheduleEntry; // the time it is on now or next, or was on last
  by: string;
};

export type AdminBlipp = {
  id: number;
  name: string;
  location: string;
  theme_override: string;
  show_rank: boolean;
  show_challenge: boolean;
  good: string;
  price: number | null; // null if a blipp cannot be charged
  message: string;
  message_until: string | null;
  offline: boolean;
  seen_ago: number | null; // seconds, null if never
  version: string;
  showing: string;
};

export type AdminTheme = {
  id: number;
  name: string;
  status: "live" | "publishing" | "failed";
  live: boolean; // some version of it can be shown
  by: string;
};

export type Overview = {
  csrf_token: string;
  user: string;
  blipps: AdminBlipp[];
  uploads: boolean; // whether cafesys can store themes
  themes: AdminTheme[];
  schedule: AdminEntry[];
  // Every time something is on, the one that wins first
  coming: (ScheduleEntry & { blipp: number | null })[];
};

export type OverviewResult =
  | { status: "ok"; overview: Overview }
  | { status: "login" | "forbidden" | "error" };

// LiU login does not work against a local cafesys, use the admin login there.
const LOGIN_PATH =
  process.env.NODE_ENV === "production" ? "/auth/login/liu/" : "/admin/login/";

export const loginUrl = () =>
  `${BLIPP_API_DOMAIN}${LOGIN_PATH}?next=${encodeURIComponent(
    window.location.href
  )}`;

export async function loadOverview(): Promise<OverviewResult> {
  try {
    const res = await fetch(ADMIN_API_URL, {
      credentials: "include",
      redirect: "manual",
    });
    if (res.ok) return { status: "ok", overview: await res.json() };
    // cafesys redirects to its consent page until the user has been there,
    // logging in leads there as well.
    if (res.status === 401 || res.type === "opaqueredirect")
      return { status: "login" };
    if (res.status === 403) return { status: "forbidden" };
  } catch {
    // Network error, same as below.
  }
  return { status: "error" };
}

// Throws an Error with a message for the user if it did not work.
async function send(
  method: string,
  path: string,
  csrfToken: string,
  body?: object
): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(`${ADMIN_API_URL}${path}`, {
      method,
      credentials: "include",
      redirect: "manual",
      headers: {
        "X-CSRFToken": csrfToken,
        // The browser sets it for a FormData, together with the boundary.
        ...(body instanceof FormData
          ? {}
          : { "Content-Type": "application/json" }),
      },
      body: body instanceof FormData ? body : body && JSON.stringify(body),
    });
  } catch {
    throw new Error("Nätverksfel, försök igen.");
  }
  if (res.ok) return res;
  if (res.status === 401)
    throw new Error("Du har loggats ut. Ladda om sidan och logga in igen.");
  const data = await res.json().catch(() => null);
  throw new Error(data?.message ?? "Något gick fel, ladda om och försök igen.");
}

export type EntryInput = Omit<AdminEntry, "id" | "by" | "next">;

export const saveEntry = (
  csrfToken: string,
  entry: EntryInput,
  id: number | null
) =>
  id === null
    ? send("POST", "/schedule", csrfToken, entry)
    : send("PATCH", `/schedule/${id}`, csrfToken, entry);

export const deleteEntry = (csrfToken: string, id: number) =>
  send("DELETE", `/schedule/${id}`, csrfToken);

export const saveBlipp = (
  csrfToken: string,
  id: number,
  changes: Partial<
    Pick<
      AdminBlipp,
      | "theme_override"
      | "show_rank"
      | "show_challenge"
      | "message"
      | "message_until"
    >
  >
) => send("PATCH", `/blipps/${id}`, csrfToken, changes);

export const reloadBlipp = (csrfToken: string, id: number) =>
  send("POST", `/blipps/${id}/reload`, csrfToken);

// Returns the name the file got.
export async function uploadFile(
  csrfToken: string,
  file: Blob
): Promise<string> {
  const body = new FormData();
  body.append("file", file, "file");
  const res = await send("POST", "/files", csrfToken, body);
  return (await res.json()).name;
}

export const saveTheme = (
  csrfToken: string,
  theme: {
    name: string;
    draft: DraftTheme;
    files: Record<string, string>; // path in the draft -> uploaded name
    replace: boolean;
  }
) => send("POST", "/themes", csrfToken, theme);

export const deleteTheme = (csrfToken: string, id: number) =>
  send("DELETE", `/themes/${id}`, csrfToken);
