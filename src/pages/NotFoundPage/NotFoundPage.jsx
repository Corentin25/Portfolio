import { Link, useLocation } from "react-router-dom";

export const NotFoundPage = () => {
  const { pathname } = useLocation();

  return (
    <div className="container">
      <title>Page introuvable — Corentin Busi</title>
      <meta name="robots" content="noindex" />
      <h1>Page introuvable</h1>
      <p>Aucune page à l'adresse {pathname}</p>
      <Link to="/">Retour à l'accueil</Link>
    </div>
  );
};
