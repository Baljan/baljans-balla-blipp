import type { NextPage } from "next";
import dynamic from "next/dynamic";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import ThemeBoundary from "../blippen/components/ThemeBoundary";
import { setToken } from "../blippen/utils/blippApi";
import { selectTheme } from "../blippen/themes";
import useSchedule from "../blippen/utils/useSchedule";

// Import dynamically to stop server side rendering of the actual app,
// head tags are still server side rendered.
const BallaBlippen = dynamic(
  () => import("../blippen/components/BallaBlippen"),
  {
    ssr: false,
  }
);

const Home: NextPage = () => {
  const { query, isReady } = useRouter();

  const isPWA = query.pwa !== undefined;
  const isTestingEnvironment = query.testing !== undefined;

  const themeOverrideQueryParams = Array.isArray(query.theme)
    ? query.theme[0]
    : query.theme;

  useEffect(() => setToken(isPWA), [isPWA]);

  const { info, themeOverride, setThemeOverride, reloadAsked, setShowing } =
    useSchedule({
      theme: themeOverrideQueryParams,
      ready: isReady,
      inUse: isReady && !isTestingEnvironment,
    });
  // What is locked or written on /admin is not for those trying themes out.
  const theme = selectTheme(
    (!isTestingEnvironment && themeOverride) || themeOverrideQueryParams,
    info
  );
  useEffect(() => {
    setShowing(theme.name);
  }, [setShowing, theme.name]);

  const messageApplies =
    !isTestingEnvironment &&
    (!info.messageUntil || new Date(info.messageUntil) > new Date());

  // Reload every day to get new versions. Noticed when the schedule hook
  // rerenders, which it does every minute.
  const [pageLoadedAt] = useState(() => new Date().toDateString());
  const reloadWanted =
    reloadAsked || new Date().toDateString() !== pageLoadedAt;

  return (
    <>
      <Head>
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1, user-scalable=no"
        />
        <title>Baljans Balla Blipp</title>
      </Head>
      <ThemeBoundary theme={theme}>
        {(shownTheme) => (
          <BallaBlippen
            theme={shownTheme}
            setThemeOverride={setThemeOverride}
            testing={isTestingEnvironment}
            showRank={query.norank === undefined}
            message={messageApplies ? info.message : ""}
            reloadWanted={reloadWanted}
          />
        )}
      </ThemeBoundary>
    </>
  );
};

export default Home;
