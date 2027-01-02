import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../ui/Button/Button";
import styles from "./Header.module.css";

const NAV_LINKS = [
  { to: "/#projets", label: "Projets" },
  { to: "/#parcours", label: "Parcours" },
  { to: "/#avis", label: "Recommandations" },
  { to: "/#contact", label: "Contact" },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  const closeMenu = () => setIsMenuOpen(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    // Clic ou focus en dehors du header
    const handleOutside = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handleOutside);
    document.addEventListener("focusin", handleOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handleOutside);
      document.removeEventListener("focusin", handleOutside);
    };
  }, [isMenuOpen]);

  return (
    <header ref={headerRef} className={styles.header}>
      <Link to="/" className={styles.logo} onClick={closeMenu}>
        <span className={styles.logoMark} aria-hidden="true">
          CB
        </span>
        <span className={styles.logoName}>
          Corentin Busi<span className="visually-hidden"> — Accueil</span>
        </span>
      </Link>

      <nav className={styles.nav} aria-label="Navigation principale">
        <button
          ref={menuButtonRef}
          type="button"
          className={styles.menuButton}
          aria-expanded={isMenuOpen}
          aria-controls="menu-principal"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className="visually-hidden">Menu</span>
          <span className={styles.menuIcon} aria-hidden="true" />
        </button>

        <ul
          id="menu-principal"
          className={`${styles.links} ${isMenuOpen ? styles.linksOpen : ""}`}
        >
          {NAV_LINKS.map(({ to, label }) => (
            <li key={to}>
              <Link to={to} className={styles.link} onClick={closeMenu}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <Button
        to="/#contact"
        size="small"
        className={styles.cta}
        onClick={closeMenu}
      >
        <span className={`pulse ${styles.dot}`} aria-hidden="true" />
        Disponible
      </Button>
    </header>
  );
};
