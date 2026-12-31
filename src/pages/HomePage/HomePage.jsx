import { Link } from "react-router-dom";
import data from "../../data/portfolioData.json";

export const HomePage = () => {
  return (
    <div className="container">
      <title>Corentin Busi | Développeur Web Front-End</title>
      <h1>Corentin Busi</h1>
      <p>Refonte du portfolio en cours.</p>
      <ul id="projets">
        {data.projects.map((project) => (
          <li key={project.id}>
            <Link to={`/projets/${project.id}`}>{project.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
