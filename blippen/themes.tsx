import React from "react";
import { FaTree } from "react-icons/fa";
import BlippAudio from "./utils/blippAudio";
import BlippImage from "./utils/blippImage";
import { BaljanColors, OtherColors } from "./constants";
import {
  makeSnowfall,
  makeErrorScreen,
  makeSuccessScreen,
  makeMainScreen,
  generateDate,
} from "./utils/themeHelpers";
import { Theme, ThemeSchedule } from "./utils/types";
import { getSemlaDay, toDayString } from "./utils/utils";
import { AnimatePresence, motion } from "framer-motion";
import Bokeh from "./components/Bokeh";

// Add any themes to this list.
//
// shouldApplyOn is the built-in date for the theme. What has been scheduled on
// /admin goes first, so there is no need to change it here to move a theme.
const themes: Theme[] = [
  {
    name: "BlippenWrapped",
    shouldApplyOn: generateDate("2026-12-01", "2026-12-03"),
    mainScreen: makeMainScreen({
      backgroundColor: "#e00000",
      backgroundImage: "linear-gradient(180deg, #2f308c 0%, #e6008b 100%)",
      titleFontColor: "#29f5dd",
      infoFontColor: "#000000",
      footerFontColor: "#000000",
      title: "Julen är räddad, Blippen Wrapped is back!",
      infoText:
        "Logga in på baljan.org för att se er kaffekonsumption under året!",
    }),
    successScreen: makeSuccessScreen({
      backgroundColor: "#302f8c",
      backgroundImage: "linear-gradient(90deg, #e6008b 0%, #2f308c 100%)",
      fontColor: "#28f5dc",
      sound: new BlippAudio("/sounds/blippenwrapped/MerryWrappedmas.m4a"),
    }),
    errorScreen: makeErrorScreen(),
    snowfall: makeSnowfall({
      content: [
        new BlippImage("/images/blippenwrapped/snow.PNG", 0.5),
        new BlippImage("/images/blippenwrapped/snow.PNG", 1),
        new BlippImage("/images/blippenwrapped/snow.PNG", 1.5),
        new BlippImage("/images/blippenwrapped/snow.PNG", 2),
      ],
      size: 2,
      randomRotation: true,
      count: 110,
    }),
  },

  {
    name: "styret-vt27",
    shouldApplyOn: generateDate("2026-10-26", "2026-11-06"),
    mainScreen: makeMainScreen({
      backgroundImage: "url(/images/styret-vt27/Blipptema.webp)",
      title: "",
    }),
    successScreen: makeSuccessScreen({
      image: [
        new BlippImage("/images/styret-vt27/cajsa big 1.webp", 0.8),
        new BlippImage("/images/styret-vt27/ebbaö big 1.webp", 0.8),
        new BlippImage("/images/styret-vt27/edvin big 1.webp", 0.8),
        new BlippImage("/images/styret-vt27/emma big 1.webp", 0.8),
        new BlippImage("/images/styret-vt27/erika big 1.webp", 0.8),
        new BlippImage("/images/styret-vt27/hedda big 1.webp", 0.8),
        new BlippImage("/images/styret-vt27/johan big 1.webp", 0.8),
        new BlippImage("/images/styret-vt27/johanna big 1.webp", 0.8),
        new BlippImage("/images/styret-vt27/kenny big.webp", 0.8),
        new BlippImage("/images/styret-vt27/leo big 1.webp", 0.8),
        new BlippImage("/images/styret-vt27/micke big.webp", 0.8),
        new BlippImage("/images/styret-vt27/hilda big 1.webp", 0.8),
      ],
      sound: [
        new BlippAudio("/sounds/styret-vt27/applepay.mp3"),
        new BlippAudio("/sounds/styret-vt27/yt1s_nijLeKo.mp3"),
        new BlippAudio("/sounds/styret-vt27/anime-wow-sound-effect.mp3"),
        new BlippAudio("/sounds/styret-vt27/cat-iphone-ringtone.wav"),
        new BlippAudio("/sounds/styret-vt27/michael-jackson-hee-hee.mp3"),
        new BlippAudio("/sounds/styret-vt27/rizz-sound-effect.mp3"),
        new BlippAudio("/sounds/styret-vt27/discord-nofications.mp3"),
        new BlippAudio("/sounds/styret-vt27/minecraft-firework.mp3"),
      ],
    }),
    errorScreen: makeErrorScreen({
      sound: [
        new BlippAudio("/sounds/styret-vt27/vine-boom.mp3"),
        new BlippAudio("/sounds/styret-vt27/among-us-role-reveal-sound.mp3"),
      ],
    }),
    snowfall: makeSnowfall({
      content: ["❄️", "☕"],
      size: 0.7,
      randomRotation: true,
    }),
  },
  {
    name: "kaffekort-på-nätet",
    shouldApplyOn: generateDate("2026-09-28", "2026-10-02"),
    mainScreen: makeMainScreen({
      backgroundImage: "url(/images/kaffekort-p-n-tet/blipptema.png)",
      title: "",
    }),
    successScreen: makeSuccessScreen({
      backgroundColor: "#000",
      fontColor: "#0f0",
      image: new BlippImage("/images/kaffekort-p-n-tet/checkmark.png", 0.6),
    }),
    errorScreen: makeErrorScreen(),
    snowfall: makeSnowfall({
      content: [
        new BlippImage("/images/kaffekort-p-n-tet/gult kaffekort.png"),
        new BlippImage("/images/kaffekort-p-n-tet/blått kaffekort.png"),
      ],
      size: 1,
      randomRotation: true,
    }),
  },
  {
    name: "Lemans2026",
    shouldApplyOn: generateDate("2026-09-23", "2026-09-26"),
    mainScreen: makeMainScreen({
      backgroundColor: "#0f0db5",
      backgroundImage: "url(/images/le-mans-2026/baljan_bakgrund.png)",
      title: "",
    }),
    successScreen: makeSuccessScreen({
      backgroundImage: "url(/images/le-mans-2026/BALJAN_BLIPP_GODKÄND_2.png)",
      sound: new BlippAudio("/sounds/le-mans-2026/Tagga_Le_Mans_7.m4a"),
      image: null,
    }),
    errorScreen: makeErrorScreen({
      backgroundImage: "url(/images/le-mans-2026/BALJAN_BLIPP_NEKAD.png)",
      fontColor: "#820c0c",
      sound: new BlippAudio("/sounds/le-mans-2026/Tagga_Le_Mans_8.m4a"),
      image: null,
    }),
    snowfall: makeSnowfall({
      content: [
        new BlippImage("/images/le-mans-2026/FM_LOGGA_RUND_PNG.png", 0.7),
        new BlippImage("/images/le-mans-2026/TRAMBIL_VEKTOR_baljan.png", 1.5),
      ],
      count: 5,
    }),
  },
  {
    name: "draget26",
    shouldApplyOn: generateDate("2026-09-18"),
    mainScreen: makeMainScreen({
      backgroundImage: "url(/images/draget-blipp/Baljan_blipp_bakgrund.png)",
      title: "",
      invertGithub: true,
    }),
    successScreen: makeSuccessScreen({
      backgroundImage: "url(/images/draget-blipp/Baljan_blipp.png)",
      fontColor: "#6ccd51",
    }),
    errorScreen: makeErrorScreen(),
    snowfall: makeSnowfall({
      content: [
        new BlippImage("/images/draget-blipp/Blomma_1.png"),
        new BlippImage("/images/draget-blipp/Blomma_2.png"),
        new BlippImage("/images/draget-blipp/Blomma_3.png"),
        new BlippImage("/images/draget-blipp/Blomma_4.png"),
        new BlippImage("/images/draget-blipp/Blomma_5.png"),
      ],
      size: 5,
      count: 25,
      speed: 1.5,
      reverse: true,
      randomRotation: true,
    }),
  },
  {
    name: "flamman2026",
    shouldApplyOn: generateDate("2026-04-13", "2026-04-19"),
    mainScreen: makeMainScreen({
      invertGithub: true,
      title: (
        <video
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            zIndex: 0,
            pointerEvents: "none",
          }}
        >
          <source src="/images/flamman/flamman_ani.mp4" type="video/mp4" />
        </video>
      ),
    }),
    successScreen: makeSuccessScreen(),
    errorScreen: makeErrorScreen(),
  },
  {
    name: "VSR2026",
    shouldApplyOn: generateDate("2026-02-02", "2026-02-08"),
    mainScreen: makeMainScreen({
      invertGithub: true,
      title: "",
      backgroundImage: "url(/images/VSR2026/Baljanblipp26-1.png)",
    }),
    successScreen: makeSuccessScreen({
      backgroundColor: "#212427ff",
      backgroundImage: "url(/images/VSR2026/Baljanblipp26-3.png)",
      image: null,
      sound: new BlippAudio("/sounds/VSR2026/baljanblippgodkant.mp3"),
      fontColor: "white",
    }),
    errorScreen: makeErrorScreen({
      backgroundImage: "url(/images/VSR2026/Baljanblipp26-2.png)",
      sound: new BlippAudio("/sounds/VSR2026/baljanblippNekad.mp3"),
      image: null,
      fontColor: "white",
    }),
  },
  {
    name: "wrapped",
    shouldApplyOn: generateDate("2025-12-14", "2025-12-19"),
    mainScreen: makeMainScreen({
      backgroundColor: BaljanColors.DarkBlue,
      title: (
        <>
          <Bokeh count={100} />
          <div
            style={{
              color: "rgba(236, 0, 140, 0.8)",
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            <div
              style={{ transform: "translateY(-50px)", textAlign: "center" }}
            >
              <p
                style={{
                  fontSize: "4em",
                  margin: 0,
                  color: "white",
                  textShadow: "0 0 5px white",
                  marginTop: "2rem",
                }}
              >
                Du har väl inte missat
              </p>
              <h1
                style={{
                  fontSize: "10em",
                  margin: 0,
                  textShadow: "0 0 5px, 0 0 10px",
                }}
              >
                Blippen Wrapped
              </h1>
              <p
                style={{
                  fontSize: "4em",
                  margin: 0,
                  color: "white",
                  textShadow: "0 0 5px white",
                }}
              >
                wrapped.baljan.org
              </p>
            </div>
          </div>
        </>
      ),
      // invertGithub: true,
    }),
    errorScreen: makeErrorScreen(),
    successScreen: makeSuccessScreen(),
  },
  {
    name: "halloween",
    shouldApplyOn: generateDate("2025-10-31"),
    mainScreen: makeMainScreen({
      backgroundColor: "#000",
      title: (show: boolean) => {
        return (
          <div
            style={{
              color: BaljanColors.Black,
              display: "flex",
              alignItems: "center",
              flexDirection: "column",
            }}
          >
            {!show ? (
              <img
                style={{
                  width: "30rem",
                  display: "block",
                  position: "relative",
                  scale: "1.2",
                }}
                src="/images/halloween/doot-still.gif"
                alt=""
              />
            ) : (
              <img
                style={{
                  width: "30rem",
                  display: "block",
                  position: "relative",
                  scale: "1.2",
                }}
                src="/images/halloween/doot.gif"
                alt=""
              />
            )}
          </div>
        );
      },
      invertGithub: true,
    }),
    errorScreen: makeErrorScreen({
      backgroundColor: "transparent",
    }),
    successScreen: makeSuccessScreen({
      backgroundColor: "transparent",
      sound: [new BlippAudio("/sounds/halloween/doot.mp3")],
    }),
  },
  {
    name: "jeblipp",
    shouldApplyOn: generateDate("2025-10-22"),
    mainScreen: makeMainScreen({
      backgroundColor: "#fffbbeff",
      title: (
        <div
          style={{
            color: BaljanColors.Black,
            display: "flex",
            alignItems: "center",
            flexDirection: "column",
          }}
        >
          <div style={{ position: "relative" }}>
            <AnimatePresence>
              <motion.img
                style={{
                  width: "30rem",
                  position: "absolute",
                  left: "0",
                  top: 0,
                  display: "block",
                  scale: "1.2",
                  filter: "blur(6px)",
                }}
                src="/images/jeblipp/rotate.png"
                alt=""
                animate={{ rotate: 360 }}
                transition={{
                  repeat: Infinity,
                  repeatType: "loop",
                  duration: 45,
                  ease: "linear",
                }}
              />
            </AnimatePresence>
            <img
              style={{
                width: "30rem",
                display: "block",
                position: "relative",
                scale: "1.2",
              }}
              src="/images/jeblipp/jens-shadow.png"
              alt=""
            />
            <div style={{ position: "relative", textAlign: "center" }}>
              <h1 style={{ marginBottom: "0", fontSize: "2.5em" }}>
                Idag fyller Jens Elektrik år!
              </h1>
            </div>
          </div>
        </div>
      ),
    }),
    errorScreen: makeErrorScreen(),
    successScreen: makeSuccessScreen(
      {
        sound: [
          new BlippAudio("/sounds/jeblipp/funny-birthday-horn-wav.mp3"),
          new BlippAudio("/sounds/jeblipp/happy_birthday.mp3"),
          new BlippAudio("/sounds/jeblipp/hurray.mp3"),
          new BlippAudio("/sounds/jeblipp/kids.mp3"),
          new BlippAudio("/sounds/jeblipp/lets-celebrate.mp3"),
          new BlippAudio("/sounds/jeblipp/woohoohoo.mp3"),
        ],
      },
      "alternating"
    ),
    snowfall: makeSnowfall({
      content: [
        new BlippImage("/images/jeblipp/confetti01.png"),
        new BlippImage("/images/jeblipp/confetti03.png"),
        new BlippImage("/images/jeblipp/confetti05.png"),
        new BlippImage("/images/jeblipp/confetti07.png"),
        new BlippImage("/images/jeblipp/confetti09.png"),
        new BlippImage("/images/jeblipp/confetti11.png"),
        new BlippImage("/images/jeblipp/confetti13.png"),
        new BlippImage("/images/jeblipp/confetti15.png"),
        new BlippImage("/images/jeblipp/confetti17.png"),
        new BlippImage("/images/jeblipp/confetti02.png"),
        new BlippImage("/images/jeblipp/confetti04.png"),
        new BlippImage("/images/jeblipp/confetti06.png"),
        new BlippImage("/images/jeblipp/confetti08.png"),
        new BlippImage("/images/jeblipp/confetti10.png"),
        new BlippImage("/images/jeblipp/confetti12.png"),
        new BlippImage("/images/jeblipp/confetti14.png"),
        new BlippImage("/images/jeblipp/confetti16.png"),
      ],
      size: 2,
      count: 100,
      randomRotation: true,
    }),
  },
  {
    name: "kaffetsdag",
    shouldApplyOn: generateDate("2025-10-01"),
    mainScreen: makeMainScreen({
      title: (
        <p>
          Kaffets dag,
          <br />
          halva priset!!
        </p>
      ),
      infoText: "Vi rundar ner på Blippen!",
      infoFontColor: "#e6daa6",
      backgroundColor: "#653700",
      titleFontColor: "#e6daa6",
      invertGithub: true,
    }),

    snowfall: makeSnowfall({
      content: [
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/mr-bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
        new BlippImage("/images/kaffetsdag/bean.png"),
      ],
      size: 2.7,
      randomRotation: true,
    }),
    successScreen: makeSuccessScreen(
      {
        image: "☕",
        backgroundColor: "#e6daa6",
        fontColor: "#653700",
        sound: [
          new BlippAudio("/sounds/funny-sounds/funnyturtle.mp3"),
          new BlippAudio("/sounds/kaffetsdag/kaffe1.mp3"),
          new BlippAudio("/sounds/kaffetsdag/kaffe2.mp3"),
          new BlippAudio("/sounds/kaffetsdag/kaffe3.mp3"),
          new BlippAudio("/sounds/kaffetsdag/kaffe4.mp3"),
          new BlippAudio("/sounds/kaffetsdag/kaffe5.mp3"),
          new BlippAudio("/sounds/kaffetsdag/kaffe6.mp3"),
          new BlippAudio("/sounds/kaffetsdag/kaffe7.mp3"),
          new BlippAudio("/sounds/kaffetsdag/kaffe8.mp3"),
          new BlippAudio("/sounds/kaffetsdag/kaffe9.mp3"),
        ],
      },
      "alternating"
    ),
    errorScreen: makeErrorScreen(),
  },
  // ---
  // Ölstopet 2025
  // ---
  {
    name: "ölstopet-2025",
    shouldApplyOn: (date) => {
      return (
        date.getFullYear() == 2025 &&
        date.getMonth() == 4 &&
        date.getDate() == 8
      );
    },
    snowfall: makeSnowfall({
      content: [
        new BlippImage("/images/ölstopet-2025/snowflake1.svg"),
        new BlippImage("/images/ölstopet-2025/snowflake2.svg"),
      ],
      size: 1,
    }),
    mainScreen: makeMainScreen({
      title: "",
      backgroundImage: "url(/images/ölstopet-2025/idle.svg)",
    }),
    errorScreen: makeErrorScreen({
      fontColor: "white",
      backgroundImage: "url(/images/ölstopet-2025/denied.svg)",
      sound: [
        new BlippAudio("/sounds/ölstopet-2025/evil-laugh.mp3"),
        new BlippAudio("/sounds/ölstopet-2025/kids-laugh.mp3"),
      ],
    }),
    successScreen: makeSuccessScreen({
      backgroundImage: "url(/images/ölstopet-2025/success.svg)",
      sound: [
        new BlippAudio("/sounds/ölstopet-2025/galactic-whip.mp3"),
        new BlippAudio("/sounds/ölstopet-2025/punch.mp3"),
        new BlippAudio("/sounds/ölstopet-2025/whip-2.mp3"),
        new BlippAudio("/sounds/ölstopet-2025/whip-crack.mp3"),
        new BlippAudio("/sounds/ölstopet-2025/whip.mp3"),
      ],
    }),
  },

  // ---
  // Ölstopet 2026
  // ---
  {
    name: "olstopet26",
    shouldApplyOn: (date) => {
      return (
        date.getFullYear() == 2026 &&
        date.getMonth() == 4 &&
        date.getDate() == 13
      );
    },
    snowfall: makeSnowfall({
      content: [new BlippImage("/images/ölstopet-2026/Fm-Ölstopet.png")],
      randomRotation: true,
      count: 6,
      size: 2,
    }),
    mainScreen: makeMainScreen({
      title: "",
      backgroundImage: "url(/images/ölstopet-2026/BaljanBakgrund.png)",
    }),
    errorScreen: makeErrorScreen({
      sound: [
        new BlippAudio("/sounds/ölstopet-2025/evil-laugh.mp3"),
        new BlippAudio("/sounds/ölstopet-2025/kids-laugh.mp3"),
      ],
    }),
    successScreen: makeSuccessScreen({
      image: new BlippImage("/images/ölstopet-2026/Baljanbild.png"),
    }),
  },
  // ---
  // Sök Styret HT25
  // ---
  {
    name: "recruiting-ht25",
    shouldApplyOn: (date) => {
      return (
        date.getMonth() === 2 &&
        date.getDate() >= 17 &&
        date.getDate() <= 30 &&
        date.getFullYear() === 2025
      );
    },

    mainScreen: makeMainScreen({
      backgroundImage: "url(/images/styret-ht25/padda.jpg)",
      title: "",
      infoFontColor: BaljanColors.White,
    }),

    successScreen: makeSuccessScreen({
      // backgroundColor: "white",
      sound: [
        new BlippAudio("/sounds/funny-sounds/cykelklocka.wav"),
        new BlippAudio("/sounds/funny-sounds/wow.mp3"),
        new BlippAudio("/sounds/funny-sounds/hurra.mp3"),
        new BlippAudio("/sounds/funny-sounds/giggle.mp3"),
        new BlippAudio("/sounds/funny-sounds/clownhorn.wav"),
        new BlippAudio("/sounds/funny-sounds/clownsqueky.wav"),
        new BlippAudio("/sounds/funny-sounds/kid.wav"),
        new BlippAudio("/sounds/funny-sounds/wopi.mp3"),
      ],

      image: [
        new BlippImage("/images/styret-ht25/affe.png"),
        new BlippImage("/images/styret-ht25/elsa.png"),
        new BlippImage("/images/styret-ht25/hanna.png"),
        new BlippImage("/images/styret-ht25/johan.png"),
        new BlippImage("/images/styret-ht25/maja.png"),
        new BlippImage("/images/styret-ht25/thomas.png"),
        new BlippImage("/images/styret-ht25/angela.png"),
        new BlippImage("/images/styret-ht25/emma.png"),
        new BlippImage("/images/styret-ht25/hedda.png"),
        new BlippImage("/images/styret-ht25/josie.png"),
        new BlippImage("/images/styret-ht25/molly.png"),
        new BlippImage("/images/styret-ht25/viktor.png"),
        new BlippImage("/images/styret-ht25/cajsa.png"),
        new BlippImage("/images/styret-ht25/erica.png"),
        new BlippImage("/images/styret-ht25/henry.png"),
        new BlippImage("/images/styret-ht25/limpan.png"),
        new BlippImage("/images/styret-ht25/öbbe.png"),
        new BlippImage("/images/styret-ht25/elin.png"),
        new BlippImage("/images/styret-ht25/frida.png"),
        new BlippImage("/images/styret-ht25/jens.png"),
        new BlippImage("/images/styret-ht25/lukas.png"),
        new BlippImage("/images/styret-ht25/olle.png"),
      ],
    }),

    errorScreen: makeErrorScreen({}),

    snowfall: makeSnowfall({
      content: [
        new BlippImage("/images/styret-ht25/kleggbert2.svg"),
        "Sök",
        "Baljan",
        "Bajen",
        "Styrelsen",
        new BlippImage("/images/styret-ht25/kleggbert2.svg"),
        "Sök",
        "Blajan",
        "Bajan",
        "Styret",
        new BlippImage("/images/styret-ht25/kleggbert2.svg"),
      ],
      size: 0.8,
    }),
  },

  // ---
  // Punschrullens dag
  // ---
  {
    name: "dammsug",
    shouldApplyOn: (date) => {
      return (
        date.getFullYear() === 2025 &&
        date.getMonth() === 2 &&
        date.getDate() === 7
      );
    },

    successScreen: makeSuccessScreen(
      {
        fontColor: BaljanColors.White,
        image: [new BlippImage("/images/dammsug/punschrulle.png")],
        sound: [
          new BlippAudio("/sounds/dammsug/vacuum.wav"),
          new BlippAudio("/sounds/dammsug/ingen_is.mp3"),
          new BlippAudio("/sounds/dammsug/punschen_kommer.mp3"),
        ],
      },
      "alternating"
    ),

    mainScreen: makeMainScreen({
      title: "Punschrullens Dag",
      backgroundColor: BaljanColors.BrightBlue,
      titleFontColor: BaljanColors.White,
      backgroundImage: "url(/images/dammsug/kleggbert2.svg)",
    }),
    errorScreen: makeErrorScreen({
      backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 1) 0%, ${OtherColors.DarkRed} 50%, rgba(0, 0, 0, 1) 100%)`,
    }),
  },
  //==================
  //  Cafe du Baljan
  //==================
  {
    name: "hardlabor",
    shouldApplyOn: (date) => {
      return (
        date.getFullYear() === 2025 &&
        date.getMonth() === 9 &&
        date.getDate() === 13
      );
    },

    successScreen: makeSuccessScreen(
      {
        fontColor: BaljanColors.White,
        backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 1) 0%, ${BaljanColors.BrightBlue} 150%)`,
        image: [new BlippImage("/images/chokladboll/tray.png")],
        sound: [
          new BlippAudio("/sounds/classy/jetaime.mp3"),
          new BlippAudio("/sounds/classy/oui.mp3"),
          new BlippAudio("/sounds/classy/rat.mp3"),
          new BlippAudio("/sounds/classy/royal_cheese.mp3"),
        ],
      },
      "alternating"
    ),

    mainScreen: makeMainScreen({
      title: "Cafe du Baljan",
      backgroundColor: "#325faa",
      titleFontColor: BaljanColors.White,
      backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 1) 0%, ${BaljanColors.BrightBlue} 50%, rgba(0, 0, 0, 1) 100%)`,
    }),
    errorScreen: makeErrorScreen({
      backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 1) 0%, ${OtherColors.DarkRed} 50%, rgba(0, 0, 0, 1) 100%)`,
    }),
  },

  // ---
  // Donken
  // ---
  {
    name: "donken",
    shouldApplyOn: (date) => {
      return (
        date.getFullYear() == 2025 &&
        date.getMonth() == 1 &&
        date.getDate() === 26 &&
        date.getHours() < 12
      );
    },

    successScreen: makeSuccessScreen({
      fontColor: BaljanColors.White,
      //  backgroundImage: "url(/images/donken/bakgrund.jpg)",
      sound: [new BlippAudio("/sounds/donken/beep.mp3")],
    }),

    mainScreen: makeMainScreen({
      title: "",
      backgroundColor: "#325faa",
      titleFontColor: BaljanColors.White,
      backgroundImage: "url(/images/donken/bakgrund.jpg)",
    }),
    errorScreen: makeErrorScreen({
      backgroundImage: `linear-gradient(0deg, rgba(0, 0, 0, 1) 0%, ${OtherColors.DarkRed} 50%, rgba(0, 0, 0, 1) 100%)`,
    }),
  },

  /**
   * LeMans 2025 - Festmaskineriet
   */

  {
    name: "LeMans2025",
    shouldApplyOn: (date) => {
      return (
        date.getFullYear() === 2025 &&
        date.getMonth() === 8 &&
        date.getDate() === 23
      );
    },
    mainScreen: makeMainScreen({
      title: "",
      backgroundColor: "#212427ff",
      titleFontColor: BaljanColors.White,
      backgroundImage: "url(/images/LeMans25/Bakgrund.png)",
    }),
    successScreen: makeSuccessScreen({
      backgroundColor: "#212427ff",
      fontColor: "#EC648C",
      image: [new BlippImage("images/LeMans25/Baljanbild.png")],
      sound: [
        new BlippAudio("sounds/LeMans25/snyggduär.m4a"),
        new BlippAudio("sounds/LeMans25/taggakaffe.m4a"),
        new BlippAudio("sounds/LeMans25/taggalemans.m4a"),
      ],
    }),
    errorScreen: makeErrorScreen({
      backgroundColor: "#F32900",
      fontColor: "#EC648C",
      sound: new BlippAudio("sounds/LeMans25/Nekad.m4a"),
    }),
    snowfall: makeSnowfall({
      size: 2,
      content: [
        new BlippImage("images/LeMans25/Magnetbaljan2.png"),
        new BlippImage("images/LeMans25/Baljan3fmlogga.png"),
      ],
    }),
  },

  // ---
  // VSR 2024
  // ---
  /* Deleted sounds, can be found in google drive
  {
    name: "VSR2024",
    shouldApplyOn: (date) => {
      return  date.getFullYear() == 2024 &&
              date.getMonth() == 2 &&
              date.getDate() == 2;
    },
    mainScreen: makeMainScreen({
      title: "",
      backgroundColor: "#000000",
      backgroundImage: "url(/images/VSR2024/VSR3.png)",
      infoFontColor: "rgba(240,240,240, 0.7)",
    }),
    successScreen: makeSuccessScreen({
      image: [
        new BlippImage("images/VSR2024/arryn.png"),
        new BlippImage("images/VSR2024/baratheon.png"),
        new BlippImage("images/VSR2024/greyjoy.png"),
        new BlippImage("images/VSR2024/lannister.png"),
        new BlippImage("images/VSR2024/mormont.png"),
        new BlippImage("images/VSR2024/stark.png"),
        new BlippImage("images/VSR2024/targaryen.png")
      ],

      backgroundColor: "#011910",
      fontColor: BaljanColors.White,
      sound: [
        new BlippAudio("/sounds/VSR2024/Hodor.mp3"),
        new BlippAudio("/sounds/VSR2024/Dracarys.mp3"),
        new BlippAudio("/sounds/VSR2024/Fire-cannot-kill-a-dragon.mp3"),
        new BlippAudio("/sounds/VSR2024/Lannister-sends-their-regards.mp3"),
        new BlippAudio("/sounds/VSR2024/The-things-I-do-for-love.mp3"),
        new BlippAudio("/sounds/VSR2024/Wheres-the-god.mp3"),
        new BlippAudio("/sounds/VSR2024/Winter-is-Coming.mp3"),
      ],
    }),
    errorScreen: makeErrorScreen({
      sound: [
        new BlippAudio("/sounds/VSR2024/A-lannister-always-pays-his-debts.mp3")
      ]
    }),

    snowfall: makeSnowfall({
      content: [
        new BlippImage("images/VSR2024/baljanregn-01.png"),
        new BlippImage("images/VSR2024/baljanregn-02.png"),
        new BlippImage("images/VSR2024/baljanregn-03.png"),
        new BlippImage("images/VSR2024/baljanregn-04.png"),
        new BlippImage("images/VSR2024/baljanregn-05.png"),
        new BlippImage("images/VSR2024/baljanregn-06.png"),
      ],
      size: 3,
      reverse: true,
      count: 4,
    }),
  },
  */ ///

  // ---
  // VSR 2025
  // ---

  {
    name: "VSR2025",
    shouldApplyOn: (date) => {
      return (
        date.getFullYear() === 2025 &&
        date.getMonth() === 1 && // February (0-based index, so January = 0, February = 1)
        date.getDate() >= 4 &&
        date.getDate() <= 6
      );
    },

    mainScreen: makeMainScreen({
      title: "",
      backgroundImage: "url(/images/VSR2025/VSR1.png)",
    }),
    successScreen: makeSuccessScreen({
      fontColor: BaljanColors.Black,
      image: new BlippImage("images/VSR2025/Empty.png"), // Used to remove checkmark
      backgroundImage: "url(/images/VSR2025/VSR2.png)",
      sound: new BlippAudio("/sounds/VSR2025/Gryffindor.m4a"),
    }),
    errorScreen: makeErrorScreen({
      image: new BlippImage("images/VSR2025/Empty.png"),
      backgroundImage: "url(/images/VSR2025/VSR3.png)",
      sound: new BlippAudio("/sounds/VSR2025/Slytherin.m4a"),
    }),
  },

  // ---
  // pi
  // ---
  {
    name: "pi",
    shouldApplyOn: (date) => {
      return date.getMonth() === 2 && date.getDate() === 14;
    },

    successScreen: makeSuccessScreen(
      {
        image: [
          "π = 3.1415...",
          "...9265...",
          "...3589...",
          "...7932...",
          "...3846...",
          "...2643...",
          "...3832...",
          "...7950...",
          "...2884...",
          "...1971...",
          "...6939...",
          "...9375...",
          "...1058...",
          "...2097...",
          "...4944...",
          "...5923...",
          "...0781...",
          "...6406...",
        ],
      },
      "alternating"
    ),

    mainScreen: makeMainScreen(),
    errorScreen: makeErrorScreen(),

    snowfall: makeSnowfall({
      content: [new BlippImage("images/bakelser/pie.png")],
      size: 4,
      count: 1,
    }),
  },

  // ---
  // Skifte2024
  // ---
  /*
  {
    name: "Skifte2024",
    shouldApplyOn: (date) => {
      return (
        date.getFullYear() === 2024 &&
        date.getMonth() === 3 &&
        date.getDate() === 29
      );
    },
    mainScreen: makeMainScreen({
      title: "Baljan on Camp",
      backgroundImage: "url(/images/M55/both.png)",
    }),
    successScreen: makeSuccessScreen(
      {
        sound: [
          new BlippAudio("/sounds/kaffetsdag/kaffe2.mp3"),
          new BlippAudio("/sounds/success.wav"),
          new BlippAudio("/sounds/lattol/oppna.m4a"),
          new BlippAudio("/sounds/success.wav"),
        ],
      },
      "alternating"
    ),

    errorScreen: makeErrorScreen(),

    snowfall: makeSnowfall({
      content: [
        new BlippImage("images/M55/1000001181-removebg-preview.png"),
        new BlippImage("images/M55/1000001192-removebg-preview.png"),
      ],
      size: 4,
      count: 10,
      reverse: true,
    }),
  },
  */
  // ---
  // Christmas
  // ---
  {
    name: "christmas",
    shouldApplyOn: (date) => {
      return date.getMonth() === 11; // 11 means december (January is 0)
    },
    mainScreen: makeMainScreen({
      backgroundColor: "#d42426",
      titleFontColor: BaljanColors.White,
      infoFontColor: "rgba(240,240,240, 0.7)",
    }),
    successScreen: makeSuccessScreen({
      image: <FaTree key="dummy" />,
      backgroundColor: "#18802b",
      fontColor: BaljanColors.White,
      sound: [
        new BlippAudio("/sounds/christmas/christmas-success.wav"),
        new BlippAudio("/sounds/christmas/merry-christmas.mp3"),
      ],
    }),
    errorScreen: makeErrorScreen({
      fontColor: BaljanColors.White,
    }),

    snowfall: makeSnowfall({
      content: ["❆", "❅"],
      size: 1,
    }),
  },

  // ---
  // Valentines day
  // ---
  {
    name: "valentine",
    shouldApplyOn: (date) => {
      return date.getMonth() === 1 && date.getDate() === 14;
    },

    mainScreen: makeMainScreen({
      backgroundColor: "#ffc0cb",
      backgroundImage: "url(/images/valentine/baljan2.png)",
      backgroundBlendMode: "soft-light",
    }),
    successScreen: makeSuccessScreen({
      image: "❤️",
      sound: [
        new BlippAudio("/sounds/valentine/lasse1.mp3"),
        new BlippAudio("/sounds/valentine/lasse2.mp3"),
        new BlippAudio("/sounds/valentine/lasse3.mp3"),
        new BlippAudio("/sounds/valentine/emma.mp3"),
        new BlippAudio("/sounds/valentine/henke.mp3"),
        new BlippAudio("/sounds/valentine/freddan.mp3"),
        new BlippAudio("/sounds/valentine/nico.mp3"),
      ],
    }),
    errorScreen: makeErrorScreen({ image: "😒" }),
    snowfall: makeSnowfall({
      content: ["☕", "❤️"],
      reverse: true,
      size: 1,
    }),
  },

  // ---
  // Fettisdagen
  // ---
  {
    name: "semla",
    shouldApplyOn: (date) => {
      const semlaDay = getSemlaDay(date.getFullYear());

      return (
        date.getMonth() === semlaDay.getMonth() &&
        date.getDate() === semlaDay.getDate()
      );
    },
    successScreen: makeSuccessScreen({
      image: new BlippImage("/images/bakelser/semla.png"),
    }),

    mainScreen: makeMainScreen({
      infoFontColor: BaljanColors.White,
      footerFontColor: BaljanColors.White,
      backgroundColor: BaljanColors.DarkBlue,
      backgroundImage: "url(/images/bakelser/semlor.jpg)",
      backgroundBlendMode: "soft-light",
    }),
    errorScreen: makeErrorScreen(),
  },

  // ---
  // Kanelbullens dag
  // ---
  {
    name: "kanelbulle",
    shouldApplyOn: (date) => {
      return date.getMonth() === 9 && date.getDate() === 5;
    },
    successScreen: makeSuccessScreen({
      image: new BlippImage("/images/bakelser/kanelbulle.png"),
      sound: [new BlippAudio("/sounds/Kanelbulle/swedishfika.mp3")],
    }),
    mainScreen: makeMainScreen({
      title: "Baljans balla bullar",
      infoText: "en dag i efterskott",
    }),
    errorScreen: makeErrorScreen(),

    snowfall: makeSnowfall({
      content: [new BlippImage("/images/bakelser/kanelbulle.png")],
      size: 2,
      randomRotation: true,
    }),
  },

  // ---
  // Chokladbollens dag
  // ---
  {
    name: "chokladboll",
    shouldApplyOn: (date) => {
      return (
        date.getMonth() === 4 &&
        date.getDate() === 11 &&
        date.getFullYear() === 2023
      );
    },
    mainScreen: makeMainScreen({
      title: "Chokladbollens dag",
      titleFontColor: BaljanColors.White,
    }),
    successScreen: makeSuccessScreen(
      {
        backgroundImage: `linear-gradient(0deg, rgba(228,124,142,255) 0%, ${BaljanColors.BrightBlue} 150%)`,

        image: [new BlippImage("/images/chokladboll/delicatoboll.png")],
        sound: [
          new BlippAudio("/sounds/chokladbollens dag/first.mp3"),
          new BlippAudio("/sounds/success.wav"),
          new BlippAudio("/sounds/chokladbollens dag/davidtackar.mp3"),
          new BlippAudio("/sounds/success.wav"),
        ],
      },
      "alternating"
    ),
    errorScreen: makeErrorScreen(),
    snowfall: makeSnowfall({
      content: [
        new BlippImage("/images/chokladboll/emilMumsar.png"),
        new BlippImage("/images/chokladboll/gott.png"),
        new BlippImage("/images/chokladboll/pärlboll.png"),
        new BlippImage("/images/chokladboll/juanitaChokladbollStor.png"),
        new BlippImage("/images/chokladboll/gigantiskOliver.png"),
        new BlippImage("/images/chokladboll/styrelseChokladboll.png"),
        new BlippImage("/images/chokladboll/styrelseChokladboll2.png"),
        new BlippImage("/images/chokladboll/delicatoboll.png"),
      ],
      size: 1.0,
    }),
  },

  // ---
  // Recruiting theme
  // ---
  {
    name: "recruiting",
    shouldApplyOn: (date) => {
      return (
        date.getFullYear() === 2026 &&
        date.getMonth() === 3 &&
        date.getDate() >= 1 &&
        date.getDate() <= 3
      );
    },

    mainScreen: makeMainScreen({
      backgroundImage: `linear-gradient(0deg, ${BaljanColors.BrightBlue} 0%, ${BaljanColors.DarkBlue} 100%)`,
      infoFontColor: BaljanColors.White,
    }),

    successScreen: makeSuccessScreen({
      backgroundImage: `linear-gradient(0deg, ${OtherColors.DarkGreen} 0%, ${BaljanColors.BrightBlue} 150%)`,
      sound: [
        new BlippAudio("/sounds/funny-sounds/cykelklocka.wav"),
        new BlippAudio("/sounds/recruiting/alice.m4a"),
        new BlippAudio("/sounds/recruiting/alla.mp3"),
        new BlippAudio("/sounds/recruiting/dante.m4a"),
        new BlippAudio("/sounds/recruiting/filip.mp3"),
        new BlippAudio("/sounds/funny-sounds/wow.mp3"),
        new BlippAudio("/sounds/funny-sounds/hurra.mp3"),
        new BlippAudio("/sounds/funny-sounds/giggle.mp3"),
        new BlippAudio("/sounds/funny-sounds/clownhorn.wav"),
        new BlippAudio("/sounds/funny-sounds/clownsqueky.wav"),
        new BlippAudio("/sounds/funny-sounds/kid.wav"),
        new BlippAudio("/sounds/funny-sounds/wopi.mp3"),
        new BlippAudio("/sounds/baljan35/woohoo.mp3"),
        new BlippAudio("/sounds/recruiting/egghhh.m4a"),
        new BlippAudio("/sounds/recruiting/kenny.m4a"),
      ],

      image: [
        new BlippImage("/images/styret-vt26/jens.png"),
        new BlippImage("/images/styret-vt26/thomas.png"),
        new BlippImage("/images/styret-vt26/leo.png"),
        new BlippImage("/images/styret-vt26/ebba.png"),
        new BlippImage("/images/styret-vt26/maja.png"),
        new BlippImage("/images/styret-vt26/kenny.png"),
        new BlippImage("/images/styret-vt26/erica.png"),
        new BlippImage("/images/styret-vt26/tuva.png"),
        new BlippImage("/images/styret-vt26/cajsa.png"),
        new BlippImage("/images/styret-vt26/elin.png"),
        new BlippImage("/images/styret-vt26/elsa.png"),
        new BlippImage("/images/styret-vt26/angela.png"),
      ],
    }),

    errorScreen: makeErrorScreen(),

    snowfall: makeSnowfall({
      content: ["Sök", "Baljanstyret"],
      size: 0.5,
    }),
  },

  // ---
  // Kaffekröken
  // ---
  /*
  {
    name: "kaffekrok",
    shouldApplyOn: (date) => {
      return (
        date.getMonth() === 10 &&
        date.getDate() === 18 &&
        date.getFullYear() === 2021
      );
    },

    mainScreen: makeMainScreen(),
    successScreen: makeSuccessScreen({
      image: new BlippImage("/images/kaffekrok.png"),
    }),
    errorScreen: makeErrorScreen(),
  },
*/
  // ---
  // Easter
  // ---
  {
    name: "easter",
    shouldApplyOn: (date) => {
      return (
        date.getMonth() === 2 &&
        date.getDate() === 31 &&
        date.getFullYear() === 2026
      );
      //const easterDay = getEaster(date.getFullYear());
      //const weekBfEaster = getEaster(date.getFullYear());
      //weekBfEaster.setDate(weekBfEaster.getDate() - 8);

      //return date < easterDay && date > weekBfEaster;
    },

    mainScreen: makeMainScreen({
      backgroundColor: "#ffc0cb",
      backgroundImage:
        "url(/images/easter/eggs.svg), linear-gradient(-45deg, rgba(249,206,238,1) 0%, rgba(224,205,255,1) 25%, rgba(193,240,251,1) 50%, rgba(220,249,168,1) 75%, rgba(255,235,175,1) 100%)",
    }),
    successScreen: makeSuccessScreen(
      {
        image: [
          new BlippImage("/images/easter/jesus.png"),
          new BlippImage("/images/easter/jesustwo.png"),
          new BlippImage("/images/easter/nico-tema.png"),
          new BlippImage("/images/easter/Fridis-2.png"),
          new BlippImage("/images/easter/bunny.png"),
          new BlippImage("/images/easter/oliverJesus.png"),
          new BlippImage("/images/easter/chicken.png"),
        ],
        sound: [
          new BlippAudio("/sounds/easter/lukas.m4a"),
          new BlippAudio("/sounds/easter/tredjedagen.m4a"),
          new BlippAudio("/sounds/easter/nicokyckling.m4a"),
          new BlippAudio("/sounds/easter/holyMusic.mp3"),
          new BlippAudio("/sounds/easter/Mouth.mp3"),
          new BlippAudio("/sounds/easter/jesusdog.m4a"),
          new BlippAudio("/sounds/easter/noLimit.mp3"),
        ],
        backgroundImage:
          "url(/images/easter/sunshine.png), linear-gradient(-45deg, rgba(249,206,238,1) 0%, rgba(224,205,255,1) 25%, rgba(193,240,251,1) 50%, rgba(220,249,168,1) 75%, rgba(255,235,175,1) 100%)",
        fontColor: BaljanColors.Magenta,
      },
      "alternating"
    ),
    errorScreen: makeErrorScreen({ image: "🍗" }),
    snowfall: makeSnowfall({
      content: [
        "🙏",
        "☕",
        "🐔",
        "🐤",
        "🐣",
        "🍗",
        new BlippImage("/images/easter/must.png"),
      ],
      size: 1,
    }),
  },

  // ---
  // Dumb turtle theme
  // ---
  {
    name: "turtle",
    shouldApplyOn: (date) => {
      return (
        date.getMonth() === 1 &&
        date.getDate() === 4 &&
        date.getFullYear() === 2022
      );
    },

    mainScreen: makeMainScreen(),
    successScreen: makeSuccessScreen({
      image: "🐢",
      sound: new BlippAudio("/sounds/funny-sounds/funnyturtle.mp3"),
    }),
    errorScreen: makeErrorScreen(),
  },
  //---
  // VSR 2023
  //---7
  /* Deleted sounds, can be found in google drive
  {
    name: "VSR2023",
    shouldApplyOn: (date) => {
      return (
        date.getMonth() === 1 &&
        date.getDate() === 3 &&
        date.getFullYear() === 2023
      );
    },

    mainScreen: makeMainScreen({
      title: "",
      titleFontColor: BaljanColors.White,
      backgroundImage:
        "url(/images/VSR2023/heroes/Logga.png), linear-gradient(0deg,rgba(29,61,144,255) 0%, rgba(160,198,221,255) 150%)",
    }),

    successScreen: makeSuccessScreen(
      {
        backgroundImage: `linear-gradient(0deg, ${OtherColors.DarkGreen} 0%, ${BaljanColors.BrightBlue} 150%)`,
        image: [
          new BlippImage("/images/VSR2023/heroes/hero1.png"),
          new BlippImage("/images/VSR2023/heroes/hero2.png"),
          new BlippImage("/images/VSR2023/heroes/hero3.png"),
          new BlippImage("/images/VSR2023/heroes/hero4.png"),
          new BlippImage("/images/VSR2023/heroes/hero5.png"),
          new BlippImage("/images/VSR2023/heroes/hero6.png"),
          new BlippImage("/images/VSR2023/heroes/hero7.png"),
          new BlippImage("/images/VSR2023/heroes/hero8.png"),
          new BlippImage("/images/VSR2023/heroes/hero9.png"),
          new BlippImage("/images/VSR2023/heroes/hero10.png"),
          new BlippImage("/images/VSR2023/heroes/hero11.png"),
          new BlippImage("/images/VSR2023/heroes/hero12.png"),
        ],
        sound: [
          new BlippAudio("/sounds/VSR2023/pow.mp3"),
          new BlippAudio("/sounds/VSR2023/trans.mp3"),
          new BlippAudio("/sounds/VSR2023/slap.mp3"),
          new BlippAudio("/sounds/VSR2023/bonk.mp3"),
        ],
      },
      "alternating"
    ),
    errorScreen: makeErrorScreen({
      sound: [
        new BlippAudio("/sounds/VSR2023/evil1.mp3"),
        new BlippAudio("/sounds/VSR2023/evil2.mp3"),
      ],
    }),
    snowfall: makeSnowfall({
      content: [
        new BlippImage("/images/VSR2023/pow/boom.png"),
        new BlippImage("/images/VSR2023/pow/boom1.png"),
        new BlippImage("/images/VSR2023/pow/kapow.png"),
        new BlippImage("/images/VSR2023/pow/poof.png"),
        new BlippImage("/images/VSR2023/pow/pow1.png"),
        new BlippImage("/images/VSR2023/pow/pow2.png"),
        new BlippImage("/images/VSR2023/pow/wow.png"),
        new BlippImage("/images/VSR2023/pow/zap.png"),
      ],
      size: 2,
      randomHue: true,
    }),
  },
*/
  // ---
  // UK 2026
  // ---
  {
    name: "UK2026",
    shouldApplyOn: (date) => {
      return (
        date.getFullYear() === 2026 &&
        date.getMonth() === 4 &&
        [11, 12, 15].includes(date.getDate())
      );
    },
    mainScreen: makeMainScreen({
      title: (
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            height: "100%",
          }}
        >
          <img
            src="/images/UK/26logga.webp"
            alt="UK 2026"
            style={{
              maxWidth: "60%",
              maxHeight: "60%",
              objectFit: "contain",
            }}
          />
        </div>
      ),
      titleFontColor: BaljanColors.White,
      backgroundImage:
        "linear-gradient(0deg, rgba(247,224,107,255) 0%, rgba(186,213,235,255) 90%, rgba(100,160,220,255) 100%)",
    }),

    successScreen: makeSuccessScreen({
      backgroundImage:
        "linear-gradient(0deg, rgba(247,224,107,255) 0%, rgba(186,213,235,255) 90%, rgba(100,160,220,255) 100%)",
    }),
    errorScreen: makeErrorScreen(),

    snowfall: makeSnowfall({
      content: [new BlippImage("/images/UK/26sol.png")],
      size: 2.5,
    }),
  },
  // ---
  // Lättöl theme
  // ---
  {
    name: "lattol",
    shouldApplyOn: () => false,

    mainScreen: makeMainScreen({
      title: "Blippa Lättöl 1kr!",
    }),
    successScreen: makeSuccessScreen({
      image: new BlippImage("/images/lattol.png"),
      sound: [new BlippAudio("/sounds/lattol/oppna.m4a")],
      // sound: new BlippAudio("/sounds/funnyturtle.m"),
    }),
    errorScreen: makeErrorScreen(),
  },

  // kafferepet theme
  // ---

  {
    name: "kafferepet",
    shouldApplyOn: (date) => {
      return (
        date.getMonth() === 8 &&
        date.getDate() === 19 &&
        date.getFullYear() === 2025
      );
    },

    mainScreen: makeMainScreen({
      title: "",
      titleFontColor: BaljanColors.DarkBlue,
      backgroundImage:
        "url(/images/kafferepet/main25.png), linear-gradient(-45deg, rgba(67, 160, 71), rgb(255, 234, 0), rgba(255, 182, 193), rgba(134,207,240)",
    }),
    successScreen: makeSuccessScreen({
      backgroundImage: `linear-gradient(0deg, rgba(224,76,52,255) 0%, rgba(232,124,180,255) 40%)`,
      image: [new BlippImage("/images/kafferepet/Logga.png")],
      sound: [new BlippAudio("/sounds/kafferepet/main.m4a")],
    }),
    errorScreen: makeErrorScreen({}),
    snowfall: makeSnowfall({
      size: 1.5,
      content: [new BlippImage("/images/kafferepet/silverdisco.png")],
    }),
  },

  // ---
  // Dumb coffee theme
  // ---
  {
    name: "coffe",
    shouldApplyOn: (date) => {
      return (
        date.getMonth() === 8 &&
        date.getDate() === 29 &&
        date.getFullYear() === 2023
      );
    },

    mainScreen: makeMainScreen({
      title: "Kaffets dag, halvet priset!!",
    }),
    successScreen: makeSuccessScreen({
      image: "☕",
      sound: [
        new BlippAudio("/sounds/funny-sounds/funnyturtle.mp3"),
        new BlippAudio("/sounds/kaffetsdag/kaffe1.mp3"),
        new BlippAudio("/sounds/kaffetsdag/kaffe2.mp3"),
        new BlippAudio("/sounds/kaffetsdag/kaffe3.mp3"),
        new BlippAudio("/sounds/kaffetsdag/kaffe4.mp3"),
        new BlippAudio("/sounds/kaffetsdag/kaffe5.mp3"),
        new BlippAudio("/sounds/kaffetsdag/kaffe6.mp3"),
        new BlippAudio("/sounds/kaffetsdag/kaffe7.mp3"),
      ],
    }),
    errorScreen: makeErrorScreen(),
  },

  {
    name: "player",
    shouldApplyOn: (date) => {
      return (
        date.getFullYear() == 2023 &&
        date.getMonth() === 10 &&
        date.getDate() > 23 &&
        date.getDate() < 28
      );
    },
    successScreen: makeSuccessScreen({}),

    mainScreen: makeMainScreen({
      title: " ",
      backgroundImage: "url(/images/player.png",
      backgroundColor: "#00000",
    }),
    errorScreen: makeErrorScreen(),
  },

  {
    name: "orange",
    shouldApplyOn: (date) => {
      return (
        date.getFullYear() == 2025 &&
        date.getMonth() === 10 &&
        date.getDate() === 25
      );
    },
    mainScreen: makeMainScreen({
      backgroundColor: "#F08000",
      titleFontColor: BaljanColors.DarkBlue,
    }),
    successScreen: makeSuccessScreen(),
    errorScreen: makeErrorScreen(),
  },

  // ---
  // Default theme
  // ---
  // Should always be last to not override other themes
  // ---
  {
    name: "default",
    shouldApplyOn: () => true,
    mainScreen: makeMainScreen(),
    successScreen: makeSuccessScreen(),
    errorScreen: makeErrorScreen(),
  },
];

export const themeNames = themes.map((theme) => theme.name);

const NOTHING_SCHEDULED: ThemeSchedule = { schedule: [], themes: [] };

const findTheme = (name: string | undefined, uploaded: Theme[]) =>
  name
    ? themes.concat(uploaded).find((theme) => theme.name === name)
    : undefined;

export const defaultTheme = themes[themes.length - 1];

// The theme for a given day: what is scheduled on /admin, then the dates above.
// The schedule is sorted by the backend, so the first entry that matches wins.
// Entries for themes this version does not have are skipped.
export function themeOn(
  date: Date,
  { schedule, themes: uploaded } = NOTHING_SCHEDULED
): { theme: Theme; scheduled: boolean } {
  const day = toDayString(date);
  for (const entry of schedule) {
    const theme = findTheme(entry.theme, uploaded);
    if (theme && entry.start <= day && day <= entry.end)
      return { theme, scheduled: true };
  }
  return {
    theme: themes.find((theme) => theme.shouldApplyOn(date)) ?? defaultTheme,
    scheduled: false,
  };
}

export function selectTheme(
  override?: string,
  scheduled: ThemeSchedule = NOTHING_SCHEDULED
): Theme {
  return (
    findTheme(override, scheduled.themes) ??
    themeOn(new Date(), scheduled).theme
  );
}
