/* ═══════════════════════════════════════════
   Digital Worksheets — Entry Point
   Hash-based router: #/ = homepage, #/functions = worksheet
   ═══════════════════════════════════════════ */

import './style.css';
import { initTabs } from './lib/tabs.js';
import { TABS, renderWorksheet } from './worksheets/functions/index.js';

const app = document.getElementById('app')!;

/* ── Topic Registry ── */
interface Topic {
  slug: string;
  num: string;
  title: string;
  desc: string;
  tags: string[];
}

const topics: Topic[] = [
  {
    slug: 'functions',
    num: '01',
    title: 'Functions f(x)',
    desc: 'Domain, codomain, range, mappings, modulus, injective / surjective / bijective.',
    tags: ['Pure Maths', '7 topics'],
  },
  // Add more topics here as you create them, e.g.:
  // {
  //   slug: 'sequences',
  //   num: '02',
  //   title: 'Sequences & Series',
  //   desc: 'Arithmetic and geometric progressions, summation notation, sigma notation.',
  //   tags: ['Pure Maths', '6 topics'],
  // },
];

/* ── Homepage ── */
function renderHome(): void {
  app.innerHTML = `
    <header class="site-header">
      <div class="eyebrow">Interactive Workbook Collection</div>
      <h1>Digital <span class="highlight">Worksheets</span></h1>
      <p class="subtitle">Choose a topic to begin &mdash; each worksheet includes worked examples, practice questions, and interactive graph tools.</p>
    </header>

    <div class="wrap">
      <div class="home-grid">
        ${topics.map((t) => `
          <a class="topic-card" href="#/${t.slug}">
            <div class="topic-num">Topic ${t.num}</div>
            <h3>${t.title}</h3>
            <p>${t.desc}</p>
            <span class="topic-tag">${t.tags.join(' &middot; ')}</span>
          </a>
        `).join('')}
      </div>
    </div>

    <footer class="site-footer">
      Digital Worksheets &mdash; Pure Mathematics Interactive Workbooks
    </footer>
  `;
}

/* ── Worksheet Page ── */
function renderFunctions(): void {
  app.innerHTML = `
    <div class="wrap">
      <a class="back-link" href="#/">&larr; All Topics</a>
    </div>

    <header class="site-header">
      <div class="eyebrow">Pure Mathematics &middot; Interactive Workbook</div>
      <h1>Functions <span class="highlight">f(x)</span></h1>
      <p class="subtitle">domain &middot; codomain &middot; range &middot; mappings &middot; modulus</p>
    </header>

    <nav class="tab-nav" id="tabnav"></nav>
    <hr class="tab-divider">

    <div class="wrap" id="panels"></div>

    <footer class="site-footer">
      Tip: click "Show answer" after attempting each question &mdash; try sketching on paper first, then check.
    </footer>
  `;

  const tabnav = document.getElementById('tabnav')!;
  const panelsRoot = document.getElementById('panels')!;
  initTabs(TABS, tabnav, panelsRoot);
  renderWorksheet(panelsRoot);
}

/* ── Router ── */
const routes: Record<string, () => void> = {
  '': renderHome,
  'functions': renderFunctions,
};

function navigate(): void {
  const hash = window.location.hash.replace('#/', '').replace('#', '');
  const route = routes[hash];
  if (route) {
    route();
  } else {
    renderHome();
  }
  window.scrollTo({ top: 0 });
}

window.addEventListener('hashchange', navigate);
navigate();
