/* ══════════════════════════════════════════
   TAB 3 — MODULUS: GRAPHICAL
   ══════════════════════════════════════════ */

import { withReveal, buildGraph } from '../helpers.js';

export function renderTab3(root: HTMLElement): void {
  let html = `
  <div class="panel-head">
    <h2>04 &middot; Modulus — Graphical Effect</h2>
    <p>The modulus has two distinct graphical transformations. Use the overlays below to see exactly which parts of the curve move.</p>
  </div>

  <div class="grid-2">
    <div class="card">
      <h3><span style="color:var(--accent-blue)">y = f(x)</span> vs <span style="color:var(--accent-amber)">y = |f(x)|</span></h3>
      <p>All negative values turn positive therefore any part of the graph that is <b>below the x-axis is reflected upward</b> (in the x-axis). Parts already above (or on) the x-axis stay exactly where they are.</p>
      <div class="view-toggle" data-card="absfx">
        <button class="active" data-view="overlay">Overlayed</button>
        <button data-view="side">Side by side</button>
      </div>
      <div class="view-overlay" data-card="absfx">
        ${buildGraph(-4, 4, -6, 6, 'x*x-4', { extraExpr: 'Math.abs(x*x-4)', extraClass: 'curve2' })}
        <div class="legend">
          <span><span class="swatch" style="background:var(--accent-blue)"></span> y = x² − 4</span>
          <span><span class="swatch" style="background:var(--accent-amber);border-bottom:2px dashed var(--accent-amber)"></span> y = |x² − 4|</span>
        </div>
      </div>
      <div class="graph-sidebyside" data-card="absfx" style="display:none">
        <div>
          <div class="graph-label">y = x² − 4</div>
          ${buildGraph(-4, 4, -6, 6, 'x*x-4')}
        </div>
        <div>
          <div class="graph-label">y = |x² − 4|</div>
          ${buildGraph(-4, 4, -6, 6, 'Math.abs(x*x-4)')}
        </div>
      </div>
    </div>
    <div class="card">
      <h3><span style="color:var(--accent-blue)">y = f(x)</span> vs <span style="color:var(--accent-green)">y = f(|x|)</span></h3>
      <p>The part of the graph for <b>x ≥ 0 is kept</b>, and then <b>reflected in the y-axis</b> to replace whatever was on the left (x &lt; 0) — the graph becomes symmetric about the y-axis.</p>
      <div class="view-toggle" data-card="fabsx">
        <button class="active" data-view="overlay">Overlayed</button>
        <button data-view="side">Side by side</button>
      </div>
      <div class="view-overlay" data-card="fabsx">
        ${buildGraph(-4, 4, -6, 6, 'x*x*x-3*x', { extraExpr: '(Math.abs(x))*(Math.abs(x))*(Math.abs(x))-3*Math.abs(x)', extraClass: 'curve3' })}
        <div class="legend">
          <span><span class="swatch" style="background:var(--accent-blue)"></span> y = x³ − 3x</span>
          <span><span class="swatch" style="background:var(--accent-green);border-bottom:2px dashed var(--accent-green)"></span> y = f(|x|)</span>
        </div>
      </div>
      <div class="graph-sidebyside" data-card="fabsx" style="display:none">
        <div>
          <div class="graph-label">y = x³ − 3x</div>
          ${buildGraph(-4, 4, -6, 6, 'x*x*x-3*x')}
        </div>
        <div>
          <div class="graph-label">y = f(|x|)</div>
          ${buildGraph(-4, 4, -6, 6, '(Math.abs(x))*(Math.abs(x))*(Math.abs(x))-3*Math.abs(x)')}
        </div>
      </div>
    </div>
  </div>
  `;

  const gqs = [
    { label: 'y = x − 2', expr: 'x-2', xmin: -4, xmax: 6, ymin: -5, ymax: 5,
      prompt: 'Sketch <span class="eq">y = |x − 2|</span> and <span class="eq">y = f(|x|)</span> on top of <span class="eq">f(x) = x − 2</span>.',
      ans: '<p><b>y = |x−2|:</b> for x ≥ 2, the line stays as x−2. For x &lt; 2, it\'s reflected to become 2−x — producing a V-shape with vertex at (2,0).</p><p><b>y = f(|x|):</b> for x ≥ 0, keep x−2. Reflect this in the y-axis for x &lt; 0, giving a "kinked" graph: −x−2 for x&lt;0 and x−2 for x≥0, vertex at (0,−2).</p>',
      extra: { extraExpr: 'Math.abs(x-2)', extraClass: 'curve2', extraExpr2: '(x>=0)?(x-2):(-x-2)', extraClass2: 'curve3' } },
    { label: 'y = x² − 1', expr: 'x*x-1', xmin: -3, xmax: 3, ymin: -3, ymax: 5,
      prompt: 'Compare <span class="eq">|f(x)|</span> with <span class="eq">f(|x|)</span> for <span class="eq">f(x) = x² − 1</span>. What do you notice about f(|x|)?',
      ans: '<p><b>|f(x)|:</b> the dip between x = −1 and x = 1 (where f(x) is negative) is reflected up, touching the x-axis at x = ±1 instead of crossing it.</p><p><b>f(|x|):</b> since f(x)=x²−1 is already even (symmetric in y-axis), f(|x|) = f(x) — <b>the graphs are identical</b>. This always happens when f(x) is an even function.</p>',
      extra: { extraExpr: 'Math.abs(x*x-1)', extraClass: 'curve2', extraExpr2: '(Math.abs(x))*(Math.abs(x))-1', extraClass2: 'curve3' } },
    { label: 'y = x + 1', expr: 'x+1', xmin: -5, xmax: 5, ymin: -4, ymax: 6,
      prompt: 'For <span class="eq">f(x) = x + 1</span>, describe the effect of <span class="eq">|f(x)|</span> and <span class="eq">f(|x|)</span>.',
      ans: '<p><b>|f(x)|:</b> the line y = x+1 crosses the x-axis at x = −1. For x &lt; −1, the negative part is reflected up, creating a V-shape with vertex at (−1, 0).</p><p><b>f(|x|):</b> for x ≥ 0, keep x+1. For x &lt; 0, reflect: −x+1. This gives a V-shape with vertex at (0, 1), symmetric about the y-axis.</p>',
      extra: { extraExpr: 'Math.abs(x+1)', extraClass: 'curve2', extraExpr2: '(x>=0)?(x+1):(-x+1)', extraClass2: 'curve3' } },
    { label: 'y = 2x − 4', expr: '2*x-4', xmin: -3, xmax: 5, ymin: -6, ymax: 6,
      prompt: 'For <span class="eq">f(x) = 2x − 4</span>, sketch <span class="eq">|f(x)|</span> and <span class="eq">f(|x|)</span>. Where do they differ?',
      ans: '<p><b>|f(x)|:</b> the line crosses the x-axis at x = 2. For x &lt; 2, the negative part reflects up, giving a V-shape with vertex at (2, 0).</p><p><b>f(|x|):</b> for x ≥ 0, keep 2x−4. For x &lt; 0, reflect: −2x−4. Vertex at (0, −4). The two graphs differ everywhere except at x = 0.</p>',
      extra: { extraExpr: 'Math.abs(2*x-4)', extraClass: 'curve2', extraExpr2: '(x>=0)?(2*x-4):(-2*x-4)', extraClass2: 'curve3' } },
    { label: 'y = −x + 3', expr: '-x+3', xmin: -3, xmax: 6, ymin: -4, ymax: 7,
      prompt: 'For <span class="eq">f(x) = −x + 3</span>, sketch <span class="eq">|f(x)|</span> and <span class="eq">f(|x|)</span>.',
      ans: '<p><b>|f(x)|:</b> the line crosses the x-axis at x = 3. For x &gt; 3, the negative part reflects up, giving a V-shape with vertex at (3, 0).</p><p><b>f(|x|):</b> for x ≥ 0, keep −x+3. For x &lt; 0, reflect: x+3. Vertex at (0, 3), symmetric about the y-axis.</p>',
      extra: { extraExpr: 'Math.abs(-x+3)', extraClass: 'curve2', extraExpr2: '(x>=0)?(-x+3):(x+3)', extraClass2: 'curve3' } },
    { label: 'y = x² − 4', expr: 'x*x-4', xmin: -4, xmax: 4, ymin: -5, ymax: 6,
      prompt: 'For <span class="eq">f(x) = x² − 4</span>, how does <span class="eq">|f(x)|</span> differ from <span class="eq">f(|x|)</span>?',
      ans: '<p><b>|f(x)|:</b> the parabola crosses the x-axis at x = ±2. The dip between −2 and 2 is reflected up, creating a W-shape touching the axis at x = ±2.</p><p><b>f(|x|):</b> since x²−4 is even, f(|x|) = f(x). The graphs are <b>identical</b>.</p>',
      extra: { extraExpr: 'Math.abs(x*x-4)', extraClass: 'curve2', extraExpr2: '(Math.abs(x))*(Math.abs(x))-4', extraClass2: 'curve3' } },
    { label: 'y = x³', expr: 'x*x*x', xmin: -3, xmax: 3, ymin: -9, ymax: 9,
      prompt: 'For <span class="eq">f(x) = x³</span>, describe the shapes of <span class="eq">|f(x)|</span> and <span class="eq">f(|x|)</span>.',
      ans: '<p><b>|f(x)|:</b> the negative part of the cubic (x &lt; 0) is reflected upward, so the graph is always ≥ 0. It looks like an S-curve sitting above the x-axis.</p><p><b>f(|x|):</b> for x ≥ 0, keep x³. For x &lt; 0, reflect: |x|³ = (−x)³ = −x³ becomes |x|³ which is positive. The result is symmetric about the y-axis, always ≥ 0.</p>',
      extra: { extraExpr: 'Math.abs(x*x*x)', extraClass: 'curve2', extraExpr2: '(Math.abs(x))*(Math.abs(x))*(Math.abs(x))', extraClass2: 'curve3' } },
    { label: 'y = sin(x)', expr: 'Math.sin(x)', xmin: -4, xmax: 4, ymin: -2, ymax: 2,
      prompt: 'For <span class="eq">f(x) = sin(x)</span>, sketch <span class="eq">|f(x)|</span> and <span class="eq">f(|x|)</span>.',
      ans: '<p><b>|f(x)|:</b> all the negative half-waves are reflected up, giving a "bouncing" wave that touches the x-axis at multiples of π but never goes below it.</p><p><b>f(|x|):</b> for x ≥ 0, keep sin(x). For x &lt; 0, reflect: sin(|x|) = sin(−x) is NOT the same — actually sin(|x|) = sin(x) for x ≥ 0 and sin(−x) = −sin(x) for x &lt; 0 becomes sin(|x|) = sin(−x) which is the mirror of the right side. The graph is symmetric about the y-axis.</p>',
      extra: { extraExpr: 'Math.abs(Math.sin(x))', extraClass: 'curve2', extraExpr2: 'Math.sin(Math.abs(x))', extraClass2: 'curve3' } },
    { label: 'y = x² − 2x', expr: 'x*x-2*x', xmin: -3, xmax: 5, ymin: -3, ymax: 8,
      prompt: 'For <span class="eq">f(x) = x² − 2x</span>, sketch <span class="eq">|f(x)|</span> and <span class="eq">f(|x|)</span>.',
      ans: '<p><b>|f(x)|:</b> the parabola crosses the x-axis at x = 0 and x = 2. The dip between 0 and 2 is reflected up, touching the axis at both points.</p><p><b>f(|x|):</b> for x ≥ 0, keep x²−2x. For x &lt; 0, reflect: (−x)²−2(−x) = x²+2x. The result is NOT symmetric about the y-axis — it has a different shape on each side.</p>',
      extra: { extraExpr: 'Math.abs(x*x-2*x)', extraClass: 'curve2', extraExpr2: '(Math.abs(x))*(Math.abs(x))-2*(Math.abs(x))', extraClass2: 'curve3' } },
    { label: 'y = 1/x', expr: '1/x', xmin: -5, xmax: 5, ymin: -5, ymax: 5,
      prompt: 'For <span class="eq">f(x) = 1/x</span>, describe <span class="eq">|f(x)|</span> and <span class="eq">f(|x|)</span>.',
      ans: '<p><b>|f(x)|:</b> the negative branch (x &lt; 0) is reflected upward, so both branches are now above the x-axis. The graph has two curves in quadrants I and II.</p><p><b>f(|x|):</b> for x ≥ 0, keep 1/x. For x &lt; 0, reflect: 1/|x| = 1/(−x) = −1/x which becomes 1/(−x) after reflection. Actually f(|x|) = 1/|x|, which is always positive — same as |f(x)|! The graphs are <b>identical</b>.</p>',
      extra: { extraExpr: 'Math.abs(1/x)', extraClass: 'curve2', extraExpr2: '1/Math.abs(x)', extraClass2: 'curve3' } },
  ];

  gqs.forEach((q, i) => {
    const overlayGraph = buildGraph(q.xmin, q.xmax, q.ymin, q.ymax, q.expr, q.extra);
    const sideGraphs = `
      <div class="graph-sidebyside" data-card="q${i}" style="display:none">
        <div>
          <div class="graph-label">y = ${q.label.replace('y = ', '')}</div>
          ${buildGraph(q.xmin, q.xmax, q.ymin, q.ymax, q.expr)}
        </div>
        <div>
          <div class="graph-label">y = |f(x)|</div>
          ${buildGraph(q.xmin, q.xmax, q.ymin, q.ymax, q.extra.extraExpr)}
        </div>
        <div class="graph-full">
          <div class="graph-label">y = f(|x|)</div>
          ${buildGraph(q.xmin, q.xmax, q.ymin, q.ymax, q.extra.extraExpr2)}
        </div>
      </div>
    `;
    const graphWithToggle = `
      <div class="view-toggle" data-card="q${i}">
        <button class="active" data-view="overlay">Overlayed</button>
        <button data-view="side">Side by side</button>
      </div>
      <div class="view-overlay" data-card="q${i}">
        ${overlayGraph}
        <div class="legend">
          <span><span class="swatch" style="background:var(--accent-blue)"></span> ${q.label}</span>
          <span><span class="swatch" style="background:var(--accent-amber);border-bottom:2px dashed var(--accent-amber)"></span> |f(x)|</span>
          <span><span class="swatch" style="background:var(--accent-green);border-bottom:2px dashed var(--accent-green)"></span> f(|x|)</span>
        </div>
      </div>
      ${sideGraphs}
    `;
    html += `<div class="card">
      <h3><span class="tag">Q${i + 1}</span>${q.prompt}</h3>
      ${withReveal(q.ans + '<div style="margin-top:14px">' + graphWithToggle + '</div>')}
    </div>`;
  });

  root.innerHTML = html;
}
