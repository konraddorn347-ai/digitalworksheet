/* ═══════════════════════════════════════════
   TAB 0 — DOMAIN, CODOMAIN & MAPPING TYPES
   ═══════════════════════════════════════════ */

import { withReveal, arrowDiagramSVG } from '../helpers.js';

export function renderTab0(root: HTMLElement): void {
  const mappings = [
    { setA: ['1', '2', '3'], setB: ['a', 'b', 'c'], arrows: [[0, 0], [1, 1], [2, 2]] as [number, number][],
      answer: '<b>One-to-one (injective mapping).</b> Every element of A maps to a different element of B, and every element of B is used exactly once. Domain = {1,2,3}, Codomain = {a,b,c}, Range = {a,b,c}.' },
    { setA: ['1', '2', '3', '4'], setB: ['a', 'b'], arrows: [[0, 0], [1, 0], [2, 1], [3, 1]] as [number, number][],
      answer: '<b>Many-to-one.</b> More than one element of A maps to the same element of B. This is still a valid function. Domain = {1,2,3,4}, Codomain = {a,b}, Range = {a,b}.' },
    { setA: ['1', '2', '3'], setB: ['a', 'b', 'c', 'd', 'e'], arrows: [[0, 0], [1, 2], [2, 4]] as [number, number][],
      answer: '<b>One-to-one (injective), but not onto.</b> Each input maps to a different output (1→a, 2→c, 3→e), so injective. But b and d are never used. Range = {a, c, e} ⊂ Codomain = {a,b,c,d,e}. Not surjective.' },
    { setA: ['1', '2', '3', '4', '5'], setB: ['a', 'b'], arrows: [[0, 0], [1, 0], [2, 0], [3, 1], [4, 1]] as [number, number][],
      answer: '<b>Many-to-one, and onto (surjective).</b> Multiple inputs share outputs (1, 2, 3 all map to a; 4, 5 both map to b), so many-to-one. Every element of B is used, so surjective. Not injective.' },
  ];

  const buildQuestions = [
    { fn: 'f(x) = 2x + 1', domain: '{0, 1, 2, 3}', codomain: 'ℤ',
      values: [[0, 1], [1, 3], [2, 5], [3, 7]],
      range: '{1, 3, 5, 7}',
      reason: 'Substitute each x-value: f(0)=1, f(1)=3, f(2)=5, f(3)=7. All outputs are distinct and are integers, so Range = {1, 3, 5, 7} ⊂ ℤ.' },
    { fn: 'g(x) = x²', domain: '{−2, −1, 0, 1, 2}', codomain: 'ℕ₀ (non-negative integers)',
      values: [[-2, 4], [-1, 1], [0, 0], [1, 1], [2, 4]],
      range: '{0, 1, 4}',
      reason: 'g(−2)=4, g(−1)=1, g(0)=0, g(1)=1, g(2)=4. Note g(−2)=g(2)=4 and g(−1)=g(1)=1, so this is many-to-one. Range = {0, 1, 4} ⊂ ℕ₀.' },
    { fn: 'h(x) = log₂(x)', domain: '{1, 2, 4, 8}', codomain: 'ℕ₀',
      values: [[1, 0], [2, 1], [4, 2], [8, 3]],
      range: '{0, 1, 2, 3}',
      reason: 'h(1)=0, h(2)=1, h(4)=2, h(8)=3. Every output is different, so this is one-to-one. Range = {0, 1, 2, 3} ⊂ ℕ₀.' },
    { fn: 'p(x) = 3 − x', domain: '{1, 2, 3, 4}', codomain: 'ℤ',
      values: [[1, 2], [2, 1], [3, 0], [4, -1]],
      range: '{−1, 0, 1, 2}',
      reason: 'p(1)=2, p(2)=1, p(3)=0, p(4)=−1. Every output is different, so this is one-to-one. Range = {−1, 0, 1, 2} ⊂ ℤ.' },
    { fn: 'q(x) = log₃(x)', domain: '{1, 3, 9, 27}', codomain: 'ℕ₀',
      values: [[1, 0], [3, 1], [9, 2], [27, 3]],
      range: '{0, 1, 2, 3}',
      reason: 'q(1)=0, q(3)=1, q(9)=2, q(27)=3. One-to-one. Range = {0, 1, 2, 3} ⊂ ℕ₀.' },
  ];

  let html = `
  <div class="panel-head">
    <h2>01. Domain, Codomain & Mapping Types</h2>
  </div>

  <div class="grid-3">
    <div class="card"><h3>Domain</h3><p>The complete set of <b>input</b> values (x-values) for which the function is defined. <span class="eq">x ∈ A</span></p></div>
    <div class="card"><h3>Codomain</h3><p>The set of values that the outputs that the domain can give — the "target" set B, which is given to you.</p></div>
    <div class="card"><h3>Range</h3><p>The set of <b>actual</b> output values produced by the function. The range is always a subset of the codomain: <span class="eq">Range ⊆ Codomain</span></p></div>
  </div>

  <div class="card">
    <h3>Range vs Codomain</h3>
    <p>The diagram below shows a function where the codomain B has 5 elements, but only 3 are actually mapped to. Those 3 make up the <b>range</b>; the other 2 are in the codomain but not the range.</p>
    ${arrowDiagramSVG(['1', '2', '3'], ['a', 'b', 'c', 'd', 'e'], [[0, 0], [1, 2], [2, 4]], { id: 99 })}
    <div style="margin-top:10px;font-size:13px;color:var(--text-secondary);">
      <span style="color:var(--accent-green);font-weight:600;">Range</span> = {a, c, e} &nbsp;&nbsp;
      <span style="color:var(--accent-blue);font-weight:600;">Codomain</span> = {a, b, c, d, e} &nbsp;&nbsp;
      <span class="eq">Range ⊂ Codomain</span>
    </div>
    <p class="note">Elements b and d are in the codomain but never used therefore are not part of the range.</p>
  </div>

  <div class="card">
    <h3>Mapping type definitions</h3>
    <div class="grid-3">
      <div><b style="color:var(--accent-blue)">One-to-one</b><p>Each input maps to a unique output; no two inputs share an output.</p></div>
      <div><b style="color:var(--accent-green)">Many-to-one</b><p>Two or more inputs map to the same output. Still a valid function.</p></div>
      <div><b style="color:var(--accent-red)">One-to-many</b><p>A single input maps to more than one output. This <b>breaks the definition of a function</b> — not allowed!</p></div>
    </div>
  </div>

  <h3 style="font-family:var(--font-serif);margin-top:30px;">Classify the mapping diagrams</h3>
  <div class="grid-2">
  `;

  mappings.forEach((m, i) => {
    html += `<div class="card" data-id="${i}">
      <h3><span class="tag">Diagram ${i + 1}</span></h3>
      ${arrowDiagramSVG(m.setA, m.setB, m.arrows, { id: i })}
      <div class="badge-row">
        ${['One-to-one', 'Many-to-one', 'One-to-many (not a function)'].map((opt, oi) =>
          `<label class="radio-opt"><input type="radio" name="map${i}" value="${oi}">${opt}</label>`
        ).join('')}
      </div>
      ${withReveal(m.answer)}
    </div>`;
  });

  html += `</div>

  <h3 style="font-family:var(--font-serif);margin-top:30px;">Build the domain, codomain &amp; range</h3>
  <p style="color:var(--text-secondary);max-width:760px;margin-bottom:18px;">For each function, fill in the table of values, then state the domain, codomain, and range. Write the range as a set.</p>
  `;

  buildQuestions.forEach((q, i) => {
    const xRows = q.values.map(([val]) => `<td>${val}</td>`).join('');
    html += `<div class="card">
      <h3><span class="tag">Q${i + 1}</span><span class="eq">${q.fn}</span></h3>
      <p>Domain = <span class="eq">${q.domain}</span>, Codomain = <span class="eq">${q.codomain}</span></p>
      <table class="values">
        <tr><th>x</th>${xRows}</tr>
        <tr><th>f(x)</th>${'<td>?</td>'.repeat(q.values.length)}</tr>
      </table>
      <label>Range</label>
      <input type="text" placeholder="e.g. {1, 3, 5}">
      ${withReveal(`<p><b>Table:</b> ${q.values.map(([xv, yv]) => `f(${xv})=${yv}`).join(', ')}</p><p><b>Range</b> = ${q.range}</p><p>${q.reason}</p>`)}
    </div>`;
  });

  html += '</div>';
  root.innerHTML = html;
}
