import { Link } from "react-router-dom";
import data from "../../data/portfolioData.json";
import { Hero } from "../../sections/Hero/Hero";
import { SkillsMarquee } from "../../sections/SkillsMarquee/SkillsMarquee";

export const HomePage = () => {
  return (
    <>
      <title>Corentin Busi | Développeur Web Front-End</title>
      <Hero />
      <SkillsMarquee />
      <section id="projets" className="container">
        <h2>Projets</h2>
        <ul>
          {data.projects.map((project) => (
            <li key={project.id}>
              <Link to={`/projets/${project.id}`}>{project.title}</Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
};
