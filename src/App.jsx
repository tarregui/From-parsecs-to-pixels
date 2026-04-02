import { useEffect, useRef} from "react";
import "./index.css";

const YOUTUBE_VIDEO_ID = "6iOq1RMKb44"; 

const perfiles = [
  {
    nombre: "Bolite",
    rol: "Astronomia",
    contacto: "paulina.monsu.petiti@mi.unc.edu.ar",
    iniciales: "PM",
  },
  {
    nombre: "Malena Guevara",
    rol: "Astronomia",
    contacto: "malena.guevara@mi.unc.edu.ar",
    iniciales: "MG",
  },
];

const ESTRELLAS = Array.from({ length: 120 }).map((_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  top: `${Math.random() * 100}%`,
  size: `${Math.random() * 2.5 + 0.5}px`,
  animationDelay: `${Math.random() * 4}s`,
  animationDuration: `${2 + Math.random() * 3}s`,
}));

function Stars() {
  return (
    <div className="stars">
      {ESTRELLAS.map((s) => (
        <div
          key={s.id}
          className="star"
          style={{
            left: s.left,
            top: s.top,
            width: s.size,
            height: s.size,
            animationDelay: s.animationDelay,
            animationDuration: s.animationDuration,
          }}
        />
      ))}
    </div>
  );
}

function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("visible"); },
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return ref;
}

function Hero() {
  return (
    <header className="hero">
      <div className="hero-content">
        <p className="eyebrow">Proyecto de Laboratorio · 2026</p>
        <h1 className="titulo">
        From Parsecs to Pixels<br />
        </h1>
        <p className="subtitulo">Una exploración visual de los confines del cosmos</p>
      </div>
      <div className="scroll-hint">↓</div>
    </header>
  );
}

function VideoSection() {
  const ref = useReveal();
  return (
    <section className="video-section">
      <div className="video-wrapper" ref={ref}>
        <iframe
          src={`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?rel=0`}
          title="From parsecs to pixels"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </section>
  );
}

function PerfilCard({ perfil, delay }) {
  const ref = useReveal();
  return (
    <article className="perfil" ref={ref} style={{ transitionDelay: `${delay}s` }}>
      <div className="avatar">{perfil.iniciales}</div>
      <div className="perfil-info">
        <h3>{perfil.nombre}</h3>
        <span className="rol">{perfil.rol}</span>
        <p>
          <a href={`mailto:${perfil.contacto}`} className="contacto">{perfil.contacto}</a>
        </p>
      </div>
    </article>
  );
}

function Nosotros() {
  const tituloRef = useReveal();
  return (
    <section className="nosotros">
      <h2 className="seccion-titulo" ref={tituloRef}>Nosotras</h2>
      <div className="perfiles">
        {perfiles.map((p, i) => (
          <PerfilCard key={p.nombre} perfil={p} delay={i * 0.15} />
        ))}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Stars />
      <Hero />
      <VideoSection />
      <Nosotros />
      <footer>
        <p>∞ &nbsp; FAMAF · {new Date().getFullYear()}</p>
      </footer>
    </>
  );
}