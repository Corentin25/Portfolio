import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <p>© {year} Corentin Busi — Intégrateur web à Bourg-en-Bresse</p>
      <Link to="/mentions-legales" className={styles.link}>
        Mentions légales
      </Link>
    </footer>
  );
};
