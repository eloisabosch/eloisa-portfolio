"use client";
import { useRef, useState } from "react";
import { Img, useMobile } from "./media";

// Planta navegable: puntos numerados sobre la planta. Clic (o Enter) abre la tarjeta de la estación.
// En celular, debajo de la planta las tarjetas pasan a un carrusel que se desliza.
export default function Plan({ block, t, ui }) {
  const [cur, setCur] = useState(0);
  const mobile = useMobile();
  const card = useRef(null);
  const st = block.stations;

  const Card = ({ s, id }) => (
    <article className="plan-card" id={id}>
      <Img src={s.src} alt={`${t(s.name)}. ${t(s.line)}`} ratio={4 / 3} ui={ui} />
      <h3><span className="soma-n">{s.n}</span> {t(s.name)}</h3>
      <p>{t(s.line)}</p>
      {s.note && <p className="soma-cap">{t(s.note)}</p>}
    </article>
  );

  return (
    <div className="plan">
      <div className="plan-map">
        <Img src={block.src} alt={t(block.alt)} ratio={block.ratio} ui={ui} />
        {!mobile && st.map((s, i) => (
          <button key={i} className={`plan-pt${i === cur ? " on" : ""}`} style={{ left: `${s.x}%`, top: `${s.y}%` }}
            aria-label={`${ui.station} ${s.n === "—" ? "" : s.n} ${t(s.name)}`.replace("  ", " ")}
            aria-expanded={i === cur} aria-controls="plan-card" onClick={() => setCur(i)}>
            {s.n}
          </button>
        ))}
      </div>
      {mobile ? (
        <div className="swipe" aria-label={t(block.alt)}>
          {st.map((s, i) => <Card key={i} s={s} />)}
        </div>
      ) : (
        <div className="plan-side" ref={card} aria-live="polite">
          <Card s={st[cur]} id="plan-card" />
        </div>
      )}
    </div>
  );
}
