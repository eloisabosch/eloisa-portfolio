"use client";
import { useCallback, useEffect } from "react";

// Visor a pantalla completa (el mismo de todas las páginas de proyecto).
// open = índice abierto o null. Esc cierra, ← → cambian de imagen.
export default function Lightbox({ imgs, open, setOpen, title, ui }) {
  const go = useCallback((d) => setOpen((o) => (o === null ? o : (o + d + imgs.length) % imgs.length)), [imgs.length, setOpen]);
  useEffect(() => {
    if (open === null) return;
    const k = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.documentElement.style.overflow = ""; };
  }, [open, go, setOpen]);

  if (open === null) return null;
  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={title}>
      <button className="lb-close" onClick={() => setOpen(null)} autoFocus>{ui.close} [ × ]</button>
      {imgs.length > 1 && <button className="lb-nav l" onClick={() => go(-1)} aria-label={ui.prev}>‹</button>}
      <img src={imgs[open]} alt={title} onClick={() => go(1)} />
      {imgs.length > 1 && <button className="lb-nav r" onClick={() => go(1)} aria-label={ui.nextImg}>›</button>}
      {imgs.length > 1 && <span className="lb-count">{open + 1} / {imgs.length}</span>}
    </div>
  );
}
