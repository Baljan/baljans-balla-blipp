import { motion } from "framer-motion";
import { Rank } from "../utils/types";
import styles from "./RankPanel.module.css";

// Ties share a place, so catching up is enough to climb.
function challenge({ position, count, behind, ahead, tied }: Rank): string {
  if (behind === 1) return `Bara 1 blipp bakom ${place(position - 1)}!`;
  if (behind !== null && behind <= 3)
    return `Bara ${behind} blipp bakom ${place(position - 1)}!`;
  if (behind !== null)
    return `${behind} blipp upp till ${place(position - 1)}. Jaga!`;
  if (tied) return "Delad ledning! Ett blipp till avgör.";
  if (ahead === null)
    return count === 1 ? "Först ut idag!" : "Du är ensam i toppen!";
  if (ahead === 1) return "Du leder med bara 1 blipp. Se upp!";
  return `Du leder med ${ahead} blipp. Ingen rör dig!`;
}

const place = (position: number) =>
  position === 1 ? "ledaren" : `plats ${position}`;

export default function RankPanel({ rank }: { rank: Rank }) {
  const close = rank.behind === null || rank.behind === 1;
  return (
    <motion.div
      key="rank"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ scale: 0, opacity: 0 }}
      transition={{ delay: 0.5, type: "spring", stiffness: 400, damping: 16 }}
      className={styles.panel}
    >
      <div className={styles.position} data-close={close}>
        #{rank.position}
      </div>
      <div>
        <div className={styles.challenge}>{challenge(rank)}</div>
        <div className={styles.details}>
          {rank.group === "staff" ? "Personalens topplista" : "Topplistan"} idag
          · {rank.count} blipp
        </div>
      </div>
    </motion.div>
  );
}
