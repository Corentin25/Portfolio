import { useEffect, useState } from "react";
import { usePrefersReducedMotion } from "../../../hooks/usePrefersReducedMotion";
import styles from "./TypedTitle.module.css";

const INTRO = "Intégrateur Web";
const NAME = "Corentin Busi.";

const typeText = (text, delay) =>
  [...text].map((_, index) => ({ text: text.slice(0, index + 1), delay }));

const eraseText = (text, delay) => typeText(text.slice(0, -1), delay).reverse();

// Chaque étape affiche un texte, puis attend « delay » millisecondes
const STEPS = [
  { text: "", delay: 500 },
  ...typeText(INTRO, 90),
  { text: INTRO, delay: 1400 },
  ...eraseText(INTRO, 45),
  { text: "", delay: 400 },
  ...typeText(NAME, 100),
  { text: NAME, delay: 900 },
];

export const TypedTitle = () => {
  const [stepIndex, setStepIndex] = useState(0);
  const prefersReducedMotion = usePrefersReducedMotion();

  const isFinished = prefersReducedMotion || stepIndex >= STEPS.length;
  const text = isFinished ? NAME : STEPS[stepIndex].text;

  useEffect(() => {
    if (isFinished) return;

    const timeoutId = setTimeout(() => {
      setStepIndex(stepIndex + 1);
    }, STEPS[stepIndex].delay);

    return () => clearTimeout(timeoutId);
  }, [stepIndex, isFinished]);

  // L'espace sépare les deux lignes du titre
  const [firstLine, secondLine] = text.split(" ");
  const isOnSecondLine = secondLine !== undefined;
  const cursor = !isFinished && <span className={styles.cursor} />;

  return (
    <h1>
      <span className="visually-hidden">Corentin Busi</span>

      <span aria-hidden="true">
        <span className={styles.line}>
          {firstLine}
          {!isOnSecondLine && cursor}
        </span>
        <span className={styles.line}>
          {secondLine?.replace(".", "")}
          {secondLine?.endsWith(".") && <span className={styles.dot}>.</span>}
          {isOnSecondLine && cursor}
        </span>
      </span>
    </h1>
  );
};
