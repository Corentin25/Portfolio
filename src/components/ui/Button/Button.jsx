import { Link } from "react-router-dom";
import styles from "./Button.module.css";

export const Button = ({
  to,
  href,
  variant = "accent",
  size = "large",
  className = "",
  children,
  ...props
}) => {
  const classNames = `${styles.button} ${styles[variant]} ${styles[size]} ${className}`;

  // Page ou ancre du site
  if (to) {
    return (
      <Link to={to} className={classNames} {...props}>
        {children}
      </Link>
    );
  }

  // Site externe
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classNames}
        {...props}
      >
        {children}
        <span className="visually-hidden"> (nouvel onglet)</span>
      </a>
    );
  }

  return (
    <button type="button" className={classNames} {...props}>
      {children}
    </button>
  );
};
