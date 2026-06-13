/* ══════════════════════════════════════════
   TAB 6 — BIJECTIVE
   ══════════════════════════════════════════ */

import { algebraicCard, graphTestCard, buildGraph, tex } from '../helpers.js';

export function renderTab6(root: HTMLElement): void {
  let html = `
  <div class="panel-head">
    <h2>07 &middot; Bijective Functions</h2>
    <p>A function is <b>bijective</b> if it is both <b>injective</b> (one-to-one) and <b>surjective</b> (onto) — every element of the codomain corresponds to <b>exactly one</b> element of the domain. Graphically, every horizontal line within the codomain band must cross the curve <b>exactly once</b>. A bijective function has a well-defined inverse.</p>
  </div>
  <h3 style="font-family:var(--font-serif);">Part A — Algebraic</h3>
  <p style="color:var(--text-secondary);max-width:760px;margin-bottom:18px;">To test bijectivity, check <b>both</b> conditions: (1) Injective — assume ${tex('f(a) = f(b)')} and show ${tex('a = b')}. (2) Surjective — find ${tex('f^{-1}(y)')} and show ${tex('f(f^{-1}(y)) = y')} for all ${tex('y')} in the codomain.</p>
  `;

  html += `<div class="card">
    <h3><span class="tag">Example 1</span>Is ${tex('f : \\mathbb{R} \\to \\mathbb{R}, \\; f(x) = 3x - 2')} bijective?</h3>
    <div class="grid-2">
      <div>
        <p><b>Injective:</b> Assume ${tex('f(a) = f(b)')}:</p>
        <p style="margin-left:20px;">${tex('3a - 2 = 3b - 2')}</p>
        <p style="margin-left:20px;">${tex('3a = 3b')}</p>
        <p style="margin-left:20px;">${tex('a = b')} ✓</p>
        <p><b>Surjective:</b> Let ${tex('y = 3x - 2')}, solve for ${tex('x')}:</p>
        <p style="margin-left:20px;">${tex('x = \\frac{y + 2}{3}')}</p>
        <p>So ${tex('f^{-1}(y) = \\frac{y + 2}{3}')}. Now check:</p>
        <p style="margin-left:20px;">${tex('f(f^{-1}(y)) = 3 \\cdot \\frac{y + 2}{3} - 2 = y + 2 - 2 = y')} ✓</p>
      </div>
      <div>
        <div class="ans" style="margin-top:0">Bijective — both injective and surjective.</div>
      </div>
    </div>
  </div>
  <div class="card">
    <h3><span class="tag">Example 2</span>Is ${tex('f : \\mathbb{R} \\to [0,\\infty), \\; f(x) = x^2')} bijective?</h3>
    <div class="grid-2">
      <div>
        <p><b>Injective:</b> Try ${tex('f(2) = 4')} and ${tex('f(-2) = 4')}.</p>
        <p style="margin-left:20px;">${tex('f(2) = f(-2)')} but ${tex('2 \\neq -2')} ✗</p>
        <p>Not injective — already fails.</p>
        <p><b>Surjective:</b> Let ${tex('y = x^2')}, solve for ${tex('x')}:</p>
        <p style="margin-left:20px;">${tex('x = \\pm\\sqrt{y}')}</p>
        <p>For ${tex('y \\geq 0')}, ${tex('x = \\sqrt{y}')} gives ${tex('f(\\sqrt{y}) = (\\sqrt{y})^2 = y')}. ✓</p>
      </div>
      <div>
        <div class="ans" style="margin-top:0">Not bijective — surjective but not injective.</div>
        <p class="note" style="margin-top:12px">Both conditions must hold for bijectivity.</p>
      </div>
    </div>
  </div>
  `;

  html += `<h3 style="font-family:var(--font-serif);margin-top:30px;">Part A — Algebraic (5 questions)</h3>`;

  const alg = [
    { prompt: `Is ${tex('f : \\mathbb{R} \\to \\mathbb{R}, \\; f(x) = 3x - 2')} bijective?`,
      ans: `<p><b>Injective:</b> ${tex('f(a) = f(b) \\Rightarrow 3a-2 = 3b-2 \\Rightarrow a = b')}. ✓</p><p><b>Surjective:</b> ${tex('f^{-1}(y) = \\frac{y+2}{3}')}, ${tex('f(f^{-1}(y)) = 3 \\cdot \\frac{y+2}{3} - 2 = y')}. ✓</p><div class="ans">Bijective</div>` },
    { prompt: `Is ${tex('f : \\mathbb{R} \\to [0,\\infty), \\; f(x) = x^2')} bijective?`,
      ans: `<p><b>Injective:</b> ${tex('f(2) = f(-2) = 4')} but ${tex('2 \\neq -2')}. ✗</p><p><b>Surjective:</b> ${tex('f^{-1}(y) = \\sqrt{y}')}, ${tex('f(\\sqrt{y}) = (\\sqrt{y})^2 = y')} for ${tex('y \\geq 0')}. ✓</p><div class="ans">Not bijective (surjective but not injective)</div>` },
    { prompt: `Is ${tex('f : [0,\\infty) \\to [0,\\infty), \\; f(x) = x^2')} bijective?`,
      ans: `<p><b>Injective:</b> for ${tex('a, b \\geq 0')}, ${tex('a^2 = b^2 \\Rightarrow a = b')}. ✓</p><p><b>Surjective:</b> ${tex('f^{-1}(y) = \\sqrt{y} \\geq 0')}, ${tex('f(\\sqrt{y}) = (\\sqrt{y})^2 = y')} for ${tex('y \\geq 0')}. ✓</p><div class="ans">Bijective — restricting both domain and codomain fixes both issues.</div>` },
    { prompt: `Is ${tex('f : \\mathbb{R} \\to \\mathbb{R}, \\; f(x) = x^3')} bijective?`,
      ans: `<p><b>Injective:</b> ${tex('x^3')} is strictly increasing, so ${tex('a^3 = b^3 \\Rightarrow a = b')}. ✓</p><p><b>Surjective:</b> ${tex('f^{-1}(y) = \\sqrt[3]{y}')}, ${tex('f(\\sqrt[3]{y}) = (\\sqrt[3]{y})^3 = y')}. ✓</p><div class="ans">Bijective</div>` },
    { prompt: `Is ${tex('f : \\mathbb{R}\\setminus\\{0\\} \\to \\mathbb{R}\\setminus\\{0\\}, \\; f(x) = \\frac{1}{x}')} bijective?`,
      ans: `<p><b>Injective:</b> ${tex('\\frac{1}{a} = \\frac{1}{b} \\Rightarrow a = b')}. ✓</p><p><b>Surjective:</b> ${tex('f^{-1}(y) = \\frac{1}{y}')}, ${tex('f(\\frac{1}{y}) = \\frac{1}{1/y} = y')} for ${tex('y \\neq 0')}. ✓</p><div class="ans">Bijective</div>` },
  ];
  alg.forEach((q, i) => { html += algebraicCard(i + 1, q.prompt, q.ans); });

  html += `<h3 style="font-family:var(--font-serif);margin-top:30px;">Part B — Graphical: Combined Test</h3>
  <p style="color:var(--text-secondary);max-width:760px;margin-bottom:18px;">For bijective functions, every horizontal line within the shaded codomain should cross the curve <b>exactly once</b> — never zero, never two or more times.</p>
  `;

  html += `<div class="card">
    <h3><span class="tag">Example 1</span><span class="eq">f : ℝ → ℝ, f(x) = 3x − 2</span></h3>
    <div class="qcols">
      <div>
        <div id="exBij1">${buildGraph(-3, 3, -11, 7, '3*x-2', { codomain: [-11, 7] })}</div>
        <div class="slider-row">
          <span>k =</span>
          <input type="range" min="-11" max="7" step="0.1" value="-2" id="exBij1s" data-fn-expr="3*x-2" data-xmin="-3" data-xmax="3" data-ymin="-11" data-ymax="7" data-gid="exBij1" data-oid="exBij1o">
          <span class="pill" id="exBij1o">y = −2.0</span>
        </div>
        <div class="legend">
          <span><span class="swatch" style="background:var(--accent-blue)"></span> y = 3x − 2</span>
          <span><span class="swatch" style="background:var(--accent-red);height:2px;border-top:2px dashed var(--accent-red)"></span> test line y = k</span>
          <span><span class="swatch" style="background:var(--accent-green);opacity:.3"></span> codomain</span>
        </div>
        <p class="note">Drag the slider to try different values of k.</p>
      </div>
      <div>
        <p>Every horizontal line within the codomain crosses the straight line <b>exactly once</b>. The function is both injective and surjective.</p>
        <div class="ans">Bijective — passes both tests.</div>
      </div>
    </div>
  </div>
  <div class="card">
    <h3><span class="tag">Example 2</span><span class="eq">f : ℝ → ℝ, f(x) = x³ − 3x</span></h3>
    <div class="qcols">
      <div>
        <div id="exBij2">${buildGraph(-3, 3, -6, 6, 'x*x*x-3*x', { codomain: [-6, 6] })}</div>
        <div class="slider-row">
          <span>k =</span>
          <input type="range" min="-6" max="6" step="0.1" value="0" id="exBij2s" data-fn-expr="x*x*x-3*x" data-xmin="-3" data-xmax="3" data-ymin="-6" data-ymax="6" data-gid="exBij2" data-oid="exBij2o">
          <span class="pill" id="exBij2o">y = 0.0</span>
        </div>
        <div class="legend">
          <span><span class="swatch" style="background:var(--accent-blue)"></span> y = x³ − 3x</span>
          <span><span class="swatch" style="background:var(--accent-red);height:2px;border-top:2px dashed var(--accent-red)"></span> test line y = k</span>
          <span><span class="swatch" style="background:var(--accent-green);opacity:.3"></span> codomain</span>
        </div>
        <p class="note">Drag the slider to k = 0 and observe.</p>
      </div>
      <div>
        <p>At k = 0, the line y = 0 crosses the cubic <b>three times</b> (at x = −√3, 0, √3). The function is surjective but not injective.</p>
        <p>Since one horizontal line crosses more than once, the function fails the bijective test.</p>
        <div class="ans">Not bijective — fails injectivity (crosses 3 times).</div>
      </div>
    </div>
  </div>
  `;

  html += `<h3 style="font-family:var(--font-serif);margin-top:30px;">Part B — Graphical: Combined Test (5 questions)</h3>`;

  const graphQs = [
    { prompt: '<span class="eq">f : ℝ → ℝ, f(x) = 3x − 2</span>', expr: '3*x-2', xmin: -3, xmax: 3, ymin: -11, ymax: 7, codomain: [-11, 7] as [number, number],
      ans: '<p>A straight line with non-zero gradient: every horizontal line crosses exactly once across all of ℝ.</p><div class="ans">Bijective</div>' },
    { prompt: '<span class="eq">f : ℝ → [0,∞), f(x) = x²</span>', expr: 'x*x', xmin: -3.5, xmax: 3.5, ymin: 0, ymax: 12, codomain: [0, 12] as [number, number],
      ans: '<p>For any k &gt; 0, the line crosses the parabola <b>twice</b> (left and right branches).</p><div class="ans">Not bijective — fails injectivity (1 intersection required, gets 2)</div>' },
    { prompt: '<span class="eq">f : [0,∞) → [0,∞), f(x) = x²</span>', expr: 'x*x', xmin: -0.4, xmax: 3.5, ymin: 0, ymax: 12, codomain: [0, 12] as [number, number],
      ans: '<p>Only the right branch remains. Every k ≥ 0 is hit exactly once.</p><div class="ans">Bijective</div>' },
    { prompt: '<span class="eq">f : ℝ → ℝ, f(x) = x³ − 3x</span>', expr: 'x*x*x-3*x', xmin: -3, xmax: 3, ymin: -6, ymax: 6, codomain: [-6, 6] as [number, number],
      ans: '<p>This cubic has turning points: for k between roughly −2 and 2, the horizontal line crosses <b>three</b> times.</p><div class="ans">Not bijective — fails injectivity</div>' },
    { prompt: '<span class="eq">f : ℝ\\{2} → ℝ\\{0}, f(x) = 1/(x−2)</span> (codomain ℝ\\{0} shown as [−6,6])', expr: '1/(x-2)', xmin: -4, xmax: 8, ymin: -6, ymax: 6, codomain: [-6, 6] as [number, number],
      ans: '<p>Every nonzero k is reached exactly once (solve k=1/(x−2) ⟹ x=2+1/k, a unique x for each k≠0). The discontinuity at x=2 is exactly where the excluded output 0 would be.</p><div class="ans">Bijective (onto the restricted codomain ℝ\\{0})</div>' },
  ];
  graphQs.forEach((q, i) => { html += graphTestCard(i + 1, { prompt: q.prompt, expr: q.expr, xmin: q.xmin, xmax: q.xmax, ymin: q.ymin, ymax: q.ymax, codomain: q.codomain, answerHtml: q.ans, hideGraph: true }); });

  root.innerHTML = html;
}
