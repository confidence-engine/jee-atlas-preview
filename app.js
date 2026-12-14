// JEE Atlas 2.0 — Full 4-Tab Clickable Prototype (Landing, Train, Focus, 3D Atlas, Mocks, Exam, Results, Plans)

const CHAPTERS = [
  { id: 'limits', name: 'Limits, Continuity & Diff.', subject: 'mathematics', qs: 49, yrs: '10/10', share: '13.9%', fmt: 'Multiple-correct MCQ (17)', byYear: [5, 4, 5, 6, 5, 5, 5, 4, 6, 4], priority: 92, issue: 'Concept gap' },
  { id: 'coord', name: 'Coordinate Geometry', subject: 'mathematics', qs: 46, yrs: '10/10', share: '13.1%', fmt: 'Multiple-correct MCQ (13)', byYear: [5, 5, 5, 4, 6, 4, 5, 4, 3, 5], priority: 84, issue: 'Slow' },
  { id: 'organic-o', name: 'Organic Compounds (Oxygen)', subject: 'chemistry', qs: 45, yrs: '10/10', share: '12.8%', fmt: 'Single-correct MCQ (14)', byYear: [4, 4, 4, 4, 4, 4, 4, 8, 4, 5], priority: 79, issue: 'Skipped' },
  { id: 'optics', name: 'Optics', subject: 'physics', qs: 39, yrs: '10/10', share: '11.1%', fmt: 'Multiple-correct MCQ (16)', byYear: [4, 3, 4, 4, 3, 4, 3, 6, 3, 5], priority: 88, issue: 'Concept gap' },
  { id: 'pblock', name: 'p-Block Elements', subject: 'chemistry', qs: 39, yrs: '10/10', share: '11.1%', fmt: 'Multiple-correct MCQ (20)', byYear: [5, 4, 5, 4, 4, 4, 4, 3, 3, 3], priority: 71, issue: 'Memory' },
  { id: 'electro', name: 'Electrostatics', subject: 'physics', qs: 35, yrs: '10/10', share: '9.9%', fmt: 'Multiple-correct MCQ (14)', byYear: [3, 4, 3, 4, 3, 4, 2, 5, 4, 3], priority: 74, issue: 'Skipped' },
  { id: 'integral', name: 'Integral Calculus', subject: 'mathematics', qs: 35, yrs: '10/10', share: '9.9%', fmt: 'Numerical response (13)', byYear: [4, 3, 4, 4, 3, 4, 4, 4, 2, 3], priority: 68, issue: 'Slow' },
  { id: 'prob', name: 'Statistics & Probability', subject: 'mathematics', qs: 33, yrs: '10/10', share: '9.4%', fmt: 'Numerical response (11)', byYear: [3, 4, 3, 3, 4, 4, 3, 3, 3, 3], priority: 62, issue: 'Concept gap' },
  { id: 'thermo', name: 'Thermodynamics', subject: 'physics', qs: 32, yrs: '10/10', share: '9.1%', fmt: 'Matching / Multi-correct (8)', byYear: [3, 3, 3, 4, 3, 3, 3, 2, 4, 4], priority: 76, issue: 'Concept gap' },
  { id: 'trig', name: 'Trigonometry', subject: 'mathematics', qs: 32, yrs: '10/10', share: '9.1%', fmt: 'Numerical response (10)', byYear: [3, 3, 4, 3, 3, 4, 3, 2, 3, 4], priority: 58, issue: 'Slow' },
  { id: 'rotation', name: 'Rotational Motion', subject: 'physics', qs: 31, yrs: '10/10', share: '8.8%', fmt: 'Single-correct MCQ (10)', byYear: [4, 3, 3, 3, 3, 4, 3, 2, 1, 5], priority: 81, issue: 'Concept gap' },
  { id: 'fluids', name: 'Solids & Liquids', subject: 'physics', qs: 30, yrs: '9/10', share: '8.5%', fmt: 'Numerical response (12)', byYear: [4, 3, 3, 4, 4, 3, 4, 3, 0, 2], priority: 64, issue: 'Skipped' },
  { id: 'matrices', name: 'Matrices & Determinants', subject: 'mathematics', qs: 29, yrs: '10/10', share: '8.2%', fmt: 'Multiple-correct MCQ (14)', byYear: [3, 3, 3, 3, 3, 3, 3, 3, 2, 3], priority: 66, issue: 'Slow' },
  { id: 'bonding', name: 'Chemical Bonding', subject: 'chemistry', qs: 26, yrs: '10/10', share: '7.4%', fmt: 'Multiple-correct MCQ (7)', byYear: [2, 3, 3, 2, 3, 2, 1, 4, 3, 3], priority: 59, issue: 'Concept gap' },
  { id: 'atoms', name: 'Atoms & Nuclei', subject: 'physics', qs: 26, yrs: '10/10', share: '7.4%', fmt: 'Multiple-correct MCQ (9)', byYear: [3, 3, 2, 3, 3, 2, 3, 2, 3, 2], priority: 55, issue: 'Speed' },
  { id: 'emi', name: 'EMI & AC Circuits', subject: 'physics', qs: 26, yrs: '10/10', share: '7.4%', fmt: 'Multiple-correct MCQ (8)', byYear: [3, 2, 3, 3, 3, 2, 3, 2, 3, 2], priority: 61, issue: 'Concept gap' },
  { id: 'coord-chem', name: 'Coordination Compounds', subject: 'chemistry', qs: 25, yrs: '10/10', share: '7.1%', fmt: 'Multi-correct / Numerical (7)', byYear: [2, 2, 3, 2, 3, 2, 2, 5, 2, 2], priority: 63, issue: 'Memory' },
  { id: 'electrochem', name: 'Redox & Electrochemistry', subject: 'chemistry', qs: 24, yrs: '10/10', share: '6.8%', fmt: 'Numerical response (12)', byYear: [2, 3, 3, 3, 2, 3, 2, 2, 3, 1], priority: 65, issue: 'Calculation' },
];

const SPRINT_DECK = [
  {
    chapterId: 'rotation',
    subjClass: 'phys',
    tag: 'Physics · Rotational Motion',
    level: 'Level 3',
    stem: 'A solid sphere rolls without slipping down a 30° incline (g = 9.8 m/s²). What is the acceleration of its centre of mass?',
    opts: ['3.50 m/s²', '4.90 m/s²', '2.45 m/s²', '6.86 m/s²'],
    correct: 0,
    shortcut: 'Shortcut: a = g sin θ / (1 + k) with k = 2/5 for a solid sphere. So a = 4.9 / 1.4 = 3.50 m/s².',
  },
  {
    chapterId: 'limits',
    subjClass: 'math',
    tag: 'Maths · Limits & Diff.',
    level: 'Level 2',
    stem: 'Evaluate lim (x → 0) of (1 − cos 4x) / x².',
    opts: ['4', '8', '2', '16'],
    correct: 1,
    shortcut: 'Shortcut: 1 − cos(ax) ≈ a²x² / 2 near 0. With a = 4, limit = 16 / 2 = 8 in 3 seconds.',
  },
  {
    chapterId: 'thermo',
    subjClass: 'chem',
    tag: 'Chemistry · Thermodynamics',
    level: 'Level 3',
    stem: '2 mol ideal gas expands isothermally & reversibly at 300 K from 2 L to 20 L. Magnitude of work done (R = 8.314, ln 10 = 2.303)?',
    opts: ['5.74 kJ', '22.98 kJ', '11.49 kJ', '8.31 kJ'],
    correct: 2,
    shortcut: 'Shortcut: |W| = nRT ln(V₂/V₁) = 2 × 8.314 × 300 × 2.303 = 11.49 kJ.',
  },
  {
    chapterId: 'optics',
    subjClass: 'phys',
    tag: 'Physics · Optics',
    level: 'Level 4',
    stem: 'A thin convex lens (f = 20 cm, μ = 1.5) is immersed in a liquid of refractive index 1.5. Its new focal length becomes:',
    opts: ['20 cm', '40 cm', 'Zero', 'Infinity'],
    correct: 3,
    shortcut: 'Shortcut: 1/f ∝ (μ_lens / μ_liq − 1). When μ_lens = μ_liq, 1/f = 0 → f = ∞ (acts as a glass slab).',
  },
  {
    chapterId: 'matrices',
    subjClass: 'math',
    tag: 'Maths · Matrices',
    level: 'Level 3',
    stem: 'If A is a 3×3 matrix with det(A) = 4, what is the value of det(adj(A))?',
    opts: ['16', '4', '64', '12'],
    correct: 0,
    shortcut: 'Shortcut: det(adj A) = (det A)^(n−1) = 4^(3−1) = 16.',
  },
];

const SUBJ_COLOR = { physics: '#38bdf8', chemistry: '#fb7185', mathematics: '#34d399' };
const SUBJ_CLASS = { physics: 'phys', chemistry: 'chem', mathematics: 'math' };
const SUBJ_LABEL = { physics: 'Physics', chemistry: 'Chemistry', mathematics: 'Mathematics' };

// Particle FX Engine
const fxCanvas = document.getElementById('fx-canvas');
const fxCtx = fxCanvas.getContext('2d');
let sparks = [];

function resizeFx() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  fxCanvas.width = window.innerWidth * dpr;
  fxCanvas.height = window.innerHeight * dpr;
  fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resizeFx);
resizeFx();

function burstSparks(x, y, color = '#ff7a18') {
  const palette = [color, '#34d399', '#38bdf8', '#ffd166', '#ffffff'];
  for (let i = 0; i < 32; i++) {
    const angle = (Math.PI * 2 * i) / 32 + (Math.random() - 0.5) * 0.4;
    const speed = 2.6 + Math.random() * 6.2;
    sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 2.2, size: 2.5 + Math.random() * 3.5, alpha: 1, color: palette[i % palette.length] });
  }
  if (sparks.length <= 34) requestAnimationFrame(tickSparks);
}

function tickSparks() {
  fxCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx; s.y += s.vy; s.vy += 0.22; s.alpha -= 0.025;
    if (s.alpha <= 0) { sparks.splice(i, 1); continue; }
    fxCtx.globalAlpha = s.alpha;
    fxCtx.fillStyle = s.color;
    fxCtx.beginPath();
    fxCtx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
    fxCtx.fill();
  }
  fxCtx.globalAlpha = 1;
  if (sparks.length) requestAnimationFrame(tickSparks);
}

// App State
let deckIdx = 0;
let streak = 0;
let score = 0;
let results = new Array(SPRINT_DECK.length).fill(null);

function popHud(el) {
  el.classList.remove('is-pop');
  void el.offsetWidth;
  el.classList.add('is-pop');
  setTimeout(() => el.classList.remove('is-pop'), 260);
}

function updateHud() {
  document.getElementById('streak-val').textContent = String(streak);
  document.getElementById('score-val').textContent = score >= 0 ? `+${score}` : String(score);
  const ts = document.getElementById('t-streak');
  const tsc = document.getElementById('t-score');
  const ta = document.getElementById('t-answered');
  const wme = document.getElementById('weekly-me-row');
  if (ts) ts.textContent = String(streak);
  if (tsc) tsc.textContent = score >= 0 ? `+${score}` : String(score);
  if (ta) ta.textContent = `${results.filter((r) => r !== null).length}/${SPRINT_DECK.length}`;
  if (wme) wme.textContent = `${score >= 0 ? '+' : ''}${score} pts · ${streak} streak`;
}

// Router
const VIEW_IDS = ['landing', 'train', 'focus', 'atlas', 'mocks', 'exam', 'results', 'plans'];

function routeTo(hash) {
  const clean = (hash || '#landing').replace('#', '').split('?')[0] || 'landing';
  const viewName = VIEW_IDS.includes(clean) ? clean : 'landing';
  document.body.classList.toggle('is-exam', viewName === 'exam');

  VIEW_IDS.forEach((v) => {
    const el = document.getElementById(`view-${v}`);
    if (el) el.hidden = v !== viewName;
  });

  document.querySelectorAll('#main-nav a').forEach((a) => {
    a.classList.toggle('is-active', a.dataset.nav === viewName);
  });

  if (viewName === 'atlas') {
    requestAnimationFrame(() => resizeGlobe());
  }
  if (viewName === 'train') {
    mountTrainSprintDeck();
  }
  if (viewName === 'focus') {
    renderFocusLists();
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', () => routeTo(location.hash));

// 3D Card-Flip Deck (shared between Landing & Train)
const card3d = document.getElementById('card-3d');
const deckStage = document.getElementById('deck-stage');

function spawnScorePop(host, text, ok) {
  const pop = document.createElement('div');
  pop.className = 'score-pop num';
  pop.textContent = text;
  pop.style.color = ok ? 'var(--ok)' : 'var(--bad)';
  host.appendChild(pop);
  setTimeout(() => pop.remove(), 920);
}

function renderDeck() {
  const q = SPRINT_DECK[deckIdx];
  card3d.classList.remove('is-flipped');

  const subjEl = document.getElementById('q-subj');
  subjEl.textContent = q.tag;
  subjEl.className = `subj-pill subj-pill--${q.subjClass}`;
  document.getElementById('q-stem').textContent = q.stem;

  document.getElementById('deck-prog').innerHTML = SPRINT_DECK.map((_, i) => {
    const cls = i === deckIdx ? 'is-active' : results[i] === true ? 'is-done' : results[i] === false ? 'is-wrong' : '';
    return `<span class="prog-seg ${cls}"></span>`;
  }).join('');

  const optsEl = document.getElementById('q-opts');
  optsEl.innerHTML = '';
  const keys = ['A', 'B', 'C', 'D'];
  q.opts.forEach((txt, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'opt-btn';
    btn.innerHTML = `<span class="opt-key">${keys[i]}</span><span>${txt}</span>`;
    btn.addEventListener('click', (ev) => answerDeck(i, ev));
    optsEl.appendChild(btn);
  });
}

function answerDeck(pick, ev) {
  if (card3d.classList.contains('is-flipped')) return;
  const q = SPRINT_DECK[deckIdx];
  const ok = pick === q.correct;
  results[deckIdx] = ok;

  document.querySelectorAll('#q-opts .opt-btn').forEach((b, i) => {
    b.disabled = true;
    if (i === q.correct) b.classList.add('is-correct');
    else if (i === pick) b.classList.add('is-wrong');
  });

  if (ok) {
    streak += 1;
    score += 4;
    const rect = ev?.currentTarget?.getBoundingClientRect?.() || deckStage.getBoundingClientRect();
    burstSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, '#34d399');
    spawnScorePop(deckStage, '+4', true);
    popHud(document.getElementById('hud-streak'));
    popHud(document.getElementById('hud-score'));
  } else {
    streak = 0;
    score -= 1;
    spawnScorePop(deckStage, '-1', false);
    card3d.classList.add('is-shake');
    setTimeout(() => card3d.classList.remove('is-shake'), 380);
    const ch = CHAPTERS.find((c) => c.id === q.chapterId);
    if (ch) {
      ch.priority = Math.min(99, ch.priority + 12);
      ch.issue = 'Just missed (-1)';
    }
    renderFocusLists();
  }

  updateHud();
  const badge = document.getElementById('verdict-badge');
  badge.textContent = ok ? 'Correct · +4 marks' : 'Missed · -1 mark';
  badge.className = `verdict-badge ${ok ? 'verdict-badge--ok' : 'verdict-badge--bad'}`;
  document.getElementById('back-topic').textContent = `${q.tag} · ${q.level}`;
  document.getElementById('back-steps').innerHTML = `<strong>2-Line Shortcut</strong>${q.shortcut}`;
  document.getElementById('back-bump').innerHTML = ok
    ? `<span>Mastery +12% in <strong>${q.tag.split('·')[1].trim()}</strong></span><span class="num">🔥 ${streak} streak</span>`
    : `<span>Bumped <strong>${q.tag.split('·')[1].trim()}</strong> to #1 in Focus Order</span><span>↑ Priority</span>`;

  document.getElementById('next-q-btn').textContent = deckIdx < SPRINT_DECK.length - 1 ? 'Next Question →' : 'Restart Sprint ↻';
  setTimeout(() => card3d.classList.add('is-flipped'), 240);
}

document.getElementById('next-q-btn').addEventListener('click', () => {
  deckIdx = (deckIdx + 1) % SPRINT_DECK.length;
  if (deckIdx === 0) results.fill(null);
  renderDeck();
  mountTrainSprintDeck();
});

window.addEventListener('keydown', (e) => {
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
  if (['1', '2', '3', '4'].includes(e.key) && !card3d.classList.contains('is-flipped')) {
    const btn = document.querySelectorAll('#q-opts .opt-btn')[Number(e.key) - 1];
    if (btn && !btn.disabled) btn.click();
  } else if (e.key === 'Enter' && card3d.classList.contains('is-flipped')) {
    document.getElementById('next-q-btn').click();
  }
});

// Train Tab Interactive Deck Mirror
function mountTrainSprintDeck() {
  const host = document.getElementById('train-sprint-box');
  if (!host) return;
  const q = SPRINT_DECK[deckIdx];
  host.innerHTML = `
    <div class="card-top">
      <span class="subj-pill subj-pill--${q.subjClass}">${q.tag}</span>
      <span class="tile-tag num">Card ${deckIdx + 1}/${SPRINT_DECK.length}</span>
    </div>
    <p class="q-stem">${q.stem}</p>
    <div class="q-opts" id="train-opts"></div>
    <div class="shortcut-box" id="train-feedback" hidden></div>`;

  const optHost = document.getElementById('train-opts');
  const keys = ['A', 'B', 'C', 'D'];
  q.opts.forEach((txt, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'opt-btn';
    b.innerHTML = `<span class="opt-key">${keys[i]}</span><span>${txt}</span>`;
    b.addEventListener('click', (ev) => {
      const ok = i === q.correct;
      results[deckIdx] = ok;
      optHost.querySelectorAll('button').forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.correct) btn.classList.add('is-correct');
        else if (idx === i) btn.classList.add('is-wrong');
      });
      if (ok) {
        streak += 1; score += 4;
        const r = b.getBoundingClientRect();
        burstSparks(r.left + r.width / 2, r.top + r.height / 2, '#34d399');
      } else {
        streak = 0; score -= 1;
        const ch = CHAPTERS.find((c) => c.id === q.chapterId);
        if (ch) { ch.priority = Math.min(99, ch.priority + 12); ch.issue = 'Just missed (-1)'; }
        renderFocusLists();
      }
      updateHud();
      const fb = document.getElementById('train-feedback');
      fb.hidden = false;
      fb.innerHTML = `<strong>${ok ? 'Correct (+4 marks)' : 'Missed (-1 mark)'}</strong>${q.shortcut}<div style="margin-top:12px"><button class="btn btn--primary btn--sm" type="button" id="train-next-btn">Next Card →</button></div>`;
      document.getElementById('train-next-btn').addEventListener('click', () => {
        deckIdx = (deckIdx + 1) % SPRINT_DECK.length;
        renderDeck();
        mountTrainSprintDeck();
      });
    });
    optHost.appendChild(b);
  });
}

// Train Sub-pills
document.querySelectorAll('[data-train]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.train;
    document.querySelectorAll('[data-train]').forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    ['sprint', 'chapters', 'selfcheck', 'weekly'].forEach((k) => {
      document.getElementById(`train-panel-${k}`).hidden = k !== mode;
    });
  });
});

// Chapters Grid
let chSubj = 'all';
let chQuery = '';
function renderChapters() {
  const grid = document.getElementById('chapter-grid');
  const filtered = CHAPTERS.filter((c) => (chSubj === 'all' || c.subject === chSubj) && (!chQuery || c.name.toLowerCase().includes(chQuery)));
  grid.innerHTML = filtered.map((c) => `
    <article class="ch-card">
      <div>
        <span class="subj-pill subj-pill--${SUBJ_CLASS[c.subject]}">${SUBJ_LABEL[c.subject]}</span>
        <h4>${c.name}</h4>
        <span class="tile-tag num">${c.qs} past Qs · ${c.yrs} yrs · ${c.share}</span>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center">
        <span class="tile-tag">${c.issue}</span>
        <button class="btn btn--sm" type="button" data-drill-ch="${c.id}">Drill 5 Qs</button>
      </div>
    </article>`).join('');

  grid.querySelectorAll('[data-drill-ch]').forEach((b) => {
    b.addEventListener('click', () => startExamSession(`Chapter Drill · ${CHAPTERS.find((x) => x.id === b.dataset.drillCh)?.name || 'JEE'}`, 5));
  });
}

document.querySelectorAll('[data-ch-subj]').forEach((b) => {
  b.addEventListener('click', () => {
    chSubj = b.dataset.chSubj;
    document.querySelectorAll('[data-ch-subj]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    renderChapters();
  });
});
document.getElementById('ch-search').addEventListener('input', (e) => {
  chQuery = e.target.value.trim().toLowerCase();
  renderChapters();
});

// Self-check builder
let selfLen = 15;
document.querySelectorAll('#check-lengths [data-len]').forEach((b) => {
  b.addEventListener('click', () => {
    selfLen = Number(b.dataset.len);
    document.querySelectorAll('#check-lengths [data-len]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  });
});

document.getElementById('check-chips').innerHTML = CHAPTERS.slice(0, 10).map((c) =>
  `<button type="button" class="ch-chip" aria-pressed="false" data-chip="${c.id}">${c.name}</button>`).join('');
document.querySelectorAll('#check-chips .ch-chip').forEach((c) => {
  c.addEventListener('click', () => c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true')));
});

document.getElementById('launch-selfcheck').addEventListener('click', () => startExamSession(`Self-Check (${selfLen} Qs)`, 5));
document.getElementById('launch-weekly').addEventListener('click', () => startExamSession('Weekly Challenge · Week 50', 5));

// Focus Lists & Mastery Rings
function focusRowsHtml(list) {
  return list.map((ch, idx) => `
    <div class="fbar-row ${idx === 0 ? 'is-top' : ''}">
      <span class="fbar-rank">#${idx + 1}</span>
      <div>
        <div class="fbar-title">${ch.name}</div>
        <div class="fbar-sub">${SUBJ_LABEL[ch.subject]} · ${ch.issue} · ${ch.yrs} yrs</div>
        <div class="fbar-track"><div class="fbar-fill" style="width:${ch.priority}%; background:${idx === 0 ? 'var(--accent)' : SUBJ_COLOR[ch.subject]}"></div></div>
      </div>
      <button class="btn btn--sm" type="button" data-focus-drill="${ch.id}">Drill</button>
    </div>`).join('');
}

function renderFocusLists() {
  const sorted = [...CHAPTERS].sort((a, b) => b.priority - a.priority);
  const bento = document.getElementById('bento-focus');
  const full = document.getElementById('focus-full-list');
  if (bento) bento.innerHTML = focusRowsHtml(sorted.slice(0, 3));
  if (full) full.innerHTML = focusRowsHtml(sorted.slice(0, 6));
  document.querySelectorAll('[data-focus-drill]').forEach((b) => {
    b.addEventListener('click', () => startExamSession(`Focus Drill · ${CHAPTERS.find((c) => c.id === b.dataset.focusDrill)?.name || ''}`, 5));
  });
}

function renderRingsInto(elId) {
  const host = document.getElementById(elId);
  if (!host) return;
  const rings = [
    { name: 'Single MCQ', lvl: 'L3 Secure', pct: 76, color: '#38bdf8' },
    { name: 'Multi MCQ', lvl: 'L2 → L3', pct: 58, color: '#ff7a18' },
    { name: 'Numerical', lvl: 'L2 Secure', pct: 64, color: '#34d399' },
    { name: 'Matching', lvl: 'L2 → L3', pct: 48, color: '#fb7185' },
  ];
  const r = 21;
  const c = 2 * Math.PI * r;
  host.innerHTML = rings.map((item) => `
    <div class="ring-box">
      <svg class="ring-svg" viewBox="0 0 54 54" aria-hidden="true">
        <circle class="ring-bg" cx="27" cy="27" r="${r}"/>
        <circle class="ring-fg" cx="27" cy="27" r="${r}" stroke="${item.color}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c * (1 - item.pct / 100)).toFixed(1)}"/>
      </svg>
      <div class="ring-meta"><strong>${item.name}</strong><span class="num">${item.lvl} · ${item.pct}%</span></div>
    </div>`).join('');
}

// 3D Interactive Syllabus Globe
const globeCanvas = document.getElementById('atlas-globe');
const gCtx = globeCanvas.getContext('2d');
const globeBox = document.getElementById('globe-box');

const NODES = CHAPTERS.map((ch, i) => {
  const n = CHAPTERS.length;
  const phi = Math.acos(1 - (2 * (i + 0.5)) / n);
  const theta = Math.PI * (1 + Math.sqrt(5)) * i;
  return { ...ch, x: Math.sin(phi) * Math.cos(theta), y: Math.cos(phi), z: Math.sin(phi) * Math.sin(theta), screenX: 0, screenY: 0, screenR: 0, depth: 0 };
});

let rotY = 0.4, rotX = -0.22, velY = 0.0038, velX = 0, dragging = false, lastX = 0, lastY = 0;
let globeFilter = 'all', selectedNode = NODES[0], hoveredNode = null;

function resizeGlobe() {
  const rect = globeBox.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  globeCanvas.width = rect.width * dpr;
  globeCanvas.height = rect.height * dpr;
  gCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
window.addEventListener('resize', resizeGlobe);

function project(x, y, z, w, h, radius) {
  const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
  const x1 = x * cosY - z * sinY;
  const z1 = z * cosY + x * sinY;
  const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
  const y2 = y * cosX - z1 * sinX;
  const z2 = z1 * cosX + y * sinX;
  const fov = 4.2;
  const scale = fov / (fov - z2);
  return { sx: w / 2 + x1 * radius * scale, sy: h / 2 + y2 * radius * scale, z: z2, scale };
}

function drawGlobe() {
  const w = globeBox.clientWidth;
  const h = globeBox.clientHeight;
  if (w > 0 && h > 0) {
    const radius = Math.min(w, h) * 0.36;
    if (!dragging) {
      rotY += velY; rotX += velX;
      velY += (0.0032 - velY) * 0.03; velX *= 0.94;
      rotX = Math.max(-0.95, Math.min(0.95, rotX));
    }
    gCtx.clearRect(0, 0, w, h);
    gCtx.lineWidth = 1;
    gCtx.strokeStyle = 'rgba(235, 241, 255, 0.075)';
    for (let lat = -60; lat <= 60; lat += 30) {
      const rad = (lat * Math.PI) / 180, y = Math.sin(rad), r = Math.cos(rad);
      gCtx.beginPath();
      for (let a = 0; a <= 64; a++) {
        const t = (a / 64) * Math.PI * 2;
        const p = project(Math.cos(t) * r, y, Math.sin(t) * r, w, h, radius);
        if (a === 0) gCtx.moveTo(p.sx, p.sy); else gCtx.lineTo(p.sx, p.sy);
      }
      gCtx.stroke();
    }
    for (let lon = 0; lon < 180; lon += 45) {
      const a0 = (lon * Math.PI) / 180;
      gCtx.beginPath();
      for (let a = 0; a <= 64; a++) {
        const t = (a / 64) * Math.PI * 2;
        const p = project(Math.cos(t) * Math.cos(a0), Math.sin(t), Math.cos(t) * Math.sin(a0), w, h, radius);
        if (a === 0) gCtx.moveTo(p.sx, p.sy); else gCtx.lineTo(p.sx, p.sy);
      }
      gCtx.stroke();
    }

    const projected = NODES.map((n) => {
      const p = project(n.x, n.y, n.z, w, h, radius);
      n.screenX = p.sx; n.screenY = p.sy; n.depth = p.z;
      n.screenR = (5 + (n.qs / 49) * 11) * p.scale;
      return n;
    }).sort((a, b) => a.depth - b.depth);

    for (let i = 0; i < projected.length; i++) {
      const a = projected[i];
      if (globeFilter !== 'all' && a.subject !== globeFilter) continue;
      for (let j = i + 1; j < projected.length; j++) {
        const b = projected[j];
        if (b.subject !== a.subject) continue;
        if (Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) < 1.12) {
          gCtx.strokeStyle = SUBJ_COLOR[a.subject];
          gCtx.globalAlpha = Math.max(0.04, ((a.depth + b.depth + 2) / 4) * 0.22);
          gCtx.beginPath();
          gCtx.moveTo(a.screenX, a.screenY);
          gCtx.lineTo(b.screenX, b.screenY);
          gCtx.stroke();
        }
      }
    }
    gCtx.globalAlpha = 1;

    for (const n of projected) {
      const active = globeFilter === 'all' || n.subject === globeFilter;
      const isSel = n.id === selectedNode.id;
      const isHov = hoveredNode && n.id === hoveredNode.id;
      const depthAlpha = active ? 0.3 + ((n.depth + 1) / 2) * 0.7 : 0.1;
      const col = SUBJ_COLOR[n.subject];
      if (active && (n.depth > -0.1 || isSel || isHov)) {
        const glow = gCtx.createRadialGradient(n.screenX, n.screenY, 1, n.screenX, n.screenY, n.screenR * (isSel ? 3.2 : 2.1));
        glow.addColorStop(0, col); glow.addColorStop(1, 'transparent');
        gCtx.globalAlpha = isSel ? 0.45 : depthAlpha * 0.28;
        gCtx.fillStyle = glow;
        gCtx.beginPath(); gCtx.arc(n.screenX, n.screenY, n.screenR * (isSel ? 3.2 : 2.1), 0, Math.PI * 2); gCtx.fill();
      }
      gCtx.globalAlpha = depthAlpha;
      gCtx.fillStyle = isSel ? '#ffffff' : col;
      gCtx.beginPath(); gCtx.arc(n.screenX, n.screenY, isSel ? n.screenR * 1.18 : n.screenR, 0, Math.PI * 2); gCtx.fill();
      if (isSel || isHov) {
        gCtx.strokeStyle = '#ff7a18'; gCtx.lineWidth = 2;
        gCtx.beginPath(); gCtx.arc(n.screenX, n.screenY, n.screenR * 1.65, 0, Math.PI * 2); gCtx.stroke();
      }
      if (active && (n.depth > 0.22 || isSel || isHov)) {
        gCtx.globalAlpha = isSel || isHov ? 1 : Math.min(0.92, n.depth * 1.1);
        gCtx.font = isSel ? '600 12.5px "Plus Jakarta Sans", sans-serif' : '500 11.5px "Plus Jakarta Sans", sans-serif';
        gCtx.fillStyle = '#f4f6fb';
        gCtx.fillText(n.name, n.screenX + n.screenR + 8, n.screenY + 4);
      }
    }
    gCtx.globalAlpha = 1;
  }
  requestAnimationFrame(drawGlobe);
}

function hitNode(clientX, clientY) {
  const rect = globeCanvas.getBoundingClientRect();
  const mx = clientX - rect.left, my = clientY - rect.top;
  let best = null, bestDist = 26;
  for (const n of NODES) {
    if (globeFilter !== 'all' && n.subject !== globeFilter) continue;
    const d = Math.hypot(mx - n.screenX, my - n.screenY);
    if (d < Math.max(bestDist, n.screenR + 10)) { best = n; bestDist = d; }
  }
  return best;
}

globeBox.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; lastY = e.clientY; globeBox.setPointerCapture(e.pointerId); });
globeBox.addEventListener('pointermove', (e) => {
  if (dragging) {
    const dx = e.clientX - lastX, dy = e.clientY - lastY;
    rotY += dx * 0.008; rotX += dy * 0.008; velY = dx * 0.0018; velX = dy * 0.0018;
    lastX = e.clientX; lastY = e.clientY;
  } else {
    hoveredNode = hitNode(e.clientX, e.clientY);
    globeBox.style.cursor = hoveredNode ? 'pointer' : 'grab';
  }
});
globeBox.addEventListener('pointerup', (e) => {
  const wasClick = Math.abs(e.clientX - lastX) < 4 && Math.abs(e.clientY - lastY) < 4;
  dragging = false;
  if (wasClick) {
    const hit = hitNode(e.clientX, e.clientY);
    if (hit) { selectedNode = hit; renderInspector(hit); burstSparks(e.clientX, e.clientY, SUBJ_COLOR[hit.subject]); }
  }
});

function renderInspector(ch) {
  const subj = document.getElementById('insp-subj');
  subj.textContent = SUBJ_LABEL[ch.subject];
  subj.className = `subj-pill subj-pill--${SUBJ_CLASS[ch.subject]}`;
  document.getElementById('insp-name').textContent = ch.name;
  document.getElementById('insp-fmt').textContent = `Dominant: ${ch.fmt}`;
  document.getElementById('insp-qs').textContent = String(ch.qs);
  document.getElementById('insp-yrs').textContent = ch.yrs;
  document.getElementById('insp-share').textContent = ch.share;
  const maxV = Math.max(...ch.byYear, 1), col = SUBJ_COLOR[ch.subject];
  const years = ['17', '18', '19', '20', '21', '22', '23', '24', '25', '26'];
  document.getElementById('insp-bars').innerHTML = ch.byYear.map((v, i) => `
    <div class="pbar-col">
      <span class="pbar-val">${v}</span>
      <div class="pbar-fill" style="height:${Math.max(8, Math.round((v / maxV) * 100))}%; background:${col}; opacity:${v === 0 ? 0.16 : 0.92}"></div>
      <span class="pbar-yr">${years[i]}</span>
    </div>`).join('');
}

function renderAtlasTable() {
  const rows = CHAPTERS.filter((c) => globeFilter === 'all' || c.subject === globeFilter);
  const tbody = document.getElementById('atlas-pattern-tbody');
  tbody.innerHTML = rows.map((c) => `
    <tr>
      <td><strong>${c.name}</strong><div class="tile-tag">${SUBJ_LABEL[c.subject]} · ${c.fmt}</div></td>
      ${c.byYear.map((v) => `<td class="num"><span class="heat-cell" data-v="${v >= 5 ? 3 : v >= 3 ? 2 : v >= 1 ? 1 : 0}">${v}</span></td>`).join('')}
      <td class="num"><strong>${c.qs}</strong></td>
      <td><button class="btn btn--sm" type="button" data-atlas-drill="${c.id}">Drill 5 Qs</button></td>
    </tr>`).join('');
  tbody.querySelectorAll('[data-atlas-drill]').forEach((b) => {
    b.addEventListener('click', () => startExamSession(`Pattern Drill · ${CHAPTERS.find((x) => x.id === b.dataset.atlasDrill)?.name || ''}`, 5));
  });
}

document.querySelectorAll('[data-globe]').forEach((btn) => {
  btn.addEventListener('click', () => {
    globeFilter = btn.dataset.globe;
    document.querySelectorAll('[data-globe]').forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    const first = globeFilter === 'all' ? NODES[0] : NODES.find((n) => n.subject === globeFilter);
    if (first) { selectedNode = first; renderInspector(first); }
    renderAtlasTable();
  });
});

document.getElementById('insp-drill').addEventListener('click', () => {
  startExamSession(`Chapter Drill · ${selectedNode.name}`, 5);
});

document.getElementById('export-csv').addEventListener('click', () => {
  const header = 'Chapter,Subject,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,Total,Share\n';
  const body = CHAPTERS.map((c) => `"${c.name}",${c.subject},${c.byYear.join(',')},${c.qs},${c.share}`).join('\n');
  const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'jee-atlas-2017-2026.csv';
  a.click();
});

// Full-Screen Exam Engine + Results
let examTitle = 'JEE Advanced Mini Mock';
let examQIdx = 0;
let examAnswers = [];
let examFlags = [];
let examSecs = 3598;
let examTick = null;

document.querySelectorAll('[data-start-exam]').forEach((b) => {
  b.addEventListener('click', () => startExamSession(b.dataset.startExam, 5));
});

function startExamSession(title, count) {
  examTitle = title;
  examQIdx = 0;
  examAnswers = new Array(count).fill(null);
  examFlags = new Array(count).fill(false);
  examSecs = 3598;
  if (examTick) clearInterval(examTick);
  examTick = setInterval(() => {
    examSecs = Math.max(0, examSecs - 1);
    const m = String(Math.floor(examSecs / 60)).padStart(2, '0');
    const s = String(examSecs % 60).padStart(2, '0');
    document.getElementById('exam-timer').textContent = `${m}:${s}`;
  }, 1000);
  location.hash = '#exam';
  renderExamQuestion();
}

function renderExamQuestion() {
  const q = SPRINT_DECK[examQIdx % SPRINT_DECK.length];
  document.getElementById('exam-title').textContent = examTitle;
  document.getElementById('exam-q-pos').textContent = `Q${examQIdx + 1} of ${examAnswers.length}`;
  const subjEl = document.getElementById('exam-subj');
  subjEl.textContent = q.tag;
  subjEl.className = `subj-pill subj-pill--${q.subjClass}`;
  document.getElementById('exam-stem').textContent = q.stem;

  const optsEl = document.getElementById('exam-opts');
  optsEl.innerHTML = '';
  const keys = ['A', 'B', 'C', 'D'];
  q.opts.forEach((txt, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `opt-btn ${examAnswers[examQIdx] === i ? 'is-correct' : ''}`;
    b.innerHTML = `<span class="opt-key">${keys[i]}</span><span>${txt}</span>`;
    b.addEventListener('click', () => {
      examAnswers[examQIdx] = i;
      renderExamQuestion();
    });
    optsEl.appendChild(b);
  });

  const pal = document.getElementById('exam-palette');
  pal.innerHTML = '';
  examAnswers.forEach((ans, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `cbt-num ${examFlags[i] ? 'is-rev' : ans !== null ? 'is-ans' : ''} ${i === examQIdx ? 'is-cur' : ''}`;
    b.textContent = String(i + 1);
    b.addEventListener('click', () => { examQIdx = i; renderExamQuestion(); });
    pal.appendChild(b);
  });
}

document.getElementById('exam-clear').addEventListener('click', () => { examAnswers[examQIdx] = null; renderExamQuestion(); });
document.getElementById('exam-flag').addEventListener('click', () => { examFlags[examQIdx] = !examFlags[examQIdx]; renderExamQuestion(); });
document.getElementById('exam-next').addEventListener('click', () => {
  examQIdx = (examQIdx + 1) % examAnswers.length;
  renderExamQuestion();
});

document.getElementById('exam-submit').addEventListener('click', () => {
  if (examTick) clearInterval(examTick);
  let total = 0, right = 0, wrong = 0, skipped = 0;
  const rowsHtml = examAnswers.map((pick, i) => {
    const q = SPRINT_DECK[i % SPRINT_DECK.length];
    if (pick === null) {
      skipped += 1;
      return `<div class="res-row"><strong>Q${i + 1} · ${q.tag} — Skipped (0)</strong><span>${q.shortcut}</span></div>`;
    }
    if (pick === q.correct) {
      right += 1; total += 4;
      return `<div class="res-row is-ok"><strong>Q${i + 1} · ${q.tag} — Correct (+4)</strong><span>${q.shortcut}</span></div>`;
    }
    wrong += 1; total -= 1;
    const ch = CHAPTERS.find((c) => c.id === q.chapterId);
    if (ch) { ch.priority = Math.min(99, ch.priority + 10); ch.issue = 'Missed in exam'; }
    return `<div class="res-row is-bad"><strong>Q${i + 1} · ${q.tag} — Wrong (-1)</strong><span>${q.shortcut}</span></div>`;
  }).join('');

  score += total;
  updateHud();
  renderFocusLists();

  document.getElementById('res-title').textContent = `${examTitle} · Results`;
  document.getElementById('res-kpis').innerHTML = `
    <div class="kpi-tile"><strong class="num">${total} / ${examAnswers.length * 4}</strong><span>Score</span></div>
    <div class="kpi-tile"><strong class="num" style="color:var(--ok)">${right}</strong><span>Correct (+4)</span></div>
    <div class="kpi-tile"><strong class="num" style="color:var(--bad)">${wrong}</strong><span>Wrong (-1)</span></div>
    <div class="kpi-tile"><strong class="num">${skipped}</strong><span>Skipped (0)</span></div>`;
  document.getElementById('res-list').innerHTML = rowsHtml;
  location.hash = '#results';
  burstSparks(window.innerWidth / 2, 180, '#34d399');
});

// 3D Tilt Cards
document.querySelectorAll('.tilt-card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    card.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 6).toFixed(2)}deg) rotateY(${((px - 0.5) * 6).toFixed(2)}deg)`;
    card.style.setProperty('--tx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--ty', `${(py * 100).toFixed(1)}%`);
  });
  card.addEventListener('pointerleave', () => { card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)'; });
});

// Billing switcher
document.querySelectorAll('[data-bill]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-bill]').forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    const monthly = btn.dataset.bill === 'monthly';
    document.getElementById('p-prac-val').textContent = monthly ? '₹99' : '₹599';
    document.getElementById('p-prac-sub').textContent = monthly ? 'Per month, cancel anytime' : 'Until JEE 2027';
  });
});

// Boot
renderDeck();
mountTrainSprintDeck();
renderChapters();
renderFocusLists();
renderRingsInto('bento-rings');
renderRingsInto('focus-rings');
renderInspector(selectedNode);
renderAtlasTable();
updateHud();
routeTo(location.hash || '#landing');
requestAnimationFrame(drawGlobe);
