"use client";
import Carousel from "./Carousel";
import { useState } from "react";
import { useContent } from "../Lang";
import Lightbox from "../Lightbox";
import { soma } from "../../data/soma";
import { DEV, Img, Loop, Caption, Missing, exists, shown } from "./media";
import Turns from "./Turns";
import Plan from "./Plan";
import Book from "./Book";
import Mockup from "./Cover";
import Accordion from "./Accordion";
import "../../app/work/soma.css";

// Cuerpo del caso SOMA: secciones numeradas (data/soma.js) con sus piezas y visores.
// Usa la tipografía, los colores y la grilla del resto del portfolio.

const useT = () => {
  const { lang, ui } = useContent();
  return { t: (o) => (o && typeof o === "object" ? o[lang] ?? o.en : o), ui };
};

export function SomaHero({ title, content = soma }) {
  const { ui } = useT();
  const { video, poster, ratio = 16 / 9 } = content.hero;
  return (
    <div className="case-hero soma-hero">
      {exists(video) || exists(poster)
        ? <Loop src={video} poster={poster} alt={title} ratio={ratio} priority ui={ui} />
        : <Missing src={poster} label="hero.mp4 · hero.webp" ratio={16 / 9} ui={ui} />}
    </div>
  );
}

// Muestra los formatos de una campaña display en su proporción real.
function AdSet({ b, t, ui }) {
  const row = (sizes) => (
    <div className="adset-row" style={{ gridTemplateColumns: sizes.map((s) => `${s.split("x")[0]}fr`).join(" ") }}>
      {sizes.map((s) => {
        const [w, h] = s.split("x").map(Number);
        return (
          <figure key={s}>
            <Loop src={`${b.prefix}${s}.mp4`} poster={`${b.prefix}${s}.webp`} alt={`${t(b.title)} · ${s}`} ratio={w / h} ui={ui} />
            <figcaption className="soma-cap">{s.replace("x", " × ")}</figcaption>
          </figure>
        );
      })}
    </div>
  );
  return (
    <div className="adset">
      <h3>{t(b.title)}</h3>
      {row(["300x600", "160x600", "300x250"])}
      {row(["728x90", "320x50"])}
    </div>
  );
}

export default function SomaCase({ content = soma, title = "SOMA" }) {
  const { t, ui } = useT();
  const [zoom, setZoom] = useState(null);

  // En el sitio publicado, un bloque sin ninguno de sus archivos no se muestra.
  const srcs = (b) => [b.src, b.poster, ...(b.items || []).flatMap((i) => [i.src, i.poster])].filter(Boolean);
  const visible = (b) => DEV || ["turns", "plan", "book", "accordion", "film", "adset"].includes(b.type) || srcs(b).some(exists);

  const block = (b, k) => {
    if (!visible(b)) return null;
    switch (b.type) {
      case "image":
        return (
          <figure key={k} className="soma-full">
            {b.zoom && exists(b.src)
              ? <button className="soma-zoom" onClick={() => setZoom(b.src)} aria-label={t(b.alt)}><Img src={b.src} alt={t(b.alt)} ratio={b.ratio} ui={ui} /></button>
              : <Img src={b.src} alt={t(b.alt)} ratio={b.ratio} ui={ui} />}
            <Caption>{t(b.caption)}</Caption>
          </figure>
        );
      case "pair":
        return (
          <figure key={k} className="soma-grid two">
            {b.items.filter((it) => shown(it.src)).map((it) => <Img key={it.src} src={it.src} alt={t(it.alt)} ratio={b.ratio || 4 / 3} ui={ui} />)}
            <Caption>{t(b.caption)}</Caption>
          </figure>
        );
      case "row":
        return (
          <div key={k} className="soma-grid three">
            {b.items.filter((it) => shown(it.src)).map((it) => (
              <figure key={it.src}><Img src={it.src} alt={t(it.alt)} ratio={4 / 3} ui={ui} /><Caption>{t(it.caption)}</Caption></figure>
            ))}
          </div>
        );
      case "gallery":
        return (
          <figure key={k} className={`soma-gallery c${b.cols || 3}${b.fit ? " fit" : ""}`}>
            <div className="soma-gallery-grid">
              {b.items.filter((it) => shown(it.src)).map((it) => (
                <div key={it.src}>
                  <button className="soma-zoom" onClick={() => setZoom(it.src)} aria-label={t(it.alt) || t(it.caption) || t(b.caption)}>
                    <Img src={it.src} alt={t(it.alt) || t(it.caption) || ""} ratio={3 / 2} ui={ui} />
                  </button>
                  {it.caption && <p className="soma-cap">{t(it.caption)}</p>}
                </div>
              ))}
            </div>
            <Caption>{t(b.caption)}</Caption>
          </figure>
        );
      case "video":
        return <figure key={k} className="soma-full"><Loop src={b.src} poster={b.poster} alt={t(b.alt)} ratio={b.ratio} ui={ui} /><Caption>{t(b.caption)}</Caption></figure>;
      case "videos":
        return (
          <div key={k} className="soma-grid two">
            {b.items.map((it) => <figure key={it.src}><Loop src={it.src} poster={it.poster} alt={t(it.alt)} ratio={4 / 3} ui={ui} /></figure>)}
          </div>
        );
      case "carousel": return <Carousel key={k} block={b} t={t} ui={ui} />;
      case "adset": return <AdSet key={k} b={b} t={t} ui={ui} />;
      case "turns": return <Turns key={k} items={b.items} t={t} ui={ui} />;
      case "plan": return <Plan key={k} block={b} t={t} ui={ui} />;
      case "mockup": return <Mockup key={k} block={b} t={t} ui={ui} />;
      case "accordion": return <Accordion key={k} block={{ ...b, alt: t(b.alt), caption: t(b.caption) }} ui={ui} />;
      case "book":
        return (
          <figure key={k} className="soma-full">
            <Book pages={b.pages} alt={t(b.alt)} ui={ui} cover={b.cover} start={b.start || 0} />
            <Caption>{t(b.caption)}</Caption>
          </figure>
        );
      case "web": {
        const link = /^https?:\/\//.test(b.url);
        return (
          <figure key={k} className="soma-full web">
            <div className="browser">
              <div className="browser-bar"><span aria-hidden="true">● ● ●</span><span className="browser-url">{(b.url || "soma").replace(/^https?:\/\//, "")}</span></div>
              <Loop src={b.src} poster={b.poster} alt={t(b.alt)} ratio={16 / 10} ui={ui} />
            </div>
            {link && <Caption><a className="soma-link" href={b.url} target="_blank" rel="noopener noreferrer">{ui.openSite} ↗</a></Caption>}
          </figure>
        );
      }
      // Video vertical (9:16) con su texto al lado
      case "reel":
        return (
          <figure key={k} className="reel">
            <Loop src={b.src} poster={b.poster} alt={t(b.alt)} ratio={9 / 16} ui={ui} />
            <figcaption><h3>{t(b.title)}</h3><p>{t(b.text)}</p></figcaption>
          </figure>
        );
      case "film":
        return (
          <figure key={k} className="soma-full film">
            {exists(b.src)
              ? <video className="soma-video" src={b.src} poster={exists(b.poster) ? b.poster : undefined} controls playsInline preload="none" aria-label={t(b.alt)} />
              : <Missing src={b.src} ratio={16 / 9} ui={ui} />}
            <Caption>{t(b.title)}</Caption>
          </figure>
        );
      default: return null;
    }
  };

  return (
    <div className="soma">
      {content.sections.map((sec) => (
        <section key={sec.id} className="soma-sec" aria-labelledby={`soma-${sec.id}`}>
          <header className="soma-head">
            <span className="soma-label">{sec.n} · {t(sec.label)}</span>
            <h2 id={`soma-${sec.id}`}>{t(sec.title)}</h2>
            {sec.body && <p>{t(sec.body)}</p>}
          </header>
          {sec.blocks.length > 0 && <div className="soma-blocks">{sec.blocks.map(block)}</div>}
        </section>
      ))}

      {content.credits && <section className="soma-credits" aria-label={ui.credits}>
        <h2>{ui.credits}</h2>
        <dl>
          {content.credits.map((c) => <div key={c.k.en}><dt>{t(c.k)}</dt><dd>{t(c.v)}</dd></div>)}
        </dl>
        {content.note && <p className="soma-cap">{t(content.note)}</p>}
      </section>}

      <Lightbox imgs={zoom ? [zoom] : []} open={zoom ? 0 : null} setOpen={(v) => { if (v === null) setZoom(null); }} title={title} ui={ui} />
    </div>
  );
}
