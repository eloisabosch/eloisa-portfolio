"use client";
import { useEffect, useRef, useState } from "react";
import { Img, shown } from "./media";

// Carrusel de anuncios: se desliza con el dedo, el trackpad o las flechas.
// Cada tarjeta se ve en su proporción real (por defecto 4:5, el formato de Meta).
export default function Carousel({ block, t, ui }) {
  const items = block.items.filter((it) => shown(it.src));
  const track = useRef(null);
  const [cur, setCur] = useState(0);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const w = el.firstChild ? el.firstChild.getBoundingClientRect().width : 1;
      setCur(Math.min(items.length - 1, Math.round(el.scrollLeft / (w + 16))));
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, [items.length]);

  if (!items.length) return null;
  const go = (i) => {
    const el = track.current;
    const card = el?.children[Math.max(0, Math.min(items.length - 1, i))];
    if (card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };
  const atEnd = () => {
    const el = track.current;
    return el ? el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 : false;
  };

  return (
    <figure className="soma-full carousel" aria-roledescription="carousel" aria-label={t(block.title)}>
      <div className="carousel-head">
        <h3>{t(block.title)}</h3>
        <div className="carousel-nav">
          <span className="soma-cap" aria-live="polite">{cur + 1} / {items.length}</span>
          <button onClick={() => go(cur - 1)} disabled={cur === 0} aria-label={ui.prevPage}>←</button>
          <button onClick={() => go(atEnd() ? items.length : cur + 1)} disabled={cur === items.length - 1} aria-label={ui.nextPage}>→</button>
        </div>
      </div>
      <div className="carousel-track" ref={track} tabIndex={0}
        onKeyDown={(e) => { if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); } if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); } }}>
        {items.map((it, i) => (
          <div className="carousel-card" key={it.src} aria-roledescription="slide" aria-label={`${i + 1} / ${items.length}`}>
            <Img src={it.src} alt={t(it.alt) || `${t(block.title)} — ${t(it.caption)}`} ratio={block.ratio || 4 / 5} ui={ui} />
            {it.caption && <p className="soma-cap">{t(it.caption)}</p>}
          </div>
        ))}
      </div>
    </figure>
  );
}
