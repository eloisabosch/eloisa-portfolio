"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { Img, Missing, exists, size, useMobile, useReducedMotion } from "./media";

// Visor de páginas. En escritorio muestra pliegos dobles y la hoja gira al pasar
// (con "reducir movimiento", un fundido). Tapa y contratapa van solas, como en un libro.
// Solo carga el pliego visible y precarga el anterior y el siguiente.
// En celular: una página por vez, deslizando.
const TURN = 650; // ms

export default function Book({ pages, alt, ui, cover = true, start = 0, autoFocus = false }) {
  const mobile = useMobile();
  const reduce = useReducedMotion();
  const spreads = useMemo(() => {
    const out = []; let i = 0;
    if (cover) { out.push([null, 0]); i = 1; }
    for (; i < pages.length; i += 2) out.push(i + 1 < pages.length ? [i, i + 1] : [i, null]);
    return out;
  }, [pages.length, cover]);
  const [s, setS] = useState(start);
  const [anim, setAnim] = useState(null); // { dir, from, to }
  const timer = useRef(null);
  const stage = useRef(null);
  useEffect(() => { if (autoFocus) stage.current?.focus(); }, [autoFocus]);
  const first = pages.find(exists);
  const sz = size(first) || [1240, 1754];
  const ratio = sz[0] / sz[1];

  // precarga los pliegos vecinos
  useEffect(() => {
    [s - 1, s + 1].forEach((k) => spreads[k]?.forEach((p) => { if (p !== null && exists(pages[p])) { const im = new Image(); im.src = pages[p]; } }));
  }, [s, spreads, pages]);
  useEffect(() => () => clearTimeout(timer.current), []);

  const go = (d) => {
    const to = s + d;
    if (to < 0 || to >= spreads.length || anim) return;
    if (reduce) { setAnim({ dir: 0, from: s, to }); setS(to); timer.current = setTimeout(() => setAnim(null), 250); return; }
    setAnim({ dir: d, from: s, to });
    timer.current = setTimeout(() => { setS(to); setAnim(null); }, TURN);
  };
  const key = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(-1); }
  };

  const label = (p) => `${alt} ${p + 1}`;
  const face = (p) => p === null ? <div className="book-blank" /> : <Img src={pages[p]} alt={label(p)} ratio={ratio} ui={ui} />;
  const visible = spreads[s].filter((p) => p !== null);
  const counter = `${visible.map((p) => p + 1).join("–")} / ${pages.length}`;

  if (mobile) {
    return (
      <div className="swipe book-swipe" aria-label={alt}>
        {pages.map((src, p) => (
          <figure key={src} style={{ aspectRatio: ratio }}>
            {exists(src) ? <img src={src} alt={label(p)} loading="lazy" decoding="async" width={sz[0]} height={sz[1]} /> : <Missing src={src} ratio={ratio} ui={ui} />}
          </figure>
        ))}
      </div>
    );
  }

  // Durante el giro: abajo quedan la página que no se mueve y la que aparece; arriba gira la hoja.
  let L = spreads[s][0], R = spreads[s][1], leaf = null;
  if (anim && anim.dir) {
    const A = spreads[anim.from], B = spreads[anim.to];
    if (anim.dir > 0) { L = A[0]; R = B[1]; leaf = { side: "r", front: A[1], back: B[0] }; }
    else { L = B[0]; R = A[1]; leaf = { side: "l", front: A[0], back: B[1] }; }
  }

  return (
    <div className="book" onKeyDown={key}>
      <div ref={stage} className={`book-stage${anim && !anim.dir ? " fade" : ""}`} style={{ aspectRatio: ratio * 2, "--r": ratio * 2 }} tabIndex={0}
        role="group" aria-roledescription="book" aria-label={`${alt.replace(/,.*$/, "")} — ← →`}>
        <div className="book-page l">{L !== null && face(L)}</div>
        <div className="book-page r">{R !== null && face(R)}</div>
        {leaf && (
          <div className={`book-leaf ${leaf.side}`} aria-hidden="true">
            <div className="book-face front">{face(leaf.front)}</div>
            <div className="book-face back">{face(leaf.back)}</div>
          </div>
        )}
      </div>
      <div className="book-ctrl">
        <button onClick={() => go(-1)} disabled={s === 0} aria-label={ui.prevPage}>←</button>
        <span aria-live="polite">{ui.page} {counter}</span>
        <button onClick={() => go(1)} disabled={s === spreads.length - 1} aria-label={ui.nextPage}>→</button>
      </div>
    </div>
  );
}
