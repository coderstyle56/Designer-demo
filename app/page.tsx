"use client";
import { useState, useEffect, useRef } from "react";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const exhibitions = [
  { id: 1, name: "Lifestyle & Fashion Expo", city: "Lucknow", venue: "Indira Gandhi Pratishthan", date: "Apr 12–15, 2025", category: "Fashion", stalls: 180, available: 23, image: "🛍️", tag: "Hot" },
  { id: 2, name: "Home Décor & Furniture Mela", city: "Kanpur", venue: "Green Park Exhibition Ground", date: "Apr 20–23, 2025", category: "Home & Living", stalls: 220, available: 41, image: "🏠", tag: "Filling Fast" },
  { id: 3, name: "Jewellery & Wedding Showcase", city: "Agra", venue: "Taj View Convention Centre", date: "May 3–6, 2025", category: "Jewellery", stalls: 150, available: 18, image: "💍", tag: "Premium" },
  { id: 4, name: "Food & Hospitality Trade Fair", city: "Varanasi", venue: "BHU Exhibition Hall", date: "May 10–12, 2025", category: "Food", stalls: 130, available: 55, image: "🍽️", tag: "Open" },
  { id: 5, name: "Tech & Electronics Expo", city: "Noida", venue: "Expo Mart, Greater Noida", date: "May 18–21, 2025", category: "Technology", stalls: 280, available: 62, image: "💻", tag: "Open" },
  { id: 6, name: "Kids & Education Fair", city: "Meerut", venue: "Victoria Park Ground", date: "Jun 1–3, 2025", category: "Education", stalls: 100, available: 34, image: "📚", tag: "Open" },
];

const stats = [
  { value: "150+", label: "Exhibitions Organised", icon: "🏛️" },
  { value: "400+", label: "Enquiries Daily", icon: "📩" },
  { value: "12+",  label: "Cities Covered",        icon: "📍" },
  { value: "50K+", label: "Happy Visitors",         icon: "👥" },
];

const cities = ["All", "Lucknow", "Kanpur", "Agra", "Varanasi", "Noida", "Meerut"];

const testimonials = [
  { name: "Ramesh Agarwal",  business: "Agarwal Jewels, Lucknow",    text: "Dahleez ka exhibition humare business ke liye game-changer raha. 3 din mein 200+ quality leads mile." },
  { name: "Priya Sharma",    business: "Priya's Boutique, Kanpur",   text: "Bahut hi professional team. Stall setup se lekar footfall tak — sab kuch top-class tha." },
  { name: "Mohammad Rizwan", business: "Rizwan Electronics, Agra",   text: "Teen exhibitions participate kiye hain. Har baar ROI expectations se zyada raha." },
];

const tagConfig: Record<string, { bg: string; color: string }> = {
  Hot:            { bg: "rgba(139,26,42,0.9)",  color: "#FFB4B4" },
  "Filling Fast": { bg: "rgba(120,75,10,0.9)",  color: "#FFD580" },
  Premium:        { bg: "rgba(20,40,90,0.9)",   color: "#93C5FD" },
  Open:           { bg: "rgba(10,60,35,0.9)",   color: "#6EE7B7" },
};

// ─── SHARED CSS injected once ─────────────────────────────────────────────────

const globalStyles = `
  @keyframes wa-pulse {
    0%,100% { box-shadow: 0 4px 24px rgba(37,211,102,0.4); }
    50%      { box-shadow: 0 4px 40px rgba(37,211,102,0.7); }
  }
  @keyframes marquee { from { transform:translateX(0); } to { transform:translateX(-50%); } }
  @keyframes dot-pulse { 0%,100%{opacity:1;} 50%{opacity:0.3;} }

  .marquee-track { animation: marquee 22s linear infinite; }

  .nav-link:hover  { color: #C9963E !important; }
  .nav-cta:hover   { opacity: 0.85; }
  .exh-card:hover  { transform: translateY(-5px); box-shadow: 0 20px 48px rgba(201,150,62,0.13); }
  .testi-card:hover{ transform: translateY(-4px); box-shadow: 0 16px 40px rgba(201,150,62,0.1); }
  .wa-btn:hover    { transform: scale(1.1); }

  input::placeholder, textarea::placeholder, select::placeholder { color: rgba(250,246,238,0.28); }
  input:focus, textarea:focus, select:focus {
    outline: none;
    border-color: rgba(201,150,62,0.65) !important;
    box-shadow: 0 0 0 3px rgba(201,150,62,0.12);
  }
  select option { background: #161310; color: #FAF6EE; }

  /* ── Responsive breakpoints ── */
  @media (max-width: 900px) {
    .booking-grid  { grid-template-columns: 1fr !important; }
    .desktop-nav   { display: none !important; }
    .mobile-menu-btn { display: flex !important; }
  }
  @media (max-width: 640px) {
    .form-row { grid-template-columns: 1fr !important; }
    .hero-ctas { flex-direction: column !important; }
    .hero-stats{ gap: 28px !important; }
  }
`;

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const links = [
    { label: "Home",        href: "#home" },
    { label: "Exhibitions", href: "#exhibitions" },
    { label: "About",       href: "#stats" },
    { label: "Book Stall",  href: "#booking" },
    { label: "Contact",     href: "#contact" },
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
      transition: "all 0.4s",
      padding: scrolled ? "12px 0" : "20px 0",
      background: scrolled ? "rgba(10,8,6,0.96)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(201,150,62,0.15)" : "none",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

        {/* Logo */}
        <a href="#home" style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none" }}>
          <div style={{ width: 40, height: 40, borderRadius: 4, background: "linear-gradient(135deg,#E8B96A,#C9963E)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 18, color: "#0E0C0A", flexShrink: 0 }}>D</div>
          <div>
            <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 18, color: "#FAF6EE", lineHeight: 1.1 }}>Dahleez</div>
            <div style={{ fontSize: 10, letterSpacing: "0.2em", textTransform: "uppercase", color: "#C9963E", lineHeight: 1 }}>Exhibitions</div>
          </div>
        </a>

        {/* Desktop */}
        <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: 32 }}>
          {links.map(l => (
            <a key={l.label} href={l.href} className="nav-link"
              style={{ fontSize: 14, color: "rgba(250,246,238,0.65)", textDecoration: "none", letterSpacing: "0.02em", transition: "color 0.2s" }}>
              {l.label}
            </a>
          ))}
          <a href="#booking" className="nav-cta" style={{ background: "linear-gradient(135deg,#C9963E,#9A6F22)", color: "#0E0C0A", padding: "10px 22px", borderRadius: 4, fontSize: 14, fontWeight: 700, textDecoration: "none", transition: "opacity 0.2s", whiteSpace: "nowrap" }}>
            Book Stall →
          </a>
        </div>

        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-menu-btn"
          style={{ background: "none", border: "none", cursor: "pointer", padding: 8, display: "none", flexDirection: "column", gap: 5 }}>
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: "block", width: 24, height: 2, background: "#C9963E", borderRadius: 2, transition: "all 0.3s",
              transform: menuOpen ? (i===0 ? "rotate(45deg) translate(5px,5px)" : i===2 ? "rotate(-45deg) translate(5px,-5px)" : "scaleX(0)") : "none",
            }}/>
          ))}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: "rgba(10,8,6,0.98)", borderTop: "1px solid rgba(201,150,62,0.12)", padding: "20px 32px", display: "flex", flexDirection: "column", gap: 4 }}>
          {links.map(l => (
            <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)}
              style={{ fontSize: 16, color: "rgba(250,246,238,0.8)", textDecoration: "none", padding: "12px 0", borderBottom: "1px solid rgba(201,150,62,0.07)" }}>
              {l.label}
            </a>
          ))}
          <a href="#booking" onClick={() => setMenuOpen(false)} style={{ background: "linear-gradient(135deg,#C9963E,#9A6F22)", color: "#0E0C0A", padding: "14px", borderRadius: 4, fontWeight: 700, textAlign: "center", textDecoration: "none", marginTop: 12, fontSize: 15 }}>
            Book Your Stall
          </a>
        </div>
      )}
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section id="home" style={{
      minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center",
      position: "relative", overflow: "hidden",
      background: "radial-gradient(ellipse at 20% 60%,rgba(139,26,42,0.12) 0%,transparent 55%), radial-gradient(ellipse at 80% 20%,rgba(201,150,62,0.07) 0%,transparent 50%), #0E0C0A",
    }}>
      <div style={{ position: "absolute", inset: 0, pointerEvents: "none", backgroundImage: "linear-gradient(rgba(201,150,62,0.035) 1px,transparent 1px),linear-gradient(90deg,rgba(201,150,62,0.035) 1px,transparent 1px)", backgroundSize: "80px 80px" }}/>

      {/* Corner accents */}
      {[{top:88,left:32},{top:88,right:32},{bottom:88,left:32},{bottom:88,right:32}].map((pos,i) => (
        <div key={i} style={{ position:"absolute",...pos, width:28, height:28,
          borderTop:    i < 2   ? "1px solid rgba(201,150,62,0.22)" : "none",
          borderBottom: i >= 2  ? "1px solid rgba(201,150,62,0.22)" : "none",
          borderLeft:  (i===0||i===2) ? "1px solid rgba(201,150,62,0.22)" : "none",
          borderRight: (i===1||i===3) ? "1px solid rgba(201,150,62,0.22)" : "none",
        }}/>
      ))}

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "140px 32px 100px", width: "100%", position: "relative", zIndex: 1 }}>
        {/* Badge */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px", borderRadius: 4, background: "rgba(201,150,62,0.08)", border: "1px solid rgba(201,150,62,0.25)", marginBottom: 36 }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#C9963E", display: "block", animation: "dot-pulse 2s infinite" }}/>
          <span style={{ fontSize: 11, letterSpacing: "0.22em", textTransform: "uppercase", color: "#C9963E", fontWeight: 600 }}>North India&apos;s Premier Exhibition Platform</span>
        </div>

        {/* Heading */}
        <h1 style={{ fontFamily: "'Playfair Display',serif", margin: "0 0 28px", lineHeight: 1.0, padding: 0 }}>
          <span style={{ display: "block", fontSize: "clamp(42px,7vw,86px)", fontWeight: 900, color: "#FAF6EE" }}>North India&apos;s</span>
          <span style={{ display: "block", fontSize: "clamp(42px,7vw,86px)", fontWeight: 900, background: "linear-gradient(135deg,#E8B96A 0%,#C9963E 45%,#9A6F22 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Biggest Exhibition</span>
          <span style={{ display: "block", fontSize: "clamp(42px,7vw,86px)", fontWeight: 900, color: "#FAF6EE" }}>Brand</span>
        </h1>

        {/* Sub */}
        <p style={{ fontSize: "clamp(15px,1.8vw,18px)", color: "rgba(250,246,238,0.52)", maxWidth: 500, lineHeight: 1.8, margin: "0 0 40px" }}>
          Apna business badhaiye humare premium exhibition platforms ke zariye. 150+ successful exhibitions aur 400+ daily enquiries — yahi hai Dahleez ka power.
        </p>

        {/* CTAs */}
        <div className="hero-ctas" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
          <a href="#exhibitions" style={{ background: "linear-gradient(135deg,#C9963E,#9A6F22)", color: "#0E0C0A", padding: "14px 32px", borderRadius: 4, fontWeight: 700, fontSize: 15, textDecoration: "none", letterSpacing: "0.04em" }}>Exhibitions Dekhiye →</a>
          <a href="#booking" style={{ border: "1px solid rgba(201,150,62,0.4)", color: "#C9963E", padding: "14px 32px", borderRadius: 4, fontWeight: 600, fontSize: 15, textDecoration: "none", letterSpacing: "0.04em", background: "rgba(201,150,62,0.05)", transition: "all 0.2s" }}>Stall Book Karein</a>
        </div>

        {/* Mini stats */}
        <div className="hero-stats" style={{ display: "flex", gap: 52, marginTop: 64, paddingTop: 40, borderTop: "1px solid rgba(201,150,62,0.1)", flexWrap: "wrap" }}>
          {[{v:"150+",l:"Exhibitions"},{v:"12+",l:"Cities"},{v:"50K+",l:"Visitors"}].map(s => (
            <div key={s.l}>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 800, color: "#C9963E" }}>{s.v}</div>
              <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(250,246,238,0.38)", marginTop: 4 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Marquee */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, borderTop: "1px solid rgba(201,150,62,0.1)", background: "rgba(201,150,62,0.03)", padding: "11px 0", overflow: "hidden" }}>
        <div className="marquee-track" style={{ display: "flex", gap: 52, whiteSpace: "nowrap" }}>
          {[...Array(2)].map((_,i) =>
            ["LIFESTYLE EXPO","JEWELLERY MELA","HOME DÉCOR FAIR","FOOD EXHIBITION","TECH SHOWCASE","WEDDING COLLECTION","KIDS & EDUCATION","ELECTRONICS FAIR"].map(item => (
              <span key={`${i}-${item}`} style={{ fontSize: 11, letterSpacing: "0.3em", color: "rgba(201,150,62,0.42)", fontWeight: 500 }}>{item}&nbsp;✦</span>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

// ─── STATS ────────────────────────────────────────────────────────────────────

function StatsSection() {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.2 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="stats" ref={ref} style={{ padding: "100px 0", background: "linear-gradient(180deg,#0E0C0A 0%,#151210 50%,#0E0C0A 100%)", position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 50%,rgba(201,150,62,0.06) 0%,transparent 65%)", pointerEvents: "none" }}/>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", position: "relative", zIndex: 1 }}>

        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "#C9963E", fontWeight: 600, margin: "0 0 14px" }}>Our Achievements</p>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(30px,4.5vw,50px)", fontWeight: 700, color: "#FAF6EE", margin: 0 }}>
            Numbers Jo <span style={{ background: "linear-gradient(135deg,#E8B96A,#C9963E,#9A6F22)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Bolta Hain</span>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 }}>
          {stats.map((s, i) => (
            <div key={s.label} style={{
              padding: "36px 28px", borderRadius: 8, textAlign: "center",
              border: "1px solid rgba(201,150,62,0.18)",
              background: "linear-gradient(135deg,rgba(201,150,62,0.07) 0%,rgba(20,17,14,0.6) 100%)",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(24px)",
              transition: `opacity 0.6s ease ${i*0.12}s, transform 0.6s ease ${i*0.12}s`,
            }}>
              <div style={{ fontSize: 40, marginBottom: 16 }}>{s.icon}</div>
              <div style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(34px,4vw,48px)", fontWeight: 800, color: "#C9963E", lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontSize: 13, color: "rgba(250,246,238,0.48)", marginTop: 10, letterSpacing: "0.02em" }}>{s.label}</div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 48, padding: "24px 32px", borderRadius: 8, border: "1px solid rgba(201,150,62,0.15)", background: "rgba(201,150,62,0.05)", display: "flex", alignItems: "center", justifyContent: "center", gap: 24, flexWrap: "wrap", textAlign: "center" }}>
          <p style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(13px,1.5vw,17px)", fontStyle: "italic", color: "rgba(250,246,238,0.78)", margin: 0 }}>&ldquo;North India mein koi exhibition brand nahi Dahleez jaisa&rdquo;</p>
          <div style={{ display: "flex", alignItems: "center", gap: 4, flexShrink: 0 }}>
            {"★★★★★".split("").map((s,i) => <span key={i} style={{ color: "#C9963E", fontSize: 16 }}>{s}</span>)}
            <span style={{ fontSize: 13, color: "rgba(250,246,238,0.38)", marginLeft: 8 }}>4.9 / 5 rating</span>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── EXHIBITIONS ──────────────────────────────────────────────────────────────

function ExhibitionsSection() {
  const [activeCity, setActiveCity] = useState("All");
  const filtered = activeCity === "All" ? exhibitions : exhibitions.filter(e => e.city === activeCity);

  return (
    <section id="exhibitions" style={{ padding: "100px 0", background: "#0E0C0A" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 52, flexWrap: "wrap", gap: 16 }}>
          <div>
            <p style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "#C9963E", fontWeight: 600, margin: "0 0 14px" }}>Upcoming Events</p>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(28px,4.5vw,48px)", fontWeight: 700, color: "#FAF6EE", margin: 0 }}>
              Aane Wale <span style={{ background: "linear-gradient(135deg,#E8B96A,#C9963E,#9A6F22)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Exhibitions</span>
            </h2>
          </div>
          <a href="#booking" style={{ fontSize: 14, color: "#C9963E", textDecoration: "none", fontWeight: 500, whiteSpace: "nowrap", transition: "opacity 0.2s" }}>Stall Book Karein →</a>
        </div>

        {/* Filter */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 44 }}>
          {cities.map(city => (
            <button key={city} onClick={() => setActiveCity(city)} style={{
              padding: "9px 20px", borderRadius: 4, fontSize: 13, fontWeight: 500, cursor: "pointer",
              transition: "all 0.2s",
              background: activeCity === city ? "linear-gradient(135deg,#C9963E,#9A6F22)" : "rgba(201,150,62,0.07)",
              color: activeCity === city ? "#0E0C0A" : "rgba(250,246,238,0.6)",
              border: activeCity === city ? "1px solid #C9963E" : "1px solid rgba(201,150,62,0.18)",
            }}>{city}</button>
          ))}
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 24 }}>
          {filtered.map(ex => {
            const pct = Math.round(((ex.stalls - ex.available) / ex.stalls) * 100);
            const tc  = tagConfig[ex.tag] || tagConfig["Open"];
            return (
              <div key={ex.id} className="exh-card" style={{ borderRadius: 8, overflow: "hidden", border: "1px solid rgba(201,150,62,0.18)", background: "rgba(20,17,14,0.95)", transition: "transform 0.3s,box-shadow 0.3s" }}>
                <div style={{ height: 180, display: "flex", alignItems: "center", justifyContent: "center", position: "relative", background: "linear-gradient(135deg,rgba(201,150,62,0.09) 0%,rgba(139,26,42,0.06) 100%)", borderBottom: "1px solid rgba(201,150,62,0.1)" }}>
                  <span style={{ fontSize: 64 }}>{ex.image}</span>
                  <div style={{ position: "absolute", top: 12, left: 12, padding: "5px 11px", borderRadius: 4, background: tc.bg, color: tc.color, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase" }}>{ex.tag}</div>
                  <div style={{ position: "absolute", top: 12, right: 12, padding: "5px 11px", borderRadius: 4, background: "rgba(10,8,6,0.7)", color: "rgba(250,246,238,0.55)", fontSize: 11 }}>{ex.category}</div>
                </div>

                <div style={{ padding: "24px 24px 28px" }}>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 19, fontWeight: 700, color: "#FAF6EE", margin: "0 0 6px" }}>{ex.name}</h3>
                  <p style={{ fontSize: 13, color: "rgba(250,246,238,0.42)", margin: "0 0 18px" }}>{ex.venue}, {ex.city}</p>

                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
                    <span style={{ fontSize: 12, padding: "5px 10px", borderRadius: 4, border: "1px solid rgba(201,150,62,0.2)", color: "#C9963E" }}>📅 {ex.date}</span>
                    <span style={{ fontSize: 12, padding: "5px 10px", borderRadius: 4, background: "rgba(201,150,62,0.07)", color: "rgba(250,246,238,0.52)" }}>{ex.stalls} Stalls</span>
                  </div>

                  <div style={{ marginBottom: 20 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 8 }}>
                      <span style={{ color: "rgba(250,246,238,0.38)" }}>Stall Availability</span>
                      <span style={{ color: "#C9963E", fontWeight: 600 }}>{ex.available} left</span>
                    </div>
                    <div style={{ height: 4, borderRadius: 99, background: "rgba(201,150,62,0.1)", overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${pct}%`, borderRadius: 99, background: "linear-gradient(90deg,#9A6F22,#C9963E)", transition: "width 1s ease" }}/>
                    </div>
                  </div>

                  <a href="#booking" style={{ display: "block", textAlign: "center", padding: "13px", borderRadius: 4, fontWeight: 700, fontSize: 14, textDecoration: "none", background: "linear-gradient(135deg,#C9963E,#9A6F22)", color: "#0E0C0A", letterSpacing: "0.04em" }}>
                    Stall Book Karein
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "60px 0", color: "rgba(250,246,238,0.32)", fontSize: 15 }}>
            Is city mein abhi koi exhibition schedule nahi hai.
          </div>
        )}
      </div>
    </section>
  );
}

// ─── BOOKING ──────────────────────────────────────────────────────────────────

function BookingSection() {
  const [form, setForm]     = useState({ name:"", business:"", phone:"", city:"", exhibition:"", stallSize:"", message:"" });
  const [submitted, setSub] = useState(false);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement|HTMLTextAreaElement|HTMLSelectElement>) => setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSub(true);
    setForm({ name:"", business:"", phone:"", city:"", exhibition:"", stallSize:"", message:"" });
    setTimeout(() => setSub(false), 5000);
  };

  const fieldStyle: React.CSSProperties = { width: "100%", padding: "13px 14px", fontSize: 14, background: "rgba(20,17,14,0.9)", border: "1px solid rgba(201,150,62,0.2)", borderRadius: 4, color: "#FAF6EE", boxSizing: "border-box", transition: "border-color 0.2s, box-shadow 0.2s" };
  const labelStyle: React.CSSProperties = { display: "block", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(250,246,238,0.38)", fontWeight: 600, marginBottom: 8 };

  return (
    <section id="booking" style={{ padding: "100px 0", background: "linear-gradient(135deg,rgba(139,26,42,0.05) 0%,#0E0C0A 50%,rgba(201,150,62,0.03) 100%)" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <div className="booking-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>

          {/* Left info */}
          <div>
            <p style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "#C9963E", fontWeight: 600, margin: "0 0 14px" }}>Stall Booking</p>
            <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(26px,4vw,44px)", fontWeight: 700, color: "#FAF6EE", margin: "0 0 20px", lineHeight: 1.2 }}>
              Apna Stall <span style={{ background: "linear-gradient(135deg,#E8B96A,#C9963E,#9A6F22)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Abhi Book</span> Karein
            </h2>
            <p style={{ fontSize: 16, color: "rgba(250,246,238,0.48)", lineHeight: 1.8, margin: "0 0 40px" }}>
              Form fill karein aur humare team se 2 ghante ke andar callback paayein. Premium locations, maximum footfall, guaranteed ROI.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 22, marginBottom: 44 }}>
              {[
                { icon:"⚡", title:"Quick Response",      desc:"2 ghante mein callback guaranteed" },
                { icon:"📍", title:"Prime Locations",     desc:"High-footfall venues across North India" },
                { icon:"💼", title:"Flexible Stall Sizes",desc:"9 sq.ft se lekar 100+ sq.ft tak" },
                { icon:"🤝", title:"Full Support",        desc:"Setup se lekar breakdown tak humare saath" },
              ].map(f => (
                <div key={f.title} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ width: 44, height: 44, borderRadius: 6, flexShrink: 0, background: "rgba(201,150,62,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>{f.icon}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "#FAF6EE", marginBottom: 3 }}>{f.title}</div>
                    <div style={{ fontSize: 13, color: "rgba(250,246,238,0.4)" }}>{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <p style={{ fontSize: 13, color: "rgba(250,246,238,0.32)", margin: "0 0 14px" }}>Ya directly WhatsApp karein:</p>
            <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "13px 24px", borderRadius: 4, fontWeight: 700, fontSize: 14, textDecoration: "none", background: "linear-gradient(135deg,#25D366,#128C7E)", color: "#fff", boxShadow: "0 4px 20px rgba(37,211,102,0.22)" }}>
              <svg viewBox="0 0 24 24" fill="currentColor" style={{ width: 20, height: 20 }}>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp Par Baat Karein
            </a>
          </div>

          {/* Right: Form */}
          <div style={{ borderRadius: 8, overflow: "hidden", border: "1px solid rgba(201,150,62,0.2)", background: "rgba(14,12,10,0.88)" }}>
            <div style={{ padding: "28px 32px", borderBottom: "1px solid rgba(201,150,62,0.12)", background: "rgba(201,150,62,0.05)" }}>
              <h3 style={{ fontFamily: "'Playfair Display',serif", fontSize: 22, fontWeight: 700, color: "#FAF6EE", margin: "0 0 6px" }}>Booking Enquiry Form</h3>
              <p style={{ fontSize: 13, color: "rgba(250,246,238,0.38)", margin: 0 }}>Free consultation • No hidden charges</p>
            </div>

            <div style={{ padding: "28px 32px" }}>
              {submitted && (
                <div style={{ padding: "14px 18px", borderRadius: 4, marginBottom: 24, fontSize: 14, fontWeight: 500, textAlign: "center", background: "rgba(37,211,102,0.08)", border: "1px solid rgba(37,211,102,0.22)", color: "#4ADE80" }}>
                  ✓ Enquiry bhej di gayi! 2 ghante mein callback milega.
                </div>
              )}

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div><label style={labelStyle}>Aapka Naam *</label><input required type="text" placeholder="Full name" value={form.name} onChange={set("name")} style={fieldStyle}/></div>
                  <div><label style={labelStyle}>Business Name *</label><input required type="text" placeholder="Shop / Brand name" value={form.business} onChange={set("business")} style={fieldStyle}/></div>
                </div>

                <div><label style={labelStyle}>WhatsApp Number *</label><input required type="tel" placeholder="+91 XXXXX XXXXX" value={form.phone} onChange={set("phone")} style={fieldStyle}/></div>

                <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                  <div>
                    <label style={labelStyle}>City *</label>
                    <select required value={form.city} onChange={set("city")} style={{ ...fieldStyle, appearance: "none" as "none" }}>
                      <option value="" disabled>Select city</option>
                      {cities.slice(1).map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Stall Size</label>
                    <select value={form.stallSize} onChange={set("stallSize")} style={{ ...fieldStyle, appearance: "none" as "none" }}>
                      <option value="" disabled>Select size</option>
                      {["9 sq.ft (Small)","18 sq.ft (Medium)","27 sq.ft (Large)","Custom Size"].map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label style={labelStyle}>Exhibition Interested In</label>
                  <select value={form.exhibition} onChange={set("exhibition")} style={{ ...fieldStyle, appearance: "none" as "none" }}>
                    <option value="" disabled>Select exhibition</option>
                    {exhibitions.map(e => <option key={e.id}>{e.name} — {e.city}</option>)}
                  </select>
                </div>

                <div>
                  <label style={labelStyle}>Additional Message</label>
                  <textarea rows={3} placeholder="Kuch aur jaanna chahte hain? Yahaan likhein..." value={form.message} onChange={set("message")} style={{ ...fieldStyle, resize: "none", lineHeight: 1.65 }}/>
                </div>

                <button type="submit" style={{ padding: "15px", borderRadius: 4, fontWeight: 700, fontSize: 15, cursor: "pointer", background: "linear-gradient(135deg,#C9963E,#9A6F22)", color: "#0E0C0A", border: "none", letterSpacing: "0.05em", transition: "opacity 0.2s" }}>
                  Enquiry Bhejein →
                </button>

                <p style={{ fontSize: 12, textAlign: "center", color: "rgba(250,246,238,0.26)", margin: 0 }}>Aapki details 100% secure hain. Spam nahi karenge.</p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────

function TestimonialsSection() {
  return (
    <section style={{ padding: "100px 0", background: "#0D0B09" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <p style={{ fontSize: 11, letterSpacing: "0.3em", textTransform: "uppercase", color: "#C9963E", fontWeight: 600, margin: "0 0 14px" }}>Client Reviews</p>
          <h2 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(28px,4vw,46px)", fontWeight: 700, color: "#FAF6EE", margin: 0 }}>
            Hamare <span style={{ background: "linear-gradient(135deg,#E8B96A,#C9963E,#9A6F22)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Exhibitors Kehte Hain</span>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
          {testimonials.map((t, i) => (
            <div key={i} className="testi-card" style={{ padding: "32px", borderRadius: 8, border: "1px solid rgba(201,150,62,0.18)", background: "rgba(20,17,14,0.95)", transition: "transform 0.3s,box-shadow 0.3s" }}>
              <div style={{ display: "flex", gap: 2, marginBottom: 18 }}>
                {"★★★★★".split("").map((s,si) => <span key={si} style={{ color: "#C9963E", fontSize: 17 }}>{s}</span>)}
              </div>
              <p style={{ fontFamily: "'Playfair Display',serif", fontSize: 15, fontStyle: "italic", color: "rgba(250,246,238,0.73)", lineHeight: 1.78, margin: "0 0 24px" }}>&ldquo;{t.text}&rdquo;</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 42, height: 42, borderRadius: "50%", flexShrink: 0, background: "linear-gradient(135deg,#C9963E,#9A6F22)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 16, color: "#0E0C0A" }}>{t.name[0]}</div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#FAF6EE" }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: "rgba(250,246,238,0.38)", marginTop: 2 }}>{t.business}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────

function ContactSection() {
  return (
    <section id="contact" style={{ padding: "80px 0", borderTop: "1px solid rgba(201,150,62,0.1)", background: "#0E0C0A" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 }}>
          {[
            { icon:"📞", title:"Phone",  value:"+91 99999 00000",    sub:"Mon–Sat, 9am–7pm" },
            { icon:"📧", title:"Email",  value:"info@dahleez.in",    sub:"24 ghante mein reply" },
            { icon:"📍", title:"Office", value:"Hazratganj, Lucknow",sub:"Uttar Pradesh, India" },
          ].map(c => (
            <div key={c.title} style={{ padding: "28px 24px", borderRadius: 8, textAlign: "center", border: "1px solid rgba(201,150,62,0.14)", background: "rgba(20,17,14,0.6)" }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{c.icon}</div>
              <div style={{ fontSize: 11, letterSpacing: "0.2em", textTransform: "uppercase", color: "rgba(250,246,238,0.32)", marginBottom: 6 }}>{c.title}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: "#FAF6EE", marginBottom: 4 }}>{c.value}</div>
              <div style={{ fontSize: 12, color: "rgba(250,246,238,0.28)" }}>{c.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer style={{ padding: "28px 0", borderTop: "1px solid rgba(201,150,62,0.1)", background: "#080706" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 4, background: "linear-gradient(135deg,#E8B96A,#C9963E)", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15, color: "#0E0C0A" }}>D</div>
          <span style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: 15, color: "#FAF6EE" }}>Dahleez Exhibitions</span>
          <span style={{ fontSize: 12, color: "rgba(250,246,238,0.22)" }}>— North India&apos;s Biggest Exhibition Brand</span>
        </div>
        <p style={{ fontSize: 12, color: "rgba(250,246,238,0.2)", margin: 0 }}>© 2025 Dahleez Exhibitions. All rights reserved.</p>
      </div>
    </footer>
  );
}

// ─── WHATSAPP ─────────────────────────────────────────────────────────────────

function WhatsAppButton() {
  return (
    <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="wa-btn"
      title="WhatsApp par baat karein"
      style={{ position: "fixed", bottom: 28, right: 28, zIndex: 50, width: 56, height: 56, borderRadius: "50%", background: "linear-gradient(135deg,#25D366,#128C7E)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 24px rgba(37,211,102,0.38)", transition: "transform 0.2s", animation: "wa-pulse 2.5s ease-in-out infinite" }}>
      <svg viewBox="0 0 24 24" fill="white" style={{ width: 28, height: 28 }}>
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </a>
  );
}

// ─── PAGE ─────────────────────────────────────────────────────────────────────

const divider = <div style={{ height: 1, background: "linear-gradient(90deg,transparent,rgba(201,150,62,0.28),transparent)", maxWidth: 900, margin: "0 auto" }}/>;

export default function Home() {
  return (
    <>
      <style>{globalStyles}</style>
      <main style={{ background: "#0E0C0A" }}>
        <Navbar />
        <HeroSection />
        {divider}
        <StatsSection />
        {divider}
        <ExhibitionsSection />
        {divider}
        <BookingSection />
        {divider}
        <TestimonialsSection />
        <ContactSection />
        <Footer />
        <WhatsAppButton />
      </main>
    </>
  );
}