"use client";
import { useEffect, useRef, useState } from "react";
import Book from "./Book";
import { DEV, Img, Missing, exists, list } from "./media";

// Mockup de una pieza impresa (tapa y contratapa). Si existen sus páginas numeradas
// (pagesPrefix + 01.webp, 02.webp…), aparece "Ver páginas", que abre el visor en pantalla completa.
export default function Mockup({ block, t, ui }) {
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const pages = block.pagesPrefix ? list(block.pagesPrefix) : [];
  const canOpen = pages.length > 0 || (DEV && block.pagesPrefix);

  useEffect(() => {
    if (!open) return;
    const k = (e) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", k);
    document.documentElement.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.documentElement.style.overflow = ""; btn.current?.focus(); };
  }, [open]);

  if (!exists(block.src) && !DEV) return null;

  return (
    <figure className="soma-full mockup">
      <Img src={block.src} alt={t(block.alt)} ratio={1.6} ui={ui} />
      <div className="mockup-cap">
        <figcaption className="soma-cap">{t(block.caption)}</figcaption>
        {canOpen && <button className="soma-link" ref={btn} onClick={() => setOpen(true)}>{ui.seePages} →</button>}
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
