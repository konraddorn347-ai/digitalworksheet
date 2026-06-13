/* ═══════════════════════════════════════════
   Graph Helpers — SVG coordinate math
   ═══════════════════════════════════════════ */

export const PAD = 28;
export const PLOT = 244;
export const SVGSIZE = PAD * 2 + PLOT;

export function sx(x: number, xmin: number, xmax: number): number {
  return PAD + ((x - xmin) / (xmax - xmin)) * PLOT;
}

export function sy(y: number, ymin: number, ymax: number): number {
  return PAD + PLOT - ((y - ymin) / (ymax - ymin)) * PLOT;
}

export function gridSVG(
  xmin: number, xmax: number,
  ymin: number, ymax: number,
): string {
  let s = '';
  for (let i = Math.ceil(xmin); i <= Math.floor(xmax); i++) {
    const x = sx(i, xmin, xmax);
    s += `<line x1="${x}" y1="${PAD}" x2="${x}" y2="${PAD + PLOT}" class="gridline"/>`;
    if (i % 2 === 0 && i !== 0) {
      s += `<text x="${x}" y="${PAD + PLOT + 11}" class="axislabel" text-anchor="middle">${i}</text>`;
    }
  }
  for (let j = Math.ceil(ymin); j <= Math.floor(ymax); j++) {
    const y = sy(j, ymin, ymax);
    s += `<line x1="${PAD}" y1="${y}" x2="${PAD + PLOT}" y2="${y}" class="gridline"/>`;
    if (j % 2 === 0 && j !== 0) {
      s += `<text x="${PAD - 4}" y="${y + 3}" class="axislabel" text-anchor="end">${j}</text>`;
    }
  }
  if (ymin <= 0 && ymax >= 0) {
    s += `<line x1="${PAD}" y1="${sy(0, ymin, ymax)}" x2="${PAD + PLOT}" y2="${sy(0, ymin, ymax)}" class="axis"/>`;
  }
  if (xmin <= 0 && xmax >= 0) {
    s += `<line x1="${sx(0, xmin, xmax)}" y1="${PAD}" x2="${sx(0, xmin, xmax)}" y2="${PAD + PLOT}" class="axis"/>`;
  }
  s += `<rect x="${PAD}" y="${PAD}" width="${PLOT}" height="${PLOT}" fill="none" stroke="var(--text-muted)" stroke-width="0.8" rx="2"/>`;
  return s;
}

export function curvePath(
  fn: (x: number) => number,
  xmin: number, xmax: number,
  ymin: number, ymax: number,
  steps = 240,
): string {
  let d = '';
  let started = false;
  const yPad = (ymax - ymin) * 1.5;
  for (let i = 0; i <= steps; i++) {
    const x = xmin + ((xmax - xmin) * i) / steps;
    let y: number;
    try { y = fn(x); } catch { y = NaN; }
    if (!isFinite(y) || y < ymin - yPad || y > ymax + yPad) {
      started = false;
      continue;
    }
    const X = sx(x, xmin, xmax);
    const Y = sy(Math.max(ymin - yPad, Math.min(ymax + yPad, y)), ymin, ymax);
    d += (started ? 'L' : 'M') + X.toFixed(2) + ' ' + Y.toFixed(2) + ' ';
    started = true;
  }
  return d;
}

export function countIntersections(
  fn: (x: number) => number,
  xmin: number, xmax: number,
  k: number,
  steps = 500,
): number {
  let count = 0;
  let prev: number | undefined;
  for (let i = 0; i <= steps; i++) {
    const x = xmin + ((xmax - xmin) * i) / steps;
    let y: number;
    try { y = fn(x); } catch { y = NaN; }
    if (!isFinite(y)) { prev = undefined; continue; }
    const diff = y - k;
    if (prev !== undefined) {
      if ((prev < 0 && diff >= 0) || (prev > 0 && diff <= 0) || (prev === 0 && diff !== 0)) {
        count++;
      }
    }
    prev = diff;
  }
  return count;
}

export function buildGraph(
  xmin: number, xmax: number,
  ymin: number, ymax: number,
  fnExpr: string,
  opts: {
    codomain?: [number, number];
    extraExpr?: string;
    extraClass?: string;
    extraExpr2?: string;
    extraClass2?: string;
  } = {},
): string {
  // eslint-disable-next-line no-new-func
  const fn = new Function('x', 'return ' + fnExpr + ';') as (x: number) => number;
  let inner = gridSVG(xmin, xmax, ymin, ymax);

  if (opts.codomain) {
    const [lo, hi] = opts.codomain;
    inner = `<rect x="${PAD}" y="${sy(hi, ymin, ymax)}" width="${PLOT}" height="${sy(lo, ymin, ymax) - sy(hi, ymin, ymax)}" class="codomain-band"/>` + inner;
  }

  inner += `<path class="curve" d="${curvePath(fn, xmin, xmax, ymin, ymax)}"/>`;

  if (opts.extraExpr) {
    // eslint-disable-next-line no-new-func
    const fn2 = new Function('x', 'return ' + opts.extraExpr + ';') as (x: number) => number;
    inner += `<path class="${opts.extraClass || 'curve2'}" d="${curvePath(fn2, xmin, xmax, ymin, ymax)}"/>`;
  }

  if (opts.extraExpr2) {
    // eslint-disable-next-line no-new-func
    const fn3 = new Function('x', 'return ' + opts.extraExpr2 + ';') as (x: number) => number;
    inner += `<path class="${opts.extraClass2 || 'curve3'}" d="${curvePath(fn3, xmin, xmax, ymin, ymax)}"/>`;
  }

  return `<svg class="graph" viewBox="0 0 ${SVGSIZE} ${SVGSIZE}" width="${SVGSIZE}" height="${SVGSIZE}">${inner}</svg>`;
}
