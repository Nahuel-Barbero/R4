import React, { useEffect, useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import DevModePanel from "./components/DevModePanel";
import Login from "./components/Login";
import InitialChoice from "./pages/InitialChoice";
import PortfolioView from "./pages/PortfolioView";
import "./index.css";

// Indicador de carga
const LoadingIndicator = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-green-400 text-4xl font-mono p-4">
    <p className="animate-pulse text-center text-2xl md:text-4xl font-bold">
      Cargando recursos...
    </p>
  </div>
);

// Pantalla de error
const ErrorDisplay = ({ message }) => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-950 text-red-500 text-4xl font-mono p-4">
    <p className="animate-bounce text-center text-2xl md:text-4xl font-bold">
      ERROR
    </p>
    <p className="mt-4 text-lg md:text-xl">{message}</p>
    <p className="text-base md:text-lg mt-2">
      Por favor, verifica la API o usa el modo de desarrollo.
    </p>
  </div>
);

function App({ isAuth = false, authUser = null, onBack, navigateToLogin }) {
  const [portfolioData, setPortfolioData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authToken, setAuthToken] = useState(null);
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const [showToTop, setShowToTop] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedToken = localStorage.getItem("supabase.auth.token");
    if (storedToken) {
      setAuthToken(storedToken);
      setIsLoggedIn(true);
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || document.documentElement.scrollTop;
      setHeaderScrolled(y > 8);
      setShowToTop(y > 400);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    // Smooth anchor links for in-page navigation
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    const clickHandlers = [];
    anchorLinks.forEach((a) => {
      const handler = (e) => {
        const hash = a.getAttribute('href');
        if (!hash || hash === '#' || hash.length < 2) return;
        const target = document.querySelector(hash);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      };
      a.addEventListener('click', handler);
      clickHandlers.push({ a, handler });
    });

    // IntersectionObserver reveal-on-scroll
    const toReveal = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('opacity-0','translate-y-6');
          entry.target.classList.add('opacity-100','translate-y-0');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    toReveal.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('scroll', onScroll);
      clickHandlers.forEach(({ a, handler }) => a.removeEventListener('click', handler));
      observer.disconnect();
    };
  }, []);

  const fetchPortfolioData = async () => {
    setLoading(true);
    setError(null);

    // Primero, asegúrate de tener el token más reciente.
    const currentToken = localStorage.getItem("supabase.auth.token");

    try {
      // Prepara las cabeceras. Si no hay token, las rutas protegidas fallarán (lo cual es correcto).
      const headers = {
        "Content-Type": "application/json",
      };
      if (currentToken) {
        headers["Authorization"] = `Bearer ${currentToken}`;
      }

      const [
        personalInfoResponse,
        experienceResponse,
        projectsResponse,
        skillsResponse,
        socialLinksResponse,
        testimonialsResponse,
      ] = await Promise.all([
        fetch(`https://r4-seven-one.vercel.app/api/data/personal_info`, { headers }),
        fetch(`https://r4-seven-one.vercel.app/api/data/experience`, { headers }),
        fetch(`https://r4-seven-one.vercel.app/api/data/projects`, { headers }),
        fetch(`https://r4-seven-one.vercel.app/api/data/skills`, { headers }),
        fetch(`https://r4-seven-one.vercel.app/api/data/social_links`, { headers }),
        fetch(`https://r4-seven-one.vercel.app/api/data/testimonials`, { headers }),
      ]);

      if (!personalInfoResponse.ok)
        throw new Error(
          `Error HTTP ${personalInfoResponse.status} para personal_info`
        );
      if (!experienceResponse.ok)
        throw new Error(
          `Error HTTP ${experienceResponse.status} para experience`
        );
      if (!projectsResponse.ok)
        throw new Error(`Error HTTP ${projectsResponse.status} para projects`);
      if (!skillsResponse.ok)
        throw new Error(`Error HTTP ${skillsResponse.status} para skills`);
      if (!socialLinksResponse.ok)
        throw new Error(
          `Error HTTP ${socialLinksResponse.status} para social_links`
        );
      if (!testimonialsResponse.ok)
        throw new Error(
          `Error HTTP ${testimonialsResponse.status} para testimonials`
        );

      const personal_info = await personalInfoResponse.json();
      const experience = await experienceResponse.json();
      const projects = await projectsResponse.json();
      const skills = await skillsResponse.json();
      const social_links = await socialLinksResponse.json();
      const testimonials = await testimonialsResponse.json();

      setPortfolioData({
        personal_info,
        experience,
        projects,
        skills,
        social_links,
        testimonials,
      });
    } catch (err) {
      setError(err.message);
      setPortfolioData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleLoginSuccess = (token) => {
    setIsLoggedIn(true);
    setAuthToken(token);
    localStorage.setItem("supabase.auth.token", token);
    navigate("/devmode");
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAuthToken(null);
    localStorage.removeItem("supabase.auth.token");
    setPortfolioData(null);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 font-mono">
      <header className={`container header transition-all duration-300 sticky top-0 z-50 ${headerScrolled ? 'bg-gray-900/60 backdrop-blur shadow-lg' : ''}`} style={{alignItems:'center'}}>
        <div style={{display:'flex',alignItems:'center',gap:16}}>
          <div className="logo">Mi Portafolio</div>
          {onBack && (
            <button onClick={onBack} className="btn secondary" style={{marginLeft:8}}>
              Volver
            </button>
          )}
          {isAuth && <div style={{marginLeft:12,fontSize:13,color:'var(--muted)'}}>Conectado: {authUser?.email || 'developer'}</div>}
        </div>

        <nav className="nav" aria-label="Main navigation">
          <a href="#projects">Proyectos</a>
          <a href="#skills">Habilidades</a>
          <a href="#contact" className="btn secondary">Contacto</a>
          {navigateToLogin ? (
            <button onClick={() => navigateToLogin()} className="btn">Entrar</button>
          ) : (
            <a href="/login" className="btn">Entrar</a>
          )}
        </nav>
      </header>

      <main className="container" role="main">
        <section id="home">
          <Hero />
        </section>

        <section id="projects" className="reveal-on-scroll opacity-0 translate-y-6 transition-all duration-700" style={{marginTop:40}}>
          <h2 className="section-title">Proyectos</h2>
          <p className="lead">Selección representativa de trabajos recientes.</p>
          <Projects isAuth={isAuth} />
        </section>

        <section id="skills" className="reveal-on-scroll opacity-0 translate-y-6 transition-all duration-700" style={{marginTop:40}}>
          <h2 className="section-title">Habilidades</h2>
          <Skills />
        </section>

        <section id="testimonials" className="reveal-on-scroll opacity-0 translate-y-6 transition-all duration-700" style={{marginTop:40}}>
          <h2 className="section-title">Testimonios</h2>
          <Testimonials />
        </section>

        <section id="contact" className="reveal-on-scroll opacity-0 translate-y-6 transition-all duration-700" style={{marginTop:40}}>
          <h2 className="section-title">Contacto</h2>
          <p className="lead">¿Quieres trabajar juntos? Escríbeme.</p>
          <Contact />
        </section>
      </main>

      <Footer />

      <Routes>
        <Route path="/" element={<InitialChoice />} />
        <Route
          path="/portfolio"
          element={
            <PortfolioView
              portfolioData={portfolioData}
              loading={loading}
              error={error}
              isLoggedIn={isLoggedIn}
              handleLogout={handleLogout}
              navigate={navigate}
              fetchPortfolioData={fetchPortfolioData}
            />
          }
        />
        <Route
          path="/login"
          element={<Login onLoginSuccess={handleLoginSuccess} />}
        />
        <Route
          path="/devmode"
          element={
            isLoggedIn ? (
              <DevModePanel
                authToken={authToken}
                onClose={() => navigate("/")}
                onLogout={handleLogout}
              />
            ) : (
              <Login onLoginSuccess={handleLoginSuccess} />
            )
          }
        />
      </Routes>
      {showToTop && (
        <button
          aria-label="Subir al inicio"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-50 rounded-full bg-green-500 text-gray-900 hover:bg-green-400 active:scale-95 shadow-lg transition transform p-3 sm:p-4"
        >
          ↑
        </button>
      )}
    </div>
  );
}

export default App;
