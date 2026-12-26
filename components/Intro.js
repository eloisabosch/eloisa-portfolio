"use client";
import { useEffect, useRef, useState } from "react";

// Intro de la home (solo la primera visita de cada sesión).
// "Eloísa Bosch" aparece en grande, con las letras rellenas de proyectos que se van
// sucediendo; después el nombre se achica y se apoya exactamente sobre el nombre del
// encabezado, y la home aparece. Un clic o una tecla lo saltean.
// Con "reducir movimiento" no se muestra.
const LAYERS = [
  "/img/pam-cover.webp",
  "/img/ADVYMB9.webp",
  "/img/Catalizadores2.webp",
  "/img/soma/04-blender-0005.webp",
  "/img/Sobremesa10.webp",
];
const STEP = 320; // ms entre una imagen y la siguiente
const KEY = "intro-visto";

export default function Intro({ name, onDone }) {
  const [on, setOn] = useState(true);
  const [shown, setShown] = useState(0); // cuántas capas se ven
  const word = useRef(null);
  const veil = useRef(null);
  const done = useRef(false);

  useEffect(() => {
    let seen = false;
    try { seen = sessionStorage.getItem(KEY) === "1"; } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) { setOn(false); onDone?.(true); return; }
    try { sessionStorage.setItem(KEY, "1"); } catch {}

    const timers = [];
    let told = false;
    const tell = () => { if (!told) { told = true; onDone?.(false); } };
    const finish = () => {
      if (done.current) return;
      done.current = true;
      timers.forEach(clearTimeout);
      setOn(false);
      tell();
    };
    const skip = () => {
      if (done.current) return;
      veil.current?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 250, fill: "forwards" }).finished.then(finish, finish);
    };

    // Cargar las imágenes antes de empezar, para que no aparezcan letras vacías.
    const loads = LAYERS.map((src) => new Promise((res) => { const i = new Image(); i.onload = i.onerror = res; i.src = src; }));
    const ready = Promise.race([Promise.all(loads), new Promise((r) => setTimeout(r, 1200))]);

    ready.then(() => {
      if (done.current) return;
      LAYERS.forEach((_, i) => timers.push(setTimeout(() => setShown(i + 1), i * STEP)));
      timers.push(setTimeout(() => setShown(LAYERS.length + 1), LAYERS.length * STEP + 120)); // última: tinta
      timers.push(setTimeout(land, LAYERS.length * STEP + 420));
    });

    // El nombre grande viaja hasta el nombre del encabezado.
    function land() {
      const w = word.current, target = document.querySelector(".header > a");
      if (!w || !target) return skip();
      const a = w.getBoundingClientRect(), b = target.getBoundingClientRect();
      // escala por tamaño de letra; se alinea al renglón del nombre del encabezado
      const fsBig = parseFloat(getComputedStyle(w).fontSize), fsH = parseFloat(getComputedStyle(target).fontSize);
      const k = fsH / fsBig;
      const dx = b.left - a.left, dy = b.top + (b.height - a.height * k) / 2 - a.top;
      const ease = "cubic-bezier(.76,0,.24,1)";
      timers.push(setTimeout(tell, 650)); // la home empieza a entrar mientras se corre el velo
      w.animate([{ transform: "none" }, { transform: `translate(${dx}px,${dy}px) scale(${k})` }], { duration: 950, easing: ease, fill: "forwards" });
      veil.current?.animate([{ backgroundColor: "rgba(255,255,255,1)" }, { backgroundColor: "rgba(255,255,255,0)" }], { duration: 500, delay: 700, fill: "forwards" })
        .finished.then(finish, finish);
    }

    window.addEventListener("keydown", skip);
    return () => { timers.forEach(clearTimeout); window.removeEventListener("keydown", skip); };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  if (!on) return null;
  return (
    <div className="intro" ref={veil} onClick={() => window.dispatchEvent(new KeyboardEvent("keydown"))} aria-hidden="true">
      <div className="intro-word" ref={word}>
        <span className="intro-ghost">{name}</span>
        {LAYERS.map((src, i) => (
          <span key={src} className={`intro-l${shown === i + 1 ? " on" : ""}`} style={{ backgroundImage: `url(${src})` }}>{name}</span>
        ))}
        <span className={`intro-l ink${shown > LAYERS.length ? " on" : ""}`}>{name}</span>
      </div>
    </div>
  );
}
