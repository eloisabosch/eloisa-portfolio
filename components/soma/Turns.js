"use client";
import { useRef, useState } from "react";
import { DEV, Img, Missing, exists, size, useMobile } from "./media";

// Línea de giros: 5 puntos sobre una línea. Clic o flechas ← → para elegir un giro.
// Cada giro muestra su texto y un antes/después que se compara arrastrando.
// En celular los giros se apilan y el antes/después queda lado a lado.
export default function Turns({ items, t, ui }) {
  const [cur, setCur] = useState(0);
  const tabs = useRef([]);
  const mobile = useMobile();

  if (mobile) {
    return (
      <ol className="turns-stack">
        {items.map((it, i) => (
          <li key={i}>
            <span className="soma-n">{String(i + 1).padStart(2, "0")}</span>
            <h3>{t(it.title)}</h3>
            <p>{t(it.text)}</p>
            {(DEV || exists(it.before) || exists(it.after)) && <div className="ba-pair">
              <figure><Img src={it.before} alt={`${ui.before}: ${t(it.title)}`} ratio={4 / 3} ui={ui} /><figcaption className="soma-cap">{ui.before}</figcaption></figure>
              <figure><Img src={it.after} alt={`${ui.after}: ${t(it.title)}`} ratio={4 / 3} ui={ui} /><figcaption className="soma-cap">{ui.after}</figcaption></figure>
            </div>}
          </li>
        ))}
      </ol>
    );
  }

  const key = (e) => {
    let n = null;
    if (e.key === "ArrowRight") n = (cur + 1) % items.length;
    if (e.key === "ArrowLeft") n = (cur - 1 + items.length) % items.length;
    if (e.key === "Home") n = 0;
    if (e.key === "End") n = items.length - 1;
    if (n === null) return;
    e.preventDefault(); setCur(n); tabs.current[n]?.focus();
  };
  const it = items[cur];

  return (
    <div className="turns">
      <div className="turns-line" role="tablist" aria-label={ui.turn} onKeyDown={key}>
        {items.map((x, i) => (
          <button key={i} ref={(el) => (tabs.current[i] = el)} role="tab" id={`turn-${i}`} aria-controls="turn-panel"
            aria-selected={i === cur} tabIndex={i === cur ? 0 : -1} onClick={() => setCur(i)} className={i === cur ? "on" : ""}>
            <span className="dot" aria-hidden="true" />
            <span className="lbl">{String(i + 1).padStart(2, "0")}</span>
            <span className="vh">{t(x.title)}</span>
          </button>
        ))}
      </div>
      <div className="turns-panel" role="tabpanel" id="turn-panel" aria-labelledby={`turn-${cur}`}>
        <div className="turns-text">
          <h3>{t(it.title)}</h3>
          <p>{t(it.text)}</p>
        </div>
        <Compare key={cur} before={it.before} after={it.after} label={t(it.title)} ui={ui} />
      </div>
    </div>
  );
}

// Antes/después: la imagen "antes" se recorta sobre la "después". El control es un range
// invisible que cubre toda la imagen: se arrastra con mouse o dedo y se mueve con las flechas.
function Compare({ before, after, label, ui }) {
  const [pos, setPos] = useState(50);
  const s = size(after) || size(before);
  const ratio = s ? s[0] / s[1] : 16 / 10;
  if (!exists(before) && !exists(after)) {
    if (!DEV) return null;
    return (
      <div className="ba-pair">
        <figure><Missing src={before} ratio={4 / 3} ui={ui} /><figcaption className="soma-cap">{ui.before}</figcaption></figure>
        <figure><Missing src={after} ratio={4 / 3} ui={ui} /><figcaption className="soma-cap">{ui.after}</figcaption></figure>
      </div>
    );
  }
  return (
    <div className="ba" style={{ aspectRatio: ratio }}>
      <div className="ba-img"><Img src={after} alt={`${ui.after}: ${label}`} ratio={ratio} ui={ui} /></div>
      <div className="ba-img ba-before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Img src={before} alt={`${ui.before}: ${label}`} ratio={ratio} ui={ui} />
      </div>
      <span className="ba-handle" style={{ left: `${pos}%` }} aria-hidden="true" />
      <span className="ba-tag l">{ui.before}</span>
      <span className="ba-tag r">{ui.after}</span>
      <input type="range" min="0" max="100" value={pos} onChange={(e) => setPos(+e.target.value)} aria-label={ui.dragCompare} />
    </div>
  );
}
