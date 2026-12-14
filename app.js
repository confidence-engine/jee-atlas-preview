// JEE Atlas — Dark 3D Obsidian (Landing 3D Atlas, Live Feedback Engine, Dynamic Mocks & 90% Cutoff Odds)

const CHAPTERS = [
  { id: 'limits', name: 'Limits, Continuity & Diff.', short: 'Limits & Diff.', subject: 'mathematics', qs: 49, yrs: '10/10', share: '13.9%', prob: 96, marks: '~14.5m', priority: 94, issue: 'concept', byYear: [5, 4, 5, 6, 5, 5, 5, 4, 6, 4] },
  { id: 'optics', name: 'Optics', short: 'Optics', subject: 'physics', qs: 39, yrs: '10/10', share: '11.1%', prob: 93, marks: '~12.0m', priority: 90, issue: 'concept', byYear: [4, 3, 4, 4, 3, 4, 3, 6, 3, 5] },
  { id: 'coord', name: 'Coordinate Geometry', short: 'Coordinate', subject: 'mathematics', qs: 46, yrs: '10/10', share: '13.1%', prob: 95, marks: '~13.8m', priority: 87, issue: 'speed', byYear: [5, 5, 5, 4, 6, 4, 5, 4, 3, 5] },
  { id: 'electro', name: 'Electrostatics', short: 'Electrostatics', subject: 'physics', qs: 35, yrs: '10/10', share: '9.9%', prob: 91, marks: '~10.5m', priority: 84, issue: 'confidence', byYear: [3, 4, 3, 4, 3, 4, 2, 5, 4, 3] },
  { id: 'organic-o', name: 'Organic Compounds (O)', short: 'Organic (O)', subject: 'chemistry', qs: 45, yrs: '10/10', share: '12.8%', prob: 94, marks: '~12.8m', priority: 79, issue: 'confidence', byYear: [4, 4, 4, 4, 4, 4, 4, 8, 4, 5] },
  { id: 'rotation', name: 'Rotational Motion', short: 'Rotation', subject: 'physics', qs: 31, yrs: '10/10', share: '8.8%', prob: 92, marks: '~9.6m', priority: 76, issue: 'concept', byYear: [4, 3, 3, 3, 3, 4, 3, 2, 1, 5] },
  { id: 'pblock', name: 'p-Block Elements', short: 'p-Block', subject: 'chemistry', qs: 39, yrs: '10/10', share: '11.1%', prob: 92, marks: '~11.0m', priority: 71, issue: 'strong', byYear: [5, 4, 5, 4, 4, 4, 4, 3, 3, 3] },
  { id: 'integral', name: 'Integral Calculus', short: 'Integrals', subject: 'mathematics', qs: 35, yrs: '10/10', share: '9.9%', prob: 90, marks: '~10.2m', priority: 68, issue: 'speed', byYear: [4, 3, 4, 4, 3, 4, 4, 4, 2, 3] },
  { id: 'prob', name: 'Statistics & Probability', short: 'Probability', subject: 'mathematics', qs: 33, yrs: '10/10', share: '9.4%', prob: 89, marks: '~9.4m', priority: 62, issue: 'concept', byYear: [3, 4, 3, 3, 4, 4, 3, 3, 3, 3] },
  { id: 'bonding', name: 'Chemical Bonding', short: 'Bonding', subject: 'chemistry', qs: 26, yrs: '10/10', share: '7.4%', prob: 89, marks: '~7.8m', priority: 59, issue: 'strong', byYear: [2, 3, 3, 2, 3, 2, 1, 4, 3, 3] },
  { id: 'thermo', name: 'Thermodynamics', short: 'Thermo', subject: 'physics', qs: 32, yrs: '10/10', share: '9.1%', prob: 88, marks: '~9.1m', priority: 73, issue: 'concept', byYear: [3, 3, 3, 4, 3, 3, 3, 2, 4, 4] },
  { id: 'matrices', name: 'Matrices & Determinants', short: 'Matrices', subject: 'mathematics', qs: 29, yrs: '10/10', share: '8.2%', prob: 87, marks: '~8.5m', priority: 66, issue: 'speed', byYear: [3, 3, 3, 3, 3, 3, 3, 3, 2, 3] },
  { id: 'fluids', name: 'Solids & Liquids', short: 'Fluids', subject: 'physics', qs: 30, yrs: '9/10', share: '8.5%', prob: 84, marks: '~8.0m', priority: 64, issue: 'confidence', byYear: [4, 3, 3, 4, 4, 3, 4, 3, 0, 2] },
  { id: 'trig', name: 'Trigonometry', short: 'Trig', subject: 'mathematics', qs: 32, yrs: '10/10', share: '9.1%', prob: 86, marks: '~8.8m', priority: 58, issue: 'speed', byYear: [3, 3, 4, 3, 3, 4, 3, 2, 3, 4] },
  { id: 'atoms', name: 'Atoms & Nuclei', short: 'Atoms', subject: 'physics', qs: 26, yrs: '10/10', share: '7.4%', prob: 82, marks: '~7.2m', priority: 55, issue: 'strong', byYear: [3, 3, 2, 3, 3, 2, 3, 2, 3, 2] },
  { id: 'emi', name: 'EMI & AC Circuits', short: 'EMI & AC', subject: 'physics', qs: 26, yrs: '10/10', share: '7.4%', prob: 83, marks: '~7.4m', priority: 61, issue: 'concept', byYear: [3, 2, 3, 3, 3, 2, 3, 2, 3, 2] },
  { id: 'coord-chem', name: 'Coordination Compounds', short: 'Coord. Chem', subject: 'chemistry', qs: 25, yrs: '10/10', share: '7.1%', prob: 88, marks: '~7.5m', priority: 63, issue: 'confidence', byYear: [2, 2, 3, 2, 3, 2, 2, 5, 2, 2] },
  { id: 'electrochem', name: 'Redox & Electrochem', short: 'Electrochem', subject: 'chemistry', qs: 24, yrs: '10/10', share: '6.8%', prob: 85, marks: '~6.9m', priority: 65, issue: 'speed', byYear: [2, 3, 3, 3, 2, 3, 2, 2, 3, 1] },
];

const QUESTION_BANK = [
  {
    id: 'q-rot-1', chapterId: 'rotation', subject: 'physics', subjClass: 'phys', tag: 'Physics · Rotational Motion',
    pattern: 'Rolling without slipping', format: 'Single MCQ', level: 2, prob: 92,
    stem: 'A solid sphere rolls without slipping down a 30° incline (g = 9.8 m/s²). Acceleration of its centre of mass:',
    opts: ['3.50 m/s²', '4.90 m/s²', '2.45 m/s²', '6.86 m/s²'], correct: 0,
    shortcut: 'a = g sin θ / (1 + 2/5) = 4.9 / 1.4 = 3.50 m/s².',
  },
  {
    id: 'q-lim-1', chapterId: 'limits', subject: 'mathematics', subjClass: 'math', tag: 'Maths · Limits & Continuity',
    pattern: 'Small-angle limits', format: 'Numerical', level: 1, prob: 96,
    stem: 'Evaluate lim (x → 0) of (1 − cos 4x) / x².',
    opts: ['4', '8', '2', '16'], correct: 1,
    shortcut: '1 − cos(ax) ≈ a²x² / 2 near 0 → 16 / 2 = 8.',
  },
  {
    id: 'q-opt-1', chapterId: 'optics', subject: 'physics', subjClass: 'phys', tag: 'Physics · Optics',
    pattern: 'Lens immersion & refraction', format: 'One or more', level: 3, prob: 93,
    stem: 'A thin convex lens (f = 20 cm, μ = 1.5) is placed in liquid of refractive index 1.5. New focal length:',
    opts: ['20 cm', '40 cm', 'Zero', 'Infinity'], correct: 3,
    shortcut: '1/f ∝ (μ_lens / μ_liq − 1) = 0 → f = Infinity.',
  },
  {
    id: 'q-org-1', chapterId: 'organic-o', subject: 'chemistry', subjClass: 'chem', tag: 'Chemistry · Organic (O)',
    pattern: 'Iodoform & Tollens tests', format: 'Single MCQ', level: 2, prob: 94,
    stem: 'Which carbonyl compound gives yellow ppt with I₂/NaOH and also reduces Tollens’ reagent?',
    opts: ['Propanone', 'Benzaldehyde', 'Ethanal', 'Pentan-3-one'], correct: 2,
    shortcut: 'Iodoform needs CH₃−CO− and Tollens needs −CHO → Ethanal.',
  },
  {
    id: 'q-mat-1', chapterId: 'matrices', subject: 'mathematics', subjClass: 'math', tag: 'Maths · Matrices',
    pattern: 'Adjoint determinants', format: 'One or more', level: 3, prob: 87,
    stem: 'If A is a 3×3 matrix with det(A) = 4, what is det(adj(A))?',
    opts: ['16', '4', '64', '12'], correct: 0,
    shortcut: 'det(adj A) = (det A)^(n − 1) = 4² = 16.',
  },
  {
    id: 'q-el-1', chapterId: 'electro', subject: 'physics', subjClass: 'phys', tag: 'Physics · Electrostatics',
    pattern: 'Dipole torque & Gauss flux', format: 'One or more', level: 3, prob: 91,
    stem: 'Work to rotate dipole p from stable (0°) to unstable (180°) equilibrium in uniform field E:',
    opts: ['pE', '2pE', 'Zero', '-pE'], correct: 1,
    shortcut: 'W = (−pE cos 180°) − (−pE cos 0°) = 2pE.',
  },
  {
    id: 'q-bnd-1', chapterId: 'bonding', subject: 'chemistry', subjClass: 'chem', tag: 'Chemistry · Bonding',
    pattern: 'MO bond order', format: 'Matching', level: 2, prob: 89,
    stem: 'Which species is paramagnetic and has bond order 2.5 by Molecular Orbital Theory?',
    opts: ['N₂', 'O₂²⁻', 'NO', 'CO'], correct: 2,
    shortcut: 'NO has 15 e⁻ (unpaired → paramagnetic), bond order (10 − 5)/2 = 2.5.',
  },
  {
    id: 'q-pb-1', chapterId: 'pblock', subject: 'chemistry', subjClass: 'chem', tag: 'Chemistry · p-Block',
    pattern: 'Oxyacid basicity', format: 'Numerical', level: 3, prob: 92,
    stem: 'Number of P−H bonds present in hypophosphorous acid (H₃PO₂):',
    opts: ['0', '1', '2', '3'], correct: 2,
    shortcut: 'H₃PO₂ has one P=O, one P−OH, and two P−H bonds.',
  },
  {
    id: 'q-coord-1', chapterId: 'coord', subject: 'mathematics', subjClass: 'math', tag: 'Maths · Coordinate',
    pattern: 'Conic tangents', format: 'One or more', level: 4, prob: 95,
    stem: 'Tangent to y² = 12x is perpendicular to x + 2y = 5. Point of contact:',
    opts: ['(3/4, 3)', '(3, -6)', '(12, 12)', '(3, 6)'], correct: 0,
    shortcut: 'a = 3, m = 2 → (a/m², 2a/m) = (3/4, 3).',
  },
  {
    id: 'q-thm-1', chapterId: 'thermo', subject: 'physics', subjClass: 'phys', tag: 'Physics · Thermodynamics',
    pattern: 'Isothermal PV work', format: 'Matching', level: 4, prob: 88,
    stem: '2 mol ideal gas expands isothermally & reversibly at 300 K from 2 L to 20 L. Work magnitude (R = 8.314):',
    opts: ['5.74 kJ', '22.98 kJ', '11.49 kJ', '8.31 kJ'], correct: 2,
    shortcut: '|W| = nRT ln(V₂/V₁) = 2 × 8.314 × 300 × 2.303 = 11.49 kJ.',
  },
  {
    id: 'q-int-1', chapterId: 'integral', subject: 'mathematics', subjClass: 'math', tag: 'Maths · Integrals',
    pattern: 'King’s property integrals', format: 'Single MCQ', level: 5, prob: 90,
    stem: 'Evaluate ∫₀^(π/2) [sin x / (sin x + cos x)] dx.',
    opts: ['π/2', 'π/4', 'π', '1'], correct: 1,
    shortcut: 'King’s property: 2I = π/2 → I = π/4.',
  },
  {
    id: 'q-prob-1', chapterId: 'prob', subject: 'mathematics', subjClass: 'math', tag: 'Maths · Probability',
    pattern: 'Dice & conditional sums', format: 'Numerical', level: 2, prob: 89,
    stem: 'Two fair dice are thrown. Probability of getting sum > 9:',
    opts: ['1/6', '1/12', '5/36', '1/9'], correct: 0,
    shortcut: 'Sums > 9: 6 outcomes out of 36 = 1/6.',
  },
];

const PATTERNS = [
  { id: 'pat-flux', chapterId: 'electro', subject: 'physics', name: 'Dipole & Gauss flux', yrs: '10/10 yrs', status: 'practise' },
  { id: 'pat-lens', chapterId: 'optics', subject: 'physics', name: 'Lens immersion', yrs: '10/10 yrs', status: 'cracked' },
  { id: 'pat-iodo', chapterId: 'organic-o', subject: 'chemistry', name: 'Iodoform & Tollens', yrs: '9/10 yrs', status: 'cracked' },
  { id: 'pat-king', chapterId: 'integral', subject: 'mathematics', name: 'King’s property integrals', yrs: '10/10 yrs', status: 'practise' },
];

const formatLevels = { 'Single MCQ': 3, 'One or more': 2, 'Numerical': 3, 'Matching': 2 };
const SPRINT_DECK = QUESTION_BANK.slice(0, 5);
const SUBJ_COLOR = { physics: '#38bdf8', chemistry: '#fb7185', mathematics: '#34d399' };
const SUBJ_CLASS = { physics: 'phys', chemistry: 'chem', mathematics: 'math' };
const SUBJ_LABEL = { physics: 'Physics', chemistry: 'Chemistry', mathematics: 'Maths' };

function diagnosisMeta(issue) {
  if (issue === 'concept') return { label: 'Concept gap', cls: 'diag-concept', action: 'Redo worked steps & retry' };
  if (issue === 'speed') return { label: 'Speed gap', cls: 'diag-speed', action: 'Timed 10-min speed blitz' };
  if (issue === 'confidence') return { label: 'Confidence gap', cls: 'diag-confidence', action: 'Untimed 5-Q warm-up first' };
  return { label: 'Strong', cls: 'diag-strong', action: 'Keep fresh in weekly mix' };
}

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
  for (let i = 0; i < 30; i++) {
    const angle = (Math.PI * 2 * i) / 30 + (Math.random() - 0.5) * 0.4;
    const speed = 2.6 + Math.random() * 6.0;
    sparks.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed - 2.2, size: 2.5 + Math.random() * 3.5, alpha: 1, color: palette[i % palette.length] });
  }
  if (sparks.length <= 32) requestAnimationFrame(tickSparks);
}

function tickSparks() {
  fxCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    s.x += s.vx; s.y += s.vy; s.vy += 0.22; s.alpha -= 0.026;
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

// App Live State
let deckIdx = 0;
let streak = 0;
let baseOdds = 68;
let pacePerWeek = 4;
let starterExam = 'adv';
let deckResults = new Array(SPRINT_DECK.length).fill(null);

function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

function popHud(el) {
  if (!el) return;
  el.classList.remove('is-pop');
  void el.offsetWidth;
  el.classList.add('is-pop');
  setTimeout(() => el.classList.remove('is-pop'), 260);
}

function renderFeedbackQueues() {
  const sorted = [...CHAPTERS].sort((a, b) => b.priority - a.priority);
  const renderRows = (rows) => rows.map((c, idx) => {
    const meta = diagnosisMeta(c.issue);
    return `
      <div class="fb-row ${idx === 0 ? 'is-top' : ''}">
        <span class="fb-rank">#${idx + 1}</span>
        <div>
          <div class="fb-title-line">
            <span>${c.short}</span>
            <span class="diag-pill ${meta.cls}">${meta.label}</span>
          </div>
          <div class="fb-action">${meta.action} · <span class="fb-meta num">${c.marks}/paper · ${c.prob}% prob.</span></div>
        </div>
        <button class="btn btn--sm" type="button" data-fb-fix="${c.id}">Fix Now</button>
      </div>`;
  }).join('');

  const landHost = document.getElementById('landing-feedback-queue');
  const oddsHost = document.getElementById('odds-feedback-queue');
  if (landHost) landHost.innerHTML = renderRows(sorted.slice(0, 4));
  if (oddsHost) oddsHost.innerHTML = renderRows(sorted.slice(0, 6));

  document.querySelectorAll('[data-fb-fix]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const ch = CHAPTERS.find((x) => x.id === btn.dataset.fbFix);
      if (!ch) return;
      startDynamicMock({
        title: `Fix ${ch.short} (${diagnosisMeta(ch.issue).label})`,
        subject: ch.subject,
        chapterIds: [ch.id],
        count: 10,
      });
    });
  });
}

function updateHud() {
  document.getElementById('streak-val').textContent = String(streak);
  document.getElementById('odds-val').textContent = `${baseOdds}%`;
  const lcp = document.getElementById('landing-cutoff-pct');
  const lcf = document.getElementById('landing-cutoff-fill');
  if (lcp) lcp.textContent = `${baseOdds}%`;
  if (lcf) lcf.style.width = `${baseOdds}%`;

  renderLadderInto('landing-ladder');
  renderFeedbackQueues();
  renderCutoffCurve();
  renderOddsPanels();
}

// ==================== ROUTER & SEAMLESS 3D GLOBE REPARENTING ====================
const VIEW_IDS = ['start', 'mocks', 'atlas', 'odds', 'exam', 'results', 'plans'];
const atlasNode = document.getElementById('atlas-arena-node');
const startAtlasSlot = document.getElementById('start-atlas-slot');
const fullAtlasSlot = document.getElementById('atlas-full-slot');

function routeTo(hash) {
  const clean = (hash || '#start').replace('#', '').split('?')[0] || 'start';
  const viewName = VIEW_IDS.includes(clean) ? clean : 'start';
  document.body.classList.toggle('is-exam', viewName === 'exam');

  VIEW_IDS.forEach((v) => {
    const el = document.getElementById(`view-${v}`);
    if (el) el.hidden = v !== viewName;
  });

  document.querySelectorAll('#main-nav a, #mobile-dock a').forEach((a) => {
    a.classList.toggle('is-active', a.dataset.nav === viewName);
  });

  if (viewName === 'start' && atlasNode && startAtlasSlot) {
    if (atlasNode.parentElement !== startAtlasSlot) startAtlasSlot.appendChild(atlasNode);
    requestAnimationFrame(() => resizeGlobe());
  } else if (viewName === 'atlas' && atlasNode && fullAtlasSlot) {
    if (atlasNode.parentElement !== fullAtlasSlot) fullAtlasSlot.appendChild(atlasNode);
    requestAnimationFrame(() => resizeGlobe());
  }

  if (viewName === 'odds') { renderCutoffCurve(); renderOddsPanels(); renderFeedbackQueues(); }
  if (viewName === 'mocks') renderStudioTopics();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', () => routeTo(location.hash));

document.getElementById('hero-spin-btn').addEventListener('click', () => {
  document.getElementById('landing-atlas')?.scrollIntoView({ behavior: 'smooth' });
});

// ==================== HERO 3D FLIP DECK + MOUSE 3D TILT ====================
const card3d = document.getElementById('card-3d');
const deckStage = document.getElementById('deck-stage');

deckStage.addEventListener('pointermove', (e) => {
  if (card3d.classList.contains('is-flipped')) return;
  const r = deckStage.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width;
  const py = (e.clientY - r.top) / r.height;
  card3d.style.transform = `rotateX(${((0.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 9).toFixed(2)}deg)`;
  card3d.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
  card3d.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
});
deckStage.addEventListener('pointerleave', () => {
  if (!card3d.classList.contains('is-flipped')) card3d.style.transform = '';
});

function spawnScorePop(host, text, ok) {
  const pop = document.createElement('div');
  pop.className = 'score-pop num';
  pop.textContent = text;
  pop.style.color = ok ? 'var(--ok)' : 'var(--bad)';
  host.appendChild(pop);
  setTimeout(() => pop.remove(), 900);
}

function renderDeck() {
  const q = SPRINT_DECK[deckIdx];
  card3d.style.transform = '';
  card3d.classList.remove('is-flipped');

  const subjEl = document.getElementById('q-subj');
  subjEl.textContent = q.tag;
  subjEl.className = `subj-pill subj-pill--${q.subjClass}`;
  document.getElementById('q-prob').textContent = `${q.prob}% Probable`;
  document.getElementById('q-stem').textContent = q.stem;

  document.getElementById('deck-prog').innerHTML = SPRINT_DECK.map((_, i) => {
    const cls = i === deckIdx ? 'is-active' : deckResults[i] === true ? 'is-done' : deckResults[i] === false ? 'is-wrong' : '';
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
  deckResults[deckIdx] = ok;

  document.querySelectorAll('#q-opts .opt-btn').forEach((b, i) => {
    b.disabled = true;
    if (i === q.correct) b.classList.add('is-correct');
    else if (i === pick) b.classList.add('is-wrong');
  });

  const before = baseOdds;
  const ch = CHAPTERS.find((c) => c.id === q.chapterId);
  let feedbackText = '';

  if (ok) {
    streak += 1;
    baseOdds = clamp(baseOdds + 2, 40, 96);
    formatLevels[q.format] = clamp(Math.max(formatLevels[q.format], q.level), 1, 5);
    if (ch) { ch.issue = 'strong'; ch.priority = Math.max(40, ch.priority - 10); }
    feedbackText = `Strength verified · Odds ${before}% → ${baseOdds}%`;
    const r = ev?.currentTarget?.getBoundingClientRect?.() || deckStage.getBoundingClientRect();
    burstSparks(r.left + r.width / 2, r.top + r.height / 2, '#34d399');
    spawnScorePop(deckStage, '+4 · Odds ↑', true);
    popHud(document.getElementById('hud-streak'));
    popHud(document.getElementById('hud-odds'));
  } else {
    streak = 0;
    baseOdds = clamp(baseOdds - 1, 40, 96);
    if (ch) { ch.issue = 'concept'; ch.priority = Math.min(99, ch.priority + 12); }
    feedbackText = `Concept gap flagged → ${ch?.short || 'Topic'} moved to #1`;
    spawnScorePop(deckStage, '-1', false);
    card3d.classList.add('is-shake');
    setTimeout(() => card3d.classList.remove('is-shake'), 380);
  }

  updateHud();
  const badge = document.getElementById('verdict-badge');
  badge.textContent = ok ? 'Correct · +4' : 'Missed · -1';
  badge.className = `verdict-badge ${ok ? 'verdict-badge--ok' : 'verdict-badge--bad'}`;
  document.getElementById('back-prob').textContent = `${q.prob}% Probable`;
  document.getElementById('back-steps').innerHTML = `<strong>Shortcut</strong>${q.shortcut}`;
  document.getElementById('back-bump').innerHTML = `<span><strong>${feedbackText}</strong></span><span class="num">${streak} streak</span>`;

  document.getElementById('next-q-btn').textContent = deckIdx < SPRINT_DECK.length - 1 ? 'Next' : 'Restart';
  document.getElementById('back-mock-btn').onclick = () => startDynamicMock({
    title: `Topic Mock · ${ch?.short || q.tag}`,
    subject: q.subject,
    chapterIds: [q.chapterId],
    count: 10,
  });

  setTimeout(() => { card3d.style.transform = ''; card3d.classList.add('is-flipped'); }, 220);
}

document.getElementById('next-q-btn').addEventListener('click', () => {
  deckIdx = (deckIdx + 1) % SPRINT_DECK.length;
  if (deckIdx === 0) deckResults.fill(null);
  renderDeck();
});

window.addEventListener('keydown', (e) => {
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
  if (['1', '2', '3', '4'].includes(e.key)) {
    const idx = Number(e.key) - 1;
    if (!document.getElementById('view-exam').hidden) {
      document.querySelectorAll('#exam-opts .opt-btn')[idx]?.click();
    } else if (!document.getElementById('view-start').hidden && !card3d.classList.contains('is-flipped')) {
      const btn = document.querySelectorAll('#q-opts .opt-btn')[idx];
      if (btn && !btn.disabled) btn.click();
    }
  } else if (e.key === 'Enter' && card3d.classList.contains('is-flipped')) {
    document.getElementById('next-q-btn').click();
  }
});

// ==================== #/start DIAGNOSTIC LAUNCHERS ====================
document.querySelectorAll('[data-starter-exam]').forEach((btn) => {
  btn.addEventListener('click', () => {
    starterExam = btn.dataset.starterExam;
    document.querySelectorAll('[data-starter-exam]').forEach((x) => x.setAttribute('aria-selected', String(x === btn)));
    const mins = starterExam === 'main' ? 25 : 30;
    document.querySelectorAll('.starter-dur').forEach((el) => { el.textContent = `10 Qs · ${mins} min`; });
  });
});

document.querySelectorAll('[data-starter-subj]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const subj = btn.dataset.starterSubj;
    const examName = starterExam === 'main' ? 'JEE Main' : 'JEE Advanced';
    startDynamicMock({
      title: `${examName} Starter · ${SUBJ_LABEL[subj]}`,
      subject: subj,
      chapterIds: [],
      count: 10,
      isStarter: true,
    });
  });
});

// ==================== DYNAMIC MOCK STUDIO ====================
let studioExam = 'adv';
let studioSubj = 'all';
let studioLen = 10;
let studioSelected = new Set(['limits', 'optics', 'coord']);
let studioTargeted = false;

function renderStudioTopics() {
  const grid = document.getElementById('studio-topic-grid');
  if (!grid) return;
  const rows = CHAPTERS.filter((c) => studioSubj === 'all' || c.subject === studioSubj).slice(0, 12);

  grid.innerHTML = rows.map((c) => {
    const sel = studioSelected.has(c.id);
    return `
      <button type="button" class="topic-pick-card" aria-pressed="${sel}" data-studio-topic="${c.id}">
        <div class="topic-pick-top">
          <span><i class="dot" style="background:${SUBJ_COLOR[c.subject]}"></i>${SUBJ_LABEL[c.subject]}</span>
          <strong class="num" style="color:${sel ? 'var(--accent-hi)' : 'var(--ink-2)'}">${c.prob}%</strong>
        </div>
        <div class="topic-pick-name">${c.short}</div>
        <div class="prob-bar-track"><div class="prob-bar-fill" style="width:${c.prob}%; background:${SUBJ_COLOR[c.subject]}"></div></div>
      </button>`;
  }).join('');

  grid.querySelectorAll('[data-studio-topic]').forEach((btn) => {
    wireTilt(btn);
    btn.addEventListener('click', () => {
      studioTargeted = false;
      const id = btn.dataset.studioTopic;
      if (studioSelected.has(id) && studioSelected.size > 1) studioSelected.delete(id);
      else studioSelected.add(id);
      renderStudioTopics();
    });
  });

  const picked = CHAPTERS.filter((c) => studioSelected.has(c.id));
  const avgProb = picked.length ? Math.round(picked.reduce((s, c) => s + c.prob, 0) / picked.length) : 92;
  const examName = studioExam === 'main' ? 'JEE Main' : 'JEE Advanced';
  document.getElementById('studio-sel-count').textContent = `${picked.length} selected`;
  document.getElementById('bp-badge').textContent = studioTargeted ? 'FEEDBACK ENGINE TARGETED' : `${avgProb}% HIGH-PROB CORE`;
  document.getElementById('bp-title').textContent = `${examName} · ${picked.length === 1 ? picked[0].short : `${picked.length} Topics`}`;
  document.getElementById('bp-match').textContent = `${avgProb}%`;
  document.getElementById('bp-gain').textContent = studioLen >= 54 ? '+6%' : studioLen >= 10 ? '+4%' : '+2%';

  const chipHost = document.getElementById('bp-chips');
  chipHost.innerHTML = picked.map((c) => `<button type="button" class="ch-chip" data-bp-rm="${c.id}">${c.short} ×</button>`).join('');
  chipHost.querySelectorAll('[data-bp-rm]').forEach((b) => {
    b.addEventListener('click', () => {
      studioTargeted = false;
      if (studioSelected.size > 1) { studioSelected.delete(b.dataset.bpRm); renderStudioTopics(); }
    });
  });
}

document.getElementById('studio-auto-weak').addEventListener('click', () => {
  studioSubj = 'all';
  document.querySelectorAll('[data-studio-subj]').forEach((x) => x.setAttribute('aria-selected', String(x.dataset.studioSubj === 'all')));
  const top3 = [...CHAPTERS].sort((a, b) => b.priority - a.priority).slice(0, 3);
  studioSelected = new Set(top3.map((c) => c.id));
  studioTargeted = true;
  renderStudioTopics();
});

document.querySelectorAll('[data-studio-exam]').forEach((b) => {
  b.addEventListener('click', () => {
    studioExam = b.dataset.studioExam;
    document.querySelectorAll('[data-studio-exam]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    renderStudioTopics();
  });
});

document.querySelectorAll('[data-studio-subj]').forEach((b) => {
  b.addEventListener('click', () => {
    studioTargeted = false;
    studioSubj = b.dataset.studioSubj;
    document.querySelectorAll('[data-studio-subj]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    const matching = CHAPTERS.filter((c) => studioSubj === 'all' || c.subject === studioSubj);
    studioSelected = new Set(matching.slice(0, 2).map((c) => c.id));
    renderStudioTopics();
  });
});

document.querySelectorAll('[data-studio-len]').forEach((b) => {
  b.addEventListener('click', () => {
    studioLen = Number(b.dataset.studioLen);
    document.querySelectorAll('[data-studio-len]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    renderStudioTopics();
  });
});

document.getElementById('studio-launch-btn').addEventListener('click', () => {
  startDynamicMock({
    title: document.getElementById('bp-title').textContent,
    subject: studioSubj,
    chapterIds: [...studioSelected],
    count: studioLen,
  });
});

// ==================== 3D INTERACTIVE SYLLABUS GLOBE ====================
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
  const x1 = x * cosY - z * sinY, z1 = z * cosY + x * sinY;
  const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
  const y2 = y * cosX - z1 * sinX, z2 = z1 * cosX + y * sinX;
  const scale = 4.2 / (4.2 - z2);
  return { sx: w / 2 + x1 * radius * scale, sy: h / 2 + y2 * radius * scale, z: z2, scale };
}

function drawGlobe() {
  const w = globeBox.clientWidth, h = globeBox.clientHeight;
  if (w > 0 && h > 0) {
    const radius = Math.min(w, h) * 0.38;
    if (!dragging) {
      rotY += velY; rotX += velX;
      velY += (0.0032 - velY) * 0.03; velX *= 0.94;
      rotX = Math.max(-0.95, Math.min(0.95, rotX));
    }
    gCtx.clearRect(0, 0, w, h);
    gCtx.lineWidth = 1;
    gCtx.strokeStyle = 'rgba(235, 241, 255, 0.08)';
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
          gCtx.globalAlpha = Math.max(0.05, ((a.depth + b.depth + 2) / 4) * 0.24);
          gCtx.beginPath(); gCtx.moveTo(a.screenX, a.screenY); gCtx.lineTo(b.screenX, b.screenY); gCtx.stroke();
        }
      }
    }
    gCtx.globalAlpha = 1;

    for (const n of projected) {
      const active = globeFilter === 'all' || n.subject === globeFilter;
      const isSel = n.id === selectedNode.id;
      const isHov = hoveredNode && n.id === hoveredNode.id;
      const depthAlpha = active ? 0.32 + ((n.depth + 1) / 2) * 0.68 : 0.1;
      const col = SUBJ_COLOR[n.subject];
      if (active && (n.depth > -0.1 || isSel || isHov)) {
        const glow = gCtx.createRadialGradient(n.screenX, n.screenY, 1, n.screenX, n.screenY, n.screenR * (isSel ? 3.2 : 2.1));
        glow.addColorStop(0, col); glow.addColorStop(1, 'transparent');
        gCtx.globalAlpha = isSel ? 0.48 : depthAlpha * 0.3;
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
        gCtx.fillText(n.short, n.screenX + n.screenR + 8, n.screenY + 4);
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
  document.getElementById('insp-prob').textContent = `${ch.prob}% Probable`;
  document.getElementById('insp-name').textContent = ch.name;
  document.getElementById('insp-qs').textContent = String(ch.qs);
  document.getElementById('insp-yrs').textContent = ch.yrs;
  document.getElementById('insp-share').textContent = ch.share;
  const maxV = Math.max(...ch.byYear, 1), col = SUBJ_COLOR[ch.subject];
  const years = ['17', '18', '19', '20', '21', '22', '23', '24', '25', '26'];
  document.getElementById('insp-bars').innerHTML = ch.byYear.map((v, i) => `
    <div class="pbar-col">
      <span class="pbar-val">${v}</span>
      <div class="pbar-fill" style="height:${Math.max(8, Math.round((v / maxV) * 100))}%; background:${col}; opacity:${v === 0 ? 0.18 : 0.92}"></div>
      <span class="pbar-yr">${years[i]}</span>
    </div>`).join('');
}

function renderAtlasTable() {
  const rows = CHAPTERS.filter((c) => globeFilter === 'all' || c.subject === globeFilter).slice(0, 10);
  const tbody = document.getElementById('atlas-pattern-tbody');
  tbody.innerHTML = rows.map((c) => `
    <tr>
      <td><strong>${c.name}</strong><div class="tile-tag">${SUBJ_LABEL[c.subject]}</div></td>
      <td class="num"><strong style="color:#ffb876">${c.prob}%</strong></td>
      ${c.byYear.map((v) => `<td class="num"><span class="heat-cell" data-v="${v >= 5 ? 3 : v >= 3 ? 2 : v >= 1 ? 1 : 0}">${v}</span></td>`).join('')}
      <td class="num"><strong>${c.qs}</strong></td>
      <td><button class="btn btn--sm" type="button" data-atlas-drill="${c.id}">Mock</button></td>
    </tr>`).join('');
  tbody.querySelectorAll('[data-atlas-drill]').forEach((b) => {
    const ch = CHAPTERS.find((x) => x.id === b.dataset.atlasDrill);
    b.addEventListener('click', () => startDynamicMock({ title: `Topic Mock · ${ch?.short || ''}`, subject: ch?.subject || 'all', chapterIds: ch ? [ch.id] : [], count: 10 }));
  });
}

document.querySelectorAll('[data-globe]').forEach((btn) => {
  btn.addEventListener('click', () => {
    globeFilter = btn.dataset.globe;
    document.querySelectorAll('[data-globe]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.globe === globeFilter)));
    const first = globeFilter === 'all' ? NODES[0] : NODES.find((n) => n.subject === globeFilter);
    if (first) { selectedNode = first; renderInspector(first); }
    renderAtlasTable();
  });
});

document.getElementById('insp-drill').addEventListener('click', () => {
  startDynamicMock({ title: `Topic Mock · ${selectedNode.short}`, subject: selectedNode.subject, chapterIds: [selectedNode.id], count: 10 });
});

document.getElementById('export-csv').addEventListener('click', () => {
  const header = 'Chapter,Subject,Probability,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,Total,Share\n';
  const body = CHAPTERS.map((c) => `"${c.name}",${c.subject},${c.prob}%,${c.byYear.join(',')},${c.qs},${c.share}`).join('\n');
  const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'jee-atlas-2017-2026.csv';
  a.click();
});

// ==================== SELECTION ODDS CURVE + L1-L5 + PATTERNS ====================
function renderCutoffCurve() {
  const svg = document.getElementById('cutoff-svg');
  if (!svg) return;
  const boostPerStep = pacePerWeek * 4.4;
  const labels = ['Today', 'Wk 2', 'Wk 4', 'Wk 6', 'Wk 8', 'Exam Day'];
  const vals = labels.map((_, i) => {
    const t = i / (labels.length - 1);
    const eased = 1 - Math.pow(1 - t, 1.55);
    return Math.round(clamp(baseOdds + eased * boostPerStep * 1.45, 40, 97));
  });

  const proj = vals[vals.length - 1];
  const above = proj >= 90;
  const strokeCol = above ? '#34d399' : '#ff7a18';
  const fillCol = above ? 'rgba(52, 211, 153, 0.16)' : 'rgba(255, 122, 24, 0.16)';
  const pctile = `${Math.min(99.7, 90.4 + (proj - 50) * 0.21).toFixed(1)}%ile`;

  document.getElementById('curve-now').textContent = `${baseOdds}%`;
  document.getElementById('curve-proj').textContent = `${proj}%`;
  document.getElementById('curve-pctile').textContent = pctile;
  document.getElementById('pace-val').textContent = `${pacePerWeek} mock${pacePerWeek === 1 ? '' : 's'} / wk`;

  const st = document.getElementById('curve-status');
  st.textContent = above ? 'Crosses 90% IIT Cutoff' : 'Below 90% IIT Cutoff';
  st.style.color = above ? '#34d399' : '#ffb876';
  st.style.borderColor = above ? 'rgba(52, 211, 153, 0.42)' : 'rgba(255, 122, 24, 0.42)';
  st.style.background = above ? 'rgba(52, 211, 153, 0.14)' : 'rgba(255, 122, 24, 0.14)';

  document.getElementById('pace-note').textContent = above
    ? `${pacePerWeek} dynamic mocks/wk clears the 90% IIT cutoff.`
    : `${pacePerWeek}/wk reaches ${proj}% — raise pace to 3+/wk to clear 90%.`;

  const W = 760, H = 270, padL = 50, padR = 28, padT = 24, padB = 34;
  const innerW = W - padL - padR, innerH = H - padT - padB;
  const toX = (idx) => padL + (idx / (vals.length - 1)) * innerW;
  const toY = (v) => padT + ((100 - v) / 50) * innerH;
  const pts = vals.map((v, i) => ({ x: toX(i), y: toY(v), v }));

  let pathD = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i], p1 = pts[i + 1], cx = (p0.x + p1.x) / 2;
    pathD += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
  }
  const areaD = `${pathD} L ${pts[pts.length - 1].x} ${padT + innerH} L ${pts[0].x} ${padT + innerH} Z`;
  const yIIT = toY(90), yNIT = toY(78);

  const grids = [50, 70, 90, 100].map((v) => {
    const y = toY(v);
    return `
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(235,241,255,0.08)" stroke-width="1"/>
      <text x="${padL - 10}" y="${y + 4}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11" fill="#6c7791">${v}%</text>`;
  }).join('');

  const xLabels = labels.map((lbl, i) => `
    <text x="${toX(i)}" y="${H - 10}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#6c7791">${lbl}</text>`).join('');

  const dots = pts.map((p, i) => {
    const last = i === pts.length - 1;
    return `
      <circle cx="${p.x}" cy="${p.y}" r="${last ? 6 : 4}" fill="${last ? strokeCol : '#0f131c'}" stroke="${strokeCol}" stroke-width="2.5"/>
      ${last ? `<text x="${p.x - 6}" y="${p.y - 12}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="12" font-weight="600" fill="${strokeCol}">${p.v}%</text>` : ''}`;
  }).join('');

  svg.innerHTML = `
    ${grids}
    <line x1="${padL}" y1="${yNIT}" x2="${W - padR}" y2="${yNIT}" stroke="rgba(168,179,201,0.3)" stroke-width="1" stroke-dasharray="4 4"/>
    <text x="${W - padR}" y="${yNIT - 6}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11" fill="#a8b3c9">78% NIT Cutoff</text>
    <line x1="${padL}" y1="${yIIT}" x2="${W - padR}" y2="${yIIT}" stroke="#f4f6fb" stroke-width="1.5" stroke-dasharray="6 5"/>
    <text x="${W - padR}" y="${yIIT - 7}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="600" fill="#f4f6fb">90% IIT Cutoff</text>
    <path d="${areaD}" fill="${fillCol}"/>
    <path d="${pathD}" fill="none" stroke="${strokeCol}" stroke-width="3" stroke-linecap="round"/>
    ${dots}
    ${xLabels}`;
}

function renderLadderInto(elId) {
  const host = document.getElementById(elId);
  if (!host) return;
  host.innerHTML = Object.entries(formatLevels).map(([fmt, lvl]) => `
    <div class="ladder-row">
      <span>${fmt}</span>
      <div class="ladder-segs">
        ${[1, 2, 3, 4, 5].map((n) => `<span class="lseg ${n <= lvl ? 'is-on' : ''}"></span>`).join('')}
      </div>
      <span class="num tile-tag">L${lvl}/L5</span>
    </div>`).join('');
}

function renderOddsPanels() {
  renderLadderInto('odds-ladder');
  const pHost = document.getElementById('odds-patterns');
  if (!pHost) return;
  pHost.innerHTML = PATTERNS.map((p) => `
    <div class="pat-row">
      <div>
        <div class="pat-name">${p.name}</div>
        <div class="tile-tag num">${SUBJ_LABEL[p.subject]} · ${p.yrs}</div>
      </div>
      <div class="pat-right">
        <span class="pat-badge ${p.status === 'cracked' ? 'is-cracked' : 'is-practise'}">${p.status === 'cracked' ? 'Cracked' : 'Practise'}</span>
        <button class="btn btn--sm" type="button" data-pat-mock="${p.id}">Mock</button>
      </div>
    </div>`).join('');

  pHost.querySelectorAll('[data-pat-mock]').forEach((b) => {
    const pat = PATTERNS.find((x) => x.id === b.dataset.patMock);
    if (pat) b.addEventListener('click', () => startDynamicMock({ title: `Pattern · ${pat.name}`, subject: pat.subject, chapterIds: [pat.chapterId], count: 5 }));
  });
}

document.getElementById('pace-slider').addEventListener('input', (e) => {
  pacePerWeek = Number(e.target.value);
  renderCutoffCurve();
});

// ==================== FULL-SCREEN CBT EXAM & RESULTS ====================
let examTitle = 'Dynamic Mock';
let examQueue = [...QUESTION_BANK];
let examQIdx = 0;
let examAnswers = [];
let examFlags = [];
let examSecs = 1800;
let examTick = null;

function buildQueue(subject = 'all', chapterIds = [], isStarter = false) {
  const chSet = new Set(chapterIds);
  if (isStarter) {
    const match = QUESTION_BANK.filter((q) => subject === 'all' || q.subject === subject).sort((a, b) => a.level - b.level);
    const rest = QUESTION_BANK.filter((q) => q.subject !== subject).sort((a, b) => a.level - b.level);
    return [...match, ...rest];
  }
  return [...QUESTION_BANK].sort((a, b) => {
    const sA = (chSet.has(a.chapterId) ? 200 : 0) + (subject !== 'all' && a.subject === subject ? 100 : 0) + a.prob;
    const sB = (chSet.has(b.chapterId) ? 200 : 0) + (subject !== 'all' && b.subject === subject ? 100 : 0) + b.prob;
    return sB - sA;
  });
}

function startDynamicMock({ title = 'Dynamic Mock', subject = 'all', chapterIds = [], count = 10, isStarter = false } = {}) {
  examTitle = title;
  examQueue = buildQueue(subject, chapterIds, isStarter);
  examQIdx = 0;
  examAnswers = new Array(count).fill(null);
  examFlags = new Array(count).fill(false);
  examSecs = isStarter ? (starterExam === 'main' ? 1500 : 1800) : count >= 54 ? 10800 : count >= 10 ? 1200 : 600;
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
  const q = examQueue[examQIdx % examQueue.length];
  document.getElementById('exam-title').textContent = examTitle;
  document.getElementById('exam-q-pos').textContent = `Q${examQIdx + 1} of ${examAnswers.length}`;
  const subjEl = document.getElementById('exam-subj');
  subjEl.textContent = q.tag;
  subjEl.className = `subj-pill subj-pill--${q.subjClass}`;
  document.getElementById('exam-prob').textContent = `Level ${q.level} · ${q.prob}% Probable`;
  document.getElementById('exam-stem').textContent = q.stem;

  const optsEl = document.getElementById('exam-opts');
  optsEl.innerHTML = '';
  const keys = ['A', 'B', 'C', 'D'];
  q.opts.forEach((txt, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `opt-btn ${examAnswers[examQIdx] === i ? 'is-correct' : ''}`;
    b.innerHTML = `<span class="opt-key">${keys[i]}</span><span>${txt}</span>`;
    b.addEventListener('click', () => { examAnswers[examQIdx] = i; renderExamQuestion(); });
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
document.getElementById('exam-next').addEventListener('click', () => { examQIdx = (examQIdx + 1) % examAnswers.length; renderExamQuestion(); });
document.getElementById('exam-exit').addEventListener('click', () => { if (examTick) clearInterval(examTick); location.hash = '#start'; });

document.getElementById('exam-submit').addEventListener('click', () => {
  if (examTick) clearInterval(examTick);
  let total = 0, right = 0, wrong = 0, skipped = 0;
  let missedChapterId = null;
  let weakChapterId = null;
  const patternHits = [];

  const rowsHtml = examAnswers.map((pick, i) => {
    const q = examQueue[i % examQueue.length];
    const ch = CHAPTERS.find((c) => c.id === q.chapterId);
    if (pick === null) {
      skipped += 1;
      if (!weakChapterId) weakChapterId = q.chapterId;
      if (ch && ch.issue !== 'concept') { ch.issue = 'confidence'; ch.priority = Math.min(99, ch.priority + 5); }
      return `<div class="res-row"><strong>Q${i + 1} · ${q.tag} — Skipped</strong><span>${q.shortcut}</span></div>`;
    }
    if (pick === q.correct) {
      right += 1; total += 4;
      formatLevels[q.format] = clamp(Math.max(formatLevels[q.format], q.level), 1, 5);
      patternHits.push({ name: q.pattern, ok: true });
      const pat = PATTERNS.find((p) => p.chapterId === q.chapterId);
      if (pat) pat.status = 'cracked';
      if (ch) { ch.issue = 'strong'; ch.priority = Math.max(40, ch.priority - 6); }
      return `<div class="res-row is-ok"><strong>Q${i + 1} · ${q.tag} (Level ${q.level}) — Correct (+4)</strong><span>${q.shortcut}</span></div>`;
    }
    wrong += 1; total -= 1;
    if (!missedChapterId) missedChapterId = q.chapterId;
    weakChapterId = q.chapterId;
    patternHits.push({ name: q.pattern, ok: false });
    const pat = PATTERNS.find((p) => p.chapterId === q.chapterId);
    if (pat) pat.status = 'practise';
    if (ch) { ch.issue = 'concept'; ch.priority = Math.min(99, ch.priority + 12); }
    return `<div class="res-row is-bad"><strong>Q${i + 1} · ${q.tag} (Level ${q.level}) — Wrong (-1)</strong><span>${q.shortcut}</span></div>`;
  }).join('');

  const beforeOdds = baseOdds;
  const delta = right > 0 ? Math.min(8, right * 2 - wrong) : wrong > 0 ? -1 : 0;
  baseOdds = clamp(baseOdds + delta, 40, 96);
  updateHud();
  popHud(document.getElementById('hud-odds'));

  const deltaTxt = delta >= 0 ? `+${delta}%` : `${delta}%`;
  document.getElementById('res-title').textContent = `${examTitle} · Results`;
  document.getElementById('res-kpis').innerHTML = `
    <div class="kpi-tile"><strong class="num">${total} / ${examAnswers.length * 4}</strong><span>Score</span></div>
    <div class="kpi-tile"><strong class="num" style="color:var(--ok)">${right}</strong><span>Correct</span></div>
    <div class="kpi-tile"><strong class="num" style="color:var(--bad)">${wrong}</strong><span>Wrong</span></div>
    <div class="kpi-tile"><strong class="num" style="color:${delta >= 0 ? 'var(--ok)' : 'var(--bad)'}">${beforeOdds}% → ${baseOdds}% (${deltaTxt})</strong><span>Selection Odds</span></div>`;

  const topWeak = [...CHAPTERS].sort((a, b) => b.priority - a.priority)[0];
  const diagLabel = wrong > 0 ? 'Concept gap detected → Revise worked steps first'
    : skipped >= 4 ? 'Confidence gap on skips → Try a 5-Q untimed warm-up'
    : 'Strong pattern speed → Push next difficulty tier';

  const uniquePatterns = [];
  const seenP = new Set();
  patternHits.forEach((p) => { if (!seenP.has(p.name)) { seenP.add(p.name); uniquePatterns.push(p); } });
  const patternListHtml = (uniquePatterns.length ? uniquePatterns : PATTERNS.map((p) => ({ name: p.name, ok: p.status === 'cracked' })))
    .slice(0, 4)
    .map((p) => `<div class="pat-row"><span class="pat-name">${p.name}</span><span class="pat-badge ${p.ok ? 'is-cracked' : 'is-practise'}">${p.ok ? 'Cracked' : 'Practise'}</span></div>`).join('');

  document.getElementById('res-insights').innerHTML = `
    <div class="tilt-card">
      <div class="tile-head"><h3>Feedback Engine Diagnosis</h3><span class="diag-pill ${wrong > 0 ? 'diag-concept' : skipped >= 4 ? 'diag-confidence' : 'diag-strong'}">${wrong > 0 ? 'Concept gap' : skipped >= 4 ? 'Confidence gap' : 'Strong'}</span></div>
      <div style="font-size:13.5px; color:var(--ink-2)">${diagLabel}. #1 Priority now: <strong style="color:var(--ink)">${topWeak.short}</strong> (${topWeak.marks}/paper).</div>
      <div class="pat-rows">${patternListHtml}</div>
    </div>
    <div class="tilt-card"><div class="tile-head"><h3>Format Reach (L1 → L5)</h3></div><div class="ladder-rows" id="res-ladder"></div></div>`;
  renderLadderInto('res-ladder');

  document.getElementById('res-list').innerHTML = rowsHtml;

  const targetCh = CHAPTERS.find((c) => c.id === (missedChapterId || weakChapterId)) || topWeak;
  const fixBtn = document.getElementById('res-fix-btn');
  fixBtn.textContent = `Fix ${targetCh.short} (+4% Odds)`;
  fixBtn.onclick = () => startDynamicMock({ title: `Fix ${targetCh.short}`, subject: targetCh.subject, chapterIds: [targetCh.id], count: 5 });

  location.hash = '#results';
  burstSparks(window.innerWidth / 2, 180, '#34d399');
});

// 3D Card Tilt Helper
function wireTilt(card) {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    card.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 5).toFixed(2)}deg) rotateY(${((px - 0.5) * 5).toFixed(2)}deg)`;
  });
  card.addEventListener('pointerleave', () => { card.style.transform = ''; });
}
document.querySelectorAll('.tilt-card').forEach(wireTilt);

// All-Access billing switcher
document.querySelectorAll('[data-bill]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-bill]').forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    const monthly = btn.dataset.bill === 'monthly';
    document.getElementById('p-all-val').textContent = monthly ? '₹249' : '₹999';
    document.getElementById('p-all-sub').textContent = monthly ? 'Per month · Cancel anytime' : 'One payment until JEE 2027';
  });
});

// Boot
renderDeck();
renderStudioTopics();
renderInspector(selectedNode);
renderAtlasTable();
updateHud();
routeTo(location.hash || '#start');
requestAnimationFrame(drawGlobe);
