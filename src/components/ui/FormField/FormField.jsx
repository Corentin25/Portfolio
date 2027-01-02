import styles from "./FormField.module.css";

export const FormField = ({ name, label, error, multiline, ...props }) => {
  const Control = multiline ? "textarea" : "input";
  const errorId = `${name}-error`;

  return (
    <div className={styles.field}>
      <label htmlFor={name} className={styles.label}>
        {label}
      </label>
      <Control
        id={name}
        name={name}
        className={styles.control}
        required
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        {...props}
      />
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  );
};
