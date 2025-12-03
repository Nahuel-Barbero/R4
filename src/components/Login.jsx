import React, { useState } from "react";

export default function Login({ onBack, onLoginSuccess }) {
  const [form, setForm] = useState({ email: "", password: "", code: "" });
  const [useCode, setUseCode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function onChange(e) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Usa VITE_BACKEND_URL si lo definiste, si no el backend en producción
    const BACKEND =
      import.meta.env.VITE_BACKEND_URL || "https://r4-seven-one.vercel.app";

    try {
      if (useCode) {
        // Login por código: validar con un request autenticado por código
        const test = await fetch(`${BACKEND}/api/data/projects`, {
          headers: { Authorization: `Bearer DEV ${form.code}` },
        });
        if (!test.ok) {
          setError("Código inválido");
          return;
        }
        const token = `DEV ${form.code}`;
        if (onLoginSuccess) onLoginSuccess(token);
        return;
      }

      // Login normal con email/password
      const res = await fetch(`${BACKEND}/api/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: form.email, password: form.password }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || data?.message || "Credenciales incorrectas");
        return;
      }

      // El backend devuelve { token: <jwt> } o { session: { access_token } }
      const token = data?.token || data?.session?.access_token || data?.access_token;
      if (!token) {
        setError("No se recibió token del servidor");
        return;
      }

      if (onLoginSuccess) onLoginSuccess(token);
    } catch (err) {
      setError("Error conectando al servidor");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: 24, background: "var(--bg)" }}>
      <div className="card" style={{ maxWidth: 420, width: "100%" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <h2 style={{ margin: 0 }}>Iniciar sesión</h2>
          {onBack && <button className="btn secondary" onClick={onBack}>Volver</button>}
        </div>

        <form onSubmit={onSubmit} aria-label="Login form">
          <div className="form-row">
            <label className="small kv-muted">Entrar con</label>
            <div style={{ display: 'flex', gap: 12 }}>
              <label className="small"><input type="radio" checked={!useCode} onChange={() => setUseCode(false)} /> Email/Contraseña</label>
              <label className="small"><input type="radio" checked={useCode} onChange={() => setUseCode(true)} /> Código</label>
            </div>
          </div>

          {!useCode && (
            <>
              <div className="form-row">
                <label className="small kv-muted">Email</label>
                <input name="email" className="input" value={form.email} onChange={onChange} required />
              </div>

              <div className="form-row">
                <label className="small kv-muted">Contraseña</label>
                <input name="password" type="password" className="input" value={form.password} onChange={onChange} required />
              </div>
            </>
          )}

          {useCode && (
            <div className="form-row">
              <label className="small kv-muted">Código de desarrollador</label>
              <input name="code" className="input" value={form.code} onChange={onChange} placeholder="r4-dev-1234" required />
            </div>
          )}

          {error && <div style={{ color: "crimson", marginBottom: 8 }}>{error}</div>}

          <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 8 }}>
            <button type="submit" className="btn" disabled={loading}>
              {loading ? "Entrando..." : "Entrar"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
