import styles from "./SectionHeading.module.css";

export const SectionHeading = ({ label, children }) => {
  return (
    <div className={styles.heading}>
      <p className={styles.label}>{label}</p>
      <h2>{children}</h2>
    </div>
  );
};
