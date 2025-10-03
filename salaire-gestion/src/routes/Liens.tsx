import { HashRouter, Route, Routes, Navigate } from "react-router-dom";
import Layout from "../components/Layout/Layout";
import NoPage from "../components/NoPage/NoPage";
import Ajout from "../components/Ajout/Ajout";
import Listage from "../components/Listage/Listage";
import Bilan from "../components/Bilan/Bilan";

export default function Liens() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/ajout" replace />} />
          <Route path="ajout" element={<Ajout />} />
          <Route path="listage" element={<Listage />} />
          <Route path="bilan" element={<Bilan />} />
          <Route path="*" element={<NoPage />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}