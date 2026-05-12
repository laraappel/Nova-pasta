import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import { ROUTES } from "./constants/routes.js";
import Login from "./pages/Login/Login.jsx";
import PaginaInicial from "./pages/PaginaInicial/PaginaInicial.jsx";
import CadastroAnimal from "./pages/CadastroAnimal/CadastroAnimal.jsx";
import CadastrarLotes from "./pages/CadastroLotes/CadastrarLotes.jsx";
import Vacinacao from "./pages/Vacinacao/Vacinacao.jsx";
import ChatEmpresas from "./pages/ChatEmpresas/ChatEmpresas.jsx";
import ConsultarDados from "./pages/ConsultarDados/ConsultarDados.jsx";
import Notificacao from "./pages/Notificacao/Notificacao.jsx";
import Perfil from "./pages/Perfil/Perfil.jsx";
import CadastroProdutor from "./pages/CadastroProdutor/CadastroProdutor.jsx";
import CadastroEmpresa from "./pages/CadastroEmpresa/CadastroEmpresa.jsx";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to={ROUTES.LOGIN} replace />} />
      <Route path={ROUTES.LOGIN} element={<Login />} />
      <Route path={ROUTES.HOME} element={<PaginaInicial />} />
      <Route path={ROUTES.CADASTRO_ANIMAL} element={<CadastroAnimal />} />
      <Route path={ROUTES.CADASTRO_LOTES} element={<CadastrarLotes />} />
      <Route path={ROUTES.VACINACAO} element={<Vacinacao />} />
      <Route path={ROUTES.CONSULTAR} element={<ConsultarDados />} />
      <Route path={ROUTES.NOTIFICACAO} element={<Notificacao />} />
      <Route path={ROUTES.CHAT} element={<ChatEmpresas />} />
      <Route path={ROUTES.PERFIL} element={<Perfil />} />
      <Route path={ROUTES.CADASTRO_PRODUTOR} element={<CadastroProdutor />} />
      <Route path={ROUTES.CADASTRO_EMPRESA} element={<CadastroEmpresa />} />
      <Route path="*" element={<Navigate to={ROUTES.LOGIN} replace />} />
    </Routes>
  );
}
