import { Route, Routes } from "react-router";
import { Layout } from "./components/layout/Layout";
import { Home } from "./pages/Home";
import { ProjectDetail } from "./pages/ProjectDetail";
import { NotFound } from "./pages/NotFound";

/** Español en "/" e inglés en "/en/" (ver lib/i18n.ts). */
export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="proyectos/:slug" element={<ProjectDetail />} />
        <Route path="en" element={<Home />} />
        <Route path="en/projects/:slug" element={<ProjectDetail />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
