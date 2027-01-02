import { Icon } from "../../components/ui/Icon/Icon";
import { SectionHeading } from "../../components/ui/SectionHeading/SectionHeading";
import data from "../../data/portfolioData.json";
import styles from "./About.module.css";

export const About = () => {
  const { approach, diploma, timeline, strengths } = data.about;

  return (
    <section id="parcours" className={`container ${styles.about}`}>
      <div className={styles.grid}>
        <div className={`reveal ${styles.intro}`}>
          <SectionHeading label="02 — Qui suis-je ?">
            Du design <br />
            au code, sans <br />
            perdre l'œil.
          </SectionHeading>

          <p className={styles.approach}>{approach}</p>

          <div className={styles.diploma}>
            <span className={styles.diplomaIcon}>
              <Icon name="diploma" size={24} />
            </span>
            <p>
              <strong className={styles.diplomaTitle}>{diploma.title}</strong>
              <span className={styles.diplomaDetails}>{diploma.details}</span>
            </p>
          </div>
        </div>

        <ol className={styles.timeline}>
          {timeline.map(({ step, title, text }, index) => (
            <li key={step} className={`reveal ${styles.step}`}>
              <span
                className={`${styles.dot} ${index === timeline.length - 1 ? "pulse" : ""}`}
                aria-hidden="true"
              />
              <p className={styles.stepLabel}>{step}</p>
              <h3 className={styles.stepTitle}>{title}</h3>
              <p className={styles.stepText}>{text}</p>
            </li>
          ))}
        </ol>
      </div>

      <ul className={styles.strengths}>
        {strengths.map(({ icon, title, text }) => (
          <li key={title} className={`reveal ${styles.strength}`}>
            <Icon name={icon} size={28} className={styles.strengthIcon} />
            <h3 className={styles.strengthTitle}>{title}</h3>
            <p className={styles.strengthText}>{text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
};
