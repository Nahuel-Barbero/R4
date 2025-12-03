import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const sampleProjects = [
  {id:1,title:'Panel administrativo',desc:'Dashboard limpio y rápido con autenticación y reports.'},
  {id:2,title:'Landing corporativa',desc:'Diseño responsive y optimizado para conversión.'},
  {id:3,title:'App de reservas',desc:'Backend escalable, notificaciones y pagos integrados.'},
];

export default function Projects(){
  return (
    <div className="card-grid" style={{marginTop:12}}>
      {sampleProjects.map(p=>(
        <article
          key={p.id}
          className="project-card card project-hover"
          aria-labelledby={`proj-${p.id}`}
        >
          <h3 id={`proj-${p.id}`} style={{margin:'0 0 8px 0',fontSize:16,fontWeight:700}}>{p.title}</h3>
          <p className="small" style={{marginBottom:12}}>{p.desc}</p>
          <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
            <div className="chips">
              <span className="chip">React</span>
              <span className="chip">Supabase</span>
            </div>
            <a className="kv-muted underline-anim" href="#">Ver</a>
          </div>
        </article>
      ))}
    </div>
  );
}