import { Link, useParams } from "react-router-dom";
import data from "../../data/portfolioData.json";
import { NotFoundPage } from "../NotFoundPage/NotFoundPage";

export const ProjectPage = () => {
  const { id } = useParams();
  const project = data.projects.find((item) => item.id === id);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <div className="container">
      <title>{`${project.title} — Corentin Busi`}</title>
      <h1>{project.title}</h1>
      <Link to="/">Retour à l'accueil</Link>
    </div>
  );
};
