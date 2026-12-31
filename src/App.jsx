import { BrowserRouter, Routes, Route } from "react-router-dom";

import { HomePage } from "./pages/HomePage/HomePage";
import { ProjectPage } from "./pages/ProjectPage/ProjectPage";
import { LegalPage } from "./pages/LegalPage/LegalPage";
import { NotFoundPage } from "./pages/NotFoundPage/NotFoundPage";

export function App() {
  return (
    <BrowserRouter basename="/Portfolio">
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projets/:id" element={<ProjectPage />} />
          <Route path="/mentions-legales" element={<LegalPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
