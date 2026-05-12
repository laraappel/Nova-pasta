import { useMemo, useState } from "react";
import BottomNav from "../../components/BottomNav.jsx";
import "./Notificacao.css";

const SEED = [
  {
    id: 1,
    title: "Vacina Próxima",
    desc: "Febre Aftosa para BR-001234 vence em 5 dias",
    date: "19/03/2026",
    urgent: true,
    read: false,
    tone: "#ef4444",
  },
  {
    id: 2,
    title: "Vacina Próxima",
    desc: "Brucelose — reforço programado para o Lote B",
    date: "18/03/2026",
    urgent: false,
    read: false,
    tone: "#9333ea",
  },
  {
    id: 3,
    title: "Animal Doente",
    desc: "BR-008821 apresentou sintomas leves — verificar",
    date: "17/03/2026",
    urgent: true,
    read: false,
    tone: "#f97316",
  },
  {
    id: 4,
    title: "Lote Cadastrado",
    desc: "Lote C — Janeiro 2026 foi salvo com sucesso",
    date: "15/03/2026",
    urgent: false,
    read: true,
    tone: "#2563eb",
  },
  {
    id: 5,
    title: "Vacina Aplicada",
    desc: "Registro de Clostridioses concluído",
    date: "10/03/2026",
    urgent: false,
    read: true,
    tone: "#9333ea",
  },
];

function BellIcon({ color }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2">
      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

export default function Notificacao() {
  const [items, setItems] = useState(SEED);
  const [filtro, setFiltro] = useState("todas");

  const novas = useMemo(() => items.filter((i) => !i.read).length, [items]);

  const visiveis = useMemo(() => {
    if (filtro === "nao-lidas") return items.filter((i) => !i.read);
    return items;
  }, [items, filtro]);

  const marcarTodas = () => {
    setItems((xs) => xs.map((x) => ({ ...x, read: true })));
  };

  return (
    <div className="notif-page">
      <header className="notif-head">
        <div className="notif-head__row">
          <h1 className="notif-head__title">Notificações</h1>
          <span className="notif-head__badge">{novas} novas</span>
        </div>
        <div className="notif-pills" role="tablist">
          <button type="button" className={`notif-pill${filtro === "todas" ? " active" : ""}`} onClick={() => setFiltro("todas")}>
            Todas
          </button>
          <button type="button" className={`notif-pill${filtro === "nao-lidas" ? " active" : ""}`} onClick={() => setFiltro("nao-lidas")}>
            Não lidas
          </button>
        </div>
      </header>

      <button type="button" className="notif-mark" onClick={marcarTodas}>
        ✓ Marcar todas como lidas
      </button>

      <div className="notif-list">
        {visiveis.map((n) => (
          <article key={n.id} className={`notif-card${n.read ? "" : " unread"}`}>
            <div className="notif-card__icon" style={{ background: `${n.tone}18` }}>
              <BellIcon color={n.tone} />
            </div>
            <div className="notif-card__body">
              <div className="notif-card__top">
                <h2 className="notif-card__title">{n.title}</h2>
                {n.urgent && <span className="notif-urgent">Urgente</span>}
              </div>
              <p className="notif-card__desc">{n.desc}</p>
              <div className="notif-card__foot">
                <span>{n.date}</span>
                {!n.read && <span className="notif-dot" aria-label="Não lida" />}
              </div>
            </div>
          </article>
        ))}
      </div>

      <BottomNav />
    </div>
  );
}
