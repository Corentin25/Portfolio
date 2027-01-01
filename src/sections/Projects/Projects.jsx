import { useState } from "react";
import { Chip } from "../../components/ui/Chip/Chip";
import { ProjectCard } from "../../components/ui/ProjectCard/ProjectCard";
import { SectionHeading } from "../../components/ui/SectionHeading/SectionHeading";
import data from "../../data/portfolioData.json";
import styles from "./Projects.module.css";

const FILTERS = [
  { id: "all", label: "Tous" },
  { id: "react", label: "React" },
  { id: "wordpress", label: "WordPress" },
];

// Largeur de chaque carte (sur 6 colonnes) selon le nombre de cartes
const LAYOUTS = {
  1: [6],
  2: [3, 3],
  3: [6, 3, 3],
  4: [4, 2, 3, 3],
};

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = data.projects.filter(
    (project) => activeFilter === "all" || project.category === activeFilter,
  );
  const spans = LAYOUTS[projects.length] ?? [];

  return (
    <section id="projets" className={`container ${styles.projects}`}>
      <div className={`reveal ${styles.header}`}>
        <SectionHeading label="01 — Réalisations">
          Projets sélectionnés
        </SectionHeading>

        <div
          className={styles.filters}
          role="group"
          aria-label="Filtrer les projets"
        >
          {FILTERS.map(({ id, label }) => (
            <Chip
              key={id}
              isActive={activeFilter === id}
              onClick={() => setActiveFilter(id)}
            >
              {label}
            </Chip>
          ))}
        </div>
      </div>

      <p className="visually-hidden" role="status">
        {projects.length} {projects.length > 1 ? "projets affichés" : "projet affiché"}
      </p>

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
