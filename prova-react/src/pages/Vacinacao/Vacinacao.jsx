import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BottomNav from "../../components/BottomNav.jsx";
import { ROUTES } from "../../constants/routes.js";
import "./Vacinacao.css";

function IconBack() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
      <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IconSyringe() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
      <path d="m18 2 4 4M17 7l3-3M19 9 8 20l-4 1 1-4L16 5M9 11l6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const ANIMAIS = ["Selecione o animal ou lote", "Lote A — Suínos", "BR-001234", "BR-009900"];
const VACINAS = ["Selecione a vacina", "Febre Aftosa", "Brucelose", "Raiva", "Clostridioses"];

export default function Vacinacao() {
  const navigate = useNavigate();
  const [tab, setTab] = useState("registrar");
  const [animal, setAnimal] = useState(ANIMAIS[0]);
  const [vacina, setVacina] = useState(VACINAS[0]);
  const [dataApp, setDataApp] = useState("");
  const [proxDose, setProxDose] = useState("");
  const [obs, setObs] = useState("");
  const [historico, setHistorico] = useState([
    { id: 1, titulo: "Febre Aftosa", sub: "Lote A — 12/03/2026", obs: "Próxima dose em 180 dias." },
  ]);
  const [msg, setMsg] = useState("");

  const registrar = (e) => {
    e.preventDefault();
    if (animal === ANIMAIS[0] || vacina === VACINAS[0] || !dataApp.trim()) {
      setMsg("Preencha animal/lote, tipo de vacina e data de aplicação.");
      window.setTimeout(() => setMsg(""), 3000);
      return;
    }
    setHistorico((h) => [
      { id: Date.now(), titulo: vacina, sub: `${animal} — ${dataApp}`, obs: obs || "—" },
      ...h,
    ]);
    setMsg("Vacina registrada!");
    setAnimal(ANIMAIS[0]);
    setVacina(VACINAS[0]);
    setDataApp("");
    setProxDose("");
    setObs("");
    window.setTimeout(() => setMsg(""), 2500);
  };

  return (
    <div className="vac-page">
      <header className="vac-header">
        <div className="vac-header__top">
          <button type="button" className="vac-header__back" aria-label="Voltar" onClick={() => navigate(ROUTES.HOME)}>
            <IconBack />
          </button>
          <h1 className="vac-header__title">Vacinação</h1>
        </div>
        <div className="vac-tabs" role="tablist">
          <button type="button" role="tab" className={`vac-tab${tab === "registrar" ? " active" : ""}`} onClick={() => setTab("registrar")}>
            Registrar
          </button>
          <button type="button" role="tab" className={`vac-tab${tab === "historico" ? " active" : ""}`} onClick={() => setTab("historico")}>
            Histórico
          </button>
        </div>
      </header>

      <div className="vac-body">
        {tab === "registrar" && (
          <form onSubmit={registrar}>
            <div className="vac-field">
              <label>
                Animal/Lote <span className="req">*</span>
              </label>
              <select className="vac-select" value={animal} onChange={(e) => setAnimal(e.target.value)}>
                {ANIMAIS.map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
            </div>
            <div className="vac-field">
              <label>
                Tipo de Vacina <span className="req">*</span>
              </label>
              <select className="vac-select" value={vacina} onChange={(e) => setVacina(e.target.value)}>
                {VACINAS.map((v) => (
                  <option key={v} value={v}>
                    {v}
                  </option>
                ))}
              </select>
            </div>
            <div className="vac-field">
              <label>
                Data de Aplicação <span className="req">*</span>
              </label>
              <input className="vac-input" type="date" value={dataApp} onChange={(e) => setDataApp(e.target.value)} />
            </div>
            <div className="vac-field">
              <label>Próxima Dose</label>
              <input className="vac-input" type="date" value={proxDose} onChange={(e) => setProxDose(e.target.value)} />
            </div>
            <div className="vac-field">
              <label>Observações</label>
              <textarea className="vac-textarea" placeholder="Informações adicionais sobre a vacinação..." value={obs} onChange={(e) => setObs(e.target.value)} />
            </div>
            {msg && (
              <p style={{ color: msg.includes("Preencha") ? "#b91c1c" : "#166534", fontWeight: 800, fontSize: 13 }}>{msg}</p>
            )}
            <button type="submit" className="vac-submit">
              <IconSyringe />
              Registrar Vacina
            </button>
          </form>
        )}

        {tab === "historico" && (
          <div className="vac-history">
            {historico.length === 0 ? (
              <p className="vac-empty">Nenhum registro ainda.</p>
            ) : (
              historico.map((h) => (
                <article key={h.id} className="vac-history-card">
                  <h3>{h.titulo}</h3>
                  <p>{h.sub}</p>
                  <p style={{ marginTop: 6 }}>{h.obs}</p>
                </article>
              ))
            )}
          </div>
        )}
      </div>

      <BottomNav />
    </div>
  );
}
