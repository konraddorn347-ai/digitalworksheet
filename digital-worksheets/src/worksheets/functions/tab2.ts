/* ══════════════════════════════════════════
   TAB 2 — MODULUS: ALGEBRAIC
   ══════════════════════════════════════════ */

import { algebraicCard } from '../helpers.js';

export function renderTab2(root: HTMLElement): void {
  let html = `
  <div class="panel-head">
    <h2>03 &middot; Modulus — Algebraic Approach</h2>
    <p>The modulus <span class="eq">|x|</span> means to make all the negative values positive. To solve equations involving modulus, <b>square both sides</b> to eliminate the modulus, then solve the resulting equation.</p>
  </div>

  <div class="card">
    <h3>Key idea</h3>
    <p><span class="eq">|A| = |B|</span> → square both sides → <span class="eq">A² = B²</span> → solve.</p>
    <p><span class="eq">|A| = b</span> (where b ≥ 0) → square both sides → <span class="eq">A² = b²</span> → solve.</p>
    <p><b>Always check</b> your answers in the original equation — squaring can introduce extra solutions.</p>
  </div>
  `;

  const qs = [
    { prompt: 'Solve <span class="eq">|x − 4| = 6</span>',
      ans: '<p>Square both sides: (x − 4)² = 36</p><p>x² − 8x + 16 = 36 → x² − 8x − 20 = 0</p><p>(x − 10)(x + 2) = 0</p><p>Check x = 10: |10 − 4| = 6 ✓ &nbsp; Check x = −2: |−2 − 4| = 6 ✓</p><div class="ans">x = 10 or x = −2</div>' },
    { prompt: 'Solve <span class="eq">|2x + 3| = 9</span>',
      ans: '<p>Square both sides: (2x + 3)² = 81</p><p>4x² + 12x + 9 = 81 → 4x² + 12x − 72 = 0 → x² + 3x − 18 = 0</p><p>(x + 6)(x − 3) = 0</p><p>Check x = 3: |6 + 3| = 9 ✓ &nbsp; Check x = −6: |−12 + 3| = 9 ✓</p><div class="ans">x = 3 or x = −6</div>' },
    { prompt: 'Solve <span class="eq">|x − 1| = |2x + 4|</span>',
      ans: '<p>Square both sides: (x − 1)² = (2x + 4)²</p><p>x² − 2x + 1 = 4x² + 16x + 16</p><p>0 = 3x² + 18x + 15 → x² + 6x + 5 = 0</p><p>(x + 5)(x + 1) = 0</p><p>Check x = −5: |−6| = |−6| ✓ &nbsp; Check x = −1: |−2| = |2| ✓</p><div class="ans">x = −5 or x = −1</div>' },
    { prompt: 'Solve <span class="eq">|3x − 2| = |x + 6|</span>',
      ans: '<p>Square both sides: (3x − 2)² = (x + 6)²</p><p>9x² − 12x + 4 = x² + 12x + 36</p><p>8x² − 24x − 32 = 0 → x² − 3x − 4 = 0</p><p>(x − 4)(x + 1) = 0</p><p>Check x = 4: |10| = |10| ✓ &nbsp; Check x = −1: |−5| = |5| ✓</p><div class="ans">x = 4 or x = −1</div>' },
    { prompt: 'Solve <span class="eq">|x + 5| = |2x − 1|</span>',
      ans: '<p>Square both sides: (x + 5)² = (2x − 1)²</p><p>x² + 10x + 25 = 4x² − 4x + 1</p><p>0 = 3x² − 14x − 24</p><p>Using the quadratic formula: x = (14 ± √(196 + 288)) / 6 = (14 ± √484) / 6 = (14 ± 22) / 6</p><p>x = 6 or x = −4/3</p><p>Check x = 6: |11| = |11| ✓ &nbsp; Check x = −4/3: |11/3| = |−11/3| ✓</p><div class="ans">x = 6 or x = −4/3</div>' },
    { prompt: 'Solve <span class="eq">|4x + 1| = |2x − 7|</span>',
      ans: '<p>Square both sides: (4x + 1)² = (2x − 7)²</p><p>16x² + 8x + 1 = 4x² − 28x + 49</p><p>12x² + 36x − 48 = 0 → x² + 3x − 4 = 0</p><p>(x + 4)(x − 1) = 0</p><p>Check x = 1: |5| = |−5| ✓ &nbsp; Check x = −4: |−15| = |−15| ✓</p><div class="ans">x = 1 or x = −4</div>' },
    { prompt: 'Solve <span class="eq">|x + 3| = 2x − 1</span>',
      ans: '<p>Square both sides: (x + 3)² = (2x − 1)²</p><p>x² + 6x + 9 = 4x² − 4x + 1</p><p>0 = 3x² − 10x − 8</p><p>(3x + 2)(x − 4) = 0 → x = −2/3 or x = 4</p><p>Check x = 4: |7| = 7 ✓</p><p>Check x = −2/3: |7/3| = 7/3 but 2(−2/3) − 1 = −7/3 ✗ — right side is negative!</p><div class="ans">x = 4 only (x = −2/3 is not possible)</div>' },
    { prompt: 'Solve <span class="eq">|2x − 1| = x + 3</span>',
      ans: '<p>Square both sides: (2x − 1)² = (x + 3)²</p><p>4x² − 4x + 1 = x² + 6x + 9</p><p>3x² − 10x − 8 = 0</p><p>(3x + 2)(x − 4) = 0 → x = −2/3 or x = 4</p><p>Check x = 4: |7| = 7 ✓</p><p>Check x = −2/3: |−7/3| = 7/3 but −2/3 + 3 = 7/3 ✓</p><div class="ans">x = 4 or x = −2/3</div>' },
    { prompt: 'Solve <span class="eq">|x − 4| = 2x − 7</span>',
      ans: '<p>Square both sides: (x − 4)² = (2x − 7)²</p><p>x² − 8x + 16 = 4x² − 28x + 49</p><p>0 = 3x² − 20x + 33</p><p>0 = (3x − 11)(x − 3)</p><p>x = 11/3 or x = 3</p><p>Check x = 11/3: |11/3 − 4| = |−1/3| = 1/3 and 2(11/3) − 7 = 22/3 − 21/3 = 1/3 ✓</p><p>Check x = 3: |3 − 4| = 1 but 2(3) − 7 = −1 ✗ — right side is negative!</p><div class="ans">x = 11/3 only (x = 3 is not possible)</div>' },
    { prompt: 'Solve <span class="eq">|x + 4| = 3x − 2</span>',
      ans: '<p>Square both sides: (x + 4)² = (3x − 2)²</p><p>x² + 8x + 16 = 9x² − 12x + 4</p><p>0 = 8x² − 20x − 12</p><p>0 = 4(2x² − 5x − 3)</p><p>0 = 4(2x + 1)(x − 3)</p><p>x = −1/2 or x = 3</p><p>Check x = 3: |7| = 7 and 3(3) − 2 = 7 ✓</p><p>Check x = −1/2: |7/2| = 7/2 but 3(−1/2) − 2 = −7/2 ✗ — right side is negative!</p><div class="ans">x = 3 only (x = −1/2 is not possible)</div>' },
  ];

  qs.forEach((q, i) => { html += algebraicCard(i + 1, q.prompt, q.ans); });

  root.innerHTML = html;
}
