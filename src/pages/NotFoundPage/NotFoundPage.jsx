import { Link, useLocation } from "react-router-dom";

export function NotFoundPage() {
  const { pathname } = useLocation();

  return (
    <>
      <title>Page introuvable — Corentin Busi</title>
      <meta name="robots" content="noindex" />
      <h1>Page introuvable</h1>
      <p>Aucune page à l'adresse {pathname}</p>
      <Link to="/">Retour à l'accueil</Link>
    </>
  );
}
