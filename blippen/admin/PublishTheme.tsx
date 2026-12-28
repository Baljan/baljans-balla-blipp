import { useState } from "react";
import { themeNames } from "../themes";
import {
  loadOverview,
  loginUrl,
  Overview,
  saveTheme,
  uploadFile,
} from "./adminApi";
import { DraftTheme, referencedAssetPaths } from "./draft";
import { ThemeFiles } from "./themeZip";

type Props = {
  draft: DraftTheme;
  files: ThemeFiles;
  className?: string;
  noteClassName?: string;
  onPublished?: (name: string) => void;
};

type State =
  | { status: "idle" | "login" | "done" }
  | { status: "busy" | "error"; message: string };

async function publish(
  { csrf_token: csrf, uploads, themes }: Overview,
  draft: DraftTheme,
  files: ThemeFiles,
  onProgress: (message: string) => void
): Promise<boolean> {
  if (!uploads)
    throw new Error("Uppladdning av teman är inte påslaget i cafesys.");
  const name = draft.name.trim();
  const replace = themes.some((t) => t.name === name);
  if (replace && !window.confirm(`Ersätt det uppladdade temat ${name}?`))
    return false;

  const paths = referencedAssetPaths(draft);
  const uploaded: Record<string, string> = {};
  for (let i = 0; i < paths.length; i++) {
    onProgress(`Laddar upp fil ${i + 1} av ${paths.length}…`);
    try {
      uploaded[paths[i]] = await uploadFile(csrf, files[paths[i]]);
    } catch (e) {
      const reason = e instanceof Error ? e.message : "Något gick fel.";
      throw new Error(`${paths[i].split("/").pop()}: ${reason}`);
    }
  }
  onProgress("Sparar temat…");
  await saveTheme(csrf, { name, draft, files: uploaded, replace });
  return true;
}

// The button that sends a theme to cafesys, for those who are allowed to.
// Nothing is sent, not even who is asking, before it is clicked.
export default function PublishTheme({
  draft,
  files,
  className,
  noteClassName,
  onPublished,
}: Props) {
  const [state, setState] = useState<State>({ status: "idle" });
  const name = draft.name.trim();

  const missing = referencedAssetPaths(draft).filter((path) => !files[path]);
  const problem = !name
    ? "Ge temat ett namn för att kunna publicera det."
    : name.length > 64
    ? "Namnet får vara högst 64 tecken."
    : themeNames.includes(name)
    ? `Det finns redan ett inbyggt tema som heter ${name}, byt namn.`
    : missing.length
    ? `Filer saknas: ${missing.map((p) => p.split("/").pop()).join(", ")}`
    : "";

  const onClick = async () => {
    const onProgress = (message: string) =>
      setState({ status: "busy", message });
    const fail = (message: string) => setState({ status: "error", message });

    onProgress("Kontrollerar behörighet…");
    const result = await loadOverview();
    if (result.status === "login") return setState({ status: "login" });
    if (result.status === "forbidden")
      return fail("Ditt konto saknar behörighet att publicera teman.");
    if (result.status !== "ok") return fail("Kunde inte nå cafesys.");

    try {
      const published = await publish(
        result.overview,
        draft,
        files,
        onProgress
      );
      setState({ status: published ? "done" : "idle" });
      if (published) onPublished?.(name);
    } catch (e) {
      fail(e instanceof Error ? e.message : "Något gick fel.");
    }
  };

  return (
    <>
      <button
        type="button"
        className={className}
        disabled={!!problem || state.status === "busy"}
        onClick={onClick}
      >
        Publicera
      </button>
      <p className={noteClassName} role="status">
        {problem ||
          (state.status === "busy" || state.status === "error"
            ? state.message
            : null)}
        {!problem && state.status === "login" ? (
          <>
            Du behöver logga in först. <a href={loginUrl()}>Logga in</a>
          </>
        ) : null}
        {!problem && state.status === "done"
          ? "Temat är sparat och går att visa på blippen om någon minut."
          : null}
      </p>
    </>
  );
}
