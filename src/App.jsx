import { useState } from "react";
import { supabase } from "./lib/supabase";

export default function App() {
  const [mode, setMode] = useState("home");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  async function authenticate(event) {
    event.preventDefault();
    if (!supabase) {
      setNotice("Authentication is not configured yet. The Supabase connection will be added during setup.");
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

  return <main className="site-shell">
    <header className="topbar">
      <a className="brand" href="#" onClick={() => setMode("home")}><span className="brand-mark">N</span><span>NOBLESEED<span className="brand-light"> ACADEMY</span></span></a>
      <nav><a href="#approach">Our approach</a><a href="#catalogue">Explore learning</a></nav>
      <button className="nav-cta" onClick={() => setMode("signin")}>Student sign in <span>↗</span></button>
    </header>

    <section className="hero">
      <div className="hero-copy">
        <div className="eyebrow"><span className="eyebrow-line"></span> KNOWLEDGE WITHOUT BORDERS</div>
        <h1>Make room<br/>for <em>what’s next.</em></h1>
        <p className="hero-text">A new kind of learning space for curious minds. Choose your path, learn at your pace, and turn what you know into what you can do.</p>
        <div className="hero-actions"><button className="primary-btn" onClick={() => {setMode("signup"); window.scrollTo({top:0,behavior:"smooth"});}}>Begin your journey <span>↗</span></button><a className="text-link" href="#approach">Discover the academy <span>↓</span></a></div>
        <div className="hero-note"><span className="note-dot"></span> SELF-PACED LEARNING · OPEN TO THE WORLD</div>
      </div>
      <div className="hero-art" aria-label="Abstract editorial illustration">
        <div className="art-orbit orbit-one"></div><div className="art-orbit orbit-two"></div><div className="art-sun"></div>
        <div className="art-panel"><span>THE PURSUIT OF</span><strong>MORE.</strong><small>LEARN · GROW · BECOME</small></div>
        <div className="art-index">01 / 03</div><div className="art-caption">A WORLD OF<br/>POSSIBILITY</div>
      </div>
    </section>

    <section className="ticker"><span>LEARN WITH INTENTION</span><i>✳</i><span>GROW WITH FREEDOM</span><i>✳</i><span>GO BEYOND BORDERS</span><i>✳</i></section>

    <section className="approach section" id="approach">
      <div className="section-kicker">01 — THE EXPERIENCE</div>
      <div className="approach-grid"><h2>Your ambition.<br/><em>Your rhythm.</em></h2><div><p className="section-lead">Education should move with you. At Nobleseed Academy, learning is designed around your time, your curiosity, and the future you want to create.</p><div className="feature-row"><div><b>01</b><strong>Learn at your pace</strong><span>Move through lessons on your own schedule.</span></div><div><b>02</b><strong>Learn from anywhere</strong><span>A learning experience built for a global community.</span></div><div><b>03</b><strong>Make progress visible</strong><span>Keep track of your journey as you grow.</span></div></div></div></div>
    </section>

    <section className="catalogue section" id="catalogue"><div className="catalogue-head"><div><div className="section-kicker">02 — THE COURSE LIBRARY</div><h2>Find your next<br/><em>beginning.</em></h2></div><p>Thoughtful courses. Practical knowledge.<br/>A world of new possibilities.</p></div><div className="empty-catalogue"><span className="empty-star">✳</span><div><strong>The learning library is taking shape.</strong><p>New courses will appear here as they are curated and published.</p></div><span className="empty-index">COMING INTO FOCUS</span></div></section>

    <section className="join-section"><div className="section-kicker">03 — YOUR NEXT CHAPTER</div><h2>There’s more<br/>to <em>become.</em></h2><button className="primary-btn light-btn" onClick={() => {setMode("signup");window.scrollTo({top:0,behavior:"smooth"});}}>Create your account <span>↗</span></button></section>

    <footer><a className="brand footer-brand" href="#"><span className="brand-mark">N</span><span>NOBLESEED<span className="brand-light"> ACADEMY</span></span></a><span>LEARN WITHOUT LIMITS.</span><span>© {new Date().getFullYear()} NOBLESEED ACADEMY</span></footer>

    {mode !== "home" && <div className="auth-overlay" role="dialog" aria-modal="true" aria-label="Student account">
      <div className="auth-card"><button className="close-btn" onClick={() => {setMode("home");setNotice("");}} aria-label="Close">×</button><div className="section-kicker">NOBLESEED ACADEMY</div><h2>{mode === "signup" ? "Start your journey." : "Welcome back."}</h2><p>{mode === "signup" ? "Create your student account and make space for what’s next." : "Sign in to continue where your learning left off."}</p>
        <form onSubmit={authenticate}><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email" placeholder="you@example.com"/></label><label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} required minLength="8" autoComplete={mode === "signup" ? "new-password" : "current-password"} placeholder="At least 8 characters"/></label><button className="primary-btn auth-submit" disabled={busy}>{busy ? "Please wait…" : mode === "signup" ? "Create student account ↗" : "Sign in ↗"}</button></form>
        {notice && <div className="notice" role="status">{notice}</div>}<div className="switch-mode">{mode === "signup" ? "Already have an account?" : "New to the academy?"} <button onClick={() => {setMode(mode === "signup" ? "signin" : "signup");setNotice("");}}>{mode === "signup" ? "Sign in" : "Create account"}</button></div>
      </div>
    </div>}
  </main>;
}
