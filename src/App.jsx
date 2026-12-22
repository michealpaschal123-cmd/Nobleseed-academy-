import { useState } from "react";
import { supabase } from "./lib/supabase";

const photos = {
  hero: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=2200&q=88",
  study: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85",
  library: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85",
  campus: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1400&q=85",
  notebook: "https://images.unsplash.com/photo-1456324504439-367cee3b3c32?auto=format&fit=crop&w=1000&q=85",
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
        <span className="brand-mark">N</span><span className="brand-name">NOBLESEED <i>ACADEMY</i></span>
      </a>
      <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? "×" : "☰"}</button>
      <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
        <a href="#academy" onClick={() => setMenuOpen(false)}>The academy</a>
        <a href="#learning" onClick={() => setMenuOpen(false)}>Learning</a>
        <a href="#approach" onClick={() => setMenuOpen(false)}>Our approach</a>
      </nav>
      <button className="nav-cta" onClick={() => openAccount("signin")}>Student sign in <span>↗</span></button>
    </header>

    <section className="hero" id="home">
      <img className="hero-image" src={photos.hero} alt="University students gathered together for a collaborative learning session" />
      <div className="hero-shade"></div>
      <div className="hero-content">
        <div className="hero-kicker"><span></span> KNOWLEDGE WITHOUT BORDERS</div>
        <h1>The world is<br />your <em>classroom.</em></h1>
        <p>A new generation of learning starts with curiosity. Discover knowledge, build practical skills and move confidently towards what comes next.</p>
        <div className="hero-buttons">
          <button className="primary-btn" onClick={() => openAccount("signup")}>Begin your journey <span>↗</span></button>
          <a className="hero-link" href="#learning">Explore the academy <span>↓</span></a>
        </div>
      </div>
      <div className="hero-bottom"><span>SELF-PACED LEARNING</span><b>·</b><span>OPEN TO THE WORLD</span><span className="hero-scroll">SCROLL TO DISCOVER ↓</span></div>
      <div className="hero-counter">01 <i>/</i> 04</div>
    </section>

    <section className="intro-section" id="academy">
      <div className="intro-image-wrap"><img src={photos.study} alt="Students collaborating around a table" /><span className="image-stamp">LEARN<br/>TOGETHER</span></div>
      <div className="intro-copy"><div className="section-kicker">01 — A DIFFERENT KIND OF ACADEMY</div><h2>Curiosity has<br />no <em>boundaries.</em></h2><p className="intro-lead">We believe learning should fit the ambition of the learner — not the other way around.</p><p className="body-copy">Nobleseed Academy is a digital learning space for curious minds everywhere. Explore ideas, develop useful skills and shape your own path through flexible, self-paced learning.</p><a className="under-link" href="#approach">Discover our philosophy <span>↗</span></a></div>
    </section>

    <section className="learning-section" id="learning">
      <div className="section-heading"><div><div className="section-kicker">02 — YOUR LEARNING JOURNEY</div><h2>Make knowledge<br /><em>move with you.</em></h2></div><p>Find a subject that sparks something. Learn in your own time, from wherever you are.</p></div>
      <div className="learning-grid">
        <article className="learning-card card-large"><img src={photos.library} alt="Learner working on a laptop" /><div className="card-overlay"></div><div className="card-content"><span>01 / FLEXIBLE BY DESIGN</span><h3>Learn at<br />your pace.</h3><p>Build a learning rhythm that works for your life.</p></div></article>
        <article className="learning-card"><img src={photos.notebook} alt="Open notebook and study materials" /><div className="card-overlay"></div><div className="card-content"><span>02 / BUILT FOR CURIOSITY</span><h3>Follow what<br />moves you.</h3><p>Explore ideas and grow your capabilities.</p></div></article>
        <article className="learning-card"><img src={photos.campus} alt="University campus with students" /><div className="card-overlay"></div><div className="card-content"><span>03 / WITHOUT BORDERS</span><h3>Go beyond<br />your horizon.</h3><p>Access your learning wherever the journey takes you.</p></div></article>
      </div>
      <div className="catalogue-note"><span className="note-symbol">✳</span><div><strong>The course library is growing.</strong><p>New learning opportunities will appear here as they are curated and published.</p></div><span className="note-status">MORE TO DISCOVER</span></div>
    </section>

    <section className="approach-section" id="approach">
      <div className="approach-photo"><img src={photos.hero} alt="A group of learners sharing ideas" /></div>
      <div className="approach-copy"><div className="section-kicker">03 — THE NOBLESEED APPROACH</div><h2>Learn with<br /><em>intention.</em></h2><p>Education is more than collecting information. It is the confidence to question, the courage to create and the ability to turn knowledge into meaningful action.</p><div className="principles"><div><b>01</b><span><strong>Stay curious</strong><small>Keep asking better questions.</small></span></div><div><b>02</b><span><strong>Own your growth</strong><small>Take charge of your learning journey.</small></span></div><div><b>03</b><span><strong>Think beyond borders</strong><small>Let your ideas travel further.</small></span></div></div></div>
    </section>

    <section className="closing-section"><div className="closing-kicker">YOUR NEXT CHAPTER STARTS HERE</div><h2>Make room for<br /><em>what’s possible.</em></h2><p>One idea can change your direction. Start exploring yours.</p><button className="primary-btn closing-btn" onClick={() => openAccount("signup")}>Join Nobleseed Academy <span>↗</span></button></section>

    <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">N</span><span className="brand-name">NOBLESEED <i>ACADEMY</i></span></a><span className="footer-motto">KNOWLEDGE WITHOUT BORDERS.</span><span className="copyright">© {new Date().getFullYear()} NOBLESEED ACADEMY</span></footer>

    {mode !== "home" && <div className="auth-overlay" role="dialog" aria-modal="true" aria-label="Student account">
      <div className="auth-card"><button className="close-btn" onClick={() => {setMode("home");setNotice("");}} aria-label="Close">×</button><div className="section-kicker">NOBLESEED ACADEMY</div><h2>{mode === "signup" ? "Start your journey." : "Welcome back."}</h2><p>{mode === "signup" ? "Create your student account and make space for what’s next." : "Sign in to continue where your learning left off."}</p>
        <form onSubmit={authenticate}><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email" placeholder="you@example.com"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength="8" autoComplete={mode === "signup" ? "new-password" : "current-password"} placeholder="At least 8 characters"/></label><button className="primary-btn auth-submit" disabled={busy}>{busy ? "Please wait…" : mode === "signup" ? "Create student account ↗" : "Sign in ↗"}</button></form>
        {notice && <div className="notice" role="status">{notice}</div>}<div className="switch-mode">{mode === "signup" ? "Already have an account?" : "New to the academy?"} <button onClick={() => {setMode(mode === "signup" ? "signin" : "signup");setNotice("");}}>{mode === "signup" ? "Sign in" : "Create account"}</button></div>
      </div>
    </div>}
  </main>;
}
