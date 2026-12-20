"use client";
import { useEffect, useState } from "react";
import sizes from "../../data/imageSizes.json";

// Piezas de SOMA: imagen, video en loop y recuadro para los archivos que todavía faltan.
// Un archivo "existe" si figura en data/imageSizes.json (node scripts/image-sizes.mjs).

export const exists = (src) => !!src && src in sizes;
// En local (npm run dev) los archivos que faltan se ven como recuadro gris con su nombre.
// En el sitio publicado no se muestran: el lugar queda listo y aparece cuando se suma el archivo.
export const DEV = process.env.NODE_ENV === "development";
export const shown = (src) => exists(src) || DEV;
export const size = (src) => sizes[src] || null;
export const fileName = (src) => (src || "").split("/").pop();
// Archivos numerados que existen con ese prefijo, en orden: list("06-mapa-a-")
export const list = (prefix) => Object.keys(sizes).filter((k) => k.startsWith(`/img/soma/${prefix}`) && k.endsWith(".webp")).sort();

export function useReducedMotion() {
  const [r, setR] = useState(false);
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    const f = () => setR(m.matches); f();
    m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, []);
  return r;
}

export function useMobile() {
  const [m, setM] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(max-width: 760px)");
    const f = () => setM(q.matches); f();
    q.addEventListener("change", f);
    return () => q.removeEventListener("change", f);
  }, []);
  return m;
}

// Recuadro gris con el nombre del archivo que falta.
export function Missing({ src, ratio = 3 / 2, label, ui }) {
  if (!DEV) return null;
  return (
    <div className="soma-missing" style={{ aspectRatio: ratio }} role="img" aria-label={`${ui?.missing || "Missing file"}: ${fileName(src)}`}>
      <span>{label || fileName(src)}</span>
    </div>
  );
}

// Imagen en su proporción real. Si falta, muestra el recuadro.
export function Img({ src, alt, ratio, priority, className, ui }) {
  const [broken, setBroken] = useState(false);
  const s = size(src);
  if (!exists(src) || broken) return <Missing src={src} ratio={ratio} ui={ui} />;
  return (
    <img className={className} src={src} alt={alt || ""} width={s[0]} height={s[1]}
      loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : undefined}
      decoding="async" onError={() => setBroken(true)} />
  );
}

// Video corto en loop, sin sonido. Con "reducir movimiento" no arranca solo: se ve el póster y los controles.
// Si el video no existe, se muestra el póster; si tampoco existe, el recuadro.
export function Loop({ src, poster, alt, ratio = 16 / 9, priority, ui }) {
  const reduce = useReducedMotion();
  if (!exists(src)) return exists(poster) ? <Img src={poster} alt={alt} ratio={ratio} priority={priority} ui={ui} /> : <Missing src={src} ratio={ratio} ui={ui} />;
  return (
    <video className="soma-video" src={src} poster={exists(poster) ? poster : undefined} aria-label={alt}
      muted loop playsInline autoPlay={!reduce} controls={reduce} preload={priority ? "auto" : "metadata"}
      style={{ aspectRatio: ratio }} />
  );
}

export function Caption({ children }) {
  if (!children) return null;
  return <figcaption className="soma-cap">{children}</figcaption>;
}
