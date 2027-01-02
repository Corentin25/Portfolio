import { Button } from "../../components/ui/Button/Button";
import { Icon } from "../../components/ui/Icon/Icon";
import { SectionHeading } from "../../components/ui/SectionHeading/SectionHeading";
import { ShareButton } from "../../components/ui/ShareButton/ShareButton";
import { ContactForm } from "./ContactForm";
import styles from "./Contact.module.css";

export const Contact = () => {
  return (
    <section id="contact" className={`container ${styles.contact}`}>
      <div className={`reveal ${styles.intro}`}>
        <SectionHeading label="04 — Contact">
          Un projet ? <br />
          <span className={styles.accent}>Parlons-en.</span>
        </SectionHeading>

        <p className={styles.text}>
          Je souhaite rejoindre une équipe à taille humaine en tant que
          développeur junior. Une question, une opportunité ? Écrivez-moi.
        </p>

        <div className={styles.links}>
          <Button
            href="https://www.linkedin.com/in/corentin-busi/"
            variant="ghost"
            size="small"
          >
            LinkedIn
            <Icon name="arrowUpRight" size={15} />
          </Button>
          <Button
            href="https://github.com/Corentin25"
            variant="ghost"
            size="small"
          >
            GitHub
            <Icon name="arrowUpRight" size={15} />
          </Button>
          <ShareButton />
        </div>
      </div>

      <ContactForm />
    </section>
  );
};
