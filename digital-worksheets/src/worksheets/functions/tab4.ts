/* ══════════════════════════════════════════
   TAB 4 — INJECTIVE
   ══════════════════════════════════════════ */

import { algebraicCard, graphTestCard, buildGraph, tex } from '../helpers.js';

export function renderTab4(root: HTMLElement): void {
  let html = `
  <div class="panel-head">
    <h2>05 &middot; Injective Functions (One-to-One)</h2>
    <p>A function is <b>injective</b> if it is one to one. This can be tested both graphically and algebraically.</p>
  </div>
  <h3 style="font-family:var(--font-serif);">Part A — Algebraic</h3>
  <p style="color:var(--text-secondary);max-width:760px;margin-bottom:18px;">To prove a function is injective, assume f(a) = f(b) and show this forces a = b. To disprove, find a counterexample where f(a) = f(b) but a ≠ b.</p>
  `;

  html += `<div class="card">
    <h3><span class="tag">Example 1</span>Is ${tex('f(x) = 2x + 3')}, ${tex('x \\in \\mathbb{R}')}, injective?</h3>
    <div class="grid-2">
      <div>
        <p><b>Method:</b> Assume ${tex('f(a) = f(b)')}, then show ${tex('a = b')}.</p>
        <p>Suppose ${tex('f(a) = f(b)')}:</p>
        <p style="margin-left:20px;">${tex('2a + 3 = 2b + 3')}</p>
        <p style="margin-left:20px;">${tex('2a = 2b')}</p>
        <p style="margin-left:20px;">${tex('a = b')} ✓</p>
        <p>Since ${tex('f(a) = f(b)')} forces ${tex('a = b')}, the function is injective.</p>
      </div>
      <div>
        <div class="ans" style="margin-top:0">Injective — every linear function with a non-zero gradient is injective.</div>
      </div>
    </div>
  </div>
  <div class="card">
    <h3><span class="tag">Example 2</span>Is ${tex('f(x) = x^2')}, ${tex('x \\in \\mathbb{R}')}, injective?</h3>
    <div class="grid-2">
      <div>
        <p><b>Method:</b> Try to find a counterexample where ${tex('f(a) = f(b)')} but ${tex('a \\neq b')}.</p>
        <p>Let ${tex('a = 2')}, ${tex('b = -2')}:</p>
        <p style="margin-left:20px;">${tex('f(2) = 2^2 = 4')}</p>
        <p style="margin-left:20px;">${tex('f(-2) = (-2)^2 = 4')}</p>
        <p style="margin-left:20px;">${tex('f(2) = f(-2)')} but ${tex('2 \\neq -2')} ✗</p>
        <p>We found two different inputs that give the same output.</p>
      </div>
      <div>
        <div class="ans" style="margin-top:0">Not injective — two different inputs give the same output.</div>
        <p class="note" style="margin-top:12px">You only need one counterexample to disprove injectivity.</p>
      </div>
    </div>
  </div>
  `;

  html += `<h3 style="font-family:var(--font-serif);margin-top:30px;">Part A — Algebraic (5 questions)</h3>`;

  const alg = [
    { prompt: `Is ${tex('f(x) = 3x + 5')}, ${tex('x \\in \\mathbb{R}')}, injective?`,
      ans: `<p>Assume ${tex('f(a) = f(b)')}: ${tex('3a + 5 = 3b + 5 \\Rightarrow 3a = 3b \\Rightarrow a = b')}.</p><div class="ans">Injective — every linear function with non-zero gradient is injective.</div>` },
    { prompt: `Is ${tex('f(x) = x^2')}, ${tex('x \\in \\mathbb{R}')}, injective?`,
      ans: `<p>Try a counterexample: ${tex('f(2) = 4')} and ${tex('f(-2) = 4')}, but ${tex('2 \\neq -2')}.</p><div class="ans">Not injective — two different inputs give the same output.</div>` },
    { prompt: `Is ${tex('f(x) = x^2')}, ${tex('x \\geq 0')}, injective?`,
      ans: `<p>Assume ${tex('f(a) = f(b)')} with ${tex('a, b \\geq 0')}: ${tex('a^2 = b^2 \\Rightarrow a = b')} (since both non-negative, ${tex('a = -b')} is impossible unless both are 0).</p><div class="ans">Injective — restricting the domain to ${tex('x \\geq 0')} removes the repeated outputs.</div>` },
    { prompt: `Is ${tex('f(x) = \\frac{1}{x}')}, ${tex('x \\neq 0')}, injective?`,
      ans: `<p>Assume ${tex('f(a) = f(b)')}: ${tex('\\frac{1}{a} = \\frac{1}{b} \\Rightarrow b = a')} (cross-multiplying, ${tex('a, b \\neq 0')}).</p><div class="ans">Injective.</div>` },
    { prompt: `Is ${tex('f(x) = x^3 - x')}, ${tex('x \\in \\mathbb{R}')}, injective?`,
      ans: `<p>Check values: ${tex('f(0) = 0')}, ${tex('f(1) = 1-1 = 0')}, ${tex('f(-1) = -1+1 = 0')}. So ${tex('f(-1) = f(0) = f(1) = 0')}, but ${tex('-1, 0, 1')} are all different.</p><div class="ans">Not injective — the cubic has turning points, so it is not monotonic.</div>` },
  ];
  alg.forEach((q, i) => { html += algebraicCard(i + 1, q.prompt, q.ans); });

  html += `<h3 style="font-family:var(--font-serif);margin-top:30px;">Part B — Graphical: Horizontal Line Test</h3>
  <p style="color:var(--text-secondary);max-width:760px;margin-bottom:18px;">Draw horizontal lines at different heights k. If <b>every</b> horizontal line crosses the graph <b>at most once</b>, the function is injective. If any line crosses more than once, it's not.</p>
  `;

  html += `<div class="card">
    <h3><span class="tag">Example 1</span><span class="eq">f(x) = x³</span>, x ∈ ℝ</h3>
    <div class="qcols">
      <div>
        <div id="exInj1">${buildGraph(-3, 3, -9, 9, 'x*x*x')}</div>
        <div class="slider-row">
          <span>k =</span>
          <input type="range" min="-9" max="9" step="0.1" value="0" id="exInj1s" data-fn-expr="x*x*x" data-xmin="-3" data-xmax="3" data-ymin="-9" data-ymax="9" data-gid="exInj1" data-oid="exInj1o">
          <span class="pill" id="exInj1o">y = 0.0</span>
        </div>
        <div class="legend">
          <span><span class="swatch" style="background:var(--accent-blue)"></span> y = x³</span>
          <span><span class="swatch" style="background:var(--accent-red);height:2px;border-top:2px dashed var(--accent-red)"></span> test line y = k</span>
        </div>
        <p class="note">Drag the slider to try different values of k.</p>
      </div>
      <div>
        <p>Each horizontal line crosses the curve <b>exactly once</b>. The cubic is strictly increasing — it never turns back on itself.</p>
        <div class="ans">Injective — passes the horizontal line test.</div>
      </div>
    </div>
  </div>
  <div class="card">
    <h3><span class="tag">Example 2</span><span class="eq">f(x) = x²</span>, x ∈ ℝ</h3>
    <div class="qcols">
      <div>
        <div id="exInj2">${buildGraph(-4, 4, -2, 14, 'x*x')}</div>
        <div class="slider-row">
          <span>k =</span>
          <input type="range" min="-2" max="14" step="0.1" value="6" id="exInj2s" data-fn-expr="x*x" data-xmin="-4" data-xmax="4" data-ymin="-2" data-ymax="14" data-gid="exInj2" data-oid="exInj2o">
          <span class="pill" id="exInj2o">y = 6.0</span>
        </div>
        <div class="legend">
          <span><span class="swatch" style="background:var(--accent-blue)"></span> y = x²</span>
          <span><span class="swatch" style="background:var(--accent-red);height:2px;border-top:2px dashed var(--accent-red)"></span> test line y = k</span>
        </div>
        <p class="note">Drag the slider to k = 4 and observe the intersections.</p>
      </div>
      <div>
        <p>At k = 4, the line y = 4 crosses the parabola at x = −2 and x = 2 — that\'s <b>two intersections</b>.</p>
        <p>Since one horizontal line crosses more than once, the function fails the test.</p>
        <div class="ans">Not injective — horizontal line y = 4 crosses twice.</div>
      </div>
    </div>
  </div>
  `;

  html += `<h3 style="font-family:var(--font-serif);margin-top:30px;">Part B — Graphical: Horizontal Line Test (5 questions)</h3>`;

  const graphQs = [
    { prompt: '<span class="eq">f(x) = 2x − 1</span>, x ∈ ℝ', expr: '2*x-1', xmin: -4, xmax: 4, ymin: -9, ymax: 7,
      ans: '<p>Every horizontal line crosses this straight line exactly once, for every value of k.</p><div class="ans">Injective</div>' },
    { prompt: '<span class="eq">f(x) = x²</span>, x ∈ ℝ', expr: 'x*x', xmin: -4, xmax: 4, ymin: -2, ymax: 14,
      ans: '<p>For any k &gt; 0 (e.g. k = 4), the line y = k crosses the parabola twice (at x = −2 and x = 2).</p><div class="ans">Not injective</div>' },
    { prompt: '<span class="eq">f(x) = x²</span>, x ≥ 0', expr: 'x*x', xmin: -0.5, xmax: 4, ymin: -2, ymax: 14,
      ans: '<p>Restricting to x ≥ 0 means only the right-hand branch remains. Every horizontal line now meets the curve at most once.</p><div class="ans">Injective</div>' },
    { prompt: '<span class="eq">f(x) = sin(x)</span>, −π ≤ x ≤ π', expr: 'Math.sin(x)', xmin: -3.3, xmax: 3.3, ymin: -2, ymax: 2,
      ans: '<p>For most k between −1 and 1 (e.g. k = 0.5), the horizontal line crosses the sine wave more than once within this interval.</p><div class="ans">Not injective</div>' },
    { prompt: '<span class="eq">f(x) = x³</span>, x ∈ ℝ', expr: 'x*x*x', xmin: -3, xmax: 3, ymin: -9, ymax: 9,
      ans: '<p>x³ is strictly increasing everywhere, so every horizontal line meets the curve exactly once.</p><div class="ans">Injective</div>' },
  ];
  graphQs.forEach((q, i) => { html += graphTestCard(i + 1, { prompt: q.prompt, expr: q.expr, xmin: q.xmin, xmax: q.xmax, ymin: q.ymin, ymax: q.ymax, answerHtml: q.ans, hideGraph: true }); });

  root.innerHTML = html;
}
