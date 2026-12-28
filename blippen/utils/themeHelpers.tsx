import { FaCheck, FaTimes } from "react-icons/fa";
import BlippAudio from "./blippAudio";
import BlippImage, { preloadImage } from "./blippImage";
import { BaljanColors, OtherColors } from "../constants";
import {
  MainScreenSelector,
  MainScreenTheme,
  StatusScreenSelector,
  StatusScreenTheme,
  ThemeImage,
} from "./types";
import { getRandomElement, toDayString } from "./utils";

// ---
// Types
// Only touch if you know what you are doing.
// ---

type MultiProperty<T> = {
  // Convert all object properties to arrays of the same type.
  [Property in keyof T]: T[Property] | T[Property][];
};

type MultiChooserContext = Readonly<{
  blippCounter: number;
}>;

type StatusScreenThemeOverrides = Partial<MultiProperty<StatusScreenTheme>>;

type GetOne = <K extends keyof StatusScreenTheme, O>(key: K) => O;

type MultiStrategy = "random" | "alternating";
type MultiChooserFunction = <T>(list: T[], context: MultiChooserContext) => T;
type MultiChooserFunctions = Readonly<{
  [K in MultiStrategy]: MultiChooserFunction;
}>;

// ---
// Configure strategies of how to choose between multiple items
// ---

const alternatingChooser: MultiChooserFunction = (list, context) =>
  list[context.blippCounter % list.length];

const multiChooserFunctions: MultiChooserFunctions = {
  random: getRandomElement,
  alternating: alternatingChooser,
};

// ---
// Default values
// ---

const defaultMainScreen: Readonly<MainScreenTheme> = {
  backgroundColor: BaljanColors.BrightBlue,
  backgroundImage: "none",
  backgroundBlendMode: "normal",
  backgroundSize: "cover",
  titleFontColor: BaljanColors.Magenta,
  infoFontColor: OtherColors.DarkGray,
  footerFontColor: OtherColors.DarkGray,
  infoText: "",
  title: "Baljans Balla Blipp",
};

const defaultSuccessScreen: Readonly<StatusScreenTheme> = {
  sound: new BlippAudio("/sounds/success.wav"),
  backgroundColor: OtherColors.DarkGreen,
  backgroundImage: "none",
  backgroundBlendMode: "normal",
  backgroundSize: "cover",
  fontColor: OtherColors.BrightGreen,
  image: <FaCheck />,
};

const defaultErrorScreen: Readonly<StatusScreenTheme> = {
  sound: new BlippAudio("/sounds/error.wav"),
  backgroundColor: OtherColors.DarkRed,
  backgroundImage: "none",
  backgroundBlendMode: "normal",
  backgroundSize: "cover",
  fontColor: OtherColors.BrightRed,
  image: <FaTimes />,
};

// ---
// Status screen factory
// ---

// Internal function to create a status screen
// Called later to create separate default values for success and error.
const makeStatusScreen = (defaults: StatusScreenTheme) => {
  // Return a function to make a status screen factory
  return function (
    overrides: StatusScreenThemeOverrides = {},
    multiStrategy: MultiStrategy = "random"
  ): StatusScreenSelector {
    let blippCounter = 1;

    // Gets one of the configured overrides according to the strategy
    const getOne: GetOne = (key) => {
      const override = overrides[key];
      const multiChooser = multiChooserFunctions[multiStrategy];
      if (override instanceof Array && override.length)
        return multiChooser(override, { blippCounter });
      if (!(override instanceof Array) && override !== undefined) {
        return override;
      }
      return defaults[key];
    };

    // Every value the screen may end up with for a property
    const getAll = <K extends keyof StatusScreenTheme>(
      key: K
    ): StatusScreenTheme[K][] => {
      const override = overrides[key] as
        | StatusScreenTheme[K]
        | StatusScreenTheme[K][]
        | undefined;
      if (override instanceof Array && override.length) return override;
      if (!(override instanceof Array) && override !== undefined)
        return [override];
      return [defaults[key]];
    };

    const preload = () => {
      getAll("sound").forEach((sound) => sound?.preload());
      getAll("image").forEach((image) => {
        if (image instanceof BlippImage) image.preload();
      });
      getAll("backgroundImage").forEach((background) => {
        for (const [, , url] of Array.from(
          background.matchAll(/url\((["']?)(.*?)\1\)/g)
        ))
          preloadImage(url);
      });
    };

    // Return a function which should be called each time a status screen should be shown
    const select = (): StatusScreenTheme => {
      blippCounter++;
      return {
        backgroundBlendMode: getOne("backgroundBlendMode"),
        backgroundColor: getOne("backgroundColor"),
        backgroundImage: getOne("backgroundImage"),
        backgroundSize: getOne("backgroundSize"),
        fontColor: getOne("fontColor"),
        image: getOne("image"),
        sound: getOne("sound"),
      };
    };
    return Object.assign(select, { preload });
  };
};

// ---
// Exports
// ---

export const makeSuccessScreen = makeStatusScreen(defaultSuccessScreen);

export const makeErrorScreen = makeStatusScreen(defaultErrorScreen);

export function makeMainScreen(
  overrides: Partial<MainScreenTheme> = {}
): MainScreenSelector {
  return () => ({ ...defaultMainScreen, ...overrides });
}

// TODO: improve snowfall customization
export const makeSnowfall =
  (options: {
    size?: number;
    reverse?: boolean;
    content: ThemeImage[];
    randomHue?: boolean;
    randomRotation?: boolean;
    count?: number;
    speed?: number;
  }) =>
  () => ({
    count: options.count ?? Math.max(10, options.content.length),
    reverse: options.reverse ?? false,
    randomHue: options.randomHue ?? false,
    randomRotation: options.randomRotation ?? false,
    getFlake: (i: number) => ({
      size: options.size ?? 2,
      speed: options.speed ?? 1,
      content: options.content[i % options.content.length],
    }),
  });

// Matches every day from start to end, both included, or just start.
export const generateDate =
  (start: string, end: string = start) =>
  (date: Date) => {
    const day = toDayString(date);
    return start <= day && day <= end;
  };
