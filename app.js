(() => {
  'use strict';

  const CONFIG = window.PORTFOLIO_CONFIG;
  const DICT = window.I18N;
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

  const state = {
    lang: CONFIG.DEFAULT_LANG || 'fr',
    step: -1,
    showAll: false,
    loraOn: false,
    archSelectedId: 'cloudrun',
    activeBoardCardId: null,
    boardPositions: {},
    solved: new Set(),
    simRunning: false,
    simTimers: [],
    introTimers: [],
    introDone: false,
  };

  // Shorthand selector helpers
  const $ = (id) => document.getElementById(id);
  const el = (tag, attrs = {}, children = []) => {
    const node = document.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => {
      if (v === null || v === undefined) return;
      if (k === 'className') node.className = v;
      else if (k === 'text') node.textContent = v;
      else if (k === 'html') node.innerHTML = v;
      else node.setAttribute(k, String(v));
    });
    children.forEach((child) => {
      if (child !== null && child !== undefined) node.append(child);
    });
    return node;
  };

  const t = () => DICT[state.lang];

  function isReducedMotion() {
    return reducedMotionQuery.matches;
  }

  /* ----------------------------------------
     Opening scene (< 3s, skippable)
  ---------------------------------------- */
  function clearIntroTimers() {
    state.introTimers.forEach((id) => clearTimeout(id));
    state.introTimers = [];
  }

  function finishIntro(compact = true) {
    clearIntroTimers();
    state.introDone = true;
    const dispatch = $('intro-dispatch');
    const bar = $('intro-progress-bar');
    const skipBtn = $('intro-skip');
    if (bar) bar.style.transform = 'scaleX(1)';
    if (dispatch) {
      dispatch.classList.add('is-done');
      dispatch.classList.toggle('is-compact', compact);
    }
    if (skipBtn) skipBtn.hidden = true;
  }

  function playIntro() {
    clearIntroTimers();
    state.introDone = false;
    const dict = t();
    const dispatch = $('intro-dispatch');
    const list = $('intro-lines');
    const bar = $('intro-progress-bar');
    const skipBtn = $('intro-skip');
    if (!dispatch || !list || !bar || !skipBtn) return;

    dispatch.classList.remove('is-done', 'is-compact');
    skipBtn.hidden = false;
    skipBtn.textContent = dict.intro.skip;
    list.textContent = '';

    if (isReducedMotion()) {
      const frag = document.createDocumentFragment();
      dict.intro.lines.forEach((line) => frag.append(el('li', { text: line })));
      list.append(frag);
      finishIntro(false);
      return;
    }

    bar.style.transform = 'scaleX(0.15)';
    dict.intro.lines.forEach((line, idx) => {
      const id = setTimeout(() => {
        list.append(el('li', { text: line }));
        bar.style.transform = `scaleX(${Math.min(1, (idx + 1) / dict.intro.lines.length)})`;
      }, idx * 320);
      state.introTimers.push(id);
    });

    const endId = setTimeout(() => finishIntro(false), 1300);
    state.introTimers.push(endId);
  }

  /* ----------------------------------------
     Meta, header, hero
  ---------------------------------------- */
  function renderChrome() {
    const dict = t();
    document.documentElement.lang = state.lang;
    document.title = dict.metaTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', dict.metaDesc);

    $('skip-link').textContent = dict.skipLink;
    $('case-badge').textContent = dict.caseBadge;
    $('lang-group').setAttribute('aria-label', dict.langSwitchLabel);
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.lang === state.lang));
    });

    $('tape-text').textContent = dict.intro.tape;
    $('intro-kicker').textContent = dict.intro.kicker;
    $('intro-skip').textContent = dict.intro.skip;
    $('footer-replay').textContent = dict.intro.replay;

    $('hero-error').textContent = dict.hero.errorCode;
    $('hero-stamp').textContent = dict.hero.stamp;
    $('hero-title').textContent = dict.hero.title;
    $('hero-lead').innerHTML = dict.hero.lead;
    $('hero-meta').textContent = `${dict.hero.metaRole} · ${dict.hero.metaLoc}`;

    $('btn-start').textContent =
      state.step < 0
        ? dict.hero.ctaStart
        : state.step < 4
          ? `${dict.rail.nextPrefix}${dict.rail.steps[state.step + 1]}`
          : dict.rail.restart;
    $('btn-all').textContent = dict.hero.ctaAll;
    $('btn-sim').textContent = dict.hero.ctaSim;
    $('btn-cv').textContent = dict.hero.ctaCv;
    $('contact-cv-btn').textContent = dict.hero.ctaCv;

    $('cv-notice-text').textContent = dict.hero.cvPendingNote;
    const reqLink = $('cv-request-link');
    reqLink.textContent = dict.hero.cvRequestLink;
    reqLink.href = `mailto:${CONFIG.EMAIL}?subject=${encodeURIComponent(dict.hero.cvMailSubject)}`;

    $('footer-text').textContent = dict.footer.text;
    $('footer-note').textContent = dict.footer.note;
  }

  /* ----------------------------------------
     Investigation Rail & 5 Acts
  ---------------------------------------- */
  function renderRail() {
    const dict = t();
    const railNav = $('rail-nav');
    const rail = $('rail');
    railNav.setAttribute('aria-label', dict.rail.label);

    rail.querySelectorAll('.rail-step').forEach((node) => node.remove());
    dict.rail.steps.forEach((label, idx) => {
      const btn = el('button', {
        type: 'button',
        className: 'rail-step',
        text: label,
        'aria-controls': `act-${idx}`,
        'aria-current': !state.showAll && state.step === idx ? 'step' : null,
      });
      if (state.showAll || idx < state.step) btn.classList.add('is-done');
      if (!state.showAll && idx === state.step) btn.classList.add('is-active');
      btn.addEventListener('click', () => showStep(idx, { scroll: true }));
      rail.append(btn);
    });

    const pct = state.showAll ? 80 : state.step <= 0 ? 0 : state.step * 20;
    $('rail-fill').style.width = `${pct}%`;

    const logEl = $('rail-log');
    if (state.showAll) logEl.textContent = dict.rail.showAllLog;
    else if (state.step >= 0) logEl.textContent = dict.rail.stepLogs[state.step];
    else logEl.textContent = dict.rail.waiting;
  }

  function buildArchDiagram() {
    const dict = t();
    const arch = dict.arch;
    const mainIds = ['logging', 'pubsub', 'eventarc', 'cloudrun'];
    const branchIds = ['gitea', 'langfuse', 'bigquery'];
    const nodeMap = new Map(arch.nodes.map((n) => [n.id, n]));

    const makeNodeButton = (n) => {
      const btn = el('button', {
        type: 'button',
        className: 'arch-node',
        'data-arch-id': n.id,
        'aria-pressed': String(state.archSelectedId === n.id),
      }, [
        el('span', { className: 'arch-step', text: n.step }),
        el('span', { className: 'arch-name', text: n.name }),
      ]);
      if (state.archSelectedId === n.id) btn.classList.add('is-selected');
      btn.addEventListener('click', () => {
        state.archSelectedId = n.id;
        updateArchSelection();
      });
      return btn;
    };

    const mainList = el('ol', { className: 'arch-row', 'aria-label': arch.mainFlowLabel });
    mainIds.forEach((id, i) => {
      const wrap = el('li', { className: 'arch-node-wrap' }, [makeNodeButton(nodeMap.get(id))]);
      if (i < mainIds.length - 1) wrap.append(el('span', { className: 'arch-arrow', 'aria-hidden': 'true' }));
      mainList.append(wrap);
    });

    const branchWrap = el('div', { className: 'arch-branches', role: 'group', 'aria-label': arch.sideFlowLabel });
    branchIds.forEach((id) => branchWrap.append(makeNodeButton(nodeMap.get(id))));

    const selected = nodeMap.get(state.archSelectedId) || arch.nodes[0];
    const detail = el('div', {
      className: 'arch-detail',
      id: 'arch-detail',
      'aria-live': 'polite',
      text: `${selected.step} · ${selected.name} — ${selected.role}`,
    });

    return el('figure', { className: 'arch', id: 'logsolve-arch' }, [
      el('div', { className: 'arch-header' }, [
        el('p', { className: 'arch-title', text: arch.title }),
        el('p', { className: 'arch-sub', text: arch.subtitle }),
      ]),
      el('p', { className: 'arch-label', text: arch.mainFlowLabel }),
      mainList,
      el('p', { className: 'arch-label', text: arch.sideFlowLabel }),
      branchWrap,
      detail,
      el('figcaption', { className: 'arch-caption', text: arch.caption }),
    ]);
  }

  function updateArchSelection() {
    const dict = t();
    const arch = dict.arch;
    const node = arch.nodes.find((n) => n.id === state.archSelectedId) || arch.nodes[0];
    document.querySelectorAll('.arch-node').forEach((btn) => {
      const isSel = btn.dataset.archId === node.id;
      btn.classList.toggle('is-selected', isSel);
      btn.setAttribute('aria-pressed', String(isSel));
    });
    const detail = $('arch-detail');
    if (detail) detail.textContent = `${node.step} · ${node.name} — ${node.role}`;
  }

  function pulseArchNode(id) {
    document.querySelectorAll('.arch-node').forEach((btn) => {
      btn.classList.toggle('is-pulse', btn.dataset.archId === id);
    });
    if (id) {
      state.archSelectedId = id;
      updateArchSelection();
    }
  }

  function buildLoraWidget() {
    const dict = t();
    const lora = dict.lora;
    const timePct = state.loraOn ? 37 : 100;
    const ramPct = state.loraOn ? 61 : 100;

    const toggleBtn = el('button', {
      type: 'button',
      className: 'btn btn-primary btn-sm',
      id: 'lora-toggle',
      'aria-pressed': String(state.loraOn),
      text: state.loraOn ? lora.toggleOn : lora.toggleOff,
    });
    toggleBtn.addEventListener('click', () => {
      state.loraOn = !state.loraOn;
      updateLoraUI();
    });

    const barClass = state.loraOn ? 'bar-fill is-lora' : 'bar-fill';
    const kpiList = el('ul', { className: 'lora-kpis' });
    lora.metrics.forEach((m) => {
      kpiList.append(
        el('li', {}, [
          el('span', { className: 'lora-kpi-val', text: m.value }),
          el('span', { className: 'lora-kpi-lbl', text: m.label }),
        ])
      );
    });

    return el('div', { className: 'lora-box' }, [
      el('div', { className: 'lora-top' }, [
        el('h3', { text: lora.heading }),
        toggleBtn,
      ]),
      el('div', { className: 'lora-bars' }, [
        el('div', {}, [
          el('div', { className: 'lora-metric-label' }, [
            el('span', { text: lora.timeLabel }),
            el('span', { id: 'lora-time-val', text: `${timePct} %` }),
          ]),
          el('div', { className: 'bar-track' }, [
            el('div', { className: barClass, id: 'lora-time-bar', style: `transform:scaleX(${timePct / 100})` }),
          ]),
        ]),
        el('div', {}, [
          el('div', { className: 'lora-metric-label' }, [
            el('span', { text: lora.ramLabel }),
            el('span', { id: 'lora-ram-val', text: `${ramPct} %` }),
          ]),
          el('div', { className: 'bar-track' }, [
            el('div', { className: barClass, id: 'lora-ram-bar', style: `transform:scaleX(${ramPct / 100})` }),
          ]),
        ]),
      ]),
      el('p', { className: 'lora-note', text: lora.baseNote }),
      kpiList,
    ]);
  }

  function updateLoraUI() {
    const lora = t().lora;
    const btn = $('lora-toggle');
    if (!btn) return;
    const timePct = state.loraOn ? 37 : 100;
    const ramPct = state.loraOn ? 61 : 100;
    btn.setAttribute('aria-pressed', String(state.loraOn));
    btn.textContent = state.loraOn ? lora.toggleOn : lora.toggleOff;
    $('lora-time-val').textContent = `${timePct} %`;
    $('lora-ram-val').textContent = `${ramPct} %`;
    $('lora-time-bar').style.transform = `scaleX(${timePct / 100})`;
    $('lora-ram-bar').style.transform = `scaleX(${ramPct / 100})`;
    $('lora-time-bar').classList.toggle('is-lora', state.loraOn);
    $('lora-ram-bar').classList.toggle('is-lora', state.loraOn);
  }

  function renderActs() {
    const dict = t();
    const { acts, labels } = dict;

    // Act I: Crime Scene
    $('scene-eyebrow').textContent = acts.scene.eyebrow;
    $('scene-title').textContent = acts.scene.title;
    $('scene-summary').textContent = acts.scene.summary;
    const factsEl = $('scene-facts');
    factsEl.textContent = '';
    acts.scene.facts.forEach((f) => {
      factsEl.append(
        el('div', { className: 'fact-item' }, [
          el('dt', { text: f.label }),
          el('dd', { text: f.value }),
        ])
      );
    });
    $('scene-hint').textContent = acts.scene.jumpHint;

    // Act II: Evidence (4 case files)
    $('evidence-eyebrow').textContent = acts.evidence.eyebrow;
    $('evidence-title').textContent = acts.evidence.title;
    $('evidence-intro').textContent = acts.evidence.intro;
    $('evidence-github').textContent = acts.evidence.githubCta;
    $('evidence-github').href = CONFIG.GITHUB_URL;

    const caseGrid = $('case-grid');
    caseGrid.textContent = '';
    const caseFrag = document.createDocumentFragment();
    acts.evidence.cases.forEach((c) => {
      const stackList = el('ul', { className: 'chip-list' });
      c.stack.forEach((tech) => stackList.append(el('li', { className: 'chip', text: tech })));

      const card = el('article', { className: 'dossier case-card', id: `case-${c.id}` }, [
        el('div', { className: 'case-head' }, [
          el('div', {}, [
            el('div', { className: 'case-num', text: `${labels.evidencePrefix} ${c.num}` }),
            el('h3', { className: 'case-title', text: c.title }),
            el('p', { className: 'case-role', text: c.role }),
          ]),
          el('span', { className: 'case-tag', text: c.tag }),
        ]),
        el('dl', { className: 'case-fields' }, [
          el('div', { className: 'case-field' }, [
            el('dt', { text: labels.problem }),
            el('dd', { text: c.problem }),
          ]),
          el('div', { className: 'case-field' }, [
            el('dt', { text: labels.approach }),
            el('dd', { text: c.approach }),
          ]),
          el('div', { className: 'case-field case-field--full' }, [
            el('dt', { text: labels.stack }),
            el('dd', {}, [stackList]),
          ]),
          el('div', { className: 'case-field case-field--full' }, [
            el('dt', { text: labels.result }),
            el('dd', { text: c.result }),
          ]),
        ]),
      ]);

      if (c.hasArch) card.append(buildArchDiagram());
      if (c.hasLora) card.append(buildLoraWidget());
      caseFrag.append(card);
    });
    caseGrid.append(caseFrag);

    // Act III: Suspect
    $('suspect-eyebrow').textContent = acts.suspect.eyebrow;
    $('suspect-title').textContent = acts.suspect.title;
    $('suspect-bio').textContent = acts.suspect.bio;
    $('suspect-edu-title').textContent = acts.suspect.eduTitle;
    const eduEl = $('suspect-edu');
    eduEl.textContent = '';
    acts.suspect.education.forEach((e) => {
      eduEl.append(
        el('li', {}, [
          el('strong', { text: e.school }),
          document.createTextNode(` — ${e.place}`),
          el('br'),
          document.createTextNode(e.degree),
          el('span', { className: 'edu-dates', text: e.dates }),
        ])
      );
    });

    $('suspect-lang-title').textContent = acts.suspect.langTitle;
    const langEl = $('suspect-langs');
    langEl.textContent = '';
    acts.suspect.languages.forEach((l) => {
      langEl.append(
        el('li', {}, [
          el('strong', { text: l.name }),
          document.createTextNode(` : ${l.level}`),
        ])
      );
    });

    $('suspect-skills-title').textContent = acts.suspect.skillsTitle;
    const skillsEl = $('suspect-skills');
    skillsEl.textContent = '';
    acts.suspect.skills.forEach((group) => {
      const chips = el('ul', { className: 'chip-list' });
      group.items.forEach((item) => chips.append(el('li', { className: 'chip', text: item })));
      skillsEl.append(
        el('div', { className: 'skill-group' }, [
          el('h4', { text: group.group }),
          chips,
        ])
      );
    });

    // Act IV: Verdict
    $('verdict-eyebrow').textContent = acts.verdict.eyebrow;
    $('verdict-title').textContent = acts.verdict.title;
    $('verdict-root').textContent = acts.verdict.rootCause;
    $('verdict-text').textContent = acts.verdict.text;
    const vList = $('verdict-highlights');
    vList.textContent = '';
    acts.verdict.highlights.forEach((h) => vList.append(el('li', { text: h })));

    // Act V: Contact
    $('contact-eyebrow').textContent = acts.contact.eyebrow;
    $('contact-title').textContent = acts.contact.title;
    $('contact-text').textContent = acts.contact.text;
    const emailBtn = $('contact-email-btn');
    emailBtn.textContent = acts.contact.emailBtn;
    emailBtn.href = `mailto:${CONFIG.EMAIL}?subject=${encodeURIComponent(acts.contact.emailSubject)}`;
    $('contact-linkedin-btn').textContent = acts.contact.linkedinBtn;
    $('contact-linkedin-btn').href = CONFIG.LINKEDIN_URL;
    $('contact-github-btn').textContent = acts.contact.githubBtn;
    $('contact-github-btn').href = CONFIG.GITHUB_URL;
    $('contact-privacy').textContent = acts.contact.privacyNote;

    renderActFooters();
  }

  function renderActFooters() {
    const dict = t();
    document.querySelectorAll('[data-next-slot]').forEach((slot) => {
      const idx = Number(slot.dataset.nextSlot);
      slot.textContent = '';
      if (state.showAll) {
        slot.hidden = true;
        return;
      }
      slot.hidden = false;
      if (idx < 4) {
        const nextBtn = el('button', {
          type: 'button',
          className: 'btn btn-primary btn-sm',
          text: `${dict.rail.nextPrefix}${dict.rail.steps[idx + 1]}`,
        });
        nextBtn.addEventListener('click', () => showStep(idx + 1, { scroll: true }));
        slot.append(nextBtn);
      } else {
        const restartBtn = el('button', {
          type: 'button',
          className: 'btn btn-secondary btn-sm',
          text: dict.rail.restart,
        });
        restartBtn.addEventListener('click', () => showStep(0, { scroll: true }));
        slot.append(restartBtn);
      }
    });
  }

  function showStep(idx, opts = { scroll: false }) {
    state.showAll = false;
    state.step = idx;
    for (let i = 0; i < 5; i++) {
      const sec = $(`act-${i}`);
      const visible = i === idx;
      sec.hidden = !visible;
      if (visible) {
        sec.classList.remove('act-reveal');
        void sec.offsetWidth;
        sec.classList.add('act-reveal');
      }
    }
    renderChrome();
    renderRail();
    renderActFooters();
    if (opts.scroll) {
      $(`act-${idx}`).scrollIntoView({ behavior: isReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function showAllActs(opts = { scroll: false }) {
    state.showAll = true;
    state.step = 4;
    for (let i = 0; i < 5; i++) {
      const sec = $(`act-${i}`);
      sec.hidden = false;
    }
    renderChrome();
    renderRail();
    renderActFooters();
    if (opts.scroll) {
      $('act-0').scrollIntoView({ behavior: isReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }

  /* ----------------------------------------
     Detective Board (drag + keyboard + SVG wires)
  ---------------------------------------- */
  let boardCardEls = [];

  function initBoardPositions(reset = false) {
    const cards = t().board.cards;
    cards.forEach((c) => {
      if (reset || !state.boardPositions[c.id]) {
        state.boardPositions[c.id] = { xPct: c.x, yPct: c.y, px: null, py: null };
      }
    });
  }

  function applyCardPosition(btn, cardId) {
    const pos = state.boardPositions[cardId];
    if (pos && pos.px !== null && pos.py !== null) {
      btn.style.left = `${pos.px}px`;
      btn.style.top = `${pos.py}px`;
      btn.style.right = 'auto';
      btn.style.bottom = 'auto';
      btn.style.transform = btn.dataset.tilt || 'none';
    }
  }

  function drawBoardWires() {
    const svg = $('board-wires');
    const board = $('board');
    if (!svg || !board || boardCardEls.length < 2) return;
    const suspect = boardCardEls.find((b) => b.dataset.cardId === 'suspect');
    if (!suspect) return;

    const svgRect = svg.getBoundingClientRect();
    if (!svgRect.width || !svgRect.height) return;

    const pinCenter = (btn) => {
      const r = btn.getBoundingClientRect();
      return [r.left - svgRect.left + r.width / 2, r.top - svgRect.top + 13];
    };

    const [sx, sy] = pinCenter(suspect);
    const lines = boardCardEls
      .filter((b) => b !== suspect)
      .map((b) => {
        const [bx, by] = pinCenter(b);
        return `<line class="wire-shadow" x1="${sx}" y1="${sy + 2}" x2="${bx}" y2="${by + 2}" /><line x1="${sx}" y1="${sy}" x2="${bx}" y2="${by}" />`;
      });
    svg.innerHTML = lines.join('');
  }

  function selectBoardCard(card) {
    state.activeBoardCardId = card.id;
    $('board-note').textContent = card.note;
    boardCardEls.forEach((b) => b.classList.toggle('is-active', b.dataset.cardId === card.id));
  }

  function renderBoard() {
    const bDict = t().board;
    $('board-eyebrow').textContent = bDict.eyebrow;
    $('board-title').textContent = bDict.title;
    $('board-desc').textContent = bDict.desc;
    $('board-reset').textContent = bDict.resetBtn;
    $('board-kbd').textContent = bDict.kbdHint;

    const board = $('board');
    board.querySelectorAll('.board-card').forEach((n) => n.remove());
    initBoardPositions(false);

    boardCardEls = bDict.cards.map((card, idx) => {
      const tilt = ((idx * 3) % 5) - 2;
      const btn = el('button', {
        type: 'button',
        className: `board-card pos-${card.id}${card.id === 'suspect' ? ' is-suspect' : ''}`,
        'data-card-id': card.id,
        text: card.title,
      });
      if (state.activeBoardCardId === card.id) btn.classList.add('is-active');
      btn.dataset.tilt = `rotate(${tilt}deg)`;
      const pos = state.boardPositions[card.id];
      if (pos && pos.px !== null && pos.py !== null) {
        applyCardPosition(btn, card.id);
      } else if (card.id !== 'suspect') {
        btn.style.transform = btn.dataset.tilt;
      }

      const pinExplicitPos = () => {
        const posNow = state.boardPositions[card.id];
        if (posNow && posNow.px !== null && posNow.py !== null) return;
        const bRect = board.getBoundingClientRect();
        const cRect = btn.getBoundingClientRect();
        const x = Math.round(cRect.left - bRect.left - board.clientLeft);
        const y = Math.round(cRect.top - bRect.top - board.clientTop);
        btn.style.left = `${x}px`;
        btn.style.top = `${y}px`;
        btn.style.right = 'auto';
        btn.style.bottom = 'auto';
        btn.style.transform = btn.dataset.tilt;
        state.boardPositions[card.id] = { ...state.boardPositions[card.id], px: x, py: y };
      };

      let dragOffset = null;
      let moved = false;

      btn.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.pointerType === 'mouse') return;
        pinExplicitPos();
        dragOffset = [e.clientX - btn.offsetLeft, e.clientY - btn.offsetTop];
        moved = false;
        btn.classList.add('is-dragging');
        btn.setPointerCapture(e.pointerId);
      });

      btn.addEventListener('pointermove', (e) => {
        if (!dragOffset) return;
        moved = true;
        const nx = Math.max(0, Math.min(e.clientX - dragOffset[0], board.clientWidth - btn.offsetWidth));
        const ny = Math.max(0, Math.min(e.clientY - dragOffset[1], board.clientHeight - btn.offsetHeight));
        btn.style.left = `${nx}px`;
        btn.style.top = `${ny}px`;
        btn.style.right = 'auto';
        btn.style.bottom = 'auto';
        state.boardPositions[card.id] = { ...state.boardPositions[card.id], px: nx, py: ny };
        drawBoardWires();
      });

      const endDrag = () => {
        dragOffset = null;
        btn.classList.remove('is-dragging');
      };
      btn.addEventListener('pointerup', endDrag);
      btn.addEventListener('pointercancel', endDrag);

      btn.addEventListener('click', () => {
        selectBoardCard(card);
        if (moved) moved = false;
      });

      btn.addEventListener('keydown', (e) => {
        const delta = e.shiftKey ? 36 : 16;
        let dx = 0;
        let dy = 0;
        if (e.key === 'ArrowLeft') dx = -delta;
        else if (e.key === 'ArrowRight') dx = delta;
        else if (e.key === 'ArrowUp') dy = -delta;
        else if (e.key === 'ArrowDown') dy = delta;
        else return;

        e.preventDefault();
        pinExplicitPos();
        const nx = Math.max(0, Math.min(btn.offsetLeft + dx, board.clientWidth - btn.offsetWidth));
        const ny = Math.max(0, Math.min(btn.offsetTop + dy, board.clientHeight - btn.offsetHeight));
        btn.style.left = `${nx}px`;
        btn.style.top = `${ny}px`;
        btn.style.right = 'auto';
        btn.style.bottom = 'auto';
        state.boardPositions[card.id] = { ...state.boardPositions[card.id], px: nx, py: ny };
        selectBoardCard(card);
        drawBoardWires();
      });

      board.append(btn);
      return btn;
    });

    const activeCard = bDict.cards.find((c) => c.id === state.activeBoardCardId);
    $('board-note').textContent = activeCard ? activeCard.note : bDict.defaultNote;
    requestAnimationFrame(drawBoardWires);
  }

  /* ----------------------------------------
     Pipeline Simulation Lab
  ---------------------------------------- */
  function clearSimTimers() {
    state.simTimers.forEach((id) => clearTimeout(id));
    state.simTimers = [];
    state.simRunning = false;
  }

  function updateSimScore() {
    const lab = t().lab;
    const base = `${lab.scorePrefix}${state.solved.size}${lab.scoreSuffix}`;
    $('lab-score').textContent = state.solved.size === 3 ? base + lab.allSolved : base;
  }

  function renderLab() {
    const lab = t().lab;
    $('lab-badge').textContent = lab.badge;
    $('lab-title').textContent = lab.title;
    $('lab-desc').textContent = lab.desc;

    const controls = $('lab-controls');
    controls.textContent = '';
    lab.scenarios.forEach((s, idx) => {
      const btn = el('button', {
        type: 'button',
        className: 'btn btn-primary btn-sm',
        'data-scenario': idx,
        text: s.btn,
      });
      btn.disabled = state.simRunning;
      btn.addEventListener('click', () => runSimulation(idx));
      controls.append(btn);
    });

    if (!state.simRunning && !$('lab-term').hasChildNodes()) {
      $('lab-term').textContent = lab.ready;
    }
    updateSimScore();
  }

  function runSimulation(idx) {
    clearSimTimers();
    state.simRunning = true;
    const lab = t().lab;
    const scenario = lab.scenarios[idx];
    const term = $('lab-term');
    term.textContent = '';

    document.querySelectorAll('[data-scenario]').forEach((b) => (b.disabled = true));

    const nodeSequence = [null, 'logging', 'eventarc', 'gitea', 'langfuse', 'cloudrun', 'bigquery'];
    const lines = [
      { text: `${lab.steps[0]}${scenario.err}`, cls: 'term-err' },
      { text: lab.steps[1], cls: '' },
      { text: lab.steps[2], cls: '' },
      { text: lab.steps[3], cls: '' },
      { text: `${lab.steps[4]}${scenario.cause}`, cls: '' },
      { text: `${lab.steps[5]}${scenario.fix}`, cls: 'term-ok' },
      { text: lab.steps[6], cls: 'term-ok' },
    ];

    const stepDelay = isReducedMotion() ? 100 : 300;
    lines.forEach((line, k) => {
      const id = setTimeout(() => {
        term.append(el('p', { className: line.cls, text: line.text }));
        pulseArchNode(nodeSequence[k]);
        if (k === lines.length - 1) {
          state.simRunning = false;
          state.solved.add(idx);
          document.querySelectorAll('[data-scenario]').forEach((b) => (b.disabled = false));
          updateSimScore();
          const clearId = setTimeout(() => pulseArchNode(null), 1200);
          state.simTimers.push(clearId);
        }
      }, k * stepDelay);
      state.simTimers.push(id);
    });
  }

  /* ----------------------------------------
     CV Download handler
  ---------------------------------------- */
  function handleCvClick() {
    if (CONFIG.PUBLIC_CV_URL) {
      window.open(CONFIG.PUBLIC_CV_URL, '_blank', 'noopener');
      return;
    }
    const notice = $('cv-notice');
    notice.hidden = false;
    notice.scrollIntoView({ behavior: isReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
  }

  /* ----------------------------------------
     Language switch & full render
  ---------------------------------------- */
  function setLanguage(lang) {
    if (!DICT[lang] || lang === state.lang) return;
    state.lang = lang;
    clearSimTimers();
    $('lab-term').textContent = '';
    renderAll();
    if (!state.introDone) playIntro();
    else {
      const list = $('intro-lines');
      list.textContent = '';
      t().intro.lines.forEach((l) => list.append(el('li', { text: l })));
    }
  }

  function renderAll() {
    renderChrome();
    renderRail();
    renderActs();
    renderBoard();
    renderLab();
  }

  /* ----------------------------------------
     Wire static listeners & boot
  ---------------------------------------- */
  function boot() {
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
    });

    $('intro-skip').addEventListener('click', () => finishIntro(true));
    $('footer-replay').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: isReducedMotion() ? 'auto' : 'smooth' });
      playIntro();
    });

    $('btn-start').addEventListener('click', () => {
      const next = state.step < 0 ? 0 : state.step < 4 ? state.step + 1 : 0;
      showStep(next, { scroll: true });
    });

    $('btn-all').addEventListener('click', () => showAllActs({ scroll: true }));
    $('btn-cv').addEventListener('click', handleCvClick);
    $('contact-cv-btn').addEventListener('click', handleCvClick);

    $('board-reset').addEventListener('click', () => {
      initBoardPositions(true);
      state.activeBoardCardId = null;
      renderBoard();
    });

    window.addEventListener('resize', drawBoardWires);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(drawBoardWires);
    }

    renderAll();
    playIntro();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
