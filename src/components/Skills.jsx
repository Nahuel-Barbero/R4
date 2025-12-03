import React, { useEffect, useRef } from 'react';

const skills = [
  {name:'React',level:90},
  {name:'Node.js',level:80},
  {name:'UI/UX',level:85},
  {name:'SQL / Supabase',level:75},
];

export default function Skills(){
  const barsRef = useRef([]);
  const countersRef = useRef([]);

  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          const el = e.target;
          const target = Number(el.dataset.target || 0);
          let current = 0;
          const duration = 900;
          const start = performance.now();
          const step = (t) => {
            const p = Math.min(1, (t - start) / duration);
            current = Math.round(target * p);
            el.textContent = `${current}%`;
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          io.unobserve(el);
        }
      });
    }, { threshold: 0.4 });

    countersRef.current.forEach((c) => c && io.observe(c));

    // animate bars via CSS width transition
    barsRef.current.forEach((bar) => {
      if (!bar) return;
      const target = Number(bar.dataset.target || 0);
      requestAnimationFrame(() => {
        bar.style.width = target + '%';
      });
    });

    return () => io.disconnect();
  }, []);

  return (
    <div className="card" style={{padding:20}}>
      <div style={{display:'grid',gap:12}}>
        {skills.map((s, idx)=>(
          <div key={s.name}>
            <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:8}}>
              <div style={{fontWeight:600}}>{s.name}</div>
              <div
                className="kv-muted"
                ref={(el) => countersRef.current[idx] = el}
                data-target={s.level}
              >0%</div>
            </div>
            <div style={{background:'rgba(15,23,42,0.06)',borderRadius:999,height:10,overflow:'hidden'}}>
              <div
                ref={(el) => barsRef.current[idx] = el}
                data-target={s.level}
                style={{width:`0%`,height:'100%',background:'linear-gradient(90deg,var(--accent),var(--accent-600))',transition:'width 1s ease'}}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
