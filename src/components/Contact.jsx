import React, {useState} from 'react';

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', message:''});
  const [sent, setSent] = useState(false);

  function handleChange(e){
    setForm(prev=>({...prev,[e.target.name]:e.target.value}));
  }

  function handleSubmit(e){
    e.preventDefault();
    // placeholder: conectar a API /supabase
    setSent(true);
    setTimeout(()=>setSent(false),3000);
  }

  return (
    <div className="card" style={{maxWidth:720}}>
      <form onSubmit={handleSubmit} aria-label="Contact form">
        <div className="form-row">
          <label className="small kv-muted">Nombre</label>
          <input name="name" className="input" value={form.name} onChange={handleChange} required />
        </div>

        <div className="form-row">
          <label className="small kv-muted">Email</label>
          <input name="email" type="email" className="input" value={form.email} onChange={handleChange} required />
        </div>

        <div className="form-row">
          <label className="small kv-muted">Mensaje</label>
          <textarea name="message" className="input" value={form.message} onChange={handleChange} required />
        </div>

        <div style={{display:'flex',gap:12,alignItems:'center'}}>
          <button type="submit" className="btn">Enviar</button>
          {sent && <div className="kv-muted">Mensaje enviado</div>}
        </div>
      </form>
    </div>
  );
}