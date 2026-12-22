import { useState } from "react";
import { supabase } from "./lib/supabase";

const photos = {
  hero: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2200&q=90",
  class: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=88",
  study: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=88",
  library: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=1200&q=88",
  campus: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1200&q=88",
};

export default function App() {
  const [mode, setMode] = useState("home");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  async function authenticate(event) {
    event.preventDefault();
    if (!supabase) {
      setNotice("Authentication is not configured yet. Please contact the academy.");
      return;
    }
    setBusy(true);
    setNotice("");
    const result = mode === "signup"
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    setNotice(result.error ? result.error.message : mode === "signup"
      ? "Account created. Check your email if confirmation is enabled."
      : "You are signed in.");
  }

  const openAccount = (nextMode) => {
    setMode(nextMode);
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return <main className="site-shell">
    <header className="topbar">
      <a className="brand" href="#home" onClick={() => setMode("home")} aria-label="Nobleseed Academy home">
        <span className="brand-mark">N</span><span className="brand-name">NOBLESEED<span>ACADEMY</span></span>
      </a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "×" : "☰"}</button>
      <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
        <a href="#programmes" onClick={() => setMenuOpen(false)}>Explore learning</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About us</a>
        <a href="#experience" onClick={() => setMenuOpen(false)}>The experience</a>
      </nav>
      <div className="nav-actions"><button className="nav-login" onClick={() => openAccount("signin")}>Log in</button><button className="nav-join" onClick={() => openAccount("signup")}>Get started <span>↗</span></button></div>
    </header>

    <section className="hero" id="home">
      <img className="hero-image" src={photos.hero} alt="Students learning and collaborating together" />
      <div className="hero-wash"></div>
      <div className="hero-content">
        <div className="eyebrow"><i></i> A WORLD OF LEARNING, OPEN TO YOU</div>
        <h1>Make your next<br/>move <span>count.</span></h1>
        <p>Discover new ideas. Build real-world knowledge. Learn on your terms with an academy designed for curious minds and ambitious futures.</p>
        <div className="hero-actions"><button className="button-primary" onClick={() => openAccount("signup")}>Start learning <b>↗</b></button><a href="#programmes" className="text-link">Explore the academy <span>↓</span></a></div>
        <div className="hero-note"><span className="note-line"></span><span>SELF-PACED</span><span>·</span><span>GLOBAL ACCESS</span><span>·</span><span>BUILT AROUND YOU</span></div>
      </div>
      <div className="hero-side-label">NOBLESEED ACADEMY <span>— KNOWLEDGE WITHOUT BORDERS</span></div>
      <div className="hero-image-caption"><span className="caption-dot"></span> LEARN BEYOND LIMITS</div>
    </section>

    <section className="intro-band" id="about">
      <div className="intro-label">01 / THE ACADEMY</div>
      <div className="intro-main"><h2>Education should<br/>move at <span>your pace.</span></h2><div className="intro-detail"><p>Nobleseed Academy is a digital space for people who want more from learning. Explore ideas, strengthen your skills and shape your own path — wherever you are in the world.</p><a href="#experience" className="under-link">Discover our approach <span>↗</span></a></div></div>
      <div className="intro-visual"><img src={photos.class} alt="Learners sharing ideas in a collaborative study session"/><div className="visual-tag"><strong>LEARN</strong><span>WITHOUT BORDERS</span></div></div>
    </section>

    <section className="programmes-section" id="programmes">
      <div className="section-topline"><span>02 / EXPLORE POSSIBILITIES</span><span>YOUR JOURNEY STARTS HERE</span></div>
      <div className="programmes-heading"><h2>Find what<br/><span>moves you.</span></h2><p>Learning is personal. Find a direction that inspires you, then give yourself the space to grow.</p></div>
      <div className="programme-grid">
        <article className="programme-card programme-feature"><img src={photos.study} alt="A learner studying on a laptop"/><div className="programme-overlay"></div><div className="programme-info"><span>01 — FLEXIBLE LEARNING</span><h3>Your time.<br/>Your rhythm.</h3><p>Make progress in a way that fits your life.</p></div><span className="card-arrow">↗</span></article>
        <article className="programme-card"><img src={photos.library} alt="Notebook and learning materials"/><div className="programme-overlay"></div><div className="programme-info"><span>02 — PERSONAL GROWTH</span><h3>Stay curious.</h3><p>Keep discovering. Keep becoming.</p></div><span className="card-arrow">↗</span></article>
        <article className="programme-card"><img src={photos.campus} alt="Modern university campus"/><div className="programme-overlay"></div><div className="programme-info"><span>03 — GLOBAL MINDSET</span><h3>Think bigger.</h3><p>Let knowledge take you further.</p></div><span className="card-arrow">↗</span></article>
      </div>
      <div className="library-footer"><div className="library-icon">✳</div><div><strong>A growing library of ideas.</strong><p>New courses and learning opportunities will be added as they are curated and published.</p></div><span>MORE TO COME</span></div>
    </section>

    <section className="experience-section" id="experience">
      <div className="experience-image"><img src={photos.hero} alt="Students working together in a bright learning environment"/><div className="experience-image-note">A NEW WAY<br/>TO MOVE FORWARD</div></div>
      <div className="experience-copy"><div className="eyebrow dark-eyebrow">03 / THE NOBLESEED EXPERIENCE</div><h2>Learn with<br/><span>purpose.</span></h2><p>We believe education is not simply about what you know. It is about what you can imagine, question and make possible with that knowledge.</p><div className="experience-points"><div><b>01</b><span><strong>Be curious</strong><small>Ask questions. Explore new perspectives.</small></span></div><div><b>02</b><span><strong>Own your journey</strong><small>Build a learning rhythm that works for you.</small></span></div><div><b>03</b><span><strong>Go further</strong><small>Turn what you learn into what comes next.</small></span></div></div></div>
    </section>

    <section className="closing-section"><div className="closing-orb"></div><div className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</div><h2>There is more<br/> <span>within reach.</span></h2><p>Take the first step. Your next opportunity could start with one new idea.</p><button className="button-primary" onClick={() => openAccount("signup")}>Join Nobleseed Academy <b>↗</b></button></section>

    <footer className="footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">N</span><span className="brand-name">NOBLESEED<span>ACADEMY</span></span></a><span className="footer-motto">KNOWLEDGE WITHOUT BORDERS.</span><span className="copyright">© {new Date().getFullYear()} NOBLESEED ACADEMY</span></footer>

    {mode !== "home" && <div className="auth-overlay" role="dialog" aria-modal="true" aria-label="Student account"><div className="auth-card"><button className="close-btn" onClick={() => {setMode("home");setNotice("");}} aria-label="Close">×</button><div className="auth-mark">N</div><div className="auth-kicker">NOBLESEED ACADEMY</div><h2>{mode === "signup" ? "Your journey starts here." : "Welcome back."}</h2><p>{mode === "signup" ? "Create your student account and make space for what’s next." : "Sign in to continue where your learning left off."}</p><form onSubmit={authenticate}><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email" placeholder="you@example.com"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength="8" autoComplete={mode === "signup" ? "new-password" : "current-password"} placeholder="At least 8 characters"/></label><button className="button-primary auth-submit" disabled={busy}>{busy ? "Please wait…" : mode === "signup" ? "Create student account ↗" : "Log in ↗"}</button></form>{notice && <div className="notice" role="status">{notice}</div>}<div className="switch-mode">{mode === "signup" ? "Already have an account?" : "New to the academy?"} <button onClick={() => {setMode(mode === "signup" ? "signin" : "signup");setNotice("");}}>{mode === "signup" ? "Log in" : "Create account"}</button></div></div></div>}
  </main>;
}
