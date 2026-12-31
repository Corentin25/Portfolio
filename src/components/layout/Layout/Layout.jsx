import { useRef } from "react";
import { Outlet } from "react-router-dom";

import { useScrollOnNavigation } from "../../../hooks/useScrollOnNavigation";
import { Footer } from "../Footer/Footer";
import { Header } from "../Header/Header";
import { SkipLink } from "../SkipLink/SkipLink";
import styles from "./Layout.module.css";

export const Layout = () => {
  const mainRef = useRef(null);
  useScrollOnNavigation(mainRef);

  return (
    <>
      <SkipLink />
      <Header />
      <main id="contenu" ref={mainRef} tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
};
