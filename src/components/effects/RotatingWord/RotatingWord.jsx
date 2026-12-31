import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../../../hooks/usePrefersReducedMotion";
import styles from "./RotatingWord.module.css";

export const RotatingWord = ({ words, delay = 2200 }) => {
  const [index, setIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  // Position de la copie du premier mot, placée en bas de la pile
  const copyIndex = words.length;

  useEffect(() => {
    if (prefersReducedMotion) return;

    const intervalId = setInterval(() => {
      setIndex((current) => (current % copyIndex) + 1);
    }, delay);

    return () => clearInterval(intervalId);
  }, [copyIndex, delay, prefersReducedMotion]);

  // La copie est affichée : retour invisible sur le vrai premier mot
  const handleTransitionEnd = () => {
    if (index === copyIndex) {
      setIndex(0);
    }
  };

  return (
    <span className={styles.window} aria-hidden="true">
      <span
        className={`${styles.stack} ${index === 0 ? styles.instant : ""}`}
        style={{ "--index": index }}
        onTransitionEnd={handleTransitionEnd}
      >
        {[...words, words[0]].map((word, position) => (
          <span key={position} className={styles.word}>
            {word}
          </span>
        ))}
      </span>
    </span>
  );
};
