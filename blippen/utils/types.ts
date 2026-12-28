import { ReactNode } from "react";
import BlippAudio from "./blippAudio";
import BlippImage from "./blippImage";

export type ThemeImage = ReactNode | BlippImage;

export type Rank = {
  position: number;
  count: number;
  behind: number | null; // blipps left to the place above, null for the leader
  ahead: number | null; // blipps down to the next person, null if nobody
  tied: boolean;
  group: "staff" | "customers";
};

// A theme shown from start to end, both included, as YYYY-MM-DD.
export type ScheduleEntry = {
  theme: string;
  start: string;
  end: string;
};

// Everything the backend knows about what to show.
export type ThemeSchedule = {
  schedule: ScheduleEntry[]; // the entry that wins first
  themes: Theme[]; // uploaded on /admin
};

// The schedule, and what else cafesys has to say to this very blipp.
export type BlippInfo = ThemeSchedule & {
  themeOverride: string;
  message: string;
  messageUntil: string | null;
  reloadCount: number;
};

export type ApiResult =
  | {
      success: true;
      paid: number;
      balance: number | "unlimited";
      themeOverride: string;
      rank?: Rank;
      challenge?: string;
    }
  | {
      success: false;
      message: string;
      help_text?: string;
      signedRfid?: string;
    };

export type BlippStatus =
  | {
      show: false;
      loading: boolean;
    }
  | {
      show: true;
      loading: false;
      success: boolean;
      theme: StatusScreenTheme;
      message: ReactNode;
      help_text?: ReactNode;
      rank?: Rank;
      duration: number;
      signedRfid?: string;
    };

export type RegisterCardState = {
  show(signedRfid: string): void;
  status: "hidden" | "shown" | "dismissed";
  remainingTime: number;
  extendTime(seconds: number): void;
  close(): void;
  reset(): void;
  value: string;
};

export interface StatusScreenTheme {
  backgroundColor: string;
  backgroundImage: string;
  backgroundBlendMode: string;
  backgroundSize: string;
  fontColor: string;
  sound: BlippAudio | null;
  image: ThemeImage;
}

export interface MainScreenTheme {
  backgroundColor: string;
  backgroundImage: string;
  backgroundBlendMode: string;
  backgroundSize: string;
  titleFontColor: string;
  infoFontColor: string;
  footerFontColor: string;
  infoText: string;
  title: string | ReactNode | Function;
  invertGithub?: boolean;
}

export interface Snowflake {
  content: ThemeImage;
  size: number;
  speed: number;
}

export interface Snowfall {
  getFlake: (i: number) => Snowflake;
  count: number;
  reverse: boolean;
  randomHue: boolean;
  randomRotation: boolean;
}

export type MainScreenSelector = () => MainScreenTheme;
export type StatusScreenSelector = {
  (): StatusScreenTheme;
  // Fetch every image and sound the screen may use, so it can show at once.
  preload(): void;
};
export type SnowfallSelector = () => Snowfall;

export interface Theme {
  name: string;
  shouldApplyOn(date: Date): boolean;
  mainScreen: MainScreenSelector;
  successScreen: StatusScreenSelector;
  errorScreen: StatusScreenSelector;
  snowfall?: SnowfallSelector;
}
