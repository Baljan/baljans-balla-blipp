import React, { useEffect, useMemo, useRef, useState } from "react";
import BlippAudio from "../utils/blippAudio";
import { BlippStatus, Rank, Theme } from "../utils/types";
import { useBlippApi } from "../utils/useBlippApi";
import useRegisterCard from "../utils/useRegisterCard";
import IdleScreen from "./IdleScreen";
import RegisterCard from "./RegisterCard";
import Snowfall from "./Snowfall";
import StatusScreen from "./StatusScreen";

import styles from "./BallaBlippen.module.css";

const PREVIEW_RANK: Rank = {
  position: 4,
  count: 2,
  behind: 2,
  ahead: 1,
  tied: false,
  group: "customers",
};

// A card reader types faster than this. Anything older is a key hit by mistake.
const READER_PAUSE = 2000;
const RELOAD_RETRY = 60 * 1000;

type Props = {
  theme: Theme;
  testing: boolean;
  setThemeOverride: (name: string) => void;
  showRank?: boolean; // whether to show made up ranks when testing
  message?: string; // from the board, shown on the idle screen
  reloadWanted?: boolean; // reload the page as soon as nobody is using it
  // Preview-only: pin the success/error screen so the theme editor can tweak
  // it live. The pinned screen reflects the current theme and never times out.
  holdStatus?: "success" | "error" | null;
};

export default function BallaBlippen({
  theme,
  testing,
  setThemeOverride,
  showRank = true,
  message = "",
  reloadWanted = false,
  holdStatus = null,
}: Props) {
  const [queue, setQueue] = useState<string[]>([]);
  const rfid = useRef(""); // Save as ref to not rerender on every change.
  const lastKeyAt = useRef(0);
  const inProgress = useRef<string | null>(null); // the card being charged

  const { blippStatus, doBlipp, resetBlippStatus } = useBlippApi(
    theme,
    testing,
    setThemeOverride,
    showRank
  );

  const registerCardState = useRegisterCard();

  // A live, never-timing-out status built straight from the current theme.
  // Recomputing on every theme edit lets StatusScreen update in place.
  const heldStatus = useMemo<BlippStatus | null>(
    () =>
      holdStatus
        ? {
            show: true,
            loading: false,
            success: holdStatus === "success",
            theme:
              holdStatus === "success"
                ? theme.successScreen()
                : theme.errorScreen(),
            message:
              holdStatus === "success" ? (
                <span>
                  Du har <b>42 kr</b> kvar att blippa för
                </span>
              ) : (
                "Förhandsvisning"
              ),
            rank:
              showRank && holdStatus === "success" ? PREVIEW_RANK : undefined,
            duration: 0,
          }
        : null,
    [holdStatus, theme, showRank]
  );

  // Only the theme in use is fetched, before the first blipp needs it.
  useEffect(() => {
    theme.successScreen.preload();
    theme.errorScreen.preload();
  }, [theme]);

  // Read from blipp reader and add to queue.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        // Audio needs to be initialized by user interaction.
        // Will initialize each audio file only once.
        BlippAudio.initAll();

        // Somebody who gets no answer tries again, and should not pay twice.
        const card = rfid.current;
        if (card !== inProgress.current)
          setQueue((prev) => (prev.includes(card) ? prev : [...prev, card]));
        rfid.current = "";
      } else {
        const now = Date.now();
        if (now - lastKeyAt.current > READER_PAUSE) rfid.current = "";
        lastKeyAt.current = now;
        rfid.current = rfid.current + e.key;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Handle blipp queue
  useEffect(() => {
    const readyToBlipp =
      !blippStatus.show &&
      !blippStatus.loading &&
      registerCardState.status !== "shown" &&
      queue.length > 0;
    if (readyToBlipp) {
      const [current, ...rest] = queue;
      registerCardState.reset();
      setQueue(rest);

      inProgress.current = current;
      void doBlipp(current).finally(() => {
        inProgress.current = null;
      });
    }
  }, [queue, blippStatus, doBlipp, registerCardState]);

  const idle =
    !blippStatus.show &&
    !blippStatus.loading &&
    registerCardState.status !== "shown" &&
    queue.length === 0;
  useEffect(() => {
    if (!reloadWanted || !idle) return;
    let cancelled = false;
    const reload = async () => {
      try {
        // Without a network the blipp would be left with an error page.
        const res = await fetch(window.location.href, { cache: "no-store" });
        if (res.ok && !cancelled) window.location.reload();
      } catch {
        // Try again later.
      }
    };
    void reload();
    const timer = setInterval(reload, RELOAD_RETRY);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [reloadWanted, idle]);

  return (
    <div className={styles.container} data-testing={testing}>
      <IdleScreen
        theme={theme}
        loading={blippStatus.loading}
        show={blippStatus.show}
        testing={testing}
        message={message}
      />

      <StatusScreen
        blippStatus={heldStatus ?? blippStatus}
        onAnimationComplete={resetBlippStatus}
        hold={!!heldStatus}
      />

      <Snowfall theme={theme} />

      <RegisterCard
        blippStatus={blippStatus}
        registerCardState={registerCardState}
      />
    </div>
  );
}
