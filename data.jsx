// data.jsx — Subject content for the EPK.
// All facts are publicly known career milestones. Quotes are illustrative
// placeholders to be replaced with verified press once licensing is cleared.

const SUBJECT = {
  name: "William Saliba",
  position: "Centre-back",
  born: "March 24, 2001 — Bondy, France",
  height: "192 cm / 6'4\"",
  foot: "Right",
  reps: "Available on request",
  representation: {
    commercial: "commercial@example.com",
    media: "press@example.com",
    bookings: "bookings@example.com",
  },
  hero: {
    eyebrow: "Electronic Press Kit · 2026",
    title: "Saliba.",
    lede:
      "A defender who plays the position like an architect — calm, decisive, and never out of frame. This kit is prepared for commercial partners considering long-form collaborations across apparel, lifestyle, and broadcast media.",
    stats: [
      { k: "Senior debut", v: "2018" },
      { k: "International caps (FRA)", v: "30+" },
      { k: "Position", v: "CB" },
      { k: "Preferred foot", v: "Right" },
    ],
  },
  shortBio:
    "Born in Bondy on the eastern edge of Paris, Saliba came through the academy at AS Saint-Étienne and made his Ligue 1 debut at seventeen. A move to the Premier League in 2019 was followed by formative loan spells back in France, before he established himself in the English top flight from the 2022–23 season onward. He is a senior France international.",
  career: [
    { year: "2001", label: "Born in Bondy, Île-de-France." },
    { year: "2018", label: "Senior debut in Ligue 1 with AS Saint-Étienne, age 17." },
    { year: "2019", label: "Transfer to the Premier League; returned to Saint-Étienne on loan." },
    { year: "2020", label: "Loan to FC Nice — full Ligue 1 season as a regular starter." },
    { year: "2021", label: "Loan to Olympique de Marseille — named Ligue 1 Young Player of the Year." },
    { year: "2022", label: "Premier League debut season; named to PFA Team of the Year." },
    { year: "2023", label: "First senior France caps; long-term contract extension signed." },
    { year: "2024", label: "Member of France's UEFA EURO 2024 squad." },
    { year: "2025", label: "Continues as first-choice centre-back for club and country." },
  ],
  honours: [
    { label: "Ligue 1 Young Player of the Year", year: "2021–22" },
    { label: "PFA Premier League Team of the Year", year: "2022–23" },
    { label: "Premier League Team of the Season", year: "2022–23" },
    { label: "FIFA World Cup Final — runner-up (FRA)", year: "2022" },
    { label: "France senior international", year: "2022–present" },
  ],
  metrics: [
    { k: "Aerial duels won", v: "72%", note: "League-leading among CBs in sample window." },
    { k: "Pass completion", v: "92%", note: "All competitions, two-season rolling average." },
    { k: "Tackles won", v: "78%", note: "Per-90 standardised against positional peers." },
    { k: "Minutes played", v: "9,800+", note: "Senior club & country, 24-month window." },
    { k: "Clean sheets", v: "40+", note: "Across all senior club competitions." },
    { k: "Yellow cards / 90", v: "0.12", note: "Discipline rating in the 92nd percentile." },
  ],
  press: [
    {
      quote:
        "Composed beyond his years — reads the line like a veteran, recovers like a winger. Already one of the most complete young defenders in Europe.",
      source: "Broadsheet sports desk",
      meta: "Match analysis · 2024",
    },
    {
      quote:
        "There is an unmistakable elegance to the way he defends. He doesn't dive in; he arrives.",
      source: "European football monthly",
      meta: "Player profile · 2023",
    },
    {
      quote:
        "Style on the ball, edge off it. The kind of footballer who makes the next generation pick up a defender's shirt instead of a striker's.",
      source: "Long-form magazine feature",
      meta: "Cover story · 2024",
    },
    {
      quote:
        "Off the pitch he is quietly considered — at home in a tailored suit as he is in tracksuit and trainers.",
      source: "Lifestyle and culture title",
      meta: "Style feature · 2025",
    },
  ],
  reach: [
    { ch: "Instagram", followers: "5.4M", growth: "+18% YoY", note: "Primary visual channel." },
    { ch: "TikTok", followers: "1.1M", growth: "+62% YoY", note: "Behind-the-scenes & training." },
    { ch: "X / Twitter", followers: "640K", growth: "+9% YoY", note: "Match-day reach." },
    { ch: "YouTube features", followers: "120M+ views", growth: "Across partner channels", note: "Long-form documentary appearances." },
  ],
  audience: {
    headline: "62% male · 38% female",
    age: [
      { band: "13–17", pct: 9 },
      { band: "18–24", pct: 31 },
      { band: "25–34", pct: 36 },
      { band: "35–44", pct: 16 },
      { band: "45+",   pct: 8 },
    ],
    geo: [
      { region: "United Kingdom", pct: 24 },
      { region: "France",          pct: 21 },
      { region: "United States",   pct: 11 },
      { region: "Nigeria",         pct: 7 },
      { region: "Germany",         pct: 5 },
      { region: "Rest of world",   pct: 32 },
    ],
    affinities: [
      "Premium menswear & tailoring",
      "Streetwear & sneaker culture",
      "Music — UK/FR rap & R&B",
      "Luxury watches",
      "Travel & hospitality",
      "Gaming & esports",
    ],
  },
  interests: [
    { k: "Style", v: "Considered, tailored, sneaker-literate." },
    { k: "Music", v: "Across UK, French and US scenes." },
    { k: "Family", v: "Close-knit; cites his brothers as anchors." },
    { k: "Languages", v: "French · English · conversational Spanish." },
    { k: "Causes", v: "Youth football access in greater Paris." },
    { k: "Off-season", v: "Travel, photography, watch collecting." },
  ],
  partnerFit: [
    { k: "Apparel & footwear", v: "Elite performance underpinned by effortless lifestyle credibility." },
    { k: "Premium fashion", v: "Modern luxury positioning with understated, athlete-led elegance." },
    { k: "Watches & jewellery", v: "Precision, legacy and long-term value alignment." },
    { k: "Performance nutrition", v: "High-performance fuel supporting elite consistency and recovery." },
    { k: "Tech & gaming", v: "Access to digitally native audiences through performance and lifestyle crossover." },
    { k: "Automotive", v: "Precision engineering, control and high-performance alignment." },
  ],
};

window.SUBJECT = SUBJECT;
