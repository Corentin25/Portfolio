import styles from "./Chip.module.css";

export const Chip = ({ isActive, onClick, children }) => {
  return (
    <button
      type="button"
      className={styles.chip}
      aria-pressed={isActive}
      onClick={onClick}
    >
      {children}
    </button>
  );
};
