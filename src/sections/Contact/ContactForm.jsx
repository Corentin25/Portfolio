import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../components/ui/Button/Button";
import { FormField } from "../../components/ui/FormField/FormField";
import { Icon } from "../../components/ui/Icon/Icon";
import styles from "./ContactForm.module.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Chaque fonction renvoie un message d'erreur, ou une chaîne vide si tout va bien
const VALIDATORS = {
  userName: (value) => (value.trim() ? "" : "Indiquez votre nom."),
  userEmail: (value) => {
    if (!value.trim()) return "Indiquez votre adresse courriel.";
    return EMAIL_PATTERN.test(value.trim())
      ? ""
      : "Cette adresse semble incomplète. Exemple : jean@exemple.com";
  },
  userMessage: (value) => (value.trim() ? "" : "Écrivez votre message."),
  rgpdConsent: (value) =>
    value ? "" : "Cochez cette case pour envoyer votre message.",
};

export const ContactForm = () => {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    const newErrors = {};
    for (const name in VALIDATORS) {
      newErrors[name] = VALIDATORS[name](formData.get(name) ?? "");
    }
    setErrors(newErrors);

    const firstInvalid = Object.keys(newErrors).find((name) => newErrors[name]);
    if (firstInvalid) {
      setStatus("");
      form.elements[firstInvalid].focus();
      return;
    }

    // TODO : relier l'envoi du message
    setStatus(
      "L'envoi n'est pas encore disponible. En attendant, contactez-moi sur LinkedIn.",
    );
  };

  // Un champ en erreur est revérifié pendant la correction
  const handleChange = ({ target }) => {
    const { name, type, checked, value } = target;
    if (!errors[name]) return;

    const newValue = type === "checkbox" ? checked : value;
    setErrors({ ...errors, [name]: VALIDATORS[name](newValue) });
  };

  return (
    <form
      className={`reveal ${styles.form}`}
      aria-label="Formulaire de contact"
      noValidate
      onSubmit={handleSubmit}
      onChange={handleChange}
    >
      <p className={styles.hint}>Tous les champs sont obligatoires.</p>

      <FormField
        name="userName"
        label="Nom et prénom / Raison sociale"
        placeholder="Jean Tremblay"
        autoComplete="name"
        error={errors.userName}
      />
      <FormField
        name="userEmail"
        label="Adresse courriel"
        type="email"
        placeholder="jean@exemple.com"
        autoComplete="email"
        error={errors.userEmail}
      />
      <FormField
        name="userMessage"
        label="Message"
        multiline
        rows="5"
        placeholder="Parlez-moi de votre projet…"
        error={errors.userMessage}
      />

      <div className={styles.consent}>
        <input
          type="checkbox"
          id="rgpdConsent"
          name="rgpdConsent"
          className={styles.checkbox}
          required
          aria-invalid={Boolean(errors.rgpdConsent)}
          aria-describedby={errors.rgpdConsent ? "rgpdConsent-error" : undefined}
        />
        <div>
          <label htmlFor="rgpdConsent">
            Je consens à ce que mes données soient traitées conformément à la
            politique de confidentialité du site.
          </label>
          {errors.rgpdConsent && (
            <p id="rgpdConsent-error" className={styles.error}>
              {errors.rgpdConsent}
            </p>
          )}
          <Link
            to="/mentions-legales"
            target="_blank"
            className={styles.privacyLink}
          >
            Lire la politique de confidentialité
            <span className="visually-hidden"> (nouvel onglet)</span>
          </Link>
        </div>
      </div>

      <Button type="submit">
        Envoyer le message
        <Icon name="send" />
      </Button>

      <p role="status" className={styles.status}>
        {status}
      </p>
    </form>
  );
};
