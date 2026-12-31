import { Link } from "react-router-dom";
import data from "../../data/portfolioData.json";

export function HomePage() {
  return (
    <>
      <title>Corentin Busi | Développeur Web Front-End</title>
      <h1>Corentin Busi</h1>
      <p>Refonte du portfolio en cours.</p>
      <ul>
        {data.projects.map((project) => (
          <li key={project.id}>
            <Link to={`/projets/${project.id}`}>{project.title}</Link>
          </li>
        ))}
      </ul>
      <Link to="/mentions-legales">Mentions légales</Link>
    </>
  );
}
