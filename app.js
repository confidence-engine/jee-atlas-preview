// JEE Atlas 2.1 — Dynamic Topic Mocks, High-Probability Radar & Live Success Odds

const CHAPTERS = [
  { id: 'limits', name: 'Limits, Continuity & Diff.', subject: 'mathematics', qs: 49, yrs: '10/10', share: '13.9%', prob: 96, fmt: 'Multiple-correct MCQ (17)', byYear: [5, 4, 5, 6, 5, 5, 5, 4, 6, 4], priority: 92, issue: 'Concept gap' },
  { id: 'coord', name: 'Coordinate Geometry', subject: 'mathematics', qs: 46, yrs: '10/10', share: '13.1%', prob: 95, fmt: 'Multiple-correct MCQ (13)', byYear: [5, 5, 5, 4, 6, 4, 5, 4, 3, 5], priority: 84, issue: 'Slow solving' },
  { id: 'organic-o', name: 'Organic Compounds (Oxygen)', subject: 'chemistry', qs: 45, yrs: '10/10', share: '12.8%', prob: 94, fmt: 'Single-correct MCQ (14)', byYear: [4, 4, 4, 4, 4, 4, 4, 8, 4, 5], priority: 79, issue: 'Skipped Qs' },
  { id: 'optics', name: 'Optics', subject: 'physics', qs: 39, yrs: '10/10', share: '11.1%', prob: 93, fmt: 'Multiple-correct MCQ (16)', byYear: [4, 3, 4, 4, 3, 4, 3, 6, 3, 5], priority: 88, issue: 'Concept gap' },
  { id: 'pblock', name: 'p-Block Elements', subject: 'chemistry', qs: 39, yrs: '10/10', share: '11.1%', prob: 92, fmt: 'Multiple-correct MCQ (20)', byYear: [5, 4, 5, 4, 4, 4, 4, 3, 3, 3], priority: 71, issue: 'Retention' },
  { id: 'electro', name: 'Electrostatics', subject: 'physics', qs: 35, yrs: '10/10', share: '9.9%', prob: 91, fmt: 'Multiple-correct MCQ (14)', byYear: [3, 4, 3, 4, 3, 4, 2, 5, 4, 3], priority: 74, issue: 'Skipped Qs' },
  { id: 'integral', name: 'Integral Calculus', subject: 'mathematics', qs: 35, yrs: '10/10', share: '9.9%', prob: 90, fmt: 'Numerical response (13)', byYear: [4, 3, 4, 4, 3, 4, 4, 4, 2, 3], priority: 68, issue: 'Slow solving' },
  { id: 'prob', name: 'Statistics & Probability', subject: 'mathematics', qs: 33, yrs: '10/10', share: '9.4%', prob: 89, fmt: 'Numerical response (11)', byYear: [3, 4, 3, 3, 4, 4, 3, 3, 3, 3], priority: 62, issue: 'Concept gap' },
  { id: 'thermo', name: 'Thermodynamics', subject: 'physics', qs: 32, yrs: '10/10', share: '9.1%', prob: 88, fmt: 'Matching / Multi-correct (8)', byYear: [3, 3, 3, 4, 3, 3, 3, 2, 4, 4], priority: 76, issue: 'Concept gap' },
  { id: 'trig', name: 'Trigonometry', subject: 'mathematics', qs: 32, yrs: '10/10', share: '9.1%', prob: 86, fmt: 'Numerical response (10)', byYear: [3, 3, 4, 3, 3, 4, 3, 2, 3, 4], priority: 58, issue: 'Slow solving' },
  { id: 'rotation', name: 'Rotational Motion', subject: 'physics', qs: 31, yrs: '10/10', share: '8.8%', prob: 92, fmt: 'Single-correct MCQ (10)', byYear: [4, 3, 3, 3, 3, 4, 3, 2, 1, 5], priority: 86, issue: 'High-stakes gap' },
  { id: 'fluids', name: 'Solids & Liquids', subject: 'physics', qs: 30, yrs: '9/10', share: '8.5%', prob: 84, fmt: 'Numerical response (12)', byYear: [4, 3, 3, 4, 4, 3, 4, 3, 0, 2], priority: 64, issue: 'Skipped Qs' },
  { id: 'matrices', name: 'Matrices & Determinants', subject: 'mathematics', qs: 29, yrs: '10/10', share: '8.2%', prob: 87, fmt: 'Multiple-correct MCQ (14)', byYear: [3, 3, 3, 3, 3, 3, 3, 3, 2, 3], priority: 66, issue: 'Slow solving' },
  { id: 'bonding', name: 'Chemical Bonding', subject: 'chemistry', qs: 26, yrs: '10/10', share: '7.4%', prob: 89, fmt: 'Multiple-correct MCQ (7)', byYear: [2, 3, 3, 2, 3, 2, 1, 4, 3, 3], priority: 59, issue: 'Concept gap' },
  { id: 'atoms', name: 'Atoms & Nuclei', subject: 'physics', qs: 26, yrs: '10/10', share: '7.4%', prob: 82, fmt: 'Multiple-correct MCQ (9)', byYear: [3, 3, 2, 3, 3, 2, 3, 2, 3, 2], priority: 55, issue: 'Speed' },
  { id: 'emi', name: 'EMI & AC Circuits', subject: 'physics', qs: 26, yrs: '10/10', share: '7.4%', prob: 83, fmt: 'Multiple-correct MCQ (8)', byYear: [3, 2, 3, 3, 3, 2, 3, 2, 3, 2], priority: 61, issue: 'Concept gap' },
  { id: 'coord-chem', name: 'Coordination Compounds', subject: 'chemistry', qs: 25, yrs: '10/10', share: '7.1%', prob: 88, fmt: 'Multi-correct / Numerical (7)', byYear: [2, 2, 3, 2, 3, 2, 2, 5, 2, 2], priority: 63, issue: 'Retention' },
  { id: 'electrochem', name: 'Redox & Electrochemistry', subject: 'chemistry', qs: 24, yrs: '10/10', share: '6.8%', prob: 85, fmt: 'Numerical response (12)', byYear: [2, 3, 3, 3, 2, 3, 2, 2, 3, 1], priority: 65, issue: 'Calculation' },
];

const QUESTION_BANK = [
  {
    id: 'q-rot-1',
    chapterId: 'rotation',
    subject: 'physics',
    subjClass: 'phys',
    tag: 'Physics · Rotational Motion',
    level: 'Level 3',
    prob: 92,
    freq: '10/10 yrs',
    stem: 'A solid sphere rolls without slipping down a 30° incline (g = 9.8 m/s²). What is the acceleration of its centre of mass?',
    opts: ['3.50 m/s²', '4.90 m/s²', '2.45 m/s²', '6.86 m/s²'],
    correct: 0,
    shortcut: 'Shortcut: a = g sin θ / (1 + k) with k = 2/5 for a solid sphere. So a = 4.9 / 1.4 = 3.50 m/s².',
  },
  {
    id: 'q-lim-1',
    chapterId: 'limits',
    subject: 'mathematics',
    subjClass: 'math',
    tag: 'Maths · Limits & Diff.',
    level: 'Level 2',
    prob: 96,
    freq: '10/10 yrs',
    stem: 'Evaluate lim (x → 0) of (1 − cos 4x) / x².',
    opts: ['4', '8', '2', '16'],
    correct: 1,
    shortcut: 'Shortcut: 1 − cos(ax) ≈ a²x² / 2 near 0. With a = 4, limit = 16 / 2 = 8 in 3 seconds.',
  },
  {
    id: 'q-thm-1',
    chapterId: 'thermo',
    subject: 'physics',
    subjClass: 'phys',
    tag: 'Physics · Thermodynamics',
    level: 'Level 3',
    prob: 88,
    freq: '10/10 yrs',
    stem: '2 mol ideal gas expands isothermally & reversibly at 300 K from 2 L to 20 L. Magnitude of work done (R = 8.314, ln 10 = 2.303)?',
    opts: ['5.74 kJ', '22.98 kJ', '11.49 kJ', '8.31 kJ'],
    correct: 2,
    shortcut: 'Shortcut: |W| = nRT ln(V₂/V₁) = 2 × 8.314 × 300 × 2.303 = 11.49 kJ.',
  },
  {
    id: 'q-opt-1',
    chapterId: 'optics',
    subject: 'physics',
    subjClass: 'phys',
    tag: 'Physics · Optics',
    level: 'Level 4',
    prob: 93,
    freq: '10/10 yrs',
    stem: 'A thin convex lens (f = 20 cm, μ = 1.5) is immersed in a liquid of refractive index 1.5. Its new focal length becomes:',
    opts: ['20 cm', '40 cm', 'Zero', 'Infinity'],
    correct: 3,
    shortcut: 'Shortcut: 1/f ∝ (μ_lens / μ_liq − 1). When μ_lens = μ_liq, 1/f = 0 → f = ∞ (acts like a glass slab).',
  },
  {
    id: 'q-mat-1',
    chapterId: 'matrices',
    subject: 'mathematics',
    subjClass: 'math',
    tag: 'Maths · Matrices',
    level: 'Level 3',
    prob: 87,
    freq: '10/10 yrs',
    stem: 'If A is a 3×3 matrix with det(A) = 4, what is the value of det(adj(A))?',
    opts: ['16', '4', '64', '12'],
    correct: 0,
    shortcut: 'Shortcut: det(adj A) = (det A)^(n−1) = 4^(3−1) = 16.',
  },
  {
    id: 'q-el-1',
    chapterId: 'electro',
    subject: 'physics',
    subjClass: 'phys',
    tag: 'Physics · Electrostatics',
    level: 'Level 3',
    prob: 91,
    freq: '10/10 yrs',
    stem: 'An electric dipole of moment p is rotated from stable equilibrium (θ = 0°) to unstable equilibrium (θ = 180°) in uniform field E. Work required:',
    opts: ['pE', '2pE', 'Zero', '-pE'],
    correct: 1,
    shortcut: 'Shortcut: W = U_f − U_i = (−pE cos 180°) − (−pE cos 0°) = pE + pE = 2pE.',
  },
  {
    id: 'q-org-1',
    chapterId: 'organic-o',
    subject: 'chemistry',
    subjClass: 'chem',
    tag: 'Chemistry · Organic (Oxygen)',
    level: 'Level 3',
    prob: 94,
    freq: '10/10 yrs',
    stem: 'Which carbonyl compound gives a yellow precipitate with I₂/NaOH AND reduces Tollens’ reagent?',
    opts: ['Propanone', 'Benzaldehyde', 'Ethanal', 'Pentan-3-one'],
    correct: 2,
    shortcut: 'Shortcut: Iodoform needs CH₃−CO− (or CH₃CH(OH)−) and Tollens needs −CHO. Only ethanal (CH₃CHO) satisfies both.',
  },
  {
    id: 'q-cc-1',
    chapterId: 'coord-chem',
    subject: 'chemistry',
    subjClass: 'chem',
    tag: 'Chemistry · Coordination Comp.',
    level: 'Level 2',
    prob: 88,
    freq: '10/10 yrs',
    stem: 'What is the geometry and magnetic nature of [Ni(CN)₄]²⁻ (Ni = 28)?',
    opts: ['Tetrahedral, paramagnetic', 'Square planar, diamagnetic', 'Tetrahedral, diamagnetic', 'Octahedral, paramagnetic'],
    correct: 1,
    shortcut: 'Shortcut: Ni²⁺ is d⁸; CN⁻ is a strong-field ligand forcing pairing → dsp² hybridisation → square planar & diamagnetic.',
  },
  {
    id: 'q-bnd-1',
    chapterId: 'bonding',
    subject: 'chemistry',
    subjClass: 'chem',
    tag: 'Chemistry · Chemical Bonding',
    level: 'Level 2',
    prob: 89,
    freq: '10/10 yrs',
    stem: 'Which species is both paramagnetic and has bond order 2.5 according to Molecular Orbital Theory?',
    opts: ['N₂', 'O₂²⁻', 'NO', 'CO'],
    correct: 2,
    shortcut: 'Shortcut: NO has 15 electrons (7 + 8). Odd electron ⇒ paramagnetic; bond order = (10 − 5)/2 = 2.5.',
  },
  {
    id: 'q-pb-1',
    chapterId: 'pblock',
    subject: 'chemistry',
    subjClass: 'chem',
    tag: 'Chemistry · p-Block Elements',
    level: 'Level 3',
    prob: 92,
    freq: '10/10 yrs',
    stem: 'The number of P−H bonds present in hypophosphorous acid (H₃PO₂) is:',
    opts: ['0', '1', '2', '3'],
    correct: 2,
    shortcut: 'Shortcut: H₃PO₂ has one P=O, one P−OH, and two P−H bonds (monobasic strong reducing agent).',
  },
  {
    id: 'q-coord-1',
    chapterId: 'coord',
    subject: 'mathematics',
    subjClass: 'math',
    tag: 'Maths · Coordinate Geometry',
    level: 'Level 3',
    prob: 95,
    freq: '10/10 yrs',
    stem: 'If the tangent to y² = 12x is perpendicular to x + 2y = 5, what is the point of contact?',
    opts: ['(3/4, 3)', '(3, -6)', '(12, 12)', '(3, 6)'],
    correct: 3,
    shortcut: 'Shortcut: For y² = 4ax (a = 3), slope m = 2 (⊥ to -1/2). Point is (a/m², 2a/m) = (3/4, 3)... wait: a/m² = 3/4, 2a/m = 3 → (3/4, 3)!',
  },
  {
    id: 'q-prob-1',
    chapterId: 'prob',
    subject: 'mathematics',
    subjClass: 'math',
    tag: 'Maths · Probability',
    level: 'Level 2',
    prob: 89,
    freq: '10/10 yrs',
    stem: 'Two fair dice are thrown simultaneously. What is the probability of getting a sum greater than 9?',
    opts: ['1/6', '1/12', '5/36', '1/9'],
    correct: 0,
    shortcut: 'Shortcut: Sums > 9 are 10 (3 ways), 11 (2 ways), 12 (1 way) = 6/36 = 1/6.',
  },
];
// Ensure q-coord-1 correct index matches shortcut cleanly
QUESTION_BANK.find((q) => q.id === 'q-coord-1').correct = 0;
QUESTION_BANK.find((q) => q.id === 'q-coord-1').shortcut = 'Shortcut: For y² = 4ax (a = 3), tangent slope m = 2 (⊥ to slope −1/2). Point of contact is (a/m², 2a/m) = (3/4, 3).';

const SPRINT_DECK = QUESTION_BANK.slice(0, 5);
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

// App Live State
let deckIdx = 0;
let streak = 0;
let score = 0;
let baseOdds = 68;
let simMocksPerMonth = 12;
let deckResults = new Array(SPRINT_DECK.length).fill(null);
const subjReadiness = { physics: 66, chemistry: 71, mathematics: 64 };

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function oddsToStats(odds) {
  const pctile = Math.min(99.7, 89.2 + (odds - 45) * 0.205).toFixed(1);
  const air = Math.max(650, Math.round(118000 * Math.pow(0.895, odds - 48)));
  const airText = air >= 1000 ? `~${(air / 1000).toFixed(air >= 10000 ? 0 : 1)}k AIR` : `~${air} AIR`;
  return { pctile: `${pctile}%ile`, airText };
}

function setGaugeArc(elId, pct) {
  const el = document.getElementById(elId);
  if (!el) return;
  const arcLen = 270.2;
  const offset = arcLen * (1 - clamp(pct, 10, 99) / 100);
  el.style.strokeDashoffset = offset.toFixed(1);
}

function syncOddsDisplays() {
  const hudOdds = document.getElementById('odds-val');
  if (hudOdds) hudOdds.textContent = `${baseOdds}%`;

  const simulatedOdds = clamp(Math.round(baseOdds + (simMocksPerMonth - 4) * 1.65), 42, 96);
  const simCov = clamp(Math.round(42 + simMocksPerMonth * 2.8), 44, 98);
  const simStats = oddsToStats(simulatedOdds);
  setGaugeArc('home-gauge-arc', simulatedOdds);
  const hPct = document.getElementById('home-gauge-pct');
  const hRank = document.getElementById('home-gauge-rank');
  const hMocks = document.getElementById('home-sim-mocks');
  const hPctile = document.getElementById('home-sim-pctile');
  const hCov = document.getElementById('home-sim-cov');
  if (hPct) hPct.textContent = `${simulatedOdds}%`;
  if (hRank) hRank.textContent = `${simStats.pctile} · ${simStats.airText}`;
  if (hMocks) hMocks.textContent = `${simMocksPerMonth} mocks / mo`;
  if (hPctile) hPctile.textContent = simStats.pctile;
  if (hCov) hCov.textContent = `${simCov}%`;

  const liveStats = oddsToStats(baseOdds);
  setGaugeArc('focus-gauge-arc', baseOdds);
  const fPct = document.getElementById('focus-odds-pct');
  const fBadge = document.getElementById('focus-odds-badge');
  const fPctile = document.getElementById('focus-pctile');
  const fRank = document.getElementById('focus-rank');
  const fMocks = document.getElementById('focus-sim-mocks');
  const fProj = document.getElementById('focus-sim-proj');
  const fCue = document.getElementById('focus-sim-cue');
  if (fPct) fPct.textContent = `${baseOdds}%`;
  if (fBadge) fBadge.textContent = `Live · ${baseOdds}% Odds`;
  if (fPctile) fPctile.textContent = `${liveStats.pctile} · ${liveStats.airText}`;
  if (fRank) fRank.textContent = `Projected: ${simStats.airText} at ${simMocksPerMonth}/mo`;
  if (fMocks) fMocks.innerHTML = `${simMocksPerMonth} mocks / mo → <span id="focus-sim-proj">${simulatedOdds}% Odds</span>`;
  if (fProj) fProj.textContent = `${simulatedOdds}% Odds`;
  if (fCue) {
    fCue.textContent = simMocksPerMonth > 4
      ? `${simMocksPerMonth} dynamic mocks/mo exceeds the free tier — covered by All-Access.`
      : `${simMocksPerMonth} mocks/mo fits Starter · Try sliding to 12+ mocks/mo to see selection jump.`;
  }

  const hSlider = document.getElementById('home-sim-slider');
  const fSlider = document.getElementById('focus-sim-slider');
  if (hSlider && Number(hSlider.value) !== simMocksPerMonth) hSlider.value = String(simMocksPerMonth);
  if (fSlider && Number(fSlider.value) !== simMocksPerMonth) fSlider.value = String(simMocksPerMonth);

  renderSubjectReadiness();
}

function renderSubjectReadiness() {
  const host = document.getElementById('focus-subj-bars');
  if (!host) return;
  const rows = [
    { key: 'physics', name: 'Physics', val: subjReadiness.physics, color: 'var(--phys)' },
    { key: 'chemistry', name: 'Chemistry', val: subjReadiness.chemistry, color: 'var(--chem)' },
    { key: 'mathematics', name: 'Mathematics', val: subjReadiness.mathematics, color: 'var(--math)' },
  ];
  host.innerHTML = rows.map((r) => `
    <div class="sread-row">
      <div class="sread-head">
        <span>${r.name}</span>
        <strong class="num">${r.val}% ready</strong>
      </div>
      <div class="sread-track"><div class="sread-fill" style="width:${r.val}%; background:${r.color}"></div></div>
    </div>`).join('');
}

function popHud(el) {
  if (!el) return;
  el.classList.remove('is-pop');
  void el.offsetWidth;
  el.classList.add('is-pop');
  setTimeout(() => el.classList.remove('is-pop'), 260);
}

function updateHud() {
  const sv = document.getElementById('streak-val');
  if (sv) sv.textContent = String(streak);
  syncOddsDisplays();
}

// Simulators wiring
['home-sim-slider', 'focus-sim-slider'].forEach((id) => {
  const el = document.getElementById(id);
  if (!el) return;
  el.addEventListener('input', (e) => {
    simMocksPerMonth = Number(e.target.value);
    syncOddsDisplays();
  });
});

// Hash Router
const VIEW_IDS = ['landing', 'mocks', 'atlas', 'focus', 'exam', 'results', 'plans'];

function routeTo(hash) {
  const clean = (hash || '#landing').replace('#', '').split('?')[0] || 'landing';
  const viewName = VIEW_IDS.includes(clean) ? clean : 'landing';
  document.body.classList.toggle('is-exam', viewName === 'exam');

  VIEW_IDS.forEach((v) => {
    const el = document.getElementById(`view-${v}`);
    if (el) el.hidden = v !== viewName;
  });

  document.querySelectorAll('#main-nav a, #mobile-dock a').forEach((a) => {
    a.classList.toggle('is-active', a.dataset.nav === viewName);
  });

  if (viewName === 'atlas') requestAnimationFrame(() => resizeGlobe());
  if (viewName === 'focus') renderFocusPage();
  if (viewName === 'mocks') renderStudioTopics();
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', () => routeTo(location.hash));

// Hero 3D Sprint Deck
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
  document.getElementById('q-prob').textContent = `${q.prob}% Probable · ${q.freq}`;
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

  let oddsText = '';
  if (ok) {
    streak += 1;
    score += 4;
    const before = baseOdds;
    baseOdds = clamp(baseOdds + 2, 40, 96);
    subjReadiness[q.subject] = clamp(subjReadiness[q.subject] + 3, 35, 97);
    oddsText = `Selection Odds: ${before}% → ${baseOdds}% (+${baseOdds - before}%)`;
    const rect = ev?.currentTarget?.getBoundingClientRect?.() || deckStage.getBoundingClientRect();
    burstSparks(rect.left + rect.width / 2, rect.top + rect.height / 2, '#34d399');
    spawnScorePop(deckStage, '+4 · Odds ↑', true);
    popHud(document.getElementById('hud-streak'));
    popHud(document.getElementById('hud-odds'));
  } else {
    streak = 0;
    score -= 1;
    const before = baseOdds;
    baseOdds = clamp(baseOdds - 1, 40, 96);
    oddsText = `Selection Odds: ${before}% → ${baseOdds}% (flagged to fix)`;
    spawnScorePop(deckStage, '-1', false);
    card3d.classList.add('is-shake');
    setTimeout(() => card3d.classList.remove('is-shake'), 380);
    const ch = CHAPTERS.find((c) => c.id === q.chapterId);
    if (ch) {
      ch.priority = Math.min(99, ch.priority + 10);
      ch.issue = 'Just missed (-1)';
    }
  }

  updateHud();
  renderFocusPage();
  const badge = document.getElementById('verdict-badge');
  badge.textContent = ok ? 'Correct · +4 marks' : 'Missed · -1 mark';
  badge.className = `verdict-badge ${ok ? 'verdict-badge--ok' : 'verdict-badge--bad'}`;
  document.getElementById('back-prob').textContent = `${q.prob}% Probable`;
  document.getElementById('back-topic').textContent = `${q.tag} · ${q.level} · ${q.freq}`;
  document.getElementById('back-steps').innerHTML = `<strong>2-Line Shortcut</strong>${q.shortcut}`;
  document.getElementById('back-bump').innerHTML = `<span><strong>${oddsText}</strong></span><span class="num">🔥 ${streak} streak</span>`;

  document.getElementById('next-q-btn').textContent = deckIdx < SPRINT_DECK.length - 1 ? 'Next Question →' : 'Restart Sprint ↻';
  const topicMockBtn = document.getElementById('back-mock-btn');
  topicMockBtn.onclick = () => startDynamicMock({
    title: `Topic Mock · ${CHAPTERS.find((c) => c.id === q.chapterId)?.name || q.tag}`,
    subject: q.subject,
    chapterIds: [q.chapterId],
    examType: 'adv',
    mode: 'highprob',
    count: 10,
  });

  setTimeout(() => card3d.classList.add('is-flipped'), 240);
}

document.getElementById('next-q-btn').addEventListener('click', () => {
  deckIdx = (deckIdx + 1) % SPRINT_DECK.length;
  if (deckIdx === 0) deckResults.fill(null);
  renderDeck();
});

window.addEventListener('keydown', (e) => {
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
  if (location.hash === '#exam') return;
  if (['1', '2', '3', '4'].includes(e.key) && !card3d.classList.contains('is-flipped')) {
    const btn = document.querySelectorAll('#q-opts .opt-btn')[Number(e.key) - 1];
    if (btn && !btn.disabled) btn.click();
  } else if (e.key === 'Enter' && card3d.classList.contains('is-flipped')) {
    document.getElementById('next-q-btn').click();
  }
});

// ==================== HOME QUICK DYNAMIC MOCK BUILDER ====================
let homeSubj = 'all';
let homeSelectedTopics = new Set(['limits', 'optics']);
let homeLen = 5;

function renderHomeBuilder() {
  const pool = CHAPTERS
    .filter((c) => homeSubj === 'all' || c.subject === homeSubj)
    .sort((a, b) => b.prob - a.prob)
    .slice(0, 6);

  const validIds = new Set(pool.map((c) => c.id));
  homeSelectedTopics.forEach((id) => { if (!validIds.has(id)) homeSelectedTopics.delete(id); });
  if (homeSelectedTopics.size === 0 && pool[0]) homeSelectedTopics.add(pool[0].id);

  const host = document.getElementById('home-topic-chips');
  host.innerHTML = pool.map((c) => {
    const sel = homeSelectedTopics.has(c.id);
    return `<button type="button" class="ch-chip ch-chip--prob" aria-pressed="${sel}" data-htopic="${c.id}"><span>${c.name}</span><em>${c.prob}%</em></button>`;
  }).join('');

  host.querySelectorAll('[data-htopic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.htopic;
      if (homeSelectedTopics.has(id) && homeSelectedTopics.size > 1) homeSelectedTopics.delete(id);
      else homeSelectedTopics.add(id);
      renderHomeBuilder();
    });
  });

  const picked = CHAPTERS.filter((c) => homeSelectedTopics.has(c.id));
  const avgProb = picked.length ? Math.round(picked.reduce((s, c) => s + c.prob, 0) / picked.length) : 94;
  const names = picked.slice(0, 2).map((c) => c.name).join(' + ') + (picked.length > 2 ? ` + ${picked.length - 2} more` : '');
  document.getElementById('home-mock-meta').textContent = `${homeLen} high-probability Qs · ${names} · ${avgProb}% avg exam probability`;
}

document.querySelectorAll('[data-home-subj]').forEach((b) => {
  b.addEventListener('click', () => {
    homeSubj = b.dataset.homeSubj;
    document.querySelectorAll('[data-home-subj]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    homeSelectedTopics.clear();
    renderHomeBuilder();
  });
});

document.querySelectorAll('[data-home-len]').forEach((b) => {
  b.addEventListener('click', () => {
    homeLen = Number(b.dataset.homeLen);
    document.querySelectorAll('[data-home-len]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    renderHomeBuilder();
  });
});

document.getElementById('home-launch-mock').addEventListener('click', () => {
  const ids = [...homeSelectedTopics];
  const label = homeSubj === 'all' ? 'Custom Topic Mock' : `${SUBJ_LABEL[homeSubj]} Topic Mock`;
  startDynamicMock({ title: label, subject: homeSubj, chapterIds: ids, examType: 'adv', mode: 'highprob', count: homeLen });
});

// ==================== FULL DYNAMIC MOCK STUDIO ====================
let studioExam = 'adv';
let studioSubj = 'all';
let studioPreset = 'highprob';
let studioMode = 'highprob';
let studioLen = 10;
let studioSelected = new Set(['limits', 'coord', 'organic-o', 'optics']);

function applyStudioPreset(preset) {
  studioPreset = preset;
  const pool = CHAPTERS.filter((c) => studioSubj === 'all' || c.subject === studioSubj);
  let chosen;
  if (preset === 'weakest') chosen = [...pool].sort((a, b) => b.priority - a.priority).slice(0, 4);
  else if (preset === 'blitz') chosen = [...pool].sort((a, b) => b.prob - a.prob).slice(0, 2);
  else chosen = [...pool].sort((a, b) => b.prob - a.prob).slice(0, 4);

  studioSelected = new Set(chosen.map((c) => c.id));
  if (preset === 'blitz') {
    studioLen = 10;
    document.querySelectorAll('[data-studio-len]').forEach((b) => b.setAttribute('aria-selected', String(Number(b.dataset.studioLen) === 10)));
  }
  renderStudioTopics();
}

function renderStudioTopics() {
  const grid = document.getElementById('studio-topic-grid');
  if (!grid) return;
  const rows = CHAPTERS
    .filter((c) => studioSubj === 'all' || c.subject === studioSubj)
    .sort((a, b) => b.prob - a.prob)
    .slice(0, 12);

  grid.innerHTML = rows.map((c) => {
    const sel = studioSelected.has(c.id);
    return `
      <button type="button" class="topic-pick-card" aria-pressed="${sel}" data-studio-topic="${c.id}">
        <div class="topic-pick-top">
          <span class="subj-pill subj-pill--${SUBJ_CLASS[c.subject]}" style="padding:3px 8px; font-size:11px">${SUBJ_LABEL[c.subject]}</span>
          <span class="prob-badge-sm">${c.prob}% Prob.</span>
        </div>
        <div class="topic-pick-name">${c.name}</div>
        <div class="topic-pick-meta">
          <span>${c.yrs} yrs · ${c.issue}</span>
          <span>${sel ? '✓ Added' : '+ Add'}</span>
        </div>
      </button>`;
  }).join('');

  grid.querySelectorAll('[data-studio-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.studioTopic;
      if (studioSelected.has(id) && studioSelected.size > 1) studioSelected.delete(id);
      else studioSelected.add(id);
      renderStudioTopics();
    });
  });

  updateStudioBlueprint();
}

function updateStudioBlueprint() {
  const picked = CHAPTERS.filter((c) => studioSelected.has(c.id));
  const avgProb = picked.length ? Math.round(picked.reduce((s, c) => s + c.prob, 0) / picked.length) : 92;
  const examLabel = studioExam === 'main' ? 'JEE Main' : 'JEE Advanced';
  const subjText = studioSubj === 'all' ? 'Mixed Core' : SUBJ_LABEL[studioSubj];
  const modeLabel = studioMode === 'adaptive' ? 'Adaptive Weak-Spot' : studioMode === 'hard' ? 'Hard L4–L5' : 'High-Prob 85%+';
  const mins = studioLen === 54 ? 180 : studioLen === 25 ? 45 : 20;
  const estGain = studioLen >= 54 ? '+7%' : studioLen >= 25 ? '+5%' : '+4%';

  document.getElementById('studio-sel-count').textContent = `${picked.length} topic${picked.length === 1 ? '' : 's'} selected`;
  document.getElementById('bp-badge').textContent = `DYNAMIC MOCK · ${avgProb}% HIGH-PROB`;
  document.getElementById('bp-title').textContent = `${examLabel} · ${subjText} Dynamic Test`;
  document.getElementById('bp-topics').textContent = picked.map((c) => c.name).slice(0, 4).join(', ') + (picked.length > 4 ? ` +${picked.length - 4} more` : '');
  document.getElementById('bp-match').textContent = `${avgProb}%`;
  document.getElementById('bp-count').textContent = String(studioLen);
  document.getElementById('bp-gain').textContent = estGain;

  const bd = document.getElementById('bp-breakdown');
  bd.innerHTML = `
    <div class="bp-line"><span>Mode</span><strong class="num">${modeLabel}</strong></div>
    <div class="bp-line"><span>Timer &amp; Marking</span><strong class="num">${mins} min · +4 / -1</strong></div>
    <div class="bp-line"><span>Selection Odds Effect</span><strong class="num" style="color:var(--ok)">Live update on submit</strong></div>`;
}

document.querySelectorAll('[data-studio-exam]').forEach((b) => {
  b.addEventListener('click', () => {
    studioExam = b.dataset.studioExam;
    document.querySelectorAll('[data-studio-exam]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    updateStudioBlueprint();
  });
});

document.querySelectorAll('[data-studio-subj]').forEach((b) => {
  b.addEventListener('click', () => {
    studioSubj = b.dataset.studioSubj;
    document.querySelectorAll('[data-studio-subj]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    applyStudioPreset(studioPreset);
  });
});

document.querySelectorAll('[data-studio-preset]').forEach((b) => {
  b.addEventListener('click', () => {
    document.querySelectorAll('[data-studio-preset]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    applyStudioPreset(b.dataset.studioPreset);
  });
});

document.querySelectorAll('[data-studio-mode]').forEach((b) => {
  b.addEventListener('click', () => {
    studioMode = b.dataset.studioMode;
    document.querySelectorAll('[data-studio-mode]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    updateStudioBlueprint();
  });
});

document.querySelectorAll('[data-studio-len]').forEach((b) => {
  b.addEventListener('click', () => {
    studioLen = Number(b.dataset.studioLen);
    document.querySelectorAll('[data-studio-len]').forEach((x) => x.setAttribute('aria-selected', String(x === b)));
    updateStudioBlueprint();
  });
});

document.getElementById('studio-launch-btn').addEventListener('click', () => {
  const title = document.getElementById('bp-title').textContent;
  startDynamicMock({
    title,
    subject: studioSubj,
    chapterIds: [...studioSelected],
    examType: studioExam,
    mode: studioMode,
    count: studioLen,
  });
});

document.querySelectorAll('[data-start-exam]').forEach((b) => {
  b.addEventListener('click', () => startDynamicMock({
    title: b.dataset.startExam,
    subject: 'all',
    chapterIds: [],
    examType: b.dataset.startExam.includes('Main') ? 'main' : 'adv',
    mode: 'highprob',
    count: Number(b.dataset.examLen || 10),
  }));
});

// ==================== LIVE SUCCESS ODDS & WEAK TOPICS ====================
function focusRowsHtml(list) {
  return list.map((ch, idx) => `
    <div class="fbar-row ${idx === 0 ? 'is-top' : ''}">
      <span class="fbar-rank">#${idx + 1}</span>
      <div>
        <div class="fbar-title">${ch.name} <span class="prob-badge-sm" style="margin-left:6px">${ch.prob}% Prob.</span></div>
        <div class="fbar-sub">${SUBJ_LABEL[ch.subject]} · ${ch.issue} · ${ch.yrs} yrs</div>
        <div class="fbar-track"><div class="fbar-fill" style="width:${ch.priority}%; background:${idx === 0 ? 'var(--accent)' : SUBJ_COLOR[ch.subject]}"></div></div>
      </div>
      <button class="btn btn--sm" type="button" data-focus-drill="${ch.id}">Mock Topic →</button>
    </div>`).join('');
}

function renderFocusPage() {
  const sorted = [...CHAPTERS].sort((a, b) => (b.priority * 0.65 + b.prob * 0.35) - (a.priority * 0.65 + a.prob * 0.35));
  const full = document.getElementById('focus-full-list');
  if (full) full.innerHTML = focusRowsHtml(sorted.slice(0, 6));

  const topCh = sorted[0];
  const nextText = document.getElementById('focus-next-text');
  const nextBtn = document.getElementById('focus-next-mock');
  if (nextText && topCh) {
    nextText.textContent = `Take a 10-question dynamic mock on ${topCh.name} (${topCh.prob}% exam probability) to close your #1 blind spot and gain ~+4% odds.`;
  }
  if (nextBtn && topCh) {
    nextBtn.onclick = () => startDynamicMock({
      title: `ROI Topic Mock · ${topCh.name}`,
      subject: topCh.subject,
      chapterIds: [topCh.id],
      examType: 'adv',
      mode: 'adaptive',
      count: 10,
    });
  }

  document.querySelectorAll('[data-focus-drill]').forEach((b) => {
    const ch = CHAPTERS.find((c) => c.id === b.dataset.focusDrill);
    b.addEventListener('click', () => startDynamicMock({
      title: `Focus Dynamic Mock · ${ch?.name || 'JEE'}`,
      subject: ch?.subject || 'all',
      chapterIds: ch ? [ch.id] : [],
      examType: 'adv',
      mode: 'adaptive',
      count: 10,
    }));
  });
  syncOddsDisplays();
}

function renderRingsInto(elId) {
  const host = document.getElementById(elId);
  if (!host) return;
  const rings = [
    { name: 'Single MCQ', lvl: 'L3 Ready', pct: 76, color: '#38bdf8' },
    { name: 'Multi MCQ', lvl: 'L2 → L3', pct: 58, color: '#ff7a18' },
    { name: 'Numerical', lvl: 'L2 Ready', pct: 64, color: '#34d399' },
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

// ==================== 3D INTERACTIVE PROBABILITY RADAR GLOBE ====================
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
  document.getElementById('insp-prob').textContent = `${ch.prob}% Exam Prob.`;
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
      <td class="num"><strong style="color:#ffb876">${c.prob}%</strong></td>
      ${c.byYear.map((v) => `<td class="num"><span class="heat-cell" data-v="${v >= 5 ? 3 : v >= 3 ? 2 : v >= 1 ? 1 : 0}">${v}</span></td>`).join('')}
      <td class="num"><strong>${c.qs}</strong></td>
      <td><button class="btn btn--sm" type="button" data-atlas-drill="${c.id}">Dynamic Mock</button></td>
    </tr>`).join('');
  tbody.querySelectorAll('[data-atlas-drill]').forEach((b) => {
    const ch = CHAPTERS.find((x) => x.id === b.dataset.atlasDrill);
    b.addEventListener('click', () => startDynamicMock({
      title: `Radar Dynamic Mock · ${ch?.name || ''}`,
      subject: ch?.subject || 'all',
      chapterIds: ch ? [ch.id] : [],
      examType: 'adv',
      mode: 'highprob',
      count: 10,
    }));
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
  startDynamicMock({
    title: `Topic Dynamic Mock · ${selectedNode.name}`,
    subject: selectedNode.subject,
    chapterIds: [selectedNode.id],
    examType: 'adv',
    mode: 'highprob',
    count: 10,
  });
});

document.getElementById('export-csv').addEventListener('click', () => {
  const header = 'Chapter,Subject,ExamProbability,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,Total,Share\n';
  const body = CHAPTERS.map((c) => `"${c.name}",${c.subject},${c.prob}%,${c.byYear.join(',')},${c.qs},${c.share}`).join('\n');
  const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'jee-atlas-high-probability-2017-2026.csv';
  a.click();
});

// ==================== DYNAMIC CBT EXAM ENGINE + RESULTS ====================
let examTitle = 'Dynamic Topic Mock';
let examQueue = [...QUESTION_BANK];
let examQIdx = 0;
let examAnswers = [];
let examFlags = [];
let examSecs = 1200;
let examTick = null;

function buildDynamicQueue({ subject = 'all', chapterIds = [], mode = 'highprob' }) {
  const chSet = new Set(chapterIds);
  const scored = QUESTION_BANK.map((q) => {
    let rank = q.prob;
    if (chSet.has(q.chapterId)) rank += 200;
    if (subject !== 'all' && q.subject === subject) rank += 100;
    const ch = CHAPTERS.find((c) => c.id === q.chapterId);
    if (mode === 'adaptive' && ch) rank += ch.priority * 0.6;
    if (mode === 'hard' && q.level.includes('4')) rank += 40;
    return { q, rank };
  }).sort((a, b) => b.rank - a.rank);
  return scored.map((x) => x.q);
}

function startDynamicMock(opts = {}) {
  const count = opts.count || 10;
  examTitle = opts.title || 'Dynamic Topic Mock';
  examQueue = buildDynamicQueue(opts);
  examQIdx = 0;
  examAnswers = new Array(count).fill(null);
  examFlags = new Array(count).fill(false);
  examSecs = count >= 54 ? 10800 : count >= 25 ? 2700 : count >= 15 ? 1800 : 1200;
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
  document.getElementById('exam-prob').textContent = `${q.prob}% Probable · ${q.freq}`;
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
  let missedChapterId = null;

  const rowsHtml = examAnswers.map((pick, i) => {
    const q = examQueue[i % examQueue.length];
    if (pick === null) {
      skipped += 1;
      return `<div class="res-row"><strong>Q${i + 1} · ${q.tag} (${q.prob}% Probable) — Skipped (0)</strong><span>${q.shortcut}</span></div>`;
    }
    if (pick === q.correct) {
      right += 1; total += 4;
      subjReadiness[q.subject] = clamp(subjReadiness[q.subject] + 2, 35, 97);
      return `<div class="res-row is-ok"><strong>Q${i + 1} · ${q.tag} (${q.prob}% Probable) — Correct (+4)</strong><span>${q.shortcut}</span></div>`;
    }
    wrong += 1; total -= 1;
    if (!missedChapterId) missedChapterId = q.chapterId;
    const ch = CHAPTERS.find((c) => c.id === q.chapterId);
    if (ch) { ch.priority = Math.min(99, ch.priority + 10); ch.issue = 'Missed in mock'; }
    return `<div class="res-row is-bad"><strong>Q${i + 1} · ${q.tag} (${q.prob}% Probable) — Wrong (-1)</strong><span>${q.shortcut}</span></div>`;
  }).join('');

  const beforeOdds = baseOdds;
  const delta = right > 0 ? Math.min(7, right * 2 - wrong) : wrong > 0 ? -1 : 0;
  baseOdds = clamp(baseOdds + delta, 40, 96);
  score += total;
  updateHud();
  popHud(document.getElementById('hud-odds'));
  renderFocusPage();

  const deltaLabel = delta >= 0 ? `+${delta}%` : `${delta}%`;
  const deltaColor = delta >= 0 ? 'var(--ok)' : 'var(--bad)';
  document.getElementById('res-title').textContent = `${examTitle} · Results`;
  document.getElementById('res-kpis').innerHTML = `
    <div class="kpi-tile"><strong class="num">${total} / ${examAnswers.length * 4}</strong><span>Score</span></div>
    <div class="kpi-tile"><strong class="num" style="color:var(--ok)">${right}</strong><span>Correct (+4)</span></div>
    <div class="kpi-tile"><strong class="num" style="color:var(--bad)">${wrong}</strong><span>Wrong (-1)</span></div>
    <div class="kpi-tile"><strong class="num" style="color:${deltaColor}">${beforeOdds}% → ${baseOdds}% (${deltaLabel})</strong><span>Selection Odds</span></div>`;
  document.getElementById('res-list').innerHTML = rowsHtml;

  const targetCh = CHAPTERS.find((c) => c.id === missedChapterId) || [...CHAPTERS].sort((a, b) => b.priority - a.priority)[0];
  const fixBtn = document.getElementById('res-fix-btn');
  fixBtn.textContent = missedChapterId ? `Mock Missed Topic: ${targetCh.name} →` : `Mock Next High-Prob Topic →`;
  fixBtn.onclick = () => startDynamicMock({
    title: `Targeted Retry · ${targetCh.name}`,
    subject: targetCh.subject,
    chapterIds: [targetCh.id],
    examType: 'adv',
    mode: 'adaptive',
    count: 10,
  });

  location.hash = '#results';
  burstSparks(window.innerWidth / 2, 180, '#34d399');
});

// 3D Tilt Cards
document.querySelectorAll('.tilt-card').forEach((card) => {
  card.addEventListener('pointermove', (e) => {
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    card.style.transform = `perspective(900px) rotateX(${((0.5 - py) * 5).toFixed(2)}deg) rotateY(${((px - 0.5) * 5).toFixed(2)}deg)`;
    card.style.setProperty('--tx', `${(px * 100).toFixed(1)}%`);
    card.style.setProperty('--ty', `${(py * 100).toFixed(1)}%`);
  });
  card.addEventListener('pointerleave', () => { card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)'; });
});

// All-Access billing switcher
document.querySelectorAll('[data-bill]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-bill]').forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    const monthly = btn.dataset.bill === 'monthly';
    document.getElementById('p-all-val').textContent = monthly ? '₹249' : '₹999';
    document.getElementById('p-all-sub').textContent = monthly ? 'Per month · Cancel anytime' : 'One payment until JEE 2027 · Zero auto-renewal';
  });
});

// Boot
renderDeck();
renderHomeBuilder();
renderStudioTopics();
renderFocusPage();
renderRingsInto('focus-rings');
renderInspector(selectedNode);
renderAtlasTable();
updateHud();
routeTo(location.hash || '#landing');
requestAnimationFrame(drawGlobe);
