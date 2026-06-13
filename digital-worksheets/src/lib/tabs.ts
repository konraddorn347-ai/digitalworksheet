/* ═══════════════════════════════════════════
   Tab System
   ═══════════════════════════════════════════ */

export interface TabDef {
  id: string;
  num: string;
  title: string;
}

export function initTabs(
  tabs: TabDef[],
  navEl: HTMLElement,
  panelsRoot: HTMLElement,
): void {
  tabs.forEach((t, i) => {
    const btn = document.createElement('button');
    btn.className = 'tab-btn' + (i === 0 ? ' active' : '');
    btn.innerHTML = `<span class="tab-num">${t.num}</span>${t.title.replace('\n', '<br>')}`;
    btn.dataset.target = t.id;

    btn.addEventListener('click', () => {
      navEl.querySelectorAll('.tab-btn').forEach((x) => x.classList.remove('active'));
      panelsRoot.querySelectorAll('.panel').forEach((x) => x.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(t.id)?.classList.add('active');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    navEl.appendChild(btn);

    const panel = document.createElement('div');
    panel.className = 'panel' + (i === 0 ? ' active' : '');
    panel.id = t.id;
    panelsRoot.appendChild(panel);
  });
}
