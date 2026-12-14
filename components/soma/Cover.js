"use client";
import { useEffect, useRef, useState } from "react";
import Book from "./Book";
import { Img, Missing, list, size, useReducedMotion } from "./media";

// Tapa que se da vuelta (clic o Enter): tapa ↔ contratapa, con giro 3D o fundido.
// Al lado, "Ver páginas" abre el visor de páginas del catálogo en pantalla completa.
export default function Cover({ block, t, ui }) {
  const [flipped, setFlipped] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const btn = useRef(null);
  const s = size(block.front) || [874, 1240];
  const pages = list(block.pagesPrefix);

  useEffect(() => {
    if (!open) return;
    const k = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", k);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.documentElement.style.overflow = ""; btn.current?.focus(); };
  }, [open]);

  return (
    <figure className="cover-wrap">
      <button className={`flip${flipped ? " on" : ""}${reduce ? " fade" : ""}`} style={{ aspectRatio: s[0] / s[1] }}
        onClick={() => setFlipped((f) => !f)} aria-pressed={flipped} aria-label={`${ui.openFlip}: ${t(flipped ? block.altBack : block.alt)}`}>
        <span className="flip-in">
          <span className="flip-face front"><Img src={block.front} alt="" ratio={s[0] / s[1]} ui={ui} /></span>
          <span className="flip-face back"><Img src={block.back} alt="" ratio={s[0] / s[1]} ui={ui} /></span>
        </span>
      </button>
      <div className="cover-side">
        <button className="soma-link" ref={btn} onClick={() => setOpen(true)}>{ui.seePages} →</button>
        <figcaption className="soma-cap">{t(block.caption)}</figcaption>
      </div>

      {open && (
        <div className="lb book-modal" role="dialog" aria-modal="true" aria-label={t(block.caption)}>
          <button className="lb-close" onClick={() => setOpen(false)} autoFocus>{ui.close} [ × ]</button>
          <div className="book-modal-in">
            {pages.length
              ? <Book pages={pages} alt={t(block.caption)} ui={ui} cover />
              : <Missing src={`/img/soma/${block.pagesPrefix}01.webp`} label={`${block.pagesPrefix}01.webp …`} ratio={2 * 874 / 1240} ui={ui} />}
          </div>
        </div>
      )}
    </figure>
  );
}
