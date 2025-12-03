import React, { useEffect, useRef } from 'react';
import MiFoto from "../assets/mifoto.jpg";
const fotoPerfil = MiFoto;
export default function Hero(){
  const sectionRef = useRef(null);
  const asideRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const baseSpeed = 0.15; // velocidad leve
      const y = window.scrollY || document.documentElement.scrollTop;
      if (sectionRef.current) {
        sectionRef.current.style.transform = `translateY(${-(y * baseSpeed)}px)`;
      }
      if (asideRef.current) {
        asideRef.current.style.transform = `translateY(${-(y * baseSpeed * 1.3)}px)`;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section ref={sectionRef} className="card hero-grid will-change-transform" aria-label="Hero">
      <div>
        <h1 className="h1">Nahuel Barbero</h1>
        <p className="lead">Hola, soy Nahuel Barbero Desarrollador Frontend / Backend</p>

<div style={{display:'flex',gap:12,marginTop:20}}>
      <a className="btn ripple underline-anim" href="#projects">Ver proyectos</a>
      <a className="btn secondary ripple underline-anim" href="#contact">Contactar</a>
    </div>

    <div style={{marginTop:24,display:'flex',gap:12,alignItems:'center'}}>
      <div className="kv-muted">Servicios</div>
      <div className="chips" style={{marginLeft:8}}>
        <span className="chip">Frontend</span>
        <span className="chip">Backend</span>
        <span className="chip">SQL</span>
      </div>
    </div>
  </div>

  <aside
    ref={asideRef}
    className="card will-change-transform"
    style={{
      padding: 20,
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
      alignItems: 'center',      // centrado horizontal
      textAlign: 'center'         // centra el texto interno
    }}
  >

    <img
      src={fotoPerfil}
      alt="Foto de Nahuel Barbero"
      width={96}
      height={96}
      style={{
        borderRadius: '50%',
        objectFit: 'cover',
        boxShadow: '0 2px 6px rgba(0,0,0,0.15)'
      }}
      loading="lazy"
    />

    <div style={{ fontWeight: 700, marginTop: 8 }}>Soluciones web profesionales</div>
    <ul style={{ marginTop: 8, color: 'var(--muted)', paddingLeft: 0, listStyle: 'none' }}>
      <li>Proyectos entregables y documentados</li>
      <li>Integración con bases de datos y APIs</li>
      <li>Enfoque en accesibilidad y performance</li>
    </ul>
  </aside>
</section>
  );
}
