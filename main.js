*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #0e0e0e;
  --fg: #f0ede6;
  --muted: #888;
  --accent-html: #e85d26;
  --accent-css: #4a9eff;
  --accent-js: #f5c842;
  --border: rgba(240,237,230,0.1);
  --mono: 'Courier New', monospace;
  --sans: Georgia, serif;
  --display: Impact, 'Arial Black', sans-serif;
}

html { scroll-behavior: smooth; }

body {
  background: var(--bg);
  color: var(--fg);
  font-family: var(--sans);
  font-weight: 300;
  line-height: 1.6;
  overflow-x: hidden;
}

.noise {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 999;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
}

/* HERO */
.hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 80px 48px 60px;
  border-bottom: 1px solid var(--border);
  position: relative;
  overflow: hidden;
}

.hero::before {
  content: 'WWW';
  position: absolute;
  right: -40px;
  top: 50%;
  transform: translateY(-50%) rotate(90deg);
  font-family: var(--display);
  font-size: 200px;
  color: rgba(240,237,230,0.03);
  pointer-events: none;
  letter-spacing: -8px;
}

.hero__tag {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.15em;
  color: var(--muted);
  text-transform: uppercase;
  margin-bottom: 32px;
  opacity: 0;
  animation: fadeUp 0.6s 0.1s forwards;
}

.hero__title {
  font-family: var(--display);
  font-size: clamp(88px, 14vw, 160px);
  line-height: 0.9;
  margin-bottom: 32px;
  letter-spacing: 2px;
}

.hero__title .line {
  display: block;
  opacity: 0;
  transform: translateY(30px);
}
.hero__title .line:nth-child(1) { animation: fadeUp 0.6s 0.2s forwards; }
.hero__title .line:nth-child(2) { animation: fadeUp 0.6s 0.35s forwards; }
.hero__title .line:nth-child(3) { animation: fadeUp 0.6s 0.5s forwards; }

.accent { color: var(--accent-html); }

.hero__sub {
  font-family: var(--mono);
  font-size: 13px;
  letter-spacing: 0.2em;
  color: var(--muted);
  text-transform: uppercase;
  opacity: 0;
  animation: fadeUp 0.6s 0.7s forwards;
}

.hero__arrow {
  position: absolute;
  bottom: 32px;
  left: 48px;
  font-size: 24px;
  color: var(--muted);
  animation: bounce 2s 1.5s infinite;
}

/* SECTIONS */
.section {
  padding: 80px 48px;
  border-bottom: 1px solid var(--border);
}

.section__label {
  font-family: var(--mono);
  font-size: 11px;
  letter-spacing: 0.15em;
  color: var(--muted);
  text-transform: uppercase;
  margin-bottom: 48px;
}

/* CARDS */
.what__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 2px;
  background: var(--border);
}

.card {
  background: var(--bg);
  padding: 40px 32px;
  position: relative;
  overflow: hidden;
  transition: background 0.3s, opacity 0.6s, transform 0.6s;
}

.card:hover { background: #161616; }

.card::before {
  content: '';
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 3px;
}
.card--html::before { background: var(--accent-html); }
.card--css::before  { background: var(--accent-css); }
.card--js::before   { background: var(--accent-js); }

.card__num {
  font-family: var(--mono);
  font-size: 11px;
  color: var(--muted);
  margin-bottom: 24px;
  letter-spacing: 0.1em;
}

.card__icon {
  font-family: var(--mono);
  font-size: 36px;
  font-weight: 500;
  margin-bottom: 16px;
  line-height: 1;
}
.card--html .card__icon { color: var(--accent-html); }
.card--css  .card__icon { color: var(--accent-css); }
.card--js   .card__icon { color: var(--accent-js); }

.card__title {
  font-family: var(--display);
  font-size: 52px;
  letter-spacing: 1px;
  line-height: 1;
  margin-bottom: 16px;
}

.card__desc {
  font-size: 14px;
  color: rgba(240,237,230,0.65);
  line-height: 1.7;
  margin-bottom: 24px;
  font-family: var(--sans);
}

.card__tag {
  display: inline-block;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 4px 10px;
  border: 1px solid var(--border);
  color: var(--muted);
  border-radius: 2px;
}

/* STRUCTURE */
.structure__intro {
  font-size: 15px;
  color: rgba(240,237,230,0.6);
  margin-bottom: 40px;
  max-width: 480px;
}

.tree {
  font-family: var(--mono);
  font-size: 14px;
  border: 1px solid var(--border);
  padding: 32px;
  max-width: 620px;
  background: #111;
}

.tree__root {
  font-size: 15px;
  font-weight: bold;
  margin-bottom: 16px;
  color: var(--fg);
}

.tree__item {
  display: flex;
  align-items: baseline;
  gap: 10px;
  padding: 8px 0;
  border-bottom: 1px solid rgba(240,237,230,0.05);
}
.tree__item:last-child { border-bottom: none; }

.tree__item--nested { padding-left: 24px; }

.tree__item--main .tree__name {
  color: var(--accent-html);
  font-weight: bold;
}

.tree__name { color: var(--fg); }

.tree__hint {
  font-size: 12px;
  color: var(--muted);
  margin-left: auto;
}

/* HOW */
.how__steps { max-width: 640px; }

.step {
  display: flex;
  gap: 24px;
  padding: 28px;
  border: 1px solid var(--border);
  background: #111;
  transition: opacity 0.6s, transform 0.6s;
}

.step__num {
  font-family: var(--display);
  font-size: 60px;
  line-height: 1;
  color: rgba(240,237,230,0.08);
  flex-shrink: 0;
  width: 50px;
}

.step__title {
  font-family: var(--mono);
  font-size: 13px;
  font-weight: bold;
  margin-bottom: 6px;
  color: var(--fg);
}

.step__text {
  font-size: 14px;
  color: rgba(240,237,230,0.55);
  margin-bottom: 14px;
  font-family: var(--sans);
}

.step__code {
  display: inline-block;
  font-family: var(--mono);
  font-size: 12px;
  background: #1a1a1a;
  border: 1px solid var(--border);
  padding: 6px 12px;
  color: var(--accent-js);
  border-radius: 2px;
}

.step__connector {
  padding-left: 52px;
  color: var(--muted);
  font-size: 20px;
  height: 28px;
  display: flex;
  align-items: center;
}

/* TASK */
.task__box {
  border: 1px solid var(--border);
  padding: 48px;
  max-width: 640px;
  background: #111;
  position: relative;
  overflow: hidden;
  transition: opacity 0.6s, transform 0.6s;
}

.task__box::after {
  content: '!';
  position: absolute;
  right: -10px;
  bottom: -30px;
  font-family: var(--display);
  font-size: 200px;
  color: rgba(240,237,230,0.03);
  pointer-events: none;
  line-height: 1;
}

.task__title {
  font-family: var(--display);
  font-size: 44px;
  letter-spacing: 0.5px;
  margin-bottom: 24px;
  line-height: 1;
}

.task__list {
  list-style: none;
  margin-bottom: 28px;
}

.task__list li {
  font-size: 15px;
  padding: 10px 0;
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  gap: 12px;
  color: rgba(240,237,230,0.75);
  font-family: var(--sans);
}

.task__list li::before {
  content: '→';
  font-family: var(--mono);
  color: var(--accent-html);
  font-size: 13px;
  flex-shrink: 0;
}

.task__list code {
  font-family: var(--mono);
  font-size: 13px;
  background: #1a1a1a;
  padding: 2px 8px;
  border: 1px solid var(--border);
  color: var(--accent-js);
  border-radius: 2px;
}

.task__note {
  font-family: var(--mono);
  font-size: 12px;
  color: var(--muted);
  letter-spacing: 0.05em;
}

/* FOOTER */
.footer {
  padding: 32px 48px;
  font-family: var(--mono);
  font-size: 11px;
  color: rgba(240,237,230,0.2);
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

/* ANIMATIONS */
@keyframes fadeUp {
  to { opacity: 1; transform: translateY(0); }
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(8px); }
}

.reveal {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s, transform 0.6s;
}
.reveal.visible {
  opacity: 1;
  transform: none;
}

/* RESPONSIVE */
@media (max-width: 600px) {
  .hero, .section { padding: 60px 24px; }
  .hero__arrow { left: 24px; }
  .task__box { padding: 32px 24px; }
  .tree { padding: 24px 16px; }
  .tree__hint { display: none; }
}
