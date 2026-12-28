import { AnimatePresence, motion } from "framer-motion";
import React, { useEffect, useState } from "react";
import BlippImage from "../utils/blippImage";
import { BlippStatus } from "../utils/types";
import RankPanel from "./RankPanel";
import styles from "./StatusScreen.module.css";

type Props = {
  blippStatus: BlippStatus;
  onAnimationComplete: () => void;
  // Preview-only: keep the screen up indefinitely (no auto-hide, no sound)
  // so the theme editor can tweak it live without re-triggering a blipp.
  hold?: boolean;
};

export default function StatusScreen({
  blippStatus,
  onAnimationComplete,
  hold = false,
}: Props) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (blippStatus.show) {
      setShow(true);
      if (hold) return;

      blippStatus.theme.sound?.play();
      const timer = setTimeout(() => {
        setShow(false);
      }, blippStatus.duration);
      return () => clearTimeout(timer);
    }
  }, [blippStatus, hold]);

  return (
    <AnimatePresence onExitComplete={onAnimationComplete} exitBeforeEnter>
      {show && blippStatus.show ? (
        <motion.div
          key="screen"
          initial={{
            transformPerspective: "400px",
            rotateX: "40deg",
            translateY: "120%",
            scale: 0,
          }}
          animate={{
            transformPerspective: "400px",
            rotateX: "0deg",
            translateY: "0%",
            scale: 1,
          }}
          exit={{
            transformPerspective: "400px",
            rotateX: "40deg",
            translateY: "120%",
            scale: 0,
          }}
          transition={{ type: "tween", delayChildren: 0.5 }}
          className={styles.statusScreen}
          style={{
            backgroundColor: blippStatus.theme.backgroundColor,
            backgroundImage: blippStatus.theme.backgroundImage,
            backgroundBlendMode: blippStatus.theme.backgroundBlendMode,
            backgroundSize: blippStatus.theme.backgroundSize,
            color: blippStatus.theme.fontColor,
          }}
        >
          <motion.div
            key="icon"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ delay: 0.2 }}
            className={styles.icon}
            data-ranked={!!blippStatus.rank}
          >
            {blippStatus.theme.image instanceof BlippImage
              ? blippStatus.theme.image.getReactNode()
              : blippStatus.theme.image}
          </motion.div>
          <motion.div
            key="message"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ delay: 0.4 }}
            className={styles.message}
          >
            {blippStatus.message}
          </motion.div>
          {blippStatus.rank && <RankPanel rank={blippStatus.rank} />}
          {blippStatus.help_text && (
            <motion.div
              key="help_text"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ delay: 0.4 }}
              className={styles.help_text}
            >
              {blippStatus.help_text}
            </motion.div>
          )}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
