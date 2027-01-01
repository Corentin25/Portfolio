import { Laptop3D } from "../../components/effects/Laptop3D/Laptop3D";
import { RotatingWord } from "../../components/effects/RotatingWord/RotatingWord";
import { TypedTitle } from "../../components/effects/TypedTitle/TypedTitle";
import { Button } from "../../components/ui/Button/Button";
import { Icon } from "../../components/ui/Icon/Icon";
import styles from "./Hero.module.css";

const QUALITIES = ["fluides.", "modernes.", "accessibles.", "performantes."];

export const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <p className={`fade-up ${styles.label}`}>
            <span className={styles.accent} aria-hidden="true">
              {"// "}
            </span>
            Intégrateur web & développeur front-end — Bourg-en-Bresse, Ain
          </p>

          <TypedTitle />

          <p className={`fade-up ${styles.lead}`}>
            <span className="visually-hidden">
              Je code des interfaces fluides, modernes, accessibles et
              performantes.
            </span>
            <span aria-hidden="true">
              Je code des interfaces <RotatingWord words={QUALITIES} />
            </span>
          </p>

          <p className={`fade-up ${styles.text}`}>
            Ancien chargé de projet web et graphiste, j'allie aujourd'hui la
            rigueur du code à ma passion du design — avec React, JavaScript et
            WordPress.
          </p>

          <div className={`fade-up ${styles.actions}`}>
            <Button to="/#projets">
              Explorer mes projets
              <Icon name="arrowDown" />
            </Button>
            <Button href="https://github.com/Corentin25" variant="ghost">
              Mon GitHub
              <Icon name="arrowUpRight" size={16} />
            </Button>
          </div>
        </div>

        <div className={`fade-up ${styles.visual}`}>
          <Laptop3D screenText="</>" />
        </div>
      </div>
    </section>
  );
};
