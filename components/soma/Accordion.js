"use client";
import { useState } from "react";
import { DEV, Img, Missing, list, size, useMobile, useReducedMotion } from "./media";

// Mapa acordeón: cerrado muestra la tapa; "Desplegar" lo abre panel por panel.
// "Dar vuelta" muestra la cara B. En celular, los paneles se deslizan uno por uno.
export default function Accordion({ block, ui }) {
  const [open, setOpen] = useState(!!block.startOpen);
  const [anim, setAnim] = useState(false); // solo se anima cuando la persona lo despliega
  const [face, setFace] = useState("a");
  const mobile = useMobile();
  const reduce = useReducedMotion();
  const A = list(block.prefixA), B = list(block.prefixB);
  const panels = face === "a" ? A : B;
  const s = size(A[0]) || [600, 900];
  const ratio = s[0] / s[1];
  const label = (i) => `${block.alt} ${i + 1}${face === "b" ? " (B)" : ""}`;

  if (!A.length) {
    if (!DEV) return null;
    return (
      <figure className="acc">
        <Missing src={`/img/soma/${block.prefixA}01.webp`} label={`${block.title} · ${block.prefixA}01.webp … / ${block.prefixB}01.webp …`} ratio={16 / 7} ui={ui} />
      </figure>
    );
  }

  const controls = (
    <div className="acc-ctrl">
      {!mobile && <button className="soma-link" onClick={() => { setAnim(true); setOpen((o) => !o); }} aria-expanded={open}>{open ? ui.fold : ui.unfold}</button>}
      {B.length > 0 && <button className="soma-link" onClick={() => { setAnim(true); setFace((f) => (f === "a" ? "b" : "a")); }} aria-pressed={face === "b"}>{ui.flip}</button>}
    </div>
  );

  if (mobile) {
    return (
      <figure className="acc">
        <div className="swipe" aria-label={block.title}>
          {panels.map((src, i) => <figure key={src} style={{ aspectRatio: ratio }}><Img src={src} alt={label(i)} ratio={ratio} ui={ui} /></figure>)}
        </div>
        {controls}
      </figure>
    );
  }

  return (
    <figure className="acc">
      <div className={`acc-row${open ? " open" : ""}${anim ? " anim" : ""}${reduce ? " fade" : ""}`} style={{ "--n": open ? panels.length : 1 }}>
        {(open ? panels : panels.slice(0, 1)).map((src, i) => (
          open ? (
            <div key={face + src} className="acc-panel" style={{ "--i": i, aspectRatio: ratio }}>
              <Img src={src} alt={label(i)} ratio={ratio} ui={ui} />
            </div>
          ) : (
            <button key={face + src} className="acc-panel acc-closed" style={{ aspectRatio: ratio }}
              onClick={() => { setAnim(true); setOpen(true); }} aria-label={`${ui.unfold}: ${block.title}`}>
              <Img src={src} alt={label(i)} ratio={ratio} ui={ui} />
            </button>
          )
        ))}
      </div>
      {controls}
      {block.caption && <figcaption className="soma-cap">{block.caption}</figcaption>}
    </figure>
  );
}
