import { Link } from "react-router-dom";
import { Icon } from "../Icon/Icon";
import styles from "./ProjectCard.module.css";

export const ProjectCard = ({ project }) => {
  const { id, title, kind, shortDesc, tags, cardIllustration } = project;

  return (
    <article className={styles.card}>
      <div className={styles.illustration}>
        <img
          src={`${import.meta.env.BASE_URL}${cardIllustration}`}
          alt=""
          width="800"
          height="340"
          loading="lazy"
        />
      </div>

      <div className={styles.content}>
        <div className={styles.header}>
          <div className={styles.titles}>
            <h3 className={styles.title}>
              <Link to={`/projets/${id}`} className={styles.link}>
                {title}
              </Link>
            </h3>
            <p className={styles.kind}>{kind}</p>
          </div>

          <span className={styles.arrow}>
            <Icon name="arrowUpRight" />
          </span>
        </div>

        <p className={styles.description}>{shortDesc}</p>

        <ul className={styles.tags} aria-label="Technologies">
          {tags.map((tag) => (
            <li key={tag} className={styles.tag}>
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
};
