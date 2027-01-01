import { Icon } from "../../components/ui/Icon/Icon";
import data from "../../data/portfolioData.json";
import styles from "./SkillsMarquee.module.css";

const SkillList = (props) => (
  <ul className={styles.list} {...props}>
    {data.skills.map((skill) => (
      <li key={skill} className={styles.item}>
        {skill}
        <Icon name="star" className={styles.star} />
      </li>
    ))}
  </ul>
);

export const SkillsMarquee = () => {
  return (
    <section className={styles.marquee} aria-label="Compétences">
      <div className={styles.track}>
        <SkillList />
        {/* Copie décorative pour la boucle */}
        <SkillList aria-hidden="true" />
      </div>
    </section>
  );
};
