// pages.jsx — Page components (Home, Career, Stats, Press, Audience, Contact)

const S = () => window.SUBJECT;

/* Reusable bits ------------------------------------------------ */

function Eyebrow({ children, num }) {
  return (
    <div style={{ display: "flex", alignItems: "center", marginBottom: 16, gap: "12px" }}>
      {num && <span className="t-mono-strong">{num}</span>}
      <span style={{ height: 1, width: 32, background: "var(--rule)" }} />
      <span className="t-mono">{children}</span>
    </div>);

}

function PH({ label, corner, dark, treatment, style, src, alt, objectPosition, children }) {
  return (
    <div className={`hero-frame ${treatment ? "" : ""}`} data-treatment={treatment} style={{ width: "100%", height: "100%" }}>
      <div className={`ph${dark ? " dark" : ""}${src ? " has-img" : ""}`} style={{ width: "100%", height: "100%", ...style }}>
        {src &&
        <img src={src} alt={alt || label || ""} style={{
          position: "absolute", inset: 0, width: "100%", height: "100%",
          objectFit: "cover", objectPosition: objectPosition || "center 25%", display: "block"
        }} />
        }
        {corner && <span className="ph-corner">{corner}</span>}
        {children}
        {label && <div className="ph-label">{label}</div>}
      </div>
    </div>);

}

/* HOME ----------------------------------------------------------- */
function HomePage({ heroTreatment }) {
  const s = S();
  useReveal();
  return (
    <div className="page" key="home">
      {/* Hero */}
      <section style={{ padding: `48px 0 32px`, position: "relative" }}>
        <div className="shell">
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", alignItems: "end", gap: 24, marginBottom: 28 }}>
            <span className="t-mono reveal">{s.hero.eyebrow}</span>
            <span className="t-mono reveal d1" style={{ color: "var(--ink)" }}></span>
          </div>
          <hr className="rule" />
          <div style={{ display: "grid", gridTemplateColumns: "1.55fr 1fr", gap: 56, paddingTop: 40, alignItems: "stretch" }}>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", minHeight: 620 }}>
              <div>
                <h1 className="t-display reveal" style={{ margin: 0 }}>
                  William<br />Saliba<span style={{ color: "var(--accent-2)" }}>.</span>
                </h1>
                <p className="t-lede reveal d2" style={{ margin: "28px 0 0", maxWidth: 560 }}>
                  {s.hero.lede}
                </p>
              </div>
              <div className="reveal d3" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0, borderTop: "1px solid var(--rule)", marginTop: 40 }}>
                {s.hero.stats.map((st, i) =>
                <div key={i} style={{ padding: "20px 16px 0", borderRight: i < 3 ? "1px solid var(--rule-soft)" : "none", display: "flex", flexDirection: "column" }}>
                    <div className="t-mono" style={{ marginBottom: 12, minHeight: 32, lineHeight: 1.3, display: "flex", alignItems: "flex-start" }}>{st.k}</div>
                    <div className="t-num" style={{ fontSize: 32 }}>{st.v}</div>
                  </div>
                )}
              </div>
            </div>
            <div className="reveal d2" style={{ minHeight: 620, display: "flex", flexDirection: "column", gap: 16 }}>
              <div style={{ flex: 1 }}>
                <PH treatment={heroTreatment} src="images/headshot.avif" objectPosition="center 18%" label="William Saliba — Portrait" corner="01 / FIG" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, height: 180 }}>
                <PH treatment={heroTreatment} src="images/france.jpg" objectPosition="center 22%" label="France · International" corner="02" />
                <PH src="images/style-1.jpeg" objectPosition="center 22%" label="Off-pitch — Editorial" corner="03" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Marquee items={["Available for partnership", "Centre-back", "France international", "Premier League", "Editorial / Style", "Long-form & broadcast"]} />

      {/* Quick navigator */}
      <section style={{ padding: "80px 0 40px" }}>
        <div className="shell">
          <Eyebrow num="01">In this kit</Eyebrow>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0, borderTop: "1px solid var(--rule)" }}>
            {[
            { n: "02", t: "Career", d: "From Bondy to Ligue 1 to the Premier League." },
            { n: "03", t: "Stats", d: "Performance metrics, two-season window." },
            { n: "04", t: "Press", d: "Selected quotes from European media." },
            { n: "05", t: "Audience", d: "Reach, demographics and affinities." },
            { n: "06", t: "Off-pitch", d: "Fashion, Music, Gaming, Causes." },
            { n: "07", t: "Contact", d: "Commercial, press, bookings." }].
            map((it, i) =>
            <div key={i} className="reveal" style={{ padding: "28px 24px 28px 0", borderBottom: i < 3 ? "1px solid var(--rule-soft)" : "none", borderRight: i % 3 < 2 ? "1px solid var(--rule-soft)" : "none" }}>
                <div className="t-mono" style={{ marginBottom: 14 }}>{it.n}</div>
                <div className="t-h3" style={{ marginBottom: 8 }}>{it.t}</div>
                <p className="t-body" style={{ margin: 0, maxWidth: 320 }}>{it.d}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Short bio */}
      <section style={{ padding: "40px 0 80px" }}>
        <div className="shell">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: 56 }}>
            <Eyebrow num="08">The short version</Eyebrow>
            <div>
              <p className="t-h2 reveal" style={{ margin: 0, maxWidth: 920 }}>
                {s.shortBio}
              </p>
              <div className="reveal d2" style={{ marginTop: 40, display: "flex", gap: 10, flexWrap: "wrap" }}>
                <span className="tag solid">Centre-back</span>
                <span className="tag">France</span>
                <span className="tag">192 cm</span>
                <span className="tag">Right-footed</span>
                <span className="tag brass">Available</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>);

}

/* CAREER -------------------------------------------------------- */
function CareerPage({ heroTreatment }) {
  const s = S();
  useReveal();
  return (
    <div className="page" key="career">
      <section style={{ padding: "56px 0 40px" }}>
        <div className="shell">
          <Eyebrow num="02">Career</Eyebrow>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 56, alignItems: "end" }}>
            <h1 className="t-h1 reveal" style={{ margin: 0 }}>
              A defender's story, told in <em style={{ fontStyle: "italic", color: "var(--accent-deep)" }}>chapters</em>.
            </h1>
            <p className="t-body reveal d2" style={{ maxWidth: 420 }}>
              The arc to date: an academy graduate from greater Paris, a Ligue 1 debutant at seventeen, two formative loans home, and an established place in the Premier League and the France national team.
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: "24px 0" }}>
        <div className="shell">
          <hr className="rule" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
            {s.career.map((c, i) =>
            <div key={i} className="reveal" style={{
              padding: "28px 32px 28px 0",
              borderBottom: "1px solid var(--rule-soft)",
              borderRight: i % 2 === 0 ? "1px solid var(--rule-soft)" : "none",
              paddingLeft: i % 2 === 1 ? 32 : 0,
              display: "grid",
              gridTemplateColumns: "120px 1fr",
              gap: 24,
              alignItems: "baseline"
            }}>
                <div className="t-num" style={{ fontSize: 44, color: "var(--accent-deep)" }}>{c.year}</div>
                <div className="t-body" style={{ color: "var(--ink)", fontSize: 18, lineHeight: 1.45 }}>{c.label}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0 40px" }}>
        <div className="shell">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.4fr", gap: 56, alignItems: "stretch" }}>
            <div style={{ minHeight: 460 }}>
              <PH treatment={heroTreatment} src="images/france.jpg" objectPosition="center 20%" label="International — France" corner="04 / FIG" />
            </div>
            <div>
              <Eyebrow num="02b">Selected honours</Eyebrow>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, borderTop: "1px solid var(--rule)" }}>
                {s.honours.map((h, i) =>
                <li key={i} className="reveal" style={{ display: "grid", gridTemplateColumns: "1fr auto", padding: "20px 0", borderBottom: "1px solid var(--rule-soft)", alignItems: "baseline", gap: 24 }}>
                    <span className="t-h3" style={{ fontWeight: 500 }}>{h.label}</span>
                    <span className="t-mono-strong">{h.year}</span>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>);

}

/* STATS --------------------------------------------------------- */
function StatsPage() {
  const s = S();
  useReveal();
  return (
    <div className="page" key="stats">
      <section style={{ padding: "56px 0 40px" }}>
        <div className="shell">
          <Eyebrow num="03">Stats</Eyebrow>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 56, alignItems: "end" }}>
            <h1 className="t-h1 reveal" style={{ margin: 0 }}>
              Performance, in <em style={{ fontStyle: "italic", color: "var(--accent-deep)" }}>numbers</em>.
            </h1>
            <p className="t-body reveal d2" style={{ maxWidth: 420 }}>
              A two-season window across senior club competition and France internationals. Indicative — full datasets are available on request from representation.
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: "24px 0" }}>
        <div className="shell">
          <hr className="rule" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 0 }}>
            {s.metrics.map((m, i) =>
            <div key={i} className="reveal" style={{
              padding: "44px 28px 44px 0",
              borderBottom: i < 3 ? "1px solid var(--rule-soft)" : "none",
              borderRight: i % 3 < 2 ? "1px solid var(--rule-soft)" : "none",
              paddingLeft: i % 3 > 0 ? 28 : 0
            }}>
                <div className="t-mono" style={{ marginBottom: 18 }}>{m.k}</div>
                <div className="t-num" style={{ fontSize: 88, lineHeight: 0.9 }}>{m.v}</div>
                <p className="t-small" style={{ marginTop: 14, maxWidth: 280 }}>{m.note}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section style={{ padding: "80px 0 60px" }}>
        <div className="shell">
          <Eyebrow num="03b">Discipline & availability</Eyebrow>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 32, marginTop: 16 }}>
            {[
            { k: "Availability", v: "94%", d: "Of selectable senior matches across the window." },
            { k: "Starts", v: "92%", d: "Of appearances were as a starting eleven selection." },
            { k: "Red cards", v: "0", d: "In the rolling 24-month window." }].
            map((x, i) =>
            <div key={i} className="reveal" style={{ background: "var(--paper)", border: "1px solid var(--rule-soft)", padding: 32 }}>
                <div className="t-mono" style={{ marginBottom: 14 }}>{x.k}</div>
                <div className="t-num" style={{ fontSize: 76, lineHeight: 0.9, color: "var(--ink)" }}>{x.v}</div>
                <p className="t-small" style={{ marginTop: 12 }}>{x.d}</p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>);

}

/* PRESS --------------------------------------------------------- */
function PressPage() {
  const s = S();
  useReveal();
  return (
    <div className="page" key="press">
      <section style={{ padding: "56px 0 40px" }}>
        <div className="shell">
          <Eyebrow num="04">Press</Eyebrow>
          <h1 className="t-h1 reveal" style={{ margin: 0, maxWidth: 1100 }}>
            What the desks say<span style={{ color: "var(--accent-2)" }}>.</span>
          </h1>
          <p className="t-lede reveal d2" style={{ marginTop: 24, maxWidth: 720 }}>
            Selected paraphrased coverage from European broadsheets, monthlies and lifestyle titles. Verified attributions are supplied on engagement.
          </p>
        </div>
      </section>

      <section style={{ padding: "24px 0 60px" }}>
        <div className="shell">
          <hr className="rule" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
            {s.press.map((p, i) =>
            <div key={i} className="reveal" style={{
              padding: "44px 32px 44px 0",
              borderBottom: i < 2 ? "1px solid var(--rule-soft)" : "none",
              borderRight: i % 2 === 0 ? "1px solid var(--rule-soft)" : "none",
              paddingLeft: i % 2 === 1 ? 32 : 0
            }}>
                <span className="t-mono" style={{ color: "var(--accent-deep)" }}>{`Q.0${i + 1}`}</span>
                <p className="t-h2" style={{ margin: "20px 0 28px", fontWeight: 500 }}>
                  <span style={{ color: "var(--accent)", marginRight: 4 }}>“</span>
                  {p.quote}
                  <span style={{ color: "var(--accent)", marginLeft: 4 }}>”</span>
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ height: 1, width: 24, background: "var(--ink)" }} />
                  <div>
                    <div className="t-mono-strong">{p.source}</div>
                    <div className="t-small">{p.meta}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>);

}

/* AUDIENCE ------------------------------------------------------ */
function AudiencePage() {
  const s = S();
  const a = s.audience;
  useReveal();

  return (
    <div className="page" key="audience">
      <section style={{ padding: "56px 0 40px" }}>
        <div className="shell">
          <Eyebrow num="05">Audience</Eyebrow>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 56, alignItems: "end" }}>
            <h1 className="t-h1 reveal" style={{ margin: 0 }}>
              Reach, shape, and <em style={{ fontStyle: "italic", color: "var(--accent-deep)" }}>affinity</em>.
            </h1>
            <p className="t-body reveal d2" style={{ maxWidth: 420 }}>
              Aggregated across owned and partner channels. Indicative figures, refreshed quarterly. Detailed analytics are shared under NDA.
            </p>
          </div>
        </div>
      </section>

      <section style={{ padding: "24px 0 40px" }}>
        <div className="shell">
          <hr className="rule" />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0 }}>
            {s.reach.map((r, i) =>
            <div key={i} className="reveal" style={{
              padding: "32px 24px 32px 0",
              borderRight: i < 3 ? "1px solid var(--rule-soft)" : "none",
              paddingLeft: i > 0 ? 24 : 0
            }}>
                <div className="t-mono" style={{ marginBottom: 12 }}>{r.ch}</div>
                <div className="t-num" style={{ fontSize: 48, lineHeight: 1 }}>{r.followers}</div>
                <div className="t-small" style={{ marginTop: 10, color: "var(--accent-deep)", fontWeight: 500 }}>{r.growth}</div>
                <div className="t-small" style={{ marginTop: 4 }}>{r.note}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section style={{ padding: "60px 0 40px" }}>
        <div className="shell">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64 }}>
            <div className="reveal">
              <Eyebrow num="05a">Age distribution</Eyebrow>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 20 }}>
                {a.age.map((row, i) =>
                <div key={i} style={{ display: "grid", gridTemplateColumns: "70px 1fr 60px", alignItems: "center", gap: 16 }}>
                    <span className="t-mono-strong">{row.band}</span>
                    <div style={{ height: 10, background: "var(--bg-2)", borderRadius: 2, position: "relative", overflow: "hidden" }}>
                      <div style={{
                      position: "absolute", inset: 0, width: `${row.pct * 2.5}%`,
                      background: "var(--ink)"
                    }} />
                    </div>
                    <span className="t-num" style={{ fontSize: 18, textAlign: "right" }}>{row.pct}%</span>
                  </div>
                )}
              </div>
              <p className="t-small" style={{ marginTop: 18 }}>{a.headline}</p>
            </div>
            <div className="reveal d2">
              <Eyebrow num="05b">Top markets</Eyebrow>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 20 }}>
                {a.geo.map((row, i) =>
                <div key={i} style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 60px", alignItems: "center", gap: 16 }}>
                    <span className="t-mono-strong">{row.region}</span>
                    <div style={{ height: 10, background: "var(--bg-2)", borderRadius: 2, position: "relative", overflow: "hidden" }}>
                      <div style={{
                      position: "absolute", inset: 0, width: `${row.pct * 3}%`,
                      background: "var(--accent)"
                    }} />
                    </div>
                    <span className="t-num" style={{ fontSize: 18, textAlign: "right" }}>{row.pct}%</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ padding: "40px 0 60px" }}>
        <div className="shell">
          <Eyebrow num="05c">Affinity categories</Eyebrow>
          <div className="reveal" style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 18 }}>
            {a.affinities.map((x, i) =>
            <span key={i} className="tag" style={{ padding: "10px 16px", fontSize: 12 }}>{x}</span>
            )}
          </div>
        </div>
      </section>

      {/* Off-pitch / interests */}
      <section style={{ padding: "40px 0 80px" }}>
        <div className="shell">
          <Eyebrow num="06">Off-pitch</Eyebrow>
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 56 }}>
            <div>
              <h2 className="t-h2 reveal" style={{ margin: "0 0 32px", maxWidth: 720 }}>
                A quietly considered presence — at home in tailoring, on the touchline, or in the studio.
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
                {s.interests.map((it, i) =>
                <div key={i} className="reveal" style={{
                  padding: "20px 24px 20px 0",
                  borderTop: "1px solid var(--rule-soft)",
                  borderRight: i % 2 === 0 ? "1px solid var(--rule-soft)" : "none",
                  paddingLeft: i % 2 === 1 ? 24 : 0
                }}>
                    <div className="t-mono" style={{ marginBottom: 8 }}>{it.k}</div>
                    <div className="t-body" style={{ color: "var(--ink)" }}>{it.v}</div>
                  </div>
                )}
              </div>
            </div>
            <div className="reveal d2" style={{ display: "grid", gridTemplateRows: "1.2fr 1fr", gap: 16, minHeight: 520 }}>
              <PH src="images/style-2.jpeg" objectPosition="center 25%" label="Editorial — Fashion sitting" corner="05 / FIG" />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <PH src="images/duo-music.jpeg" objectPosition="center 30%" label="Studio — Music" corner="06" />
                <PH src="images/headshot-2.avif" objectPosition="center 18%" label="Travel" corner="07" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>);

}

/* CONTACT ------------------------------------------------------- */
function ContactPage() {
  const s = S();
  useReveal();
  const [form, setForm] = React.useState({ org: "", name: "", email: "", brief: "", category: "Apparel & footwear" });
  const [sent, setSent] = React.useState(false);

  return (
    <div className="page" key="contact">
      <section style={{ padding: "56px 0 32px" }}>
        <div className="shell">
          <Eyebrow num="07">Contact</Eyebrow>
          <h1 className="t-h1 reveal" style={{ margin: 0, maxWidth: 1000 }}>
            Open for considered<br />partnerships<span style={{ color: "var(--accent-2)" }}>.</span>
          </h1>
          <p className="t-lede reveal d2" style={{ marginTop: 24, maxWidth: 760 }}>
            We review long-form, multi-touchpoint partnerships in apparel, lifestyle, watches, performance nutrition, automotive, and considered tech. Send a brief — we will respond within five working days.
          </p>
        </div>
      </section>

      <section style={{ padding: "32px 0 40px" }}>
        <div className="shell">
          <hr className="rule" />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 64, paddingTop: 48 }}>
            <div>
              <Eyebrow num="07a">Representation</Eyebrow>
              <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                <ContactRow k="Commercial" v={s.representation.commercial} />
                <ContactRow k="Press & media" v={s.representation.media} />
                <ContactRow k="Bookings & appearances" v={s.representation.bookings} />
              </div>
              <Eyebrow num="07b">Partner fit</Eyebrow>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 0 }}>
                {s.partnerFit.map((p, i) =>
                <div key={i} className="reveal" style={{
                  padding: "16px 16px 16px 0",
                  borderTop: "1px solid var(--rule-soft)",
                  borderRight: i % 2 === 0 ? "1px solid var(--rule-soft)" : "none",
                  paddingLeft: i % 2 === 1 ? 16 : 0
                }}>
                    <div className="t-mono-strong" style={{ marginBottom: 6 }}>{p.k}</div>
                    <div className="t-small" style={{ color: "var(--ink-2)" }}>{p.v}</div>
                  </div>
                )}
              </div>
            </div>

            <div className="reveal d2">
              <div style={{ background: "var(--paper)", border: "1px solid var(--rule)", padding: 36 }}>
                <Eyebrow num="">Send a brief</Eyebrow>
                {sent ?
                <div style={{ padding: "60px 0", textAlign: "center" }}>
                    <div className="t-num" style={{ fontSize: 64, color: "var(--accent-deep)" }}>✓</div>
                    <p className="t-h3" style={{ marginTop: 16 }}>Brief received.</p>
                    <p className="t-small" style={{ marginTop: 8 }}>A member of representation will be in touch.</p>
                    <button onClick={() => {setSent(false);setForm({ org: "", name: "", email: "", brief: "", category: "Apparel & footwear" });}}
                  style={{ marginTop: 22, appearance: "none", border: "1px solid var(--rule)", background: "transparent", padding: "10px 20px", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".08em", textTransform: "uppercase", cursor: "pointer", borderRadius: 999 }}>
                      Send another
                    </button>
                  </div> :

                <form onSubmit={(e) => {e.preventDefault();setSent(true);}} style={{ display: "flex", flexDirection: "column", gap: 18 }}>
                    <Field label="Organisation" value={form.org} onChange={(v) => setForm({ ...form, org: v })} placeholder="Acme Maison" />
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
                      <Field label="Your name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} placeholder="Marie Laurent" />
                      <Field label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} placeholder="m.laurent@…" />
                    </div>
                    <SelectField label="Category" value={form.category} onChange={(v) => setForm({ ...form, category: v })}
                  options={["Apparel & footwear", "Premium fashion", "Watches & jewellery", "Performance nutrition", "Tech & gaming", "Automotive", "Other"]} />
                    <Field label="Brief" textarea value={form.brief} onChange={(v) => setForm({ ...form, brief: v })}
                  placeholder="A few lines on the partnership shape, territory and timing." />
                    <button type="submit" style={{
                    appearance: "none", border: 0, background: "var(--ink)", color: "var(--paper)",
                    padding: "14px 22px", fontFamily: "var(--mono)", fontSize: 11, letterSpacing: ".08em",
                    textTransform: "uppercase", cursor: "pointer", borderRadius: 999, alignSelf: "flex-start"
                  }}>
                      Send brief →
                    </button>
                  </form>
                }
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>);

}

function ContactRow({ k, v }) {
  return (
    <div className="reveal" style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: 16, paddingBottom: 14, borderBottom: "1px solid var(--rule-soft)" }}>
      <span className="t-mono-strong">{k}</span>
      <span className="t-body" style={{ color: "var(--ink)" }}>{v}</span>
    </div>);

}

function Field({ label, value, onChange, placeholder, textarea }) {
  const Comp = textarea ? "textarea" : "input";
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span className="t-mono" style={{ color: "var(--ink-2)" }}>{label}</span>
      <Comp
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={textarea ? 4 : undefined}
        style={{
          appearance: "none",
          background: "transparent",
          border: 0,
          borderBottom: "1px solid var(--rule)",
          padding: "10px 0",
          fontFamily: "var(--sans)",
          fontSize: 16,
          color: "var(--ink)",
          outline: "none",
          resize: textarea ? "vertical" : "none"
        }} />
      
    </label>);

}

function SelectField({ label, value, onChange, options }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <span className="t-mono" style={{ color: "var(--ink-2)" }}>{label}</span>
      <select value={value} onChange={(e) => onChange(e.target.value)}
      style={{
        appearance: "none", background: "transparent", border: 0,
        borderBottom: "1px solid var(--rule)", padding: "10px 0",
        fontFamily: "var(--sans)", fontSize: 16, color: "var(--ink)", outline: "none"
      }}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>);

}

Object.assign(window, { HomePage, CareerPage, StatsPage, PressPage, AudiencePage, ContactPage });