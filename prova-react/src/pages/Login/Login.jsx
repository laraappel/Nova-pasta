import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes.js";
import "./Login.css";

function IconHome({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 22V12h6v10" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");

  const handleEntrar = (e) => {
    e.preventDefault();
    if (!email.trim() || !senha.trim()) {
      setErro("Preencha email e senha.");
      return;
    }
    setErro("");
    navigate(ROUTES.HOME);
  };

  return (
    <div className="login-page">
      <div className="login-page__logo" aria-hidden>
        <IconHome />
      </div>
      <h1 className="login-page__brand">AgroManager</h1>
      <p className="login-page__tagline">Gestão Rural Simplificada</p>

      <form onSubmit={handleEntrar} noValidate>
        <div className="login-field">
          <label htmlFor="login-email">Email ou Usuário</label>
          <input
            id="login-email"
            type="text"
            autoComplete="username"
            placeholder="Digite seu email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="login-field">
          <label htmlFor="login-senha">Senha</label>
          <input
            id="login-senha"
            type="password"
            autoComplete="current-password"
            placeholder="Digite sua senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
          />
        </div>
        <button type="button" className="login-forgot" onClick={() => setErro("Fluxo de recuperação em breve.")}>
          Esqueci minha senha
        </button>
        <button type="submit" className="login-btn-primary">
          Entrar
        </button>
        {erro && <p className="login-error">{erro}</p>}
      </form>

      <p className="login-divider-text">Não tem conta?</p>
      <Link className="login-btn-outline" to={ROUTES.CADASTRO_PRODUTOR}>
        Cadastro de Produtor
      </Link>
      <Link className="login-btn-outline" to={ROUTES.CADASTRO_EMPRESA}>
        Cadastro de Empresa/Cooperativa
      </Link>
    </div>
  );
}
