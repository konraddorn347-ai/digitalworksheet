/* ═══════════════════════════════════════════
   Question UI Helpers
   ═══════════════════════════════════════════ */

let _uid = 0;

export function withReveal(bodyHtml: string): string {
  _uid++;
  const id = 'rev' + _uid;
  return `<button class="btn secondary" data-reveal="${id}">Show answer</button>
<div class="reveal" id="${id}">${bodyHtml}</div>`;
}

export function algebraicCard(no: number, prompt: string, answerHtml: string): string {
  return `<div class="card">
    <h3><span class="tag">Q${no}</span>${prompt}</h3>
    ${withReveal(answerHtml)}
  </div>`;
}

export function initRevealButtons(root: HTMLElement): void {
  root.querySelectorAll<HTMLButtonElement>('[data-reveal]').forEach((btn) => {
    const target = document.getElementById(btn.dataset.reveal!);
    if (target) {
      btn.addEventListener('click', () => target.classList.toggle('shown'));
    }
  });
}

export function resetUid(): void {
  _uid = 0;
}
