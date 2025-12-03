import React, { useEffect, useRef } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const data = [
  {id:1,name:'María P.',text:'Entrega puntual y comunicación clara. Trabajo excelente.'},
  {id:2,name:'J. Gómez',text:'Calidad en UI y atención al detalle. Recomiendo.'},
];

export default function Testimonials(){
  const itemsRef = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('enter');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    itemsRef.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="card-grid" style={{marginTop:12}}>
      {data.map((t, idx)=>(
        <blockquote
          key={t.id}
          ref={(el) => itemsRef.current[idx] = el}
          className="card project-card testimonial-item"
          style={{padding:18, transitionDelay: `${idx * 120}ms`}}
        >
          <p style={{margin:0,color:'var(--muted)'}}>"{t.text}"</p>
          <footer style={{marginTop:12,fontWeight:600}}>- {t.name}</footer>
        </blockquote>
      ))}
    </div>
  );
}