import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "../../constants/routes.js";
import "./CadastroAnimal.css";

const RACAS = [
  "Selecione a raça",
  "Landrace",
  "Large White",
  "Duroc",
  "Nelore",
  "Angus",
  "Holandês",
  "Saanen",
];

function IconBack() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
      <path d="M19 12H5M12 19l-7-7 7-7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function CadastroAnimal() {
  const navigate = useNavigate();
  const toastT = useRef(null);
  const [tipo, setTipo] = useState("Suíno");
  const [ident, setIdent] = useState("");
  const [raca, setRaca] = useState(RACAS[0]);
  const [idade, setIdade] = useState("");
  const [peso, setPeso] = useState("");
  const [historico, setHistorico] = useState("");
  const [toast, setToast] = useState(null);

  const showToast = (msg, err) => {
    if (toastT.current) window.clearTimeout(toastT.current);
    setToast({ msg, err });
    toastT.current = window.setTimeout(() => setToast(null), 2800);
  };

  const validate = () => {
    if (!ident.trim()) return "Informe a identificação.";
    if (!raca || raca === RACAS[0]) return "Selecione a raça.";
    return null;
  };

  const handleSalvar = () => {
    const e = validate();
    if (e) {
      showToast(e, true);
      return;
    }
    showToast("Animal cadastrado com sucesso!", false);
    setIdent("");
    setRaca(RACAS[0]);
    setIdade("");
    setPeso("");
    setHistorico("");
  };

  return (
    <div className="agro-form-page">
      <header className="agro-form-page__header">
        <button
          type="button"
          className="agro-form-page__back"
          aria-label="Voltar"
          onClick={() => navigate(ROUTES.HOME)}
        >
          <IconBack />
        </button>
        <h1 className="agro-form-page__title">Cadastrar Animal</h1>
      </header>

      <div className="agro-form-page__body">
        <div className="scan-row">
          <button type="button" className="scan-btn" onClick={() => showToast("Leitor de QR em breve.", false)}>
            QR Code
          </button>
          <button type="button" className="scan-btn" onClick={() => showToast("Câmera em breve.", false)}>
            Código
          </button>
        </div>

        <div className="field-block">
          <label>
            Tipo de Animal <span className="req">*</span>
          </label>
          <div className="tipo-stack" style={{ marginTop: 8 }}>
            {["Suíno", "Vaca", "Boi"].map((t) => (
              <button
                key={t}
                type="button"
                className={`tipo-opt ${tipo === t ? "active" : ""}`}
                onClick={() => setTipo(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="field-block">
          <label htmlFor="ident">
            Identificação <span className="req">*</span>
          </label>
          <input
            id="ident"
            className="agro-input"
            placeholder="Ex: BR-001234"
            value={ident}
            onChange={(e) => setIdent(e.target.value)}
          />
        </div>

        <div className="field-block">
          <label htmlFor="raca">
            Raça <span className="req">*</span>
          </label>
          <select id="raca" className="agro-select" value={raca} onChange={(e) => setRaca(e.target.value)}>
            {RACAS.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <div className="row-2">
          <div className="field-block">
            <label htmlFor="idade">Idade (meses)</label>
            <input
              id="idade"
              className="agro-input"
              placeholder="Ex: 12"
              inputMode="numeric"
              value={idade}
              onChange={(e) => setIdade(e.target.value)}
            />
          </div>
          <div className="field-block">
            <label htmlFor="peso">Peso (kg)</label>
            <input
              id="peso"
              className="agro-input"
              placeholder="Ex: 450"
              inputMode="decimal"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
            />
          </div>
        </div>

        <div className="field-block">
          <label htmlFor="hist">Histórico de Saúde</label>
          <textarea
            id="hist"
            className="agro-textarea"
            placeholder="Observações sobre a saúde do animal..."
            value={historico}
            onChange={(e) => setHistorico(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn-outline-gray" onClick={() => navigate(ROUTES.HOME)}>
            Cancelar
          </button>
          <button type="button" className="btn-green" onClick={handleSalvar}>
            Salvar
          </button>
        </div>
      </div>

      {toast && (
        <div className={`toast-mini${toast.err ? " err" : ""}`} role="status">
          {toast.msg}
        </div>
      )}
    </div>
  );
}
