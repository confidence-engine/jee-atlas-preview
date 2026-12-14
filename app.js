// JEE Atlas — Warm Daylight Studio (Starter Diagnostic, Dynamic Mocks, Cutoff Curve & 10-Yr Radar)

const CHAPTERS = [
  { id: 'limits', name: 'Limits, Continuity & Diff.', short: 'Limits & Diff.', subject: 'mathematics', qs: 49, yrs: 10, share: '13.9%', prob: 96, byYear: [5, 4, 5, 6, 5, 5, 5, 4, 6, 4], priority: 92 },
  { id: 'coord', name: 'Coordinate Geometry', short: 'Coordinate', subject: 'mathematics', qs: 46, yrs: 10, share: '13.1%', prob: 95, byYear: [5, 5, 5, 4, 6, 4, 5, 4, 3, 5], priority: 84 },
  { id: 'organic-o', name: 'Organic Compounds (O)', short: 'Organic (O)', subject: 'chemistry', qs: 45, yrs: 10, share: '12.8%', prob: 94, byYear: [4, 4, 4, 4, 4, 4, 4, 8, 4, 5], priority: 79 },
  { id: 'optics', name: 'Optics', short: 'Optics', subject: 'physics', qs: 39, yrs: 10, share: '11.1%', prob: 93, byYear: [4, 3, 4, 4, 3, 4, 3, 6, 3, 5], priority: 88 },
  { id: 'pblock', name: 'p-Block Elements', short: 'p-Block', subject: 'chemistry', qs: 39, yrs: 10, share: '11.1%', prob: 92, byYear: [5, 4, 5, 4, 4, 4, 4, 3, 3, 3], priority: 71 },
  { id: 'rotation', name: 'Rotational Motion', short: 'Rotation', subject: 'physics', qs: 31, yrs: 10, share: '8.8%', prob: 92, byYear: [4, 3, 3, 3, 3, 4, 3, 2, 1, 5], priority: 86 },
  { id: 'electro', name: 'Electrostatics', short: 'Electrostatics', subject: 'physics', qs: 35, yrs: 10, share: '9.9%', prob: 91, byYear: [3, 4, 3, 4, 3, 4, 2, 5, 4, 3], priority: 74 },
  { id: 'integral', name: 'Integral Calculus', short: 'Integrals', subject: 'mathematics', qs: 35, yrs: 10, share: '9.9%', prob: 90, byYear: [4, 3, 4, 4, 3, 4, 4, 4, 2, 3], priority: 68 },
  { id: 'prob', name: 'Statistics & Probability', short: 'Probability', subject: 'mathematics', qs: 33, yrs: 10, share: '9.4%', prob: 89, byYear: [3, 4, 3, 3, 4, 4, 3, 3, 3, 3], priority: 62 },
  { id: 'bonding', name: 'Chemical Bonding', short: 'Bonding', subject: 'chemistry', qs: 26, yrs: 10, share: '7.4%', prob: 89, byYear: [2, 3, 3, 2, 3, 2, 1, 4, 3, 3], priority: 59 },
  { id: 'thermo', name: 'Thermodynamics', short: 'Thermo', subject: 'physics', qs: 32, yrs: 10, share: '9.1%', prob: 88, byYear: [3, 3, 3, 4, 3, 3, 3, 2, 4, 4], priority: 76 },
  { id: 'matrices', name: 'Matrices & Determinants', short: 'Matrices', subject: 'mathematics', qs: 29, yrs: 10, share: '8.2%', prob: 87, byYear: [3, 3, 3, 3, 3, 3, 3, 3, 2, 3], priority: 66 },
];

const QUESTION_BANK = [
  {
    id: 'q-rot-1', chapterId: 'rotation', subject: 'physics', topic: 'Physics · Rotational Motion',
    pattern: 'Rolling without slipping', format: 'Single MCQ', level: 2, prob: 92, yrs: 10,
    stem: 'A solid sphere rolls without slipping down a 30° incline (g = 9.8 m/s²). What is the acceleration of its centre of mass?',
    opts: ['3.50 m/s²', '4.90 m/s²', '2.45 m/s²', '6.86 m/s²'], correct: 0,
    shortcut: 'a = g sin θ / (1 + k) with k = 2/5 for a solid sphere, so a = 4.9 / 1.4 = 3.50 m/s².',
  },
  {
    id: 'q-lim-1', chapterId: 'limits', subject: 'mathematics', topic: 'Maths · Limits & Continuity',
    pattern: 'Small-angle trigonometric limits', format: 'Numerical', level: 1, prob: 96, yrs: 10,
    stem: 'Evaluate lim (x → 0) of (1 − cos 4x) / x².',
    opts: ['4', '8', '2', '16'], correct: 1,
    shortcut: '1 − cos(ax) ≈ a²x² / 2 near 0. With a = 4, limit = 16 / 2 = 8.',
  },
  {
    id: 'q-opt-1', chapterId: 'optics', subject: 'physics', topic: 'Physics · Optics',
    pattern: 'Lens immersion & refraction', format: 'One or more', level: 3, prob: 93, yrs: 10,
    stem: 'A thin convex lens (f = 20 cm, μ = 1.5) is immersed in a liquid of refractive index 1.5. Its new focal length becomes:',
    opts: ['20 cm', '40 cm', 'Zero', 'Infinity'], correct: 3,
    shortcut: '1/f ∝ (μ_lens / μ_liq − 1). When both equal 1.5, 1/f = 0 so f = infinity.',
  },
  {
    id: 'q-org-1', chapterId: 'organic-o', subject: 'chemistry', topic: 'Chemistry · Organic Compounds (O)',
    pattern: 'Iodoform & Tollens tests', format: 'Single MCQ', level: 2, prob: 94, yrs: 10,
    stem: 'Which carbonyl compound gives a yellow precipitate with I₂/NaOH and also reduces Tollens’ reagent?',
    opts: ['Propanone', 'Benzaldehyde', 'Ethanal', 'Pentan-3-one'], correct: 2,
    shortcut: 'Iodoform needs CH₃−CO− and Tollens needs −CHO. Only ethanal (CH₃CHO) has both.',
  },
  {
    id: 'q-mat-1', chapterId: 'matrices', subject: 'mathematics', topic: 'Maths · Matrices & Determinants',
    pattern: 'Adjoint determinant identities', format: 'One or more', level: 3, prob: 87, yrs: 10,
    stem: 'If A is a 3×3 matrix with det(A) = 4, what is the value of det(adj(A))?',
    opts: ['16', '4', '64', '12'], correct: 0,
    shortcut: 'det(adj A) = (det A)^(n − 1) = 4² = 16.',
  },
  {
    id: 'q-el-1', chapterId: 'electro', subject: 'physics', topic: 'Physics · Electrostatics',
    pattern: 'Dipole torque & Gauss flux', format: 'One or more', level: 3, prob: 91, yrs: 10,
    stem: 'Work required to rotate an electric dipole p from stable equilibrium (0°) to unstable equilibrium (180°) in uniform field E:',
    opts: ['pE', '2pE', 'Zero', '-pE'], correct: 1,
    shortcut: 'W = U_f − U_i = (−pE cos 180°) − (−pE cos 0°) = 2pE.',
  },
  {
    id: 'q-bnd-1', chapterId: 'bonding', subject: 'chemistry', topic: 'Chemistry · Chemical Bonding',
    pattern: 'Molecular orbital bond order', format: 'Matching', level: 2, prob: 89, yrs: 10,
    stem: 'Which species is both paramagnetic and has bond order 2.5 according to Molecular Orbital Theory?',
    opts: ['N₂', 'O₂²⁻', 'NO', 'CO'], correct: 2,
    shortcut: 'NO has 15 electrons (unpaired electron → paramagnetic) and bond order (10 − 5) / 2 = 2.5.',
  },
  {
    id: 'q-pb-1', chapterId: 'pblock', subject: 'chemistry', topic: 'Chemistry · p-Block Elements',
    pattern: 'Oxyacid structure & basicity', format: 'Numerical', level: 3, prob: 92, yrs: 10,
    stem: 'The number of P−H bonds present in hypophosphorous acid (H₃PO₂) is:',
    opts: ['0', '1', '2', '3'], correct: 2,
    shortcut: 'H₃PO₂ has one P=O, one P−OH, and two P−H bonds.',
  },
  {
    id: 'q-coord-1', chapterId: 'coord', subject: 'mathematics', topic: 'Maths · Coordinate Geometry',
    pattern: 'Conic tangents in slope form', format: 'One or more', level: 4, prob: 95, yrs: 10,
    stem: 'If the tangent to y² = 12x is perpendicular to x + 2y = 5, what is the point of contact?',
    opts: ['(3/4, 3)', '(3, -6)', '(12, 12)', '(3, 6)'], correct: 0,
    shortcut: 'For y² = 4ax (a = 3) with tangent slope m = 2, point is (a/m², 2a/m) = (3/4, 3).',
  },
  {
    id: 'q-prob-1', chapterId: 'prob', subject: 'mathematics', topic: 'Maths · Statistics & Probability',
    pattern: 'Conditional probability & Bayes', format: 'Numerical', level: 2, prob: 89, yrs: 10,
    stem: 'Two fair dice are thrown simultaneously. What is the probability of getting a sum greater than 9?',
    opts: ['1/6', '1/12', '5/36', '1/9'], correct: 0,
    shortcut: 'Sums > 9 are 10 (3), 11 (2), 12 (1) → 6/36 = 1/6.',
  },
  {
    id: 'q-thm-1', chapterId: 'thermo', subject: 'physics', topic: 'Physics · Thermodynamics',
    pattern: 'Isothermal & adiabatic PV work', format: 'Matching', level: 4, prob: 88, yrs: 10,
    stem: '2 mol ideal gas expands isothermally & reversibly at 300 K from 2 L to 20 L. Work magnitude (R = 8.314, ln 10 = 2.303):',
    opts: ['5.74 kJ', '22.98 kJ', '11.49 kJ', '8.31 kJ'], correct: 2,
    shortcut: '|W| = nRT ln(V₂/V₁) = 2 × 8.314 × 300 × 2.303 = 11.49 kJ.',
  },
  {
    id: 'q-int-1', chapterId: 'integral', subject: 'mathematics', topic: 'Maths · Integral Calculus',
    pattern: 'King’s property definite integrals', format: 'Single MCQ', level: 5, prob: 90, yrs: 10,
    stem: 'Evaluate the definite integral ∫₀^(π/2) [sin x / (sin x + cos x)] dx.',
    opts: ['π/2', 'π/4', 'π', '1'], correct: 1,
    shortcut: 'By King’s property (f(x) + f(π/2 − x) = 1), 2I = π/2 → I = π/4.',
  },
];

const PATTERNS = [
  { id: 'pat-flux', chapterId: 'electro', subject: 'physics', name: 'Dipole torque & Gauss flux', yrs: '10/10 yrs', status: 'practise' },
  { id: 'pat-lens', chapterId: 'optics', subject: 'physics', name: 'Lens immersion & refraction', yrs: '10/10 yrs', status: 'cracked' },
  { id: 'pat-iodo', chapterId: 'organic-o', subject: 'chemistry', name: 'Iodoform & Tollens tests', yrs: '9/10 yrs', status: 'cracked' },
  { id: 'pat-king', chapterId: 'integral', subject: 'mathematics', name: 'King’s property definite integrals', yrs: '10/10 yrs', status: 'practise' },
];

const formatLevels = {
  'Single MCQ': 3,
  'One or more': 2,
  'Numerical': 3,
  'Matching': 2,
};

const SUBJ_COLOR = { physics: '#2563eb', chemistry: '#c84b1a', mathematics: '#15803d' };
const SUBJ_LABEL = { physics: 'Physics', chemistry: 'Chemistry', mathematics: 'Maths' };
const DOT_CLASS = { physics: 'dot-phys', chemistry: 'dot-chem', mathematics: 'dot-math' };

// Global Live State
let baseOdds = 68;
let pacePerWeek = 4;
let activeTab = 'starter';
let starterExam = 'adv';
let bubbleFilter = 'all';
let matrixFilter = 'all';
let examType = 'adv';
let mockLen = 10;
let selectedTopics = new Set(['limits', 'optics', 'organic-o']);
const subjReadiness = { physics: 66, chemistry: 71, mathematics: 64 };

function clamp(v, lo, hi) {
  return Math.max(lo, Math.min(hi, v));
}

function oddsToPctile(odds) {
  return `${Math.min(99.7, 90.4 + (odds - 50) * 0.21).toFixed(1)}%ile`;
}

function syncGlobalOdds() {
  const navOdds = document.getElementById('nav-odds');
  const meterPct = document.getElementById('meter-pct');
  const meterFill = document.getElementById('meter-fill');
  if (navOdds) navOdds.textContent = `${baseOdds}% odds`;
  if (meterPct) meterPct.textContent = `${baseOdds}%`;
  if (meterFill) {
    meterFill.style.width = `${baseOdds}%`;
    meterFill.classList.toggle('is-cutoff', baseOdds >= 90);
  }
  renderCutoffCurve();
  renderSubjectBars();
  renderStarterDiagnostics();
}

// ==================== WORKSPACE TABS & NAVIGATION ====================
function setWorkspaceTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.studio-tabs [data-tab]').forEach((b) => {
    b.setAttribute('aria-selected', String(b.dataset.tab === tab));
  });
  ['starter', 'builder', 'odds', 'quick'].forEach((name) => {
    const panel = document.getElementById(`tab-${name}`);
    if (panel) panel.hidden = name !== tab;
  });
  if (tab === 'builder') requestAnimationFrame(resizeBubbles);
  if (tab === 'odds') renderCutoffCurve();
}

document.querySelectorAll('.studio-tabs [data-tab]').forEach((b) => {
  b.addEventListener('click', () => setWorkspaceTab(b.dataset.tab));
});

document.querySelectorAll('[data-jump-tab]').forEach((a) => {
  a.addEventListener('click', () => setWorkspaceTab(a.dataset.jumpTab));
});

document.getElementById('hero-starter-btn').addEventListener('click', () => {
  setWorkspaceTab('starter');
  document.getElementById('workspace').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('hero-build-btn').addEventListener('click', () => {
  setWorkspaceTab('builder');
  document.getElementById('workspace').scrollIntoView({ behavior: 'smooth' });
});

document.getElementById('top-start-mock').addEventListener('click', () => launchBuilderMock());
document.getElementById('pass-start-btn').addEventListener('click', () => launchBuilderMock());

// ==================== STARTER DIAGNOSTIC (SOUL OF #/start) ====================
document.querySelectorAll('[data-starter-exam]').forEach((btn) => {
  btn.addEventListener('click', () => {
    starterExam = btn.dataset.starterExam;
    document.querySelectorAll('[data-starter-exam]').forEach((x) => x.setAttribute('aria-selected', String(x === btn)));
    const mins = starterExam === 'main' ? 25 : 30;
    document.querySelectorAll('.starter-dur').forEach((el) => {
      el.textContent = `10 questions · ${mins} minutes`;
    });
  });
});

document.querySelectorAll('[data-starter-subj]').forEach((card) => {
  card.addEventListener('click', () => {
    const subj = card.dataset.starterSubj;
    const examLabel = starterExam === 'main' ? 'JEE Main' : 'JEE Advanced';
    startDynamicMock({
      title: `${examLabel} Starter · ${SUBJ_LABEL[subj]}`,
      subject: subj,
      chapterIds: [],
      count: 10,
      isStarter: true,
    });
  });
});

function renderLadderInto(elId) {
  const host = document.getElementById(elId);
  if (!host) return;
  host.innerHTML = Object.entries(formatLevels).map(([fmt, lvl]) => `
    <div class="ladder-row">
      <span>${fmt}</span>
      <div class="ladder-segs" aria-label="${fmt} Level ${lvl} of 5">
        ${[1, 2, 3, 4, 5].map((n) => `<span class="lseg ${n <= lvl ? 'is-on' : ''}"></span>`).join('')}
      </div>
      <span class="num muted">L${lvl} / L5</span>
    </div>`).join('');
}

function renderStarterDiagnostics() {
  renderLadderInto('starter-ladder');
  const pHost = document.getElementById('starter-patterns');
  if (!pHost) return;
  pHost.innerHTML = PATTERNS.map((p) => `
    <div class="pat-row">
      <div>
        <div class="pat-name">${p.name}</div>
        <div class="pat-meta num">${SUBJ_LABEL[p.subject]} · ${p.yrs}</div>
      </div>
      <div class="pat-right">
        <span class="pat-badge ${p.status === 'cracked' ? 'is-cracked' : 'is-practise'}">${p.status === 'cracked' ? 'Cracked' : 'Practise'}</span>
        <button class="btn btn-paper btn-sm" type="button" data-pat-mock="${p.id}">Mock</button>
      </div>
    </div>`).join('');

  pHost.querySelectorAll('[data-pat-mock]').forEach((b) => {
    b.addEventListener('click', () => {
      const pat = PATTERNS.find((x) => x.id === b.dataset.patMock);
      if (!pat) return;
      startDynamicMock({
        title: `Pattern Mock · ${pat.name}`,
        subject: pat.subject,
        chapterIds: [pat.chapterId],
        count: 5,
      });
    });
  });
}

// ==================== ZERO-OVERLAP INTERACTIVE BUBBLE CANVAS ====================
const bubbleStage = document.getElementById('bubble-stage');
const bubbleCanvas = document.getElementById('bubble-canvas');
const bCtx = bubbleCanvas.getContext('2d');
const bubbleTip = document.getElementById('bubble-tip');

const bubbles = CHAPTERS.map((ch) => ({
  ...ch,
  x: 100,
  y: 100,
  tx: 100,
  ty: 100,
  r: 42,
}));

let hoveredBubble = null;
let stageW = 720;
let stageH = 416;

function computeBubbleTargets() {
  const visible = bubbles.filter((b) => bubbleFilter === 'all' || b.subject === bubbleFilter);
  if (!visible.length || !stageW || !stageH) return;

  const cols = visible.length <= 4 ? visible.length : visible.length <= 6 ? 3 : 4;
  const rows = Math.ceil(visible.length / cols);
  const padX = 28;
  const padTop = 24;
  const padBot = 40;
  const availW = Math.max(220, stageW - padX * 2);
  const availH = Math.max(220, stageH - padTop - padBot);

  const cellW = availW / cols;
  const cellH = availH / rows;
  const maxAllowedR = Math.min(cellW, cellH) * 0.43;
  const minR = Math.max(26, maxAllowedR * 0.78);

  visible.forEach((b, idx) => {
    const col = idx % cols;
    const row = Math.floor(idx / cols);
    const ratio = (b.prob - 86) / 10;
    b.r = Math.min(maxAllowedR, minR + ratio * (maxAllowedR - minR));
    const staggerX = cols === 4 && row % 2 === 1 ? 10 : cols === 4 && row % 2 === 0 ? -10 : 0;
    b.tx = padX + cellW * (col + 0.5) + staggerX;
    b.ty = padTop + cellH * (row + 0.5);
  });

  // Snap closer when entering view to avoid crowding from previous filter
  visible.forEach((b) => {
    if (b.x === 100 && b.y === 100) {
      b.x = b.tx;
      b.y = b.ty;
    }
  });
}

function resizeBubbles() {
  const rect = bubbleStage.getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  stageW = rect.width;
  stageH = rect.height;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  bubbleCanvas.width = stageW * dpr;
  bubbleCanvas.height = stageH * dpr;
  bCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  computeBubbleTargets();
}
window.addEventListener('resize', resizeBubbles);

function tickBubbles() {
  if (!document.getElementById('tab-builder').hidden && stageW > 0 && stageH > 0) {
    const visible = bubbles.filter((b) => bubbleFilter === 'all' || b.subject === bubbleFilter);
    computeBubbleTargets();

    // Smooth ease toward clean non-overlapping grid coordinates
    visible.forEach((b) => {
      b.x += (b.tx - b.x) * 0.16;
      b.y += (b.ty - b.y) * 0.16;
    });

    // Strict geometric separation guarantee (4 passes)
    for (let pass = 0; pass < 4; pass++) {
      for (let i = 0; i < visible.length; i++) {
        for (let j = i + 1; j < visible.length; j++) {
          const a = visible[i];
          const b = visible[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const minDist = a.r + b.r + 12;
          if (dist < minDist) {
            const overlap = (minDist - dist) * 0.52;
            const nx = dx / dist;
            const ny = dy / dist;
            a.x -= nx * overlap;
            a.y -= ny * overlap;
            b.x += nx * overlap;
            b.y += ny * overlap;
          }
        }
      }
      visible.forEach((b) => {
        b.x = clamp(b.x, b.r + 14, stageW - b.r - 14);
        b.y = clamp(b.y, b.r + 14, stageH - b.r - 34);
      });
    }

    bCtx.clearRect(0, 0, stageW, stageH);

    const small = stageW < 520;
    visible.forEach((b) => {
      const sel = selectedTopics.has(b.id);
      const hov = hoveredBubble && hoveredBubble.id === b.id;
      const col = SUBJ_COLOR[b.subject];

      bCtx.save();
      bCtx.beginPath();
      bCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      bCtx.fillStyle = sel ? 'rgba(200, 75, 26, 0.12)' : hov ? '#efe9df' : '#fdfbf7';
      bCtx.fill();

      bCtx.lineWidth = sel ? 2.2 : 1.3;
      bCtx.strokeStyle = sel ? '#c84b1a' : hov ? '#1f1b16' : col;
      bCtx.stroke();

      if (sel) {
        bCtx.beginPath();
        bCtx.arc(b.x + b.r * 0.64, b.y - b.r * 0.64, 5, 0, Math.PI * 2);
        bCtx.fillStyle = '#c84b1a';
        bCtx.fill();
      }

      bCtx.textAlign = 'center';
      bCtx.textBaseline = 'middle';
      bCtx.fillStyle = '#1f1b16';
      bCtx.font = `500 ${small || b.r < 38 ? 11 : 12.5}px "Instrument Sans", sans-serif`;
      bCtx.fillText(b.short, b.x, b.y - 7);

      bCtx.fillStyle = sel ? '#c84b1a' : '#7b7266';
      bCtx.font = `500 ${small || b.r < 38 ? 10 : 11.5}px "JetBrains Mono", monospace`;
      bCtx.fillText(`${b.prob}%`, b.x, b.y + 10);
      bCtx.restore();
    });
  }
  requestAnimationFrame(tickBubbles);
}

function findBubbleAt(clientX, clientY) {
  const rect = bubbleCanvas.getBoundingClientRect();
  const mx = clientX - rect.left;
  const my = clientY - rect.top;
  const visible = bubbles.filter((b) => bubbleFilter === 'all' || b.subject === bubbleFilter);
  for (let i = visible.length - 1; i >= 0; i--) {
    const b = visible[i];
    if (Math.hypot(mx - b.x, my - b.y) <= b.r) return b;
  }
  return null;
}

bubbleCanvas.addEventListener('pointermove', (e) => {
  const hit = findBubbleAt(e.clientX, e.clientY);
  if (hit) {
    hoveredBubble = hit;
    bubbleCanvas.style.cursor = 'pointer';
    bubbleTip.hidden = false;
    bubbleTip.textContent = `${hit.name} · ${hit.yrs}/10 yrs · ${hit.qs} Qs`;
    const tx = clamp(hit.x - 80, 12, Math.max(12, stageW - 260));
    const ty = hit.y - hit.r - 36 < 8 ? hit.y + hit.r + 8 : hit.y - hit.r - 36;
    bubbleTip.style.left = `${tx}px`;
    bubbleTip.style.top = `${ty}px`;
  } else {
    hoveredBubble = null;
    bubbleCanvas.style.cursor = 'default';
    bubbleTip.hidden = true;
  }
});

bubbleCanvas.addEventListener('pointerleave', () => {
  hoveredBubble = null;
  bubbleTip.hidden = true;
});

bubbleCanvas.addEventListener('click', (e) => {
  const hit = findBubbleAt(e.clientX, e.clientY);
  if (!hit) return;
  const id = hit.id;
  if (selectedTopics.has(id) && selectedTopics.size > 1) selectedTopics.delete(id);
  else selectedTopics.add(id);
  renderMockStrip();
});

// ==================== MOCK STRIP & BUILDER CONTROLS ====================
function renderMockStrip() {
  const list = CHAPTERS.filter((c) => selectedTopics.has(c.id));
  const cloud = document.getElementById('strip-selected');
  cloud.innerHTML = list.map((c) => `
    <button type="button" class="topic-tag" data-remove-topic="${c.id}">
      ${c.short} <span>×</span>
    </button>`).join('');

  cloud.querySelectorAll('[data-remove-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (selectedTopics.size > 1) {
        selectedTopics.delete(btn.dataset.removeTopic);
        renderMockStrip();
      }
    });
  });

  const avgProb = list.length ? Math.round(list.reduce((s, c) => s + c.prob, 0) / list.length) : 92;
  const estLift = mockLen >= 54 ? '+6%' : mockLen >= 10 ? '+4%' : '+2%';
  document.getElementById('strip-prob').textContent = `${avgProb}%`;
  document.getElementById('strip-gain').textContent = estLift;
}

document.querySelectorAll('[data-bsubj]').forEach((btn) => {
  btn.addEventListener('click', () => {
    bubbleFilter = btn.dataset.bsubj;
    document.querySelectorAll('[data-bsubj]').forEach((x) => x.setAttribute('aria-selected', String(x === btn)));
    const matching = CHAPTERS.filter((c) => bubbleFilter === 'all' || c.subject === bubbleFilter);
    selectedTopics = new Set(matching.slice(0, 2).map((c) => c.id));
    computeBubbleTargets();
    renderMockStrip();
  });
});

document.querySelectorAll('[data-exam-type]').forEach((btn) => {
  btn.addEventListener('click', () => {
    examType = btn.dataset.examType;
    document.querySelectorAll('[data-exam-type]').forEach((x) => x.setAttribute('aria-selected', String(x === btn)));
  });
});

document.querySelectorAll('[data-len]').forEach((btn) => {
  btn.addEventListener('click', () => {
    mockLen = Number(btn.dataset.len);
    document.querySelectorAll('[data-len]').forEach((x) => x.setAttribute('aria-selected', String(x === btn)));
    renderMockStrip();
  });
});

function launchBuilderMock() {
  const chosen = CHAPTERS.filter((c) => selectedTopics.has(c.id));
  const examName = examType === 'main' ? 'JEE Main' : 'JEE Advanced';
  const label = chosen.length === 1 ? chosen[0].name : `${chosen.length} High-Prob Topics`;
  startDynamicMock({
    title: `${examName} · ${label}`,
    subject: bubbleFilter,
    chapterIds: [...selectedTopics],
    count: mockLen,
  });
}

document.getElementById('strip-launch').addEventListener('click', launchBuilderMock);

// ==================== SIGNATURE CUTOFF CURVE (SVG) ====================
function renderCutoffCurve() {
  const svg = document.getElementById('cutoff-svg');
  if (!svg) return;

  const boostPerStep = pacePerWeek * 4.4;
  const labels = ['Today', 'Wk 2', 'Wk 4', 'Wk 6', 'Wk 8', 'Exam day'];
  const vals = labels.map((_, i) => {
    const t = i / (labels.length - 1);
    const eased = 1 - Math.pow(1 - t, 1.55);
    return Math.round(clamp(baseOdds + eased * boostPerStep * 1.45, 40, 97));
  });

  const proj = vals[vals.length - 1];
  const above = proj >= 90;
  const strokeCol = above ? '#15803d' : '#c84b1a';
  const fillCol = above ? 'rgba(21, 128, 61, 0.12)' : 'rgba(200, 75, 26, 0.12)';

  document.getElementById('curve-live-odds').textContent = `${baseOdds}%`;
  document.getElementById('curve-proj-odds').textContent = `${proj}%`;
  document.getElementById('curve-proj-pctile').textContent = oddsToPctile(proj);
  document.getElementById('pace-val').textContent = `${pacePerWeek} mock${pacePerWeek === 1 ? '' : 's'} / wk`;

  const statusEl = document.getElementById('curve-status');
  statusEl.textContent = above ? 'Crosses 90% IIT cutoff' : 'Below 90% IIT cutoff';
  statusEl.classList.toggle('is-below', !above);

  const noteEl = document.getElementById('pace-note');
  if (above) {
    noteEl.innerHTML = `${pacePerWeek} dynamic mocks a week crosses the 90% IIT cutoff. Unlimited in <a href="#pass">All-Access</a>.`;
  } else {
    noteEl.innerHTML = `${pacePerWeek} mock${pacePerWeek === 1 ? '' : 's'}/wk reaches ${proj}% — raise pace to 3+/wk to clear the 90% IIT cutoff.`;
  }

  const W = 760, H = 280, padL = 52, padR = 32, padT = 26, padB = 38;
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
      <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="rgba(31,27,22,0.08)" stroke-width="1"/>
      <text x="${padL - 10}" y="${y + 4}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11" fill="#7b7266">${v}%</text>`;
  }).join('');

  const xLabels = labels.map((lbl, i) => `
    <text x="${toX(i)}" y="${H - 12}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="#7b7266">${lbl}</text>`).join('');

  const dots = pts.map((p, i) => {
    const last = i === pts.length - 1;
    return `
      <circle cx="${p.x}" cy="${p.y}" r="${last ? 6 : 4}" fill="${last ? strokeCol : '#fdfbf7'}" stroke="${strokeCol}" stroke-width="2.5"/>
      ${last ? `<text x="${p.x - 6}" y="${p.y - 12}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="12" font-weight="500" fill="${strokeCol}">${p.v}%</text>` : ''}`;
  }).join('');

  svg.innerHTML = `
    ${grids}
    <line x1="${padL}" y1="${yNIT}" x2="${W - padR}" y2="${yNIT}" stroke="rgba(31,27,22,0.22)" stroke-width="1" stroke-dasharray="4 4"/>
    <text x="${W - padR}" y="${yNIT - 6}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11" fill="#7b7266">78% NIT cutoff</text>
    <line x1="${padL}" y1="${yIIT}" x2="${W - padR}" y2="${yIIT}" stroke="#1f1b16" stroke-width="1.5" stroke-dasharray="6 5"/>
    <text x="${W - padR}" y="${yIIT - 7}" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="500" fill="#1f1b16">90% IIT cutoff</text>
    <path d="${areaD}" fill="${fillCol}"/>
    <path d="${pathD}" fill="none" stroke="${strokeCol}" stroke-width="2.75" stroke-linecap="round"/>
    ${dots}
    ${xLabels}`;
}

function renderSubjectBars() {
  const host = document.getElementById('curve-subj-strip');
  if (!host) return;
  const rows = [
    { name: 'Physics', val: subjReadiness.physics, color: '#2563eb' },
    { name: 'Chemistry', val: subjReadiness.chemistry, color: '#c84b1a' },
    { name: 'Maths', val: subjReadiness.mathematics, color: '#15803d' },
  ];
  host.innerHTML = rows.map((r) => `
    <div class="sbar-row">
      <span>${r.name}</span>
      <div class="sbar-track"><div class="sbar-fill" style="width:${r.val}%; background:${r.color}"></div></div>
      <span class="num muted">${r.val}%</span>
    </div>`).join('');
}

document.getElementById('pace-slider').addEventListener('input', (e) => {
  pacePerWeek = Number(e.target.value);
  renderCutoffCurve();
});

document.getElementById('curve-weak-btn').addEventListener('click', () => {
  const weakSubj = Object.entries(subjReadiness).sort((a, b) => a[1] - b[1])[0][0];
  const topCh = CHAPTERS.find((c) => c.subject === weakSubj) || CHAPTERS[0];
  startDynamicMock({ title: `Target Weakest · ${topCh.name}`, subject: weakSubj, chapterIds: [topCh.id], count: 10 });
});

// ==================== QUICK QUESTION PANEL ====================
const QUICK_DECK = QUESTION_BANK.slice(0, 5);
let qqIdx = 0;

function renderQuickQuestion() {
  const q = QUICK_DECK[qqIdx];
  document.getElementById('qq-dot').className = `dot ${DOT_CLASS[q.subject]}`;
  document.getElementById('qq-topic').textContent = q.topic;
  document.getElementById('qq-prob').textContent = `Level ${q.level} · ${q.prob}% repeat · ${q.yrs}/10 yrs`;
  document.getElementById('qq-count').textContent = `${qqIdx + 1} of ${QUICK_DECK.length}`;
  document.getElementById('qq-stem').textContent = q.stem;
  document.getElementById('qq-feedback').hidden = true;

  const host = document.getElementById('qq-opts');
  host.innerHTML = '';
  q.opts.forEach((txt, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'opt-row';
    btn.innerHTML = `<span class="keycap">${i + 1}</span><span>${txt}</span>`;
    btn.addEventListener('click', () => answerQuickQuestion(i));
    host.appendChild(btn);
  });
}

function answerQuickQuestion(pick) {
  const q = QUICK_DECK[qqIdx];
  const opts = document.querySelectorAll('#qq-opts .opt-row');
  if (opts[0]?.disabled) return;

  opts.forEach((b, i) => {
    b.disabled = true;
    if (i === q.correct) b.classList.add('is-ok');
    else if (i === pick) b.classList.add('is-bad');
  });

  const ok = pick === q.correct;
  const before = baseOdds;
  if (ok) {
    baseOdds = clamp(baseOdds + 2, 40, 96);
    subjReadiness[q.subject] = clamp(subjReadiness[q.subject] + 3, 35, 97);
    formatLevels[q.format] = clamp(Math.max(formatLevels[q.format], q.level), 1, 5);
  } else {
    baseOdds = clamp(baseOdds - 1, 40, 96);
  }
  syncGlobalOdds();

  document.getElementById('qq-verdict').textContent = ok ? 'Correct, +4 marks' : 'Missed, -1 mark';
  document.getElementById('qq-verdict').style.color = ok ? 'var(--ok)' : 'var(--bad)';
  document.getElementById('qq-odds-msg').textContent = `Selection odds ${before}% → ${baseOdds}%`;
  document.getElementById('qq-shortcut').textContent = q.shortcut;
  document.getElementById('qq-feedback').hidden = false;

  document.getElementById('qq-mock-topic').onclick = () => {
    const ch = CHAPTERS.find((c) => c.id === q.chapterId);
    startDynamicMock({ title: `Topic Mock · ${ch?.name || q.topic}`, subject: q.subject, chapterIds: [q.chapterId], count: 10 });
  };
}

document.getElementById('qq-next').addEventListener('click', () => {
  qqIdx = (qqIdx + 1) % QUICK_DECK.length;
  renderQuickQuestion();
});

window.addEventListener('keydown', (e) => {
  if (['INPUT', 'TEXTAREA'].includes(document.activeElement?.tagName)) return;
  if (!['1', '2', '3', '4'].includes(e.key)) return;
  const idx = Number(e.key) - 1;
  if (!document.getElementById('view-exam').hidden) {
    const btn = document.querySelectorAll('#exam-opts .opt-row')[idx];
    if (btn) btn.click();
  } else if (activeTab === 'quick') {
    const btn = document.querySelectorAll('#qq-opts .opt-row')[idx];
    if (btn && !btn.disabled) btn.click();
  }
});

// ==================== 10-YEAR DOT MATRIX ====================
function renderDotMatrix() {
  const rows = CHAPTERS.filter((c) => matrixFilter === 'all' || c.subject === matrixFilter).slice(0, 8);
  const tbody = document.getElementById('dot-matrix');
  tbody.innerHTML = rows.map((c) => `
    <tr>
      <td>
        <div class="ch-name">${c.name}</div>
        <div class="ch-subj">${SUBJ_LABEL[c.subject]} · ${c.share} paper share</div>
      </td>
      <td class="num"><strong>${c.prob}%</strong></td>
      ${c.byYear.map((v) => {
        const size = v >= 5 ? 14 : v >= 3 ? 10 : v >= 1 ? 7 : 4;
        const op = v >= 5 ? 0.95 : v >= 3 ? 0.65 : v >= 1 ? 0.35 : 0.12;
        return `<td class="num"><span class="hit-dot" title="${v} questions" style="width:${size}px;height:${size}px;opacity:${op}"></span></td>`;
      }).join('')}
      <td class="num">${c.qs}</td>
      <td class="col-act"><button class="btn btn-paper btn-sm" type="button" data-mdrill="${c.id}">Mock</button></td>
    </tr>`).join('');

  tbody.querySelectorAll('[data-mdrill]').forEach((b) => {
    b.addEventListener('click', () => {
      const ch = CHAPTERS.find((x) => x.id === b.dataset.mdrill);
      startDynamicMock({ title: `Topic Mock · ${ch?.name || ''}`, subject: ch?.subject || 'all', chapterIds: ch ? [ch.id] : [], count: 10 });
    });
  });
}

document.querySelectorAll('[data-m-subj]').forEach((btn) => {
  btn.addEventListener('click', () => {
    matrixFilter = btn.dataset.mSubj;
    document.querySelectorAll('[data-m-subj]').forEach((x) => x.setAttribute('aria-selected', String(x === btn)));
    renderDotMatrix();
  });
});

document.getElementById('export-csv').addEventListener('click', () => {
  const header = 'Chapter,Subject,RepeatProbability,2017,2018,2019,2020,2021,2022,2023,2024,2025,2026,Total,Share\n';
  const body = CHAPTERS.map((c) => `"${c.name}",${c.subject},${c.prob}%,${c.byYear.join(',')},${c.qs},${c.share}`).join('\n');
  const blob = new Blob([header + body], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'jee-atlas-10-year-map.csv';
  a.click();
});

// ==================== ALL-ACCESS BILLING SWITCHER ====================
document.querySelectorAll('[data-bill]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-bill]').forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
    const monthly = btn.dataset.bill === 'monthly';
    document.getElementById('p-all-val').textContent = monthly ? '₹249' : '₹999';
    document.getElementById('p-all-sub').textContent = monthly ? 'Per month, cancel anytime' : 'One payment until JEE 2027';
  });
});

// ==================== FULL-SCREEN DYNAMIC CBT EXAM & RESULTS ====================
let examTitle = 'Dynamic mock';
let examQueue = [...QUESTION_BANK];
let examIdx = 0;
let examAnswers = [];
let examFlags = [];
let examSecs = 1800;
let examTick = null;

function setAppScreen(screen) {
  document.getElementById('landing-flow').hidden = screen !== 'landing';
  document.getElementById('topbar').hidden = screen === 'exam';
  document.getElementById('foot').hidden = screen === 'exam';
  document.getElementById('view-exam').hidden = screen !== 'exam';
  document.getElementById('view-results').hidden = screen !== 'results';
  window.scrollTo(0, 0);
}

function buildQueue(subject = 'all', chapterIds = [], isStarter = false) {
  const chSet = new Set(chapterIds);
  if (isStarter) {
    const subjMatch = QUESTION_BANK.filter((q) => subject === 'all' || q.subject === subject).sort((a, b) => a.level - b.level);
    const rest = QUESTION_BANK.filter((q) => q.subject !== subject).sort((a, b) => a.level - b.level);
    return [...subjMatch, ...rest];
  }
  return [...QUESTION_BANK].sort((a, b) => {
    const scoreA = (chSet.has(a.chapterId) ? 200 : 0) + (subject !== 'all' && a.subject === subject ? 100 : 0) + a.prob;
    const scoreB = (chSet.has(b.chapterId) ? 200 : 0) + (subject !== 'all' && b.subject === subject ? 100 : 0) + b.prob;
    return scoreB - scoreA;
  });
}

function startDynamicMock({ title = 'Dynamic mock', subject = 'all', chapterIds = [], count = 10, isStarter = false } = {}) {
  examTitle = title;
  examQueue = buildQueue(subject, chapterIds, isStarter);
  examIdx = 0;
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

  setAppScreen('exam');
  renderExamQuestion();
}

function renderExamQuestion() {
  const q = examQueue[examIdx % examQueue.length];
  document.getElementById('exam-title').textContent = examTitle;
  document.getElementById('exam-q-pos').textContent = `Q${examIdx + 1} of ${examAnswers.length}`;
  document.getElementById('exam-dot').className = `dot ${DOT_CLASS[q.subject]}`;
  document.getElementById('exam-subj').textContent = q.topic;
  document.getElementById('exam-prob').textContent = `Level ${q.level} · ${q.format} · ${q.prob}% repeat · +4 / -1`;
  document.getElementById('exam-stem').textContent = q.stem;

  const optsEl = document.getElementById('exam-opts');
  optsEl.innerHTML = '';
  q.opts.forEach((txt, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `opt-row ${examAnswers[examIdx] === i ? 'is-pick' : ''}`;
    b.innerHTML = `<span class="keycap">${i + 1}</span><span>${txt}</span>`;
    b.addEventListener('click', () => {
      examAnswers[examIdx] = i;
      renderExamQuestion();
    });
    optsEl.appendChild(b);
  });

  const pal = document.getElementById('exam-palette');
  pal.innerHTML = '';
  examAnswers.forEach((ans, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = `pal-btn ${examFlags[i] ? 'is-rev' : ans !== null ? 'is-ans' : ''} ${i === examIdx ? 'is-cur' : ''}`;
    b.textContent = String(i + 1);
    b.addEventListener('click', () => {
      examIdx = i;
      renderExamQuestion();
    });
    pal.appendChild(b);
  });
}

document.getElementById('exam-clear').addEventListener('click', () => { examAnswers[examIdx] = null; renderExamQuestion(); });
document.getElementById('exam-flag').addEventListener('click', () => { examFlags[examIdx] = !examFlags[examIdx]; renderExamQuestion(); });
document.getElementById('exam-next').addEventListener('click', () => { examIdx = (examIdx + 1) % examAnswers.length; renderExamQuestion(); });
document.getElementById('exam-exit').addEventListener('click', () => { if (examTick) clearInterval(examTick); setAppScreen('landing'); });

document.getElementById('exam-submit').addEventListener('click', () => {
  if (examTick) clearInterval(examTick);
  let total = 0, right = 0, wrong = 0;
  let missedChapterId = null;
  const patternHits = [];

  const rowsHtml = examAnswers.map((pick, i) => {
    const q = examQueue[i % examQueue.length];
    if (pick === null) {
      return `<div class="res-row"><strong>Q${i + 1} · ${q.topic} — Skipped</strong><span>${q.shortcut}</span></div>`;
    }
    if (pick === q.correct) {
      right += 1;
      total += 4;
      subjReadiness[q.subject] = clamp(subjReadiness[q.subject] + 2, 35, 97);
      formatLevels[q.format] = clamp(Math.max(formatLevels[q.format], q.level), 1, 5);
      patternHits.push({ name: q.pattern, ok: true });
      const pat = PATTERNS.find((p) => p.chapterId === q.chapterId);
      if (pat) pat.status = 'cracked';
      return `<div class="res-row is-ok"><strong>Q${i + 1} · ${q.topic} (Level ${q.level}) — Correct (+4)</strong><span>${q.shortcut}</span></div>`;
    }
    wrong += 1;
    total -= 1;
    if (!missedChapterId) missedChapterId = q.chapterId;
    patternHits.push({ name: q.pattern, ok: false });
    const pat = PATTERNS.find((p) => p.chapterId === q.chapterId);
    if (pat) pat.status = 'practise';
    return `<div class="res-row is-bad"><strong>Q${i + 1} · ${q.topic} (Level ${q.level}) — Wrong (-1)</strong><span>${q.shortcut}</span></div>`;
  }).join('');

  const beforeOdds = baseOdds;
  const delta = right > 0 ? Math.min(8, right * 2 - wrong) : wrong > 0 ? -1 : 0;
  baseOdds = clamp(baseOdds + delta, 40, 96);
  syncGlobalOdds();

  document.getElementById('res-title').textContent = `${examTitle} · Results`;
  document.getElementById('res-kpis').innerHTML = `
    <div class="fig-cell"><strong class="num">${total} / ${examAnswers.length * 4}</strong><span>Score</span></div>
    <div class="fig-cell"><strong class="num text-ok">${right}</strong><span>Correct</span></div>
    <div class="fig-cell"><strong class="num" style="color:var(--bad)">${wrong}</strong><span>Wrong</span></div>`;

  const deltaTxt = delta >= 0 ? `+${delta}%` : `${delta}%`;
  document.getElementById('res-odds-shift').textContent = `${beforeOdds}% → ${baseOdds}% (${deltaTxt})`;
  const rFill = document.getElementById('res-meter-fill');
  rFill.style.width = `${baseOdds}%`;
  rFill.classList.toggle('is-cutoff', baseOdds >= 90);

  const uniquePatterns = [];
  const seenP = new Set();
  patternHits.forEach((p) => { if (!seenP.has(p.name)) { seenP.add(p.name); uniquePatterns.push(p); } });
  const patternListHtml = (uniquePatterns.length ? uniquePatterns : PATTERNS.slice(0, 3).map((p) => ({ name: p.name, ok: p.status === 'cracked' })))
    .slice(0, 4)
    .map((p) => `
      <div class="pat-row">
        <span class="pat-name">${p.name}</span>
        <span class="pat-badge ${p.ok ? 'is-cracked' : 'is-practise'}">${p.ok ? 'Cracked' : 'To practise'}</span>
      </div>`).join('');

  document.getElementById('res-insights').innerHTML = `
    <div class="diag-panel">
      <div class="diag-head"><h3>Patterns cracked vs to practise</h3><span class="muted num">From this test</span></div>
      <div class="pat-rows">${patternListHtml}</div>
    </div>
    <div class="diag-panel">
      <div class="diag-head"><h3>Your level in each question type</h3><span class="muted num">L1 → L5</span></div>
      <div class="ladder-rows" id="res-ladder"></div>
    </div>`;
  renderLadderInto('res-ladder');

  document.getElementById('res-list').innerHTML = rowsHtml;

  const retryChapter = CHAPTERS.find((c) => c.id === missedChapterId) || CHAPTERS[0];
  const fixBtn = document.getElementById('res-fix-btn');
  fixBtn.textContent = missedChapterId ? `Mock ${retryChapter.short}` : 'Mock next pattern';
  fixBtn.onclick = () => startDynamicMock({ title: `Targeted Retry · ${retryChapter.name}`, subject: retryChapter.subject, chapterIds: [retryChapter.id], count: 5 });

  setAppScreen('results');
});

document.getElementById('res-back-btn').addEventListener('click', () => {
  setAppScreen('landing');
  setWorkspaceTab('starter');
  document.getElementById('workspace').scrollIntoView({ behavior: 'smooth' });
});

// Boot
renderMockStrip();
renderQuickQuestion();
renderDotMatrix();
syncGlobalOdds();
resizeBubbles();
requestAnimationFrame(tickBubbles);
