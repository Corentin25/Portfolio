import { useState } from "react";
import { Icon } from "../../components/ui/Icon/Icon";
import { SectionHeading } from "../../components/ui/SectionHeading/SectionHeading";
import data from "../../data/portfolioData.json";
import styles from "./Testimonials.module.css";

const testimonials = data.allReferences;
const count = testimonials.length;

const formatNumber = (number) => String(number).padStart(2, "0");

export const Testimonials = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  // Le modulo permet de boucler : après le dernier avis, on revient au premier
  const showPrevious = () =>
    setActiveIndex((index) => (index - 1 + count) % count);
  const showNext = () => setActiveIndex((index) => (index + 1) % count);

  return (
    <section
      id="avis"
      className={styles.testimonials}
      aria-label="Recommandations"
      aria-roledescription="carrousel"
    >
      <div className={`container ${styles.inner}`}>
        <div className={styles.header}>
          <SectionHeading label="03 — Ils me recommandent">
            Ce qu'on dit de moi
          </SectionHeading>

          <div className={styles.controls}>
            <p className={styles.counter}>
              {formatNumber(activeIndex + 1)} / {formatNumber(count)}
            </p>
            <button
              type="button"
              className={styles.arrow}
              aria-label="Recommandation précédente"
              onClick={showPrevious}
            >
              <Icon name="arrowLeft" size={20} />
            </button>
            <button
              type="button"
              className={`${styles.arrow} ${styles.arrowFilled}`}
              aria-label="Recommandation suivante"
              onClick={showNext}
            >
              <Icon name="arrowRight" size={20} />
            </button>
          </div>
        </div>

        <div className={styles.content}>
          <svg
            className={styles.quoteMark}
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M4 18v-5.5C4 8.4 6.3 6 10 5.5v2.6C8 8.6 7 10 7 12h3v6H4zm10 0v-5.5c0-4.1 2.3-6.5 6-7v2.6c-2 .5-3 1.9-3 3.9h3v6h-6z" />
          </svg>

          <div className={styles.slides} aria-live="polite">
            {testimonials.map(({ id, reference, name, organization }, index) => (
              <figure
                key={id}
                className={`${styles.slide} ${index === activeIndex ? styles.slideActive : ""}`}
              >
                <blockquote className={styles.quote}>{reference}</blockquote>
                <figcaption className={styles.author}>
                  <span className={styles.initial} aria-hidden="true">
                    {name.charAt(0)}
                  </span>
                  <span>
                    <strong className={styles.name}>{name}</strong>
                    <span className={styles.organization}>{organization}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className={styles.indicators}>
            {testimonials.map(({ id }, index) => (
              <button
                key={id}
                type="button"
                className={styles.indicator}
                aria-label={`Voir la recommandation ${index + 1}`}
                aria-current={index === activeIndex ? "true" : undefined}
                onClick={() => setActiveIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
