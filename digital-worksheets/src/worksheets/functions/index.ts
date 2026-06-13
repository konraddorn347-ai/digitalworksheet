/* ═══════════════════════════════════════════
   Worksheet: Functions f(x)
   Merged from individual tab files
   ═══════════════════════════════════════════ */

import { initRevealButtons, resetUid, resetTestUid, countIntersections, sy, PAD, PLOT } from '../helpers.js';
import type { TabDef } from '../../lib/tabs.js';

import { renderTab0 } from './tab0.js';
import { renderTab1 } from './tab1.js';
import { renderTab2 } from './tab2.js';
import { renderTab3 } from './tab3.js';
import { renderTab4 } from './tab4.js';
import { renderTab5 } from './tab5.js';
import { renderTab6 } from './tab6.js';

export const TABS: TabDef[] = [
  { id: 't0', num: '01', title: 'Domain, Codomain\n& Mapping Types' },
  { id: 't1', num: '02', title: 'Domain & Range\nfrom Equations' },
  { id: 't2', num: '03', title: 'Modulus —\nAlgebraic' },
  { id: 't3', num: '04', title: 'Modulus —\nGraphical' },
  { id: 't4', num: '05', title: 'Injective\nFunctions' },
  { id: 't5', num: '06', title: 'Surjective\nFunctions' },
  { id: 't6', num: '07', title: 'Bijective\nFunctions' },
];

/* ══════════════════════════════════════════
   PUBLIC: Render all worksheet content
   ══════════════════════════════════════════ */
export function renderWorksheet(root: HTMLElement): void {
  resetUid();
  resetTestUid();

  const t0 = document.getElementById('t0')!;
  const t1 = document.getElementById('t1')!;
  const t2 = document.getElementById('t2')!;
  const t3 = document.getElementById('t3')!;
  const t4 = document.getElementById('t4')!;
  const t5 = document.getElementById('t5')!;
  const t6 = document.getElementById('t6')!;

  renderTab0(t0);
  renderTab1(t1);
  renderTab2(t2);
  renderTab3(t3);
  renderTab4(t4);
  renderTab5(t5);
  renderTab6(t6);

  initRevealButtons(root);

  // Init toggle buttons
  root.querySelectorAll<HTMLButtonElement>('[data-toggle]').forEach((btn) => {
    const target = document.getElementById(btn.dataset.toggle!);
    if (target) {
      btn.addEventListener('click', () => target.classList.toggle('shown'));
    }
  });

  // Init sliders
  initSliders(root);

  // Init view toggles
  initViewToggles(root);
}

/* ── View Toggle (Overlayed / Side by side) ── */
function initViewToggles(root: HTMLElement): void {
  root.querySelectorAll<HTMLDivElement>('.view-toggle').forEach((toggle) => {
    const cardName = toggle.dataset.card!;
    toggle.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        toggle.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const view = btn.dataset.view!;
        const overlay = root.querySelector(`.view-overlay[data-card="${cardName}"]`) as HTMLElement;
        const side = root.querySelector(`.graph-sidebyside[data-card="${cardName}"]`) as HTMLElement;
        if (overlay && side) {
          overlay.style.display = view === 'overlay' ? 'block' : 'none';
          side.style.display = view === 'side' ? 'grid' : 'none';
        }
      });
    });
  });
}

/* ── Slider / Horizontal Line Test ── */
function initSliders(root: HTMLElement): void {
  root.querySelectorAll<HTMLInputElement>('input[type="range"][data-fn-expr]').forEach((inp) => {
    inp.addEventListener('input', () => {
      const k = parseFloat(inp.value);
      const fnExpr = inp.dataset.fnExpr!;
      const xmin = parseFloat(inp.dataset.xmin!);
      const xmax = parseFloat(inp.dataset.xmax!);
      const ymin = parseFloat(inp.dataset.ymin!);
      const ymax = parseFloat(inp.dataset.ymax!);
      const gid = inp.dataset.gid!;
      const oid = inp.dataset.oid!;

      // eslint-disable-next-line no-new-func
      const fn = new Function('x', 'return ' + fnExpr + ';') as (x: number) => number;
      const svg = document.querySelector('#' + gid + ' svg');
      if (!svg) return;

      let line = svg.querySelector('.dynline') as SVGLineElement | null;
      const y = sy(k, ymin, ymax);
      if (!line) {
        line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('class', 'testline dynline');
        line.setAttribute('x1', String(PAD));
        line.setAttribute('x2', String(PAD + PLOT));
        svg.appendChild(line);
      }
      line.setAttribute('y1', String(y));
      line.setAttribute('y2', String(y));

      const n = countIntersections(fn, xmin, xmax, k);
      const oidEl = document.getElementById(oid);
      if (oidEl) {
        oidEl.textContent = `y = ${k.toFixed(1)}  →  ${n} intersection${n === 1 ? '' : 's'}`;
      }
    });

    // Trigger initial render
    inp.dispatchEvent(new Event('input'));
  });
}
