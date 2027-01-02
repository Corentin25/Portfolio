import { useState } from "react";
import { Button } from "../Button/Button";
import { Icon } from "../Icon/Icon";
import styles from "./ShareButton.module.css";

export const ShareButton = () => {
  const [message, setMessage] = useState("");

  const handleShare = async () => {
    const url = new URL(import.meta.env.BASE_URL, window.location.origin).href;
    setMessage("");

    if (navigator.share) {
      try {
        await navigator.share({ title: "Portfolio de Corentin Busi", url });
        return;
      } catch (error) {
        // Fenêtre de partage fermée par l'utilisateur : rien à signaler
        if (error.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setMessage("Lien copié dans le presse-papiers.");
    } catch {
      setMessage("La copie a échoué. Copiez l'adresse depuis votre navigateur.");
    }
  };

  return (
    <>
      <Button variant="ghost" size="small" onClick={handleShare}>
        <Icon name="share" size={16} />
        <span>
          Partager<span className="visually-hidden"> le site</span>
        </span>
      </Button>
      <p role="status" className={styles.status}>
        {message}
      </p>
    </>
  );
};
