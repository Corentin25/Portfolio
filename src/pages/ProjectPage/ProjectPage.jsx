import { Link, useParams } from "react-router-dom";
import data from "../../data/portfolioData.json";
import { NotFoundPage } from "../NotFoundPage/NotFoundPage";

export function ProjectPage() {
  const { id } = useParams();
  const project = data.projects.find((item) => item.id === id);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <>
      <title>{`${project.title} — Corentin Busi`}</title>
      <h1>{project.title}</h1>
      <Link to="/">Retour à l'accueil</Link>
    </>
  );
}
