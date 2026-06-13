/* ═══════════════════════════════════════════
   Shared helper functions for worksheets
   ═══════════════════════════════════════════ */

import { buildGraph, countIntersections, sy, PAD, PLOT } from '../lib/graph.js';
import { withReveal, algebraicCard, initRevealButtons, resetUid } from '../lib/ui.js';
import katex from 'katex';

export { buildGraph, countIntersections, sy, PAD, PLOT, withReveal, algebraicCard, initRevealButtons, resetUid };

/* ── KaTeX Inline Math ── */
export function tex(latex: string, display = false): string {
  return katex.renderToString(latex, { displayMode: display, throwOnError: false });
}

/* ── Arrow Diagram Helper ── */
export function arrowDiagramSVG(
  setA: string[], setB: string[],
  arrows: [number, number][],
  opts: { id: number },
): string {
  const w = 320;
  const h = Math.max(setA.length, setB.length) * 54 + 30;
  const ax = 70, bx = w - 70;
  const ay = (i: number) => 30 + i * 54;
  const by = (i: number) => 30 + i * 54;
  let s = `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" style="display:block;margin:0 auto;">`;
  s += `<defs><marker id="arr${opts.id}" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 Z" fill="var(--text-primary)"/></marker></defs>`;
  for (const [a, b] of arrows) {
    s += `<line x1="${ax + 13}" y1="${ay(a)}" x2="${bx - 13}" y2="${by(b)}" stroke="var(--text-muted)" stroke-width="1.6" marker-end="url(#arr${opts.id})"/>`;
  }
  for (let i = 0; i < setA.length; i++) {
    s += `<circle cx="${ax}" cy="${ay(i)}" r="13" fill="var(--bg-base)" stroke="var(--accent-blue)" stroke-width="2"/>`;
    s += `<text x="${ax}" y="${ay(i) + 4}" text-anchor="middle" font-family="var(--font-mono)" font-size="12" fill="var(--text-primary)">${setA[i]}</text>`;
  }
  for (let i = 0; i < setB.length; i++) {
    s += `<circle cx="${bx}" cy="${by(i)}" r="13" fill="var(--bg-base)" stroke="var(--accent-green)" stroke-width="2"/>`;
    s += `<text x="${bx}" y="${by(i) + 4}" text-anchor="middle" font-family="var(--font-mono)" font-size="12" fill="var(--text-primary)">${setB[i]}</text>`;
  }
  s += `<text x="${ax}" y="${h - 6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--text-muted)">A (domain)</text>`;
  s += `<text x="${bx}" y="${h - 6}" text-anchor="middle" font-family="var(--font-mono)" font-size="10" fill="var(--text-muted)">B (codomain)</text>`;
  s += '</svg>';
  return s;
}

/* ── Graph Test Card (with horizontal line slider) ── */
let testUid = 0;

export function graphTestCard(no: number, opts: {
  prompt: string;
  expr: string;
  xmin: number; xmax: number; ymin: number; ymax: number;
  codomain?: [number, number];
  answerHtml: string;
  hideGraph?: boolean;
}): string {
  testUid++;
  const gid = 'g' + testUid;
  const sid = 's' + testUid;
  const oid = 'o' + testUid;
  const graphHtml = buildGraph(opts.xmin, opts.xmax, opts.ymin, opts.ymax, opts.expr, { codomain: opts.codomain });
  const kstart = ((opts.ymin + opts.ymax) / 2).toFixed(1);

  const graphBlock = `
    <div id="${gid}">${graphHtml}</div>
    <div class="slider-row">
      <span>k =</span>
      <input type="range" min="${opts.ymin}" max="${opts.ymax}" step="0.1" value="${kstart}" id="${sid}" data-fn-expr="${opts.expr}" data-xmin="${opts.xmin}" data-xmax="${opts.xmax}" data-ymin="${opts.ymin}" data-ymax="${opts.ymax}" data-gid="${gid}" data-oid="${oid}">
      <span class="pill" id="${oid}">y = ${kstart}</span>
    </div>
    <div class="legend">
      <span><span class="swatch" style="background:var(--accent-blue)"></span> y = f(x)</span>
      <span><span class="swatch" style="background:var(--accent-red);height:2px;border-top:2px dashed var(--accent-red)"></span> test line y = k</span>
      ${opts.codomain ? '<span><span class="swatch" style="background:var(--accent-green);opacity:.3"></span> codomain</span>' : ''}
    </div>
    <p class="note">Drag the slider to move y = k and count intersections.</p>
  `;

  if (opts.hideGraph) {
    return `<div class="card">
      <h3><span class="tag">Q${no}</span>${opts.prompt}</h3>
      <div>${withReveal(graphBlock + opts.answerHtml)}</div>
    </div>`;
  }

  return `<div class="card">
    <h3><span class="tag">Q${no}</span>${opts.prompt}</h3>
    <div class="qcols">
      <div>${graphBlock}</div>
      <div>${withReveal(opts.answerHtml)}</div>
    </div>
  </div>`;
}

export function getTestUid(): number {
  return testUid;
}

export function resetTestUid(): void {
  testUid = 0;
}
