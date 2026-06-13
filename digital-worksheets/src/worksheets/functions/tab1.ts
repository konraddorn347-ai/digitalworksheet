/* ══════════════════════════════════════════
   TAB 1 — DOMAIN & RANGE FROM EQUATIONS
   ══════════════════════════════════════════ */

import { withReveal, buildGraph } from '../helpers.js';

export function renderTab1(root: HTMLElement): void {
  const examples = [
    { expr: '1/(x-2)', label: 'f(x) = 1/(x − 2)', xmin: -4, xmax: 8, ymin: -6, ymax: 6,
      samples: [-2, -1, 0, 1, 2.5, 3, 4, 6],
      domain: 'x ∈ ℝ, x ≠ 2', range: 'f(x) ∈ ℝ, f(x) ≠ 0',
      reason: 'The denominator cannot be zero, so x − 2 ≠ 0, i.e. <b>x ≠ 2</b> is excluded from the domain. For the range, we check if the output can equal any value k: set 1/(x−2) = k → x = 2 + 1/k. This is undefined when k = 0, so <b>f(x) ≠ 0</b>. Graphically: vertical asymptote at x = 2, horizontal asymptote at y = 0.' },
    { expr: 'Math.sqrt(9-x*x)', label: 'f(x) = √(9 − x²)', xmin: -4, xmax: 4, ymin: -1, ymax: 4,
      samples: [-3, -2, -1, 0, 1, 2, 3],
      domain: '−3 ≤ x ≤ 3', range: '0 ≤ f(x) ≤ 3',
      reason: 'The square root requires 9 − x² ≥ 0, so x² ≤ 9, giving <b>−3 ≤ x ≤ 3</b>. Within this domain, 9 − x² ranges from 0 (at x = ±3) to 9 (at x = 0). The square root of these values gives <b>0 ≤ f(x) ≤ 3</b>. Graphically: this is the upper half of a circle of radius 3.' },
  ];

  const questions = [
    { expr: '1/(x+3)', label: 'f(x) = 1/(x + 3)', xmin: -8, xmax: 4, ymin: -6, ymax: 6,
      samples: [-5, -4, -3.5, -2, -1, 0, 1, 3],
      domain: 'x ∈ ℝ, x ≠ −3', range: 'f(x) ∈ ℝ, f(x) ≠ 0',
      reason: 'Denominator x + 3 = 0 when x = −3, so x ≠ −3. The fraction 1/(x+3) can never equal 0, so f(x) ≠ 0. Vertical asymptote at x = −3, horizontal asymptote at y = 0.' },
    { expr: 'Math.sqrt(x+4)', label: 'f(x) = √(x + 4)', xmin: -6, xmax: 6, ymin: -1, ymax: 4,
      samples: [-4, -3, 0, 5, 12],
      domain: 'x ∈ ℝ, x ≥ −4', range: 'f(x) ∈ ℝ, f(x) ≥ 0',
      reason: 'Need x + 4 ≥ 0, so x ≥ −4. The principal square root is always ≥ 0, so f(x) ≥ 0.' },
    { expr: 'x*x-1', label: 'f(x) = x² − 1', xmin: -4, xmax: 4, ymin: -3, ymax: 8,
      samples: [-3, -2, -1, 0, 1, 2, 3],
      domain: 'x ∈ ℝ', range: 'f(x) ≥ −1',
      reason: 'No restrictions on x — any real number can be squared. Since x² ≥ 0, the minimum of x² − 1 is −1 (at x = 0), so f(x) ≥ −1.' },
    { expr: '1/(x*x-9)', label: 'f(x) = 1/(x² − 9)', xmin: -6, xmax: 6, ymin: -6, ymax: 6,
      samples: [-5, -4, -3.5, -1, 0, 1, 3.5, 4, 5],
      domain: 'x ∈ ℝ, x ≠ ±3', range: 'f(x) ∈ ℝ, f(x) ≠ 0',
      reason: 'x² − 9 = 0 when x = ±3, so both are excluded. The fraction can never equal 0, so f(x) ≠ 0.' },
    { expr: 'Math.sqrt(4-x*x)', label: 'f(x) = √(4 − x²)', xmin: -3, xmax: 3, ymin: -1, ymax: 3,
      samples: [-2, -1, 0, 1, 2],
      domain: '−2 ≤ x ≤ 2', range: '0 ≤ f(x) ≤ 2',
      reason: 'Need 4 − x² ≥ 0, so x² ≤ 4, giving −2 ≤ x ≤ 2. The max of 4 − x² is 4 (at x = 0), so f(x) ≤ 2. This is a semicircle of radius 2.' },
    { expr: '(2*x+1)/(x-1)', label: 'f(x) = (2x + 1)/(x − 1)', xmin: -6, xmax: 8, ymin: -6, ymax: 6,
      samples: [-3, -1, 0, 0.5, 2, 3, 5, 7],
      domain: 'x ∈ ℝ, x ≠ 1', range: 'f(x) ∈ ℝ, f(x) ≠ 2',
      reason: 'Denominator x − 1 = 0 when x = 1. For range, set (2x+1)/(x−1) = k → 2x+1 = k(x−1) → x(2−k) = −1−k → x = (−1−k)/(2−k). Undefined when k = 2, so f(x) ≠ 2.' },
    { expr: 'Math.sqrt(x*x-4)', label: 'f(x) = √(x² − 4)', xmin: -5, xmax: 5, ymin: -1, ymax: 5,
      samples: [-5, -4, -3, -2, 2, 3, 4, 5],
      domain: 'x ∈ ℝ, x ≤ −2 or x ≥ 2', range: 'f(x) ∈ ℝ, f(x) ≥ 0',
      reason: 'Need x² − 4 ≥ 0, so x² ≥ 4, meaning |x| ≥ 2. The square root output is always ≥ 0.' },
    { expr: '1/(x*x+1)', label: 'f(x) = 1/(x² + 1)', xmin: -4, xmax: 4, ymin: -1, ymax: 3,
      samples: [-3, -2, -1, 0, 1, 2, 3],
      domain: 'x ∈ ℝ', range: '0 < f(x) ≤ 1',
      reason: 'x² + 1 ≥ 1 always, so the denominator is never zero — domain is all reals. The max of 1/(x²+1) is 1 (at x = 0), and it approaches 0 but never reaches it as x → ±∞. So 0 < f(x) ≤ 1.' },
    { expr: '(x*x)/(x*x+1)', label: 'f(x) = x²/(x² + 1)', xmin: -5, xmax: 5, ymin: -1, ymax: 3,
      samples: [-4, -2, -1, 0, 1, 2, 4],
      domain: 'x ∈ ℝ', range: '0 ≤ f(x) < 1',
      reason: 'x² + 1 ≥ 1, never zero — domain is all reals. At x = 0, f(x) = 0. As x → ±∞, x²/(x²+1) → 1 but never reaches it. So 0 ≤ f(x) < 1.' },
    { expr: 'Math.sqrt(16-x*x)', label: 'f(x) = √(16 − x²)', xmin: -5, xmax: 5, ymin: -1, ymax: 5,
      samples: [-4, -3, -2, 0, 2, 3, 4],
      domain: '−4 ≤ x ≤ 4', range: '0 ≤ f(x) ≤ 4',
      reason: 'Need 16 − x² ≥ 0, so x² ≤ 16, giving −4 ≤ x ≤ 4. Max of √(16−x²) is 4 at x = 0. Semicircle of radius 4.' },
  ];

  let html = `
  <div class="panel-head">
    <h2>02 &middot; Domain &amp; Range from Equations</h2>
    <p>For each: (1) state the domain, (2) state the range, (3) check with the table and graph.</p>
  </div>

  <h3 style="font-family:var(--font-serif);margin-bottom:14px;">Worked Examples</h3>
  `;

  let localUid = 0;
  examples.forEach((f) => {
    localUid++;

    // eslint-disable-next-line no-new-func
    const fn = new Function('x', 'return ' + f.expr + ';') as (x: number) => number;
    let table = '<table class="values"><tr><th>x</th>' + f.samples.map((x) => `<td>${x}</td>`).join('') + '</tr><tr><th>f(x)</th>';
    for (const x of f.samples) {
      let y: number;
      try { y = fn(x); } catch { y = NaN; }
      table += `<td>${isFinite(y) ? (Math.round(y * 100) / 100) : 'undef.'}</td>`;
    }
    table += '</tr></table>';

    html += `<div class="card">
      <h3><span class="tag">Example ${localUid}</span><span class="eq">${f.label}</span></h3>
      <div class="grid-2">
        <div>
          <p><b>Domain:</b> ${f.domain}</p>
          <p><b>Range:</b> ${f.range}</p>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-top:8px;">${f.reason}</p>
        </div>
        <div>
          ${table}
          ${buildGraph(f.xmin, f.xmax, f.ymin, f.ymax, f.expr)}
        </div>
      </div>
    </div>`;
  });

  html += `<h3 style="font-family:var(--font-serif);margin-top:30px;margin-bottom:14px;">Questions</h3>`;

  questions.forEach((f) => {
    localUid++;
    const tid = 'tbl' + localUid;
    const gid = 'plot' + localUid;

    // eslint-disable-next-line no-new-func
    const fn = new Function('x', 'return ' + f.expr + ';') as (x: number) => number;
    let table = '<table class="values"><tr><th>x</th>' + f.samples.map((x) => `<td>${x}</td>`).join('') + '</tr><tr><th>f(x)</th>';
    for (const x of f.samples) {
      let y: number;
      try { y = fn(x); } catch { y = NaN; }
      table += `<td>${isFinite(y) ? (Math.round(y * 100) / 100) : 'undef.'}</td>`;
    }
    table += '</tr></table>';

    html += `<div class="card">
      <h3><span class="tag">Q${localUid - 2}</span><span class="eq">${f.label}</span></h3>
      <div class="grid-2">
        <div>
          <label>Domain</label>
          <input type="text" placeholder="e.g. x ≠ 2">
          <label>Range</label>
          <input type="text" placeholder="e.g. f(x) ≠ 0">
          ${withReveal(`<p><b>Domain:</b> ${f.domain}</p><p><b>Range:</b> ${f.range}</p><p>${f.reason}</p>`)}
        </div>
        <div>
          <button class="btn secondary" data-toggle="${tid}">Show table of values</button>
          <div class="reveal" id="${tid}">${table}
            <button class="btn" data-toggle="${gid}" style="margin-top:10px">Plot the graph</button>
            <div class="reveal" id="${gid}">${buildGraph(f.xmin, f.xmax, f.ymin, f.ymax, f.expr)}</div>
          </div>
        </div>
      </div>
    </div>`;
  });

  root.innerHTML = html;
}
