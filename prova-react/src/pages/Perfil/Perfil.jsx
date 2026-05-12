import { useNavigate } from "react-router-dom";
import BottomNav from "../../components/BottomNav.jsx";
import { ROUTES } from "../../constants/routes.js";
import "./Perfil.css";

function IconUser() {
  return (
    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function RowIcon({ children }) {
  return <div className="perfil-row__icon">{children}</div>;
}

export default function Perfil() {
  const navigate = useNavigate();

  return (
    <div className="perfil-app">
      <header className="perfil-hero">
        <div className="perfil-avatar" aria-hidden>
          <IconUser />
        </div>
        <h1 className="perfil-name">João Silva</h1>
        <p className="perfil-email">joao.silva@email.com</p>
      </header>

      <div className="perfil-badge-row">
        <span>Tipo de Conta:</span>
        <span className="perfil-badge">Produtor Rural</span>
      </div>

      <section className="perfil-card" aria-labelledby="info-pessoal">
        <h2 id="info-pessoal" className="perfil-card__title">
          Informações Pessoais
        </h2>
        <div className="perfil-row">
          <RowIcon>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <path d="m22 6-10 7L2 6" />
            </svg>
          </RowIcon>
          <div className="perfil-row__text">
            <strong>Email</strong>
            <small>joao.silva@email.com</small>
          </div>
        </div>
        <div className="perfil-row">
          <RowIcon>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 10.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </RowIcon>
          <div className="perfil-row__text">
            <strong>Telefone</strong>
            <small>(11) 98765-4321</small>
          </div>
        </div>
        <div className="perfil-row">
          <RowIcon>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
          </RowIcon>
          <div className="perfil-row__text">
            <strong>Localização</strong>
            <small>São Paulo, SP</small>
          </div>
        </div>
        <div className="perfil-row">
          <RowIcon>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </RowIcon>
          <div className="perfil-row__text">
            <strong>CPF/CNPJ</strong>
            <small>***.***.***-**</small>
          </div>
        </div>
      </section>

      <section className="perfil-card">
        <button type="button" className="perfil-row" style={{ width: "100%", border: "none", cursor: "pointer", background: "transparent" }}>
          <RowIcon>
            <IconUser />
          </RowIcon>
          <div className="perfil-row__text">
            <strong>Editar Perfil</strong>
            <small>Atualize seus dados</small>
          </div>
          <span className="perfil-row__chev">›</span>
        </button>
        <button type="button" className="perfil-row" style={{ width: "100%", border: "none", cursor: "pointer", background: "transparent" }}>
          <RowIcon>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <path d="m22 6-10 7L2 6" />
            </svg>
          </RowIcon>
          <div className="perfil-row__text">
            <strong>Notificações por Email</strong>
            <small>Preferências de alerta</small>
          </div>
          <span className="perfil-row__chev">›</span>
        </button>
        <button type="button" className="perfil-row" style={{ width: "100%", border: "none", cursor: "pointer", background: "transparent" }}>
          <RowIcon>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 10.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </RowIcon>
          <div className="perfil-row__text">
            <strong>Alterar Telefone</strong>
            <small>Segurança da conta</small>
          </div>
          <span className="perfil-row__chev">›</span>
        </button>
      </section>

      <h2 className="perfil-card__title" style={{ padding: "8px 18px 0" }}>
        Estatísticas
      </h2>
      <div className="perfil-stats">
        <div className="perfil-stat perfil-stat--a">
          <div className="perfil-stat__label">Animais</div>
          <div className="perfil-stat__value">245</div>
        </div>
        <div className="perfil-stat perfil-stat--b">
          <div className="perfil-stat__label">Lotes</div>
          <div className="perfil-stat__value">12</div>
        </div>
        <div className="perfil-stat perfil-stat--c">
          <div className="perfil-stat__label">Vacinas</div>
          <div className="perfil-stat__value">156</div>
        </div>
      </div>

      <button type="button" className="perfil-logout" onClick={() => navigate(ROUTES.LOGIN)}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
        Sair da Conta
      </button>

      <footer className="perfil-foot">
        AgroManager v1.0.0
        <br />
        © 2026 Todos os direitos reservados
      </footer>

      <BottomNav />
    </div>
  );
}
