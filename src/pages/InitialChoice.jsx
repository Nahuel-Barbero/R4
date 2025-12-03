import React from 'react';
import '../index.css';

export default function InitialChoice({ onSelect }) {
  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center',padding:24,background:'var(--bg)'}}>
      <div style={{maxWidth:920,width:'100%',display:'grid',gridTemplateColumns:'1fr 360px',gap:28}}>
        <div className="card" style={{padding:40}}>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'start',gap:12}}>
            <div>
              <h1 className="h1" style={{marginBottom:8}}>¿Qué quieres hacer hoy?</h1>
              <p className="lead">Elige una acción: ver el portfolio público o iniciar sesión para editarlo.</p>
            </div>
          </div>

          <div style={{marginTop:28,display:'flex',flexDirection:'column',gap:12}}>
            <button className="btn" onClick={() => onSelect('app')} style={{width:260}}>
              Ver portfolio
            </button>

            <button className="btn" onClick={() => onSelect('login')} style={{width:260}}>
              Login (developer)
            </button>

            <div style={{marginTop:12}}>
              <small className="kv-muted">Para editar el portfolio necesitas una cuenta válida (email + contraseña).</small>
            </div>
          </div>
        </div>

        <aside className="card" style={{padding:24,display:'flex',flexDirection:'column',gap:12}}>
          <div style={{fontWeight:700}}>Información</div>
          <p className="kv-muted" style={{margin:0}}>El login se valida contra la base de datos. Si no tienes cuenta, crea una vía la API o contacta al administrador.</p>
        </aside>
      </div>
    </div>
  );
}
