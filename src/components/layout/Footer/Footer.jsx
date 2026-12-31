import { Link } from "react-router-dom";
import { Icon } from "../../ui/Icon/Icon";
import styles from "./Footer.module.css";

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.content}`}>
        <p>© {year} Corentin Busi — Intégrateur web à Bourg-en-Bresse</p>

        <div className={styles.links}>
          <Link to="/mentions-legales" className={styles.link}>
            Mentions légales
          </Link>
          <a href="#contenu" className={styles.link}>
            Haut de page
            <Icon name="arrowUp" size={14} className={styles.arrow} />
          </a>
        </div>
      </div>
    </footer>
  );
};
