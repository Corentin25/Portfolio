import { BrowserRouter, Routes, Route } from "react-router-dom";

import { Layout } from "./components/layout/Layout/Layout";
import { HomePage } from "./pages/HomePage/HomePage";
import { ProjectPage } from "./pages/ProjectPage/ProjectPage";
import { LegalPage } from "./pages/LegalPage/LegalPage";
import { NotFoundPage } from "./pages/NotFoundPage/NotFoundPage";

export const App = () => {
  return (
    <BrowserRouter basename="/Portfolio/">
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projets/:id" element={<ProjectPage />} />
          <Route path="/mentions-legales" element={<LegalPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};
