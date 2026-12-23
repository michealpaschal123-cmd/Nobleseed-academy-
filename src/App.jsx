import { useEffect, useMemo, useState } from "react";
import { supabase } from "./lib/supabase";

const navItems = [["home","Home"],["explore","Explore courses"],["dashboard","My learning"],["profile","Profile"]];
const goTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

function Brand({onClick}) {
  return <button className="brand" onClick={onClick} aria-label="Nobleseed Academy home"><span className="brand-mark">N</span><span className="brand-name">NOBLESEED <i>ACADEMY</i></span></button>;
}
function Button({children,onClick,kind="primary",type="button",disabled=false}) {
  return <button type={type} disabled={disabled} className={`btn btn-${kind}`} onClick={onClick}>{children}</button>;
}
function EmptyState({icon="✳",title,body,action,onAction}) {
  return <div className="empty-state"><span className="empty-icon">{icon}</span><h3>{title}</h3><p>{body}</p>{action && <Button onClick={onAction} kind="outline">{action}</Button>}</div>;
}

export default function App() {
  const [page,setPage] = useState("home");
  const [authMode,setAuthMode] = useState("signin");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [showPassword,setShowPassword] = useState(false);
  const [notice,setNotice] = useState("");
  const [busy,setBusy] = useState(false);
  const [user,setUser] = useState(null);
  const [search,setSearch] = useState("");
  const [mobileMenu,setMobileMenu] = useState(false);

  const navigate = (next) => { setPage(next); setNotice(""); setMobileMenu(false); goTop(); };
  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({data}) => setUser(data.session?.user ?? null));
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_event,session) => setUser(session?.user ?? null));
    return () => subscription.unsubscribe();
  }, []);

  async function submitAuth(event) {
    event.preventDefault();
    if (!supabase) { setNotice("Account access is not connected yet. Please try again later."); return; }
    setBusy(true); setNotice("");
    let result;
    if (authMode === "signup") result = await supabase.auth.signUp({email,password});
    else if (authMode === "reset") result = await supabase.auth.resetPasswordForEmail(email,{redirectTo:window.location.origin});
    else result = await supabase.auth.signInWithPassword({email,password});
    setBusy(false);
    if (result.error) setNotice(result.error.message);
    else if (authMode === "signup") setNotice("Your account request was received. Check your email to confirm your address if confirmation is enabled.");
    else if (authMode === "reset") setNotice("If an account exists for that email, a password reset link has been sent.");
    else { setNotice("Welcome back. You're signed in."); navigate("dashboard"); }
  }
  async function signOut() {
    if (supabase) await supabase.auth.signOut();
    setUser(null); navigate("home");
  }
  const filtered = useMemo(() => [],[search]);

  function openAuth(mode="signin") { setAuthMode(mode); setNotice(""); navigate("auth"); }
  function Header() {
    return <header className="topbar">
      <Brand onClick={()=>navigate("home")}/>
      <nav className={mobileMenu?"main-nav nav-open":"main-nav"} aria-label="Main navigation">
        {navItems.map(([id,label])=><button key={id} className={page===id?"nav-link active":"nav-link"} onClick={()=>navigate(id)}>{label}</button>)}
      </nav>
      <div className="header-actions">{user ? <Button kind="soft" onClick={()=>navigate("dashboard")}>My account ↗</Button> : <Button kind="soft" onClick={()=>openAuth("signin")}>Sign in ↗</Button>}</div>
      <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={mobileMenu} onClick={()=>setMobileMenu(v=>!v)}>{mobileMenu?"×":"☰"}</button>
    </header>;
  }

  function Home() {
    return <><section className="hero wrap">
      <div className="hero-copy"><div className="eyebrow"><span/> KNOWLEDGE WITHOUT BORDERS</div><h1>Make room<br/>for <em>what’s next.</em></h1>
        <p className="hero-text">A new kind of learning space for curious minds. Choose your path, learn at your pace, and turn what you know into what you can do.</p>
        <div className="hero-actions"><Button onClick={()=>navigate("explore")}>Explore courses <span>↗</span></Button><Button kind="text" onClick={()=>openAuth("signup")}>Create an account →</Button></div>
        <div className="hero-note"><span className="live-dot"/> SELF-PACED LEARNING · OPEN TO THE WORLD</div>
      </div>
      <div className="hero-visual"><div className="visual-orbit orbit-a"/><div className="visual-orbit orbit-b"/><div className="visual-disc"/><div className="visual-type"><small>THE PURSUIT OF</small><strong>MORE.</strong><span>LEARN · GROW · BECOME</span></div><div className="visual-caption">A WORLD OF<br/>POSSIBILITY</div></div>
    </section>
    <div className="ticker"><span>LEARN WITH INTENTION</span><b>✳</b><span>GROW WITH FREEDOM</span><b>✳</b><span>GO BEYOND BORDERS</span></div>
    <section className="section wrap"><div className="eyebrow">01 — THE EXPERIENCE</div><div className="split"><h2>Your ambition.<br/><em>Your rhythm.</em></h2><div><p className="lead">Education should move with you. At Nobleseed Academy, learning is designed around your time, your curiosity, and the future you want to create.</p><div className="features"><article><b>01</b><h3>Learn at your pace</h3><p>Move through lessons on your own schedule.</p></article><article><b>02</b><h3>Learn from anywhere</h3><p>A learning experience built for a global community.</p></article><article><b>03</b><h3>Make progress visible</h3><p>Keep track of your journey as you grow.</p></article></div></div></div></section>
    <section className="catalogue-band"><div className="wrap"><div className="eyebrow">02 — THE COURSE LIBRARY</div><div className="catalogue-heading"><h2>Find your next<br/><em>beginning.</em></h2><p>Thoughtful courses. Practical knowledge.<br/>A world of new possibilities.</p></div><EmptyState title="The learning library is taking shape." body="New courses will appear here as they are curated and published." action="Visit course library" onAction={()=>navigate("explore")}/></div></section>
    <section className="join-band"><div className="eyebrow">03 — YOUR NEXT CHAPTER</div><h2>There’s more<br/>to <em>become.</em></h2><Button onClick={()=>openAuth("signup")}>Create your account ↗</Button></section></>;
  }

  function Auth() {
    const title = authMode==="signup"?"Start your journey.":authMode==="reset"?"Reset your password.":"Welcome back.";
    return <section className="auth-page"><div className="auth-card"><div className="eyebrow">NOBLESEED ACADEMY</div><h1>{title}</h1><p>{authMode==="signup"?"Create your student account and make space for what’s next.":authMode==="reset"?"Enter your email and we’ll send a secure reset link.":"Sign in to continue where your learning left off."}</p>
      <form onSubmit={submitAuth}><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required autoComplete="email" placeholder="you@example.com"/></label>{authMode!=="reset"&&<label>Password<div className="password-wrap"><input type={showPassword?"text":"password"} value={password} onChange={e=>setPassword(e.target.value)} required minLength="8" autoComplete={authMode==="signup"?"new-password":"current-password"} placeholder="At least 8 characters"/><button type="button" onClick={()=>setShowPassword(v=>!v)}>{showPassword?"Hide":"Show"}</button></div></label>}
      {authMode==="signin"&&<button className="forgot-link" type="button" onClick={()=>{setAuthMode("reset");setNotice("");}}>Forgot password?</button>}
      <Button type="submit" disabled={busy}>{busy?"Please wait…":authMode==="signup"?"Create student account ↗":authMode==="reset"?"Send reset link ↗":"Sign in ↗"}</Button></form>
      {notice&&<div className="notice" role="status">{notice}</div>}
      <div className="auth-switch">{authMode==="signup"?"Already have an account?":authMode==="reset"?"Remembered your password?":"New to the academy?"} <button onClick={()=>{setAuthMode(authMode==="signup"||authMode==="reset"?"signin":"signup");setNotice("");}}>{authMode==="signup"||authMode==="reset"?"Sign in":"Create account"}</button></div>
      <button className="back-link" onClick={()=>navigate("home")}>← Back to homepage</button>
    </div></section>;
  }

  function Explore() {
    return <section className="page-content wrap"><div className="eyebrow">THE COURSE LIBRARY</div><div className="page-heading"><div><h1>Explore <em>learning.</em></h1><p>Find a subject that moves you forward.</p></div><div className="search-box"><span>⌕</span><input aria-label="Search courses" placeholder="Search courses" value={search} onChange={e=>setSearch(e.target.value)}/></div></div>
      {filtered.length===0?<EmptyState icon="⌕" title={search?"No courses found yet.":"Courses are coming into focus."} body={search?"Try another search, or check back as new courses are published.":"Our course library is being prepared. Published courses will appear here for you to explore and enrol in."} action="View course details layout" onAction={()=>navigate("details")}/>:null}
    </section>;
  }

  function CourseDetails() {\n    return <section className="page-content wrap"><div className="eyebrow">COURSE INFORMATION</div><div className="page-heading"><div><h1>Course <em>details.</em></h1><p>Course descriptions, curriculum, pricing and enrolment information.</p></div><Button kind="outline" onClick={()=>navigate("explore")}>← Course library</Button></div><EmptyState title="No published course selected." body="When a course is published, its full description, curriculum, price and enrolment options will appear on this page. No payment or enrolment has been processed." action="Back to course library" onAction={()=>navigate("explore")}/></section>;\n  }\n\n  function Dashboard() {
    if (!user) return <section className="page-content wrap"><EmptyState title="Your learning space awaits." body="Sign in to access your student dashboard and learning activity." action="Student sign in" onAction={()=>openAuth("signin")}/></section>;
    return <section className="page-content wrap"><div className="eyebrow">STUDENT SPACE</div><div className="page-heading"><div><h1>Welcome back<em>.</em></h1><p>{user.email}</p></div><Button kind="outline" onClick={()=>navigate("explore")}>Explore courses ↗</Button></div><div className="dashboard-grid"><div className="dashboard-card"><span className="card-kicker">YOUR LEARNING</span><h2>Every new skill<br/>starts somewhere.</h2><p>Your enrolled courses and progress will appear here.</p><Button onClick={()=>navigate("explore")}>Browse the library</Button></div><div className="dashboard-card light-card"><span className="card-kicker">YOUR ACHIEVEMENTS</span><h2>Keep growing.</h2><p>Certificates you earn will be collected in your profile.</p><Button kind="outline" onClick={()=>navigate("certificates")}>View certificates</Button></div></div><div className="quick-links"><button onClick={()=>navigate("learning")}>Learning workspace <span>↗</span></button><button onClick={()=>navigate("profile")}>Account profile <span>↗</span></button><button onClick={signOut}>Sign out <span>↗</span></button></div></section>;
  }

  function Learning() {
    return <section className="page-content wrap"><div className="eyebrow">LEARNING WORKSPACE</div><div className="page-heading"><div><h1>Keep your <em>momentum.</em></h1><p>Your lessons, modules and learning progress.</p></div><Button kind="outline" onClick={()=>navigate("dashboard")}>← Dashboard</Button></div><EmptyState title="No active course yet." body="When you enrol in a course, your lessons and learning progress will be available here." action="Explore courses" onAction={()=>navigate("explore")}/></section>;
  }

  function Profile() {
    return <section className="page-content wrap"><div className="eyebrow">YOUR ACCOUNT</div><div className="page-heading"><div><h1>Your <em>profile.</em></h1><p>Manage your Nobleseed Academy account.</p></div></div>{user?<div className="profile-panel"><div className="avatar">{(user.email||"S").slice(0,1).toUpperCase()}</div><div><span className="card-kicker">STUDENT EMAIL</span><h3>{user.email}</h3><p>Your account is connected.</p></div><Button kind="outline" onClick={signOut}>Sign out</Button></div>:<EmptyState title="Sign in to view your profile." body="Your account information will be available here after you sign in." action="Sign in" onAction={()=>openAuth("signin")}/>}<div className="profile-links"><button onClick={()=>navigate("certificates")}>My certificates <span>↗</span></button><button onClick={()=>navigate("dashboard")}>Student dashboard <span>↗</span></button></div></section>;
  }

  function Certificates() {
    return <section className="page-content wrap"><div className="eyebrow">YOUR ACHIEVEMENTS</div><div className="page-heading"><div><h1>Certificates<em>.</em></h1><p>Recognise every milestone in your learning journey.</p></div><Button kind="outline" onClick={()=>navigate("profile")}>← Profile</Button></div><EmptyState title="Your certificates will live here." body="Complete eligible courses to see your certificates here when certificate issuing is enabled." action="Go to my learning" onAction={()=>navigate("dashboard")}/></section>;
  }

  const screens = {home:<Home/>,auth:<Auth/>,explore:<Explore/>,details:<CourseDetails/>,dashboard:<Dashboard/>,learning:<Learning/>,profile:<Profile/>,certificates:<Certificates/>};
  return <main className="site-shell"><Header/>{screens[page]||<Home/>}<footer className="footer"><Brand onClick={()=>navigate("home")}/><span>LEARN WITHOUT LIMITS.</span><span>© {new Date().getFullYear()} NOBLESEED ACADEMY</span></footer></main>;
}
