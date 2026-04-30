// shell.jsx — Topbar, footer, marquee, navigation, page transitions.

const PAGES = [
{ id: "home", label: "Index" },
{ id: "career", label: "Career" },
{ id: "stats", label: "Stats" },
{ id: "press", label: "Press" },
{ id: "audience", label: "Audience" },
{ id: "contact", label: "Contact" }];


function Topbar({ page, onNav }) {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="brand">
          <span className="dot" />
          <span>EPK · W. Saliba · 2026</span>
        </div>
        <nav className="nav">
          {PAGES.map((p) =>
          <button
            key={p.id}
            className={page === p.id ? "active" : ""}
            onClick={() => onNav(p.id)}>
            
              {p.label}
            </button>
          )}
        </nav>
        <div className="topbar-right">
          <span className="t-mono" style={{ color: "var(--muted)" }}>
            FILE 001 / COMMERCIAL
          </span>
          <button className="contact-pill" onClick={() => onNav("contact")}>
            Enquire <span className="arrow">→</span>
          </button>
        </div>
      </div>
    </header>);

}

function Marquee({ items }) {
  const seq = items.concat(items); // duplicate for seamless loop
  return (
    <div className="marquee">
      <div className="marquee-track">
        {seq.map((it, i) =>
        <span key={i}>
            {it}
            <span className="dot" />
          </span>
        )}
      </div>
    </div>);

}

function Footer({ onNav }) {
  return (
    <footer className="foot">
      <div className="foot-inner">
        <div>
          <h4>The kit</h4>
          <p style={{ fontFamily: "var(--serif)", fontSize: 22, lineHeight: 1.25, color: "var(--ink)", letterSpacing: "-0.01em" }}>
            William Saliba —<br />Electronic Press Kit, 2026.
          </p>
          <p style={{ marginTop: 16, color: "var(--muted)", fontSize: 13 }}>Prepared for commercial partners. .

          </p>
        </div>
        <div>
          <h4>Index</h4>
          {PAGES.map((p) =>
          <a key={p.id} href={`#${p.id}`} onClick={(e) => {e.preventDefault();onNav(p.id);}}>
              {p.label}
            </a>
          )}
        </div>
        <div>
          <h4>Representation</h4>
          <a href="mailto:commercial@example.com">Junior - hello@sede.co</a>
          <a href="mailto:press@example.com">Kaine - hello@purplelondon.com</a>
          <a href="mailto:bookings@example.com"></a>
        </div>
        <div>
          <h4></h4>
          <p></p>
          <p></p>
          <p style={{ marginTop: 16 }}>
            <span className="kbd">←</span> <span className="kbd">→</span> 
          </p>
        </div>
      </div>
    </footer>);

}

// IntersectionObserver-based reveal helper
function useReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll(".reveal:not(.in)");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -10% 0px", threshold: 0.05 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}

Object.assign(window, { Topbar, Marquee, Footer, PAGES, useReveal });