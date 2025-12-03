import React from 'react';

export default function Footer(){
  return (
    <footer className="footer" role="contentinfo">
      <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:16}}>
        <div>
          <div style={{fontWeight:700}}>Mi Portafolio</div>
          <div className="kv-muted" style={{marginTop:6}}>Nahuel Barbero</div>
        </div>

        <div style={{display:'flex',gap:16,alignItems:'center'}}>
          <nav className="nav" aria-label="Footer links">
            <a href="/privacy" className="kv-muted">Privacidad</a>
            <a href="/terms" className="kv-muted">Términos</a>
          </nav>
          <div className="kv-muted">© {new Date().getFullYear()}</div>
        </div>
      </div>
    </footer>
  );
}
