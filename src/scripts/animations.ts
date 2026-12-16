import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { GeneratedFileNode, HeroTerminalMode } from '../data/landing';
import { renderCodeLinesHtml } from '../utils/highlight';

gsap.registerPlugin(ScrollTrigger);

function initCopyButtons(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-copy-btn]');
  buttons.forEach((btn) => {
    btn.dataset.copyDefault = btn.textContent ?? 'Copy';
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copyText;
      if (!text) return;

      const original = btn.dataset.copyDefault ?? 'Copy';
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = 'Copied';
        btn.classList.add('border-verify', 'text-verify');
        window.setTimeout(() => {
          btn.textContent = original;
          btn.classList.remove('border-verify', 'text-verify');
        }, 1600);
      } catch {
        btn.textContent = 'Copy manually';
        window.setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      }
    });
  });
}

function renderCodeLines(contentEl: HTMLElement, code: string, language: string): void {
  contentEl.innerHTML = renderCodeLinesHtml(code, language);
}

function resetCopyButton(btn: HTMLButtonElement, text: string): void {
  btn.dataset.copyText = text;
  btn.dataset.copyDefault = 'Copy';
  btn.textContent = 'Copy';
  btn.classList.remove('border-verify', 'text-verify');
}

function initInstallTabs(): void {
  const tabs = document.querySelectorAll<HTMLButtonElement>('[data-install-tab]');
  const panels = document.querySelectorAll<HTMLElement>('[data-install-panel]');
  if (!tabs.length || !panels.length) return;

  const activateTab = (tabId: string) => {
    tabs.forEach((tab) => {
      const active = tab.dataset.tabId === tabId;
      tab.setAttribute('aria-selected', String(active));
      tab.classList.toggle('border-signal', active);
      tab.classList.toggle('text-signal', active);
      tab.classList.toggle('bg-terminal', active);
      tab.classList.toggle('font-semibold', active);
      tab.classList.toggle('border-transparent', !active);
      tab.classList.toggle('text-muted', !active);
    });

    panels.forEach((panel) => {
      const active = panel.dataset.panelId === tabId;
      panel.classList.toggle('hidden', !active);
      panel.classList.toggle('block', active);
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const tabId = tab.dataset.tabId;
      if (tabId) activateTab(tabId);
    });
  });
}

function initFrameworkFilter(prefersReducedMotion: boolean): void {
  const filterBtns = document.querySelectorAll<HTMLButtonElement>('[data-fw-filter]');
  const cards = document.querySelectorAll<HTMLElement>('[data-fw-card]');
  if (!filterBtns.length || !cards.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.fwFilter ?? 'all';

      filterBtns.forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', String(active));
        b.classList.toggle('bg-signal', active);
        b.classList.toggle('text-canvas', active);
        b.classList.toggle('font-semibold', active);
        b.classList.toggle('text-muted', !active);
      });

      const visibleCards: HTMLElement[] = [];
      cards.forEach((card) => {
        const match = target === 'all' || card.dataset.ecosystem === target;
        card.classList.toggle('hidden', !match);
        if (match) visibleCards.push(card);
      });

      if (!prefersReducedMotion && visibleCards.length) {
        gsap.fromTo(
          visibleCards,
          { opacity: 0, y: 8 },
          { opacity: 1, y: 0, duration: 0.25, stagger: 0.03, ease: 'power2.out', clearProps: 'transform,opacity' },
        );
      }
    });
  });
}

function initArchitectureExplorer(prefersReducedMotion: boolean): void {
  const dataEl = document.getElementById('generated-files-data');
  if (!dataEl?.textContent) return;

  let files: GeneratedFileNode[] = [];
  try {
    files = JSON.parse(dataEl.textContent) as GeneratedFileNode[];
  } catch {
    return;
  }

  const fileMap = new Map(files.map((f) => [f.id, f]));
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-file-btn]');
  const pathEl = document.querySelector<HTMLElement>('[data-code-path]');
  const layerEl = document.querySelector<HTMLElement>('[data-code-layer]');
  const langEl = document.querySelector<HTMLElement>('[data-code-lang]');
  const summaryEl = document.querySelector<HTMLElement>('[data-code-summary]');
  const contentEl = document.querySelector<HTMLElement>('[data-code-content]');
  const paneEl = document.querySelector<HTMLElement>('[data-code-pane]');

  if (!buttons.length || !pathEl || !layerEl || !langEl || !summaryEl || !contentEl || !paneEl) return;

  const codeBodyEl = paneEl.querySelector<HTMLElement>('.code-editor__body');
  const copyBtn = paneEl.closest('[data-arch-explorer]')?.querySelector<HTMLButtonElement>('[data-copy-btn]');

  const selectFile = (fileId: string) => {
    const file = fileMap.get(fileId);
    if (!file) return;

    buttons.forEach((btn) => {
      const active = btn.dataset.fileId === fileId;
      btn.setAttribute('aria-selected', String(active));
      btn.classList.toggle('bg-signal/15', active);
      btn.classList.toggle('text-signal', active);
      btn.classList.toggle('border-signal/35', active);
      btn.classList.toggle('text-muted', !active);
      btn.classList.toggle('border-transparent', !active);
    });

    const applyContent = () => {
      pathEl.textContent = file.path;
      layerEl.textContent = file.layer;
      langEl.textContent = file.language;
      summaryEl.textContent = file.summary;
       renderCodeLines(contentEl, file.code, file.language);
       if (copyBtn) resetCopyButton(copyBtn, file.code);
       if (codeBodyEl) codeBodyEl.scrollTop = 0;
    };

    if (prefersReducedMotion) {
      applyContent();
      return;
    }

    gsap.to(paneEl, {
      opacity: 0,
      y: 6,
      duration: 0.14,
      ease: 'power1.out',
      onComplete: () => {
        applyContent();
        gsap.fromTo(
          paneEl,
          { opacity: 0, y: 6 },
          { opacity: 1, y: 0, duration: 0.22, ease: 'power2.out' },
        );
      },
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const fileId = btn.dataset.fileId;
      if (fileId) selectFile(fileId);
    });
  });
}

function initHeroTerminal(prefersReducedMotion: boolean): () => void {
  const dataEl = document.getElementById('hero-terminal-data');
  const cmdEl = document.querySelector<HTMLElement>('[data-hero-cmd]');
  const linesContainer = document.querySelector<HTMLElement>('[data-hero-lines]');
  const modeButtons = document.querySelectorAll<HTMLButtonElement>('[data-hero-mode-btn]');
  const replayBtn = document.querySelector<HTMLButtonElement>('[data-hero-replay]');

  if (!dataEl?.textContent || !cmdEl || !linesContainer) return () => {};

  let modes: HeroTerminalMode[] = [];
  try {
    modes = JSON.parse(dataEl.textContent) as HeroTerminalMode[];
  } catch {
    return () => {};
  }

  const modeMap = new Map(modes.map((m) => [m.id, m]));

  const toneClass = (tone: HeroTerminalMode['lines'][number]['tone']): string => {
    if (tone === 'verify') return 'text-verify';
    if (tone === 'signal') return 'text-signal';
    if (tone === 'ink') return 'text-ink';
    return 'text-muted';
  };

  const animateLines = () => {
    const lineEls = linesContainer.querySelectorAll<HTMLElement>('[data-terminal-line]');
    if (!lineEls.length || prefersReducedMotion) return;

    gsap.killTweensOf(lineEls);
    gsap.fromTo(
      lineEls,
      { opacity: 0, x: -8 },
      { opacity: 1, x: 0, duration: 0.3, stagger: 0.15, ease: 'power2.out' },
    );
  };

  const renderMode = (modeId: string) => {
    const mode = modeMap.get(modeId as HeroTerminalMode['id']);
    if (!mode) return;

    modeButtons.forEach((btn) => {
      const active = btn.dataset.modeId === modeId;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('bg-signal/15', active);
      btn.classList.toggle('text-signal', active);
      btn.classList.toggle('border-signal/40', active);
      btn.classList.toggle('text-muted', !active);
      btn.classList.toggle('border-transparent', !active);
    });

    cmdEl.textContent = mode.command;
    linesContainer.replaceChildren(
      ...mode.lines.map((line) => {
        const row = document.createElement('div');
        row.setAttribute('data-terminal-line', '');
        row.className = 'flex items-start gap-2.5';

        const prefix = document.createElement('span');
        prefix.className = `w-20 shrink-0 ${toneClass(line.tone)}`;
        prefix.textContent = line.prefix;

        const text = document.createElement('span');
        text.className = line.tone === 'verify' ? 'text-verify' : 'text-ink/85';
        text.textContent = line.text;

        row.append(prefix, text);
        return row;
      }),
    );

    animateLines();
  };

  modeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const modeId = btn.dataset.modeId;
      if (modeId) renderMode(modeId);
    });
  });

  replayBtn?.addEventListener('click', () => animateLines());

  return animateLines;
}

export function initLanding(): void {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  initCopyButtons();
  initInstallTabs();
  initFrameworkFilter(prefersReducedMotion);
  initArchitectureExplorer(prefersReducedMotion);
  const playHeroTerminal = initHeroTerminal(prefersReducedMotion);

  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const heroItems = gsap.utils.toArray<HTMLElement>('[data-hero-reveal]');
    if (heroItems.length) {
      gsap.from(heroItems, {
        opacity: 0,
        y: 18,
        duration: 0.52,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });
    }

    const heroTerminal = document.querySelector<HTMLElement>('[data-hero-terminal]');
    if (heroTerminal) {
      gsap.from(heroTerminal, {
        opacity: 0,
        y: 22,
        duration: 0.58,
        delay: 0.14,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        onComplete: () => playHeroTerminal(),
      });
    }

    const pipelineContainer = document.querySelector<HTMLElement>('[data-pipeline-container]');
    const pipelineProgress = document.querySelector<HTMLElement>('[data-pipeline-progress]');
    if (pipelineContainer && pipelineProgress) {
      gsap.to(pipelineProgress, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: pipelineContainer,
          start: 'top 78%',
          end: 'bottom 68%',
          scrub: 0.5,
        },
      });
    }

    const pipelineSteps = gsap.utils.toArray<HTMLElement>('[data-pipeline-step]');
    pipelineSteps.forEach((step) => {
      gsap.from(step, {
        opacity: 0,
        y: 18,
        duration: 0.44,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: step,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      });
    });

    const revealGroups = gsap.utils.toArray<HTMLElement>('[data-reveal-group]');
    revealGroups.forEach((group) => {
      const items = group.querySelectorAll<HTMLElement>('[data-reveal-item]');
      if (!items.length) return;

      gsap.from(items, {
        opacity: 0,
        y: 18,
        duration: 0.44,
        stagger: 0.06,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: group,
          start: 'top 84%',
          toggleActions: 'play none none reverse',
        },
      });
    });
  });
}
