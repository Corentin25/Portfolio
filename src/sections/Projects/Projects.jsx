import { ProjectCard } from "../../components/ui/ProjectCard/ProjectCard";
import { SectionHeading } from "../../components/ui/SectionHeading/SectionHeading";
import data from "../../data/portfolioData.json";
import styles from "./Projects.module.css";

// Largeur de chaque carte (sur 6 colonnes) selon le nombre de cartes
const LAYOUTS = {
  1: [6],
  2: [3, 3],
  3: [6, 3, 3],
  4: [4, 2, 3, 3],
};

export const Projects = () => {
  const projects = data.projects;
  const spans = LAYOUTS[projects.length] ?? [];

  return (
    <section id="projets" className={`container ${styles.projects}`}>
      <div className={`reveal ${styles.header}`}>
        <SectionHeading label="01 — Réalisations">
          Projets sélectionnés
        </SectionHeading>
      </div>

      <ul className={styles.grid}>
        {projects.map((project, index) => (
          <li
            key={project.id}
            className={`reveal ${styles.item}`}
            style={{ "--span": spans[index] ?? 3 }}
          >
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </section>
  );
};
