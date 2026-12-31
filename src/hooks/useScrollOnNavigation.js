import { useEffect, useRef } from "react";
import { useLocation, useNavigationType } from "react-router-dom";

export const useScrollOnNavigation = (mainRef) => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const previousPathname = useRef(null);

  useEffect(() => {
    const isFirstPage = previousPathname.current === null;
    const isNewPage = previousPathname.current !== pathname;
    previousPathname.current = pathname;

    // Au changement de page, le focus repart du contenu et non du lien cliqué
    if (isNewPage && !isFirstPage) {
      mainRef.current?.focus({ preventScroll: true });
    }

    if (hash) {
      // Saut immédiat en arrivant sur une page, défilement fluide (CSS) ensuite
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: isNewPage ? "instant" : "auto" });
    } else if (navigationType !== "POP") {
      // POP = Précédent / Suivant : le navigateur restaure lui-même la position
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash, key, navigationType, mainRef]);
};
