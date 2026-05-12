import { useMemo, useState } from "react";
import BottomNav from "../../components/BottomNav.jsx";
import "./ConsultarDados.css";

const DATA = [
  { id: 1, tipo: "animal", titulo: "BR-001234", sub: "Nelore · 24 meses · Lote A" },
  { id: 2, tipo: "lote", titulo: "Lote A — Suínos", sub: "120 animais · 89% vacinados" },
  { id: 3, tipo: "vacina", titulo: "Febre Aftosa", sub: "Última dose: 10/01/2026 · Próxima em 180 dias" },
  { id: 4, tipo: "animal", titulo: "BR-009900", sub: "Landrace · 8 meses" },
];

const CHIPS = [
  { id: "todos", label: "Todos" },
  { id: "animal", label: "Animais" },
  { id: "lote", label: "Lotes" },
  { id: "vacina", label: "Vacinas" },
];

function IconSearch() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}

export default function ConsultarDados() {
  const [q, setQ] = useState("");
  const [chip, setChip] = useState("todos");

  const resultados = useMemo(() => {
    const t = q.trim().toLowerCase();
    return DATA.filter((row) => {
      if (chip !== "todos" && row.tipo !== chip) return false;
      if (!t) return true;
      return row.titulo.toLowerCase().includes(t) || row.sub.toLowerCase().includes(t);
    });
  }, [q, chip]);

  return (
    <div className="busca-page">
      <header className="busca-head">
        <h1 className="busca-head__title">Buscar</h1>
        <div className="busca-bar">
          <IconSearch />
          <input
            type="search"
            placeholder="Buscar animais, lotes ou vacinas..."
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label="Buscar"
          />
        </div>
      </header>

      <div className="busca-body">
        <div className="busca-chips">
          {CHIPS.map((c) => (
            <button key={c.id} type="button" className={`busca-chip${chip === c.id ? " active" : ""}`} onClick={() => setChip(c.id)}>
              {c.label}
            </button>
          ))}
        </div>

        {resultados.length === 0 ? (
          <p className="busca-empty">Nenhum resultado encontrado.</p>
        ) : (
          resultados.map((r) => (
            <article key={r.id} className="busca-result">
              <h3>{r.titulo}</h3>
              <p>{r.sub}</p>
            </article>
          ))
        )}
      </div>

      <BottomNav />
    </div>
  );
}
