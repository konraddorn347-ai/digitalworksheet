/* ══════════════════════════════════════════
   TAB 5 — SURJECTIVE
   ══════════════════════════════════════════ */

import { algebraicCard, graphTestCard, buildGraph, arrowDiagramSVG, tex } from '../helpers.js';

export function renderTab5(root: HTMLElement): void {
  let html = `
  <div class="panel-head">
    <h2>06 &middot; Surjective Functions (Onto)</h2>
    <p>A function is <b>surjective</b> if every element in the codomain is used. That is, <span class="eq">Range = Codomain</span>.</p>
  </div>

  <div class="card">
    <h3>Surjective vs Not Surjective</h3>
    <div class="grid-2">
      <div>
        <p><b style="color:var(--accent-green)">Surjective</b></p>
        ${arrowDiagramSVG(['1', '2', '3'], ['a', 'b', 'c'], [[0, 0], [1, 1], [2, 2]], { id: 50 })}
        <p class="note">Every element of B is mapped to. Range = Codomain.</p>
      </div>
      <div>
        <p><b style="color:var(--accent-red)">Not Surjective</b></p>
        ${arrowDiagramSVG(['1', '2', '3'], ['a', 'b', 'c', 'd', 'e'], [[0, 0], [1, 2], [2, 4]], { id: 51 })}
        <p class="note">Elements b and d are never used. Range ≠ Codomain.</p>
      </div>
    </div>
  </div>

  <h3 style="font-family:var(--font-serif);">Part A — Algebraic</h3>
  <p style="color:var(--text-secondary);max-width:760px;margin-bottom:18px;">To prove surjectivity, find ${tex('f^{-1}(y)')} and show ${tex('f(f^{-1}(y)) = y')} for all y in the codomain. This confirms every y has a pre-image.</p>
  `;

  html += `<div class="card">
    <h3><span class="tag">Example 1</span>Is ${tex('f : \\mathbb{R} \\to \\mathbb{R}, \\; f(x) = 2x - 1')} surjective?</h3>
    <div class="grid-2">
      <div>
        <p><b>Method:</b> Find ${tex('f^{-1}(y)')} and verify ${tex('f(f^{-1}(y)) = y')}.</p>
        <p>Let ${tex('y = 2x - 1')}, solve for x:</p>
        <p style="margin-left:20px;">${tex('x = \\frac{y + 1}{2}')}</p>
        <p>So ${tex('f^{-1}(y) = \\frac{y + 1}{2}')}. Now check:</p>
        <p style="margin-left:20px;">${tex('f(f^{-1}(y)) = 2 \\cdot \\frac{y + 1}{2} - 1 = y + 1 - 1 = y')} ✓</p>
      </div>
      <div>
        <div class="ans" style="margin-top:0">Surjective — ${tex('f(f^{-1}(y)) = y')} for all ${tex('y \\in \\mathbb{R}')}.</div>
      </div>
    </div>
  </div>
  <div class="card">
    <h3><span class="tag">Example 2</span>Is ${tex('f : \\mathbb{R} \\to \\mathbb{R}, \\; f(x) = x^2')} surjective?</h3>
    <div class="grid-2">
      <div>
        <p><b>Method:</b> Try to find ${tex('f^{-1}(y)')}.</p>
        <p>Let ${tex('y = x^2')}, solve for x:</p>
        <p style="margin-left:20px;">${tex('x = \\pm\\sqrt{y}')}</p>
        <p>This is not defined for ${tex('y < 0')}, and gives two values (not a function).</p>
        <p>So ${tex('f^{-1}(y)')} doesn't exist for ${tex('y < 0')}. Try ${tex('y = -1')}: ${tex('x^2 = -1')} has no solution.</p>
      </div>
      <div>
        <div class="ans" style="margin-top:0">Not surjective — ${tex('f^{-1}(y)')} undefined for ${tex('y < 0')}.</div>
        <p class="note" style="margin-top:12px">If ${tex('f^{-1}(y)')} can't be found for some y in the codomain, the function is not surjective.</p>
      </div>
    </div>
  </div>
  `;

  html += `<h3 style="font-family:var(--font-serif);margin-top:30px;">Part A — Algebraic (5 questions)</h3>`;

  const alg = [
    { prompt: `Is ${tex('f : \\mathbb{R} \\to \\mathbb{R}, \\; f(x) = 2x - 1')} surjective?`,
      ans: `<p>For any ${tex('y \\in \\mathbb{R}')}, solve ${tex('y = 2x - 1')}: ${tex('x = \\frac{y + 1}{2}')}, which is a real number for every real ${tex('y')}.</p><div class="ans">Surjective — every real output is achieved.</div>` },
    { prompt: `Is ${tex('f : \\mathbb{R} \\to \\mathbb{R}, \\; f(x) = x^2')} surjective?`,
      ans: `<p>${tex('x^2 \\geq 0')} for all real ${tex('x')}, so negative numbers (e.g. ${tex('y = -1')}) are never produced. ${tex('\\text{Range} = [0,\\infty) \\neq \\mathbb{R}')}.</p><div class="ans">Not surjective.</div>` },
    { prompt: `Is ${tex('f : \\mathbb{R} \\to [0,\\infty), \\; f(x) = x^2')} surjective?`,
      ans: `<p>For any ${tex('y \\geq 0')}, ${tex('x = \\sqrt{y}')} is a real solution to ${tex('x^2 = y')}, so every element of the codomain ${tex('[0,\\infty)')} is reached.</p><div class="ans">Surjective — onto its restricted codomain.</div>` },
    { prompt: `Is ${tex('f : \\mathbb{R} \\to \\mathbb{R}, \\; f(x) = x^3')} surjective?`,
      ans: `<p>For any ${tex('y \\in \\mathbb{R}')}, ${tex('x = \\sqrt[3]{y}')} is a real cube root, so every real number is achieved.</p><div class="ans">Surjective.</div>` },
    { prompt: `Is ${tex('f : \\mathbb{R} \\to \\mathbb{R}, \\; f(x) = \\frac{1}{1 + x^2}')} surjective?`,
      ans: `<p>${tex('1 + x^2 \\geq 1')} always, so ${tex('0 < f(x) \\leq 1')} for all ${tex('x')}. Values like ${tex('y = 2')} or ${tex('y = 0')} or ${tex('y = -1')} are never produced. ${tex('\\text{Range} = (0,1] \\neq \\mathbb{R}')}.</p><div class="ans">Not surjective.</div>` },
  ];
  alg.forEach((q, i) => { html += algebraicCard(i + 1, q.prompt, q.ans); });

  html += `<h3 style="font-family:var(--font-serif);margin-top:30px;">Part B — Graphical: Codomain Coverage Test</h3>
  <p style="color:var(--text-secondary);max-width:760px;margin-bottom:18px;">Slide y = k through the shaded codomain band. If you can find <b>any</b> k inside the band where the line does not touch the curve, the function is <b>not</b> surjective onto that codomain.</p>
  `;

  html += `<div class="card">
    <h3><span class="tag">Example 1</span><span class="eq">f : ℝ → ℝ, f(x) = x³</span>, codomain ℝ</h3>
    <div class="qcols">
      <div>
        <div id="exSurj1">${buildGraph(-3, 3, -9, 9, 'x*x*x', { codomain: [-9, 9] })}</div>
        <div class="slider-row">
          <span>k =</span>
          <input type="range" min="-9" max="9" step="0.1" value="0" id="exSurj1s" data-fn-expr="x*x*x" data-xmin="-3" data-xmax="3" data-ymin="-9" data-ymax="9" data-gid="exSurj1" data-oid="exSurj1o">
          <span class="pill" id="exSurj1o">y = 0.0</span>
        </div>
        <div class="legend">
          <span><span class="swatch" style="background:var(--accent-blue)"></span> y = x³</span>
          <span><span class="swatch" style="background:var(--accent-red);height:2px;border-top:2px dashed var(--accent-red)"></span> test line y = k</span>
          <span><span class="swatch" style="background:var(--accent-green);opacity:.3"></span> codomain</span>
        </div>
        <p class="note">Drag the slider to try different values of k.</p>
      </div>
      <div>
        <p>Every horizontal line within the codomain band crosses the curve <b>at least once</b>. The cubic passes through every height from −∞ to +∞.</p>
        <div class="ans">Surjective — every value in the codomain is reached.</div>
      </div>
    </div>
  </div>
  <div class="card">
    <h3><span class="tag">Example 2</span><span class="eq">f : ℝ → ℝ, f(x) = x²</span>, codomain ℝ</h3>
    <div class="qcols">
      <div>
        <div id="exSurj2">${buildGraph(-4, 4, -6, 12, 'x*x', { codomain: [-6, 12] })}</div>
        <div class="slider-row">
          <span>k =</span>
          <input type="range" min="-6" max="12" step="0.1" value="0" id="exSurj2s" data-fn-expr="x*x" data-xmin="-4" data-xmax="4" data-ymin="-6" data-ymax="12" data-gid="exSurj2" data-oid="exSurj2o">
          <span class="pill" id="exSurj2o">y = 0.0</span>
        </div>
        <div class="legend">
          <span><span class="swatch" style="background:var(--accent-blue)"></span> y = x²</span>
          <span><span class="swatch" style="background:var(--accent-red);height:2px;border-top:2px dashed var(--accent-red)"></span> test line y = k</span>
          <span><span class="swatch" style="background:var(--accent-green);opacity:.3"></span> codomain</span>
        </div>
        <p class="note">Drag the slider to k = −3 and observe.</p>
      </div>
      <div>
        <p>At k = −3, the line y = −3 is inside the codomain band but <b>never touches the parabola</b> — x² can never be negative.</p>
        <p>Since some values in the codomain are never reached, the function is not surjective.</p>
        <div class="ans">Not surjective — y = −3 is never produced.</div>
      </div>
    </div>
  </div>
  `;

  html += `<h3 style="font-family:var(--font-serif);margin-top:30px;">Part B — Graphical: Codomain Coverage Test (5 questions)</h3>`;

  const graphQs = [
    { prompt: '<span class="eq">f : ℝ → ℝ, f(x) = 2x − 1</span>', expr: '2*x-1', xmin: -4, xmax: 4, ymin: -9, ymax: 9, codomain: [-9, 9] as [number, number],
      ans: '<p>The shaded codomain is all of ℝ (in this window, [−9,9]). The line graph passes through every height in this band.</p><div class="ans">Surjective</div>' },
    { prompt: '<span class="eq">f : ℝ → ℝ, f(x) = x²</span> (codomain shown is ℝ)', expr: 'x*x', xmin: -3.5, xmax: 3.5, ymin: -6, ymax: 12, codomain: [-6, 12] as [number, number],
      ans: '<p>Slide to any negative k (e.g. k = −3): the test line never touches the parabola, since x² can never be negative.</p><div class="ans">Not surjective onto ℝ</div>' },
    { prompt: '<span class="eq">f : ℝ → [0,∞), f(x) = x²</span> (codomain shown is [0,∞), shaded)', expr: 'x*x', xmin: -3.5, xmax: 3.5, ymin: 0, ymax: 12, codomain: [0, 12] as [number, number],
      ans: '<p>Every k ≥ 0 in the shaded band is reached by the parabola (x = ±√k).</p><div class="ans">Surjective onto [0,∞)</div>' },
    { prompt: '<span class="eq">f : ℝ → ℝ, f(x) = eˣ</span> (codomain shown is ℝ, but only [−1,8] visible)', expr: 'Math.exp(x)', xmin: -3, xmax: 2.2, ymin: -1, ymax: 8, codomain: [-1, 8] as [number, number],
      ans: '<p>Slide to any k ≤ 0 (e.g. k = −0.5): the exponential curve never goes negative or touches 0, so this value of the codomain is never reached.</p><div class="ans">Not surjective onto ℝ (range is (0,∞))</div>' },
    { prompt: '<span class="eq">f : ℝ → ℝ, f(x) = x³ − 3x</span>', expr: 'x*x*x-3*x', xmin: -3, xmax: 3, ymin: -6, ymax: 6, codomain: [-6, 6] as [number, number],
      ans: '<p>As x → ±∞, x³ dominates, so f(x) → ±∞. Every height k in the band is crossed at least once by the cubic.</p><div class="ans">Surjective onto ℝ</div>' },
  ];
  graphQs.forEach((q, i) => { html += graphTestCard(i + 1, { prompt: q.prompt, expr: q.expr, xmin: q.xmin, xmax: q.xmax, ymin: q.ymin, ymax: q.ymax, codomain: q.codomain, answerHtml: q.ans, hideGraph: true }); });

  root.innerHTML = html;
}
