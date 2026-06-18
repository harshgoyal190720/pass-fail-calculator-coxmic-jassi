/**
 * LPU Pass/Fail Calculator by Coxmic Jassi
 * Modular vanilla JavaScript — no backend required
 */

(function () {
  'use strict';

  /* ============================================================
     CONFIGURATION — Calculator definitions & pass rules
     ============================================================ */

  const CALCULATORS = [
    {
      id: 'theory',
      title: 'Theory Subject',
      description: 'MTE, ETE, CA & Attendance based theory evaluation',
      icon: 'book',
      maxTotal: 100,
      fields: [
        { id: 'mte', label: 'MTE Marks', max: 20 },
        { id: 'ete', label: 'ETE Marks', max: 50 },
        { id: 'ca', label: 'CA Marks', max: 25 },
        { id: 'attendance', label: 'Attendance Marks', max: 5 }
      ],
      calculate: (v) => v.mte + v.ete + v.ca + v.attendance,
      checkPass: (v, total) => {
        const cond1 = total >= 40;
        const cond2 = v.ete >= 15 || (v.mte + v.ete) >= 21;
        return cond1 && cond2;
      },
      getMarksNeeded: (v, total) => {
        const msgs = [];
        if (total < 40) msgs.push(`Need <strong>${40 - total}</strong> more marks to reach 40 total`);
        if (v.ete < 15 && (v.mte + v.ete) < 21) {
          const eteNeeded = Math.max(0, 15 - v.ete);
          const mteEteNeeded = Math.max(0, 21 - (v.mte + v.ete));
          msgs.push(`Need ETE ≥ 15 (short by ${eteNeeded}) OR MTE+ETE ≥ 21 (short by ${mteEteNeeded})`);
        }
        return msgs.length ? msgs.join('. ') : 'You meet all pass requirements!';
      }
    },
    {
      id: 'practical',
      title: 'Practical Subject',
      description: 'Practical, CA & Attendance based evaluation',
      icon: 'flask',
      maxTotal: 100,
      fields: [
        { id: 'practical', label: 'Practical Marks', max: 50 },
        { id: 'ca', label: 'CA Marks', max: 45 },
        { id: 'attendance', label: 'Attendance Marks', max: 5 }
      ],
      calculate: (v) => v.practical + v.ca + v.attendance,
      checkPass: (v, total) => total >= 40 && v.practical >= 15,
      getMarksNeeded: (v, total) => {
        const msgs = [];
        if (total < 40) msgs.push(`Need <strong>${40 - total}</strong> more marks to reach 40 total`);
        if (v.practical < 15) msgs.push(`Need Practical ≥ 15 (short by <strong>${15 - v.practical}</strong>)`);
        return msgs.length ? msgs.join('. ') : 'You meet all pass requirements!';
      }
    },
    {
      id: 'c-programming',
      title: 'C Programming Practical',
      description: 'CA, Practical & Attendance for C Programming lab',
      icon: 'code',
      maxTotal: 100,
      fields: [
        { id: 'ca', label: 'CA Marks', max: 50 },
        { id: 'practical', label: 'Practical Marks', max: 45 },
        { id: 'attendance', label: 'Attendance Marks', max: 5 }
      ],
      calculate: (v) => v.ca + v.practical + v.attendance,
      checkPass: (v, total) => total >= 40 && v.practical >= 14,
      getMarksNeeded: (v, total) => {
        const msgs = [];
        if (total < 40) msgs.push(`Need <strong>${40 - total}</strong> more marks to reach 40 total`);
        if (v.practical < 14) msgs.push(`Need Practical ≥ 14 (short by <strong>${14 - v.practical}</strong>)`);
        return msgs.length ? msgs.join('. ') : 'You meet all pass requirements!';
      }
    },
    {
      id: 'dbms',
      title: 'DBMS Practical',
      description: 'CA, Practical & Attendance for DBMS lab',
      icon: 'database',
      maxTotal: 100,
      fields: [
        { id: 'ca', label: 'CA Marks', max: 50 },
        { id: 'practical', label: 'Practical Marks', max: 45 },
        { id: 'attendance', label: 'Attendance Marks', max: 5 }
      ],
      calculate: (v) => v.ca + v.practical + v.attendance,
      checkPass: (v, total) => total >= 40 && v.practical >= 14,
      getMarksNeeded: (v, total) => {
        const msgs = [];
        if (total < 40) msgs.push(`Need <strong>${40 - total}</strong> more marks to reach 40 total`);
        if (v.practical < 14) msgs.push(`Need Practical ≥ 14 (short by <strong>${14 - v.practical}</strong>)`);
        return msgs.length ? msgs.join('. ') : 'You meet all pass requirements!';
      }
    },
    {
      id: 'communication',
      title: 'Communication Skills',
      description: 'CA, Attendance, MTE & ETE evaluation',
      icon: 'message',
      maxTotal: 100,
      fields: [
        { id: 'ca', label: 'CA Marks', max: 30 },
        { id: 'attendance', label: 'Attendance Marks', max: 15 },
        { id: 'mte', label: 'MTE Marks', max: 15 },
        { id: 'ete', label: 'ETE Marks', max: 40 }
      ],
      calculate: (v) => v.ca + v.attendance + v.mte + v.ete,
      checkPass: (v, total) => {
        const cond1 = total >= 40;
        const cond2 = v.ete >= 12 || (v.mte + v.ete) >= 17;
        return cond1 && cond2;
      },
      getMarksNeeded: (v, total) => {
        const msgs = [];
        if (total < 40) msgs.push(`Need <strong>${40 - total}</strong> more marks to reach 40 total`);
        if (v.ete < 12 && (v.mte + v.ete) < 17) {
          const eteNeeded = Math.max(0, 12 - v.ete);
          const mteEteNeeded = Math.max(0, 17 - (v.mte + v.ete));
          msgs.push(`Need ETE ≥ 12 (short by ${eteNeeded}) OR MTE+ETE ≥ 17 (short by ${mteEteNeeded})`);
        }
        return msgs.length ? msgs.join('. ') : 'You meet all pass requirements!';
      }
    },
    {
      id: 'ca-att-ete',
      title: 'CA + Attendance + ETE Subject',
      description: 'Evaluation: CA 50 · Attendance 20 · ETE 30',
      icon: 'layers',
      maxTotal: 100,
      fields: [
        { id: 'ca', label: 'CA Marks', max: 50 },
        { id: 'attendance', label: 'Attendance Marks', max: 20 },
        { id: 'ete', label: 'ETE Marks', max: 30 }
      ],
      calculate: (v) => v.ca + v.attendance + v.ete,
      checkPass: (v, total) => total >= 40 && v.ete >= 9,
      getMarksNeeded: (v, total) => {
        const msgs = [];
        if (total < 40) msgs.push(`Need <strong>${40 - total}</strong> more marks to reach 40 total`);
        if (v.ete < 9) msgs.push(`Need ETE ≥ 9 (short by <strong>${9 - v.ete}</strong>)`);
        return msgs.length ? msgs.join('. ') : 'You meet all pass requirements!';
      }
    },
    {
      id: 'theory-alt',
      title: 'Theory Subject (Alt Weightage)',
      description: 'Evaluation: Attendance 5 · CA 40 · MTE 20 · ETE 35',
      icon: 'book',
      maxTotal: 100,
      fields: [
        { id: 'attendance', label: 'Attendance Marks', max: 5 },
        { id: 'ca', label: 'CA Marks', max: 40 },
        { id: 'mte', label: 'MTE Marks', max: 20 },
        { id: 'ete', label: 'ETE Marks', max: 35 }
      ],
      calculate: (v) => v.attendance + v.ca + v.mte + v.ete,
      checkPass: (v, total) => {
        const cond1 = total >= 40;
        const cond2 = v.ete >= 11 || (v.mte + v.ete) >= 17;
        return cond1 && cond2;
      },
      getMarksNeeded: (v, total) => {
        const msgs = [];
        if (total < 40) msgs.push(`Need <strong>${40 - total}</strong> more marks to reach 40 total`);
        if (v.ete < 11 && (v.mte + v.ete) < 17) {
          const eteNeeded = Math.max(0, 11 - v.ete);
          const mteEteNeeded = Math.max(0, 17 - (v.mte + v.ete));
          msgs.push(`Need ETE ≥ 11 (short by ${eteNeeded}) OR MTE+ETE ≥ 17 (short by ${mteEteNeeded})`);
        }
        return msgs.length ? msgs.join('. ') : 'You meet all pass requirements!';
      }
    }
  ];

  const STORAGE_KEYS = {
    theme: 'lpu-calc-theme',
    marks: 'lpu-calc-marks',
    history: 'lpu-calc-history'
  };

  const MAX_HISTORY = 5;

  /* ============================================================
     SVG ICONS
     ============================================================ */

  const ICONS = {
    book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 3h6M10 3v7.5l-5.5 9.5a1 1 0 0 0 .87 1.5h12.26a1 1 0 0 0 .87-1.5L14 10.5V3"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
    database: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
    message: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'
  };

  /* ============================================================
     UTILITY FUNCTIONS
     ============================================================ */

  /** Parse input value — empty becomes 0, non-numeric rejected */
  function parseMark(value) {
    if (value === '' || value === null || value === undefined) return 0;
    const num = parseFloat(String(value).trim());
    return isNaN(num) ? null : num;
  }

  /** Validate a single field against its maximum */
  function validateField(value, max, fieldLabel) {
    const num = parseMark(value);
    if (num === null) return { valid: false, value: 0, message: `${fieldLabel}: Only numeric values allowed` };
    if (num < 0) return { valid: false, value: num, message: `${fieldLabel}: Marks cannot be negative` };
    if (num > max) return { valid: false, value: num, message: `${fieldLabel}: Maximum allowed is ${max}` };
    return { valid: true, value: num, message: '' };
  }

  /** Show toast notification */
  function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
  }

  /** Format timestamp for history */
  function formatTime(date) {
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  /* ============================================================
     LOCAL STORAGE
     ============================================================ */

  const Storage = {
    getMarks(calcId) {
      try {
        const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.marks) || '{}');
        return all[calcId] || {};
      } catch {
        return {};
      }
    },

    saveMarks(calcId, values) {
      try {
        const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.marks) || '{}');
        all[calcId] = values;
        localStorage.setItem(STORAGE_KEYS.marks, JSON.stringify(all));
      } catch { /* silent */ }
    },

    clearMarks(calcId) {
      try {
        const all = JSON.parse(localStorage.getItem(STORAGE_KEYS.marks) || '{}');
        delete all[calcId];
        localStorage.setItem(STORAGE_KEYS.marks, JSON.stringify(all));
      } catch { /* silent */ }
    },

    clearAllMarks() {
      localStorage.removeItem(STORAGE_KEYS.marks);
    },

    getHistory() {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.history) || '[]');
      } catch {
        return [];
      }
    },

    addHistory(entry) {
      try {
        let history = this.getHistory();
        history.unshift(entry);
        history = history.slice(0, MAX_HISTORY);
        localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(history));
        return history;
      } catch {
        return [];
      }
    },

    clearHistory() {
      localStorage.removeItem(STORAGE_KEYS.history);
    }
  };

  /* ============================================================
     CONFETTI ANIMATION
     ============================================================ */

  const Confetti = {
    canvas: null,
    ctx: null,
    particles: [],
    animating: false,

    init() {
      this.canvas = document.getElementById('confettiCanvas');
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.resize();
      window.addEventListener('resize', () => this.resize());
    },

    resize() {
      if (!this.canvas) return;
      this.canvas.width = window.innerWidth;
      this.canvas.height = window.innerHeight;
    },

    launch() {
      if (!this.ctx) return;
      const colors = ['#3b82f6', '#8b5cf6', '#22c55e', '#f59e0b', '#ec4899', '#06b6d4'];
      this.particles = [];

      for (let i = 0; i < 150; i++) {
        this.particles.push({
          x: Math.random() * this.canvas.width,
          y: Math.random() * this.canvas.height - this.canvas.height,
          w: Math.random() * 10 + 5,
          h: Math.random() * 6 + 4,
          color: colors[Math.floor(Math.random() * colors.length)],
          rotation: Math.random() * 360,
          rotationSpeed: Math.random() * 10 - 5,
          velocityX: Math.random() * 6 - 3,
          velocityY: Math.random() * 4 + 2,
          opacity: 1
        });
      }

      if (!this.animating) {
        this.animating = true;
        this.animate();
      }
    },

    animate() {
      if (!this.ctx || this.particles.length === 0) {
        this.animating = false;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        return;
      }

      this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

      this.particles = this.particles.filter((p) => {
        p.x += p.velocityX;
        p.y += p.velocityY;
        p.rotation += p.rotationSpeed;
        p.velocityY += 0.05;
        p.opacity -= 0.008;

        if (p.opacity <= 0) return false;

        this.ctx.save();
        this.ctx.translate(p.x, p.y);
        this.ctx.rotate((p.rotation * Math.PI) / 180);
        this.ctx.globalAlpha = p.opacity;
        this.ctx.fillStyle = p.color;
        this.ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        this.ctx.restore();

        return true;
      });

      requestAnimationFrame(() => this.animate());
    }
  };

  /* ============================================================
     CIRCULAR PROGRESS
     ============================================================ */

  function updateProgressRing(ringEl, percentage) {
    const fill = ringEl.querySelector('.ring-fill');
    const percentText = ringEl.querySelector('.percent');
    if (!fill) return;

    const radius = 52;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (Math.min(percentage, 100) / 100) * circumference;

    fill.style.strokeDasharray = circumference;
    fill.style.strokeDashoffset = offset;
    if (percentText) percentText.textContent = `${Math.round(percentage)}%`;
  }

  /* ============================================================
     DOWNLOAD RESULT AS PNG
     ============================================================ */

  function downloadResultPNG(resultCard, title) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const width = 480;
    const height = 360;
    canvas.width = width;
    canvas.height = height;

    const isPass = resultCard.classList.contains('pass');
    const total = resultCard.querySelector('[data-stat="total"]')?.textContent || '—';
    const percentage = resultCard.querySelector('[data-stat="percentage"]')?.textContent || '—';
    const status = resultCard.querySelector('.status-badge')?.textContent || '—';
    const needed = resultCard.querySelector('.result-needed')?.textContent?.replace(/\s+/g, ' ').trim() || '';

    // Background
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, width, height);

    // Gradient header bar
    const grad = ctx.createLinearGradient(0, 0, width, 0);
    grad.addColorStop(0, '#3b82f6');
    grad.addColorStop(1, '#8b5cf6');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, 6);

    // Title
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 20px Poppins, sans-serif';
    ctx.fillText('LPU Pass/Fail Calculator', 24, 40);
    ctx.font = '14px Poppins, sans-serif';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText(title, 24, 64);

    // Status badge
    ctx.fillStyle = isPass ? '#22c55e' : '#ef4444';
    ctx.font = 'bold 28px Poppins, sans-serif';
    ctx.fillText(status, 24, 110);

    // Stats
    ctx.fillStyle = '#64748b';
    ctx.font = '12px Poppins, sans-serif';
    ctx.fillText('TOTAL MARKS', 24, 150);
    ctx.fillText('PERCENTAGE', 240, 150);

    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 24px Poppins, sans-serif';
    ctx.fillText(total, 24, 180);
    ctx.fillText(percentage, 240, 180);

    // Needed marks
    ctx.fillStyle = '#94a3b8';
    ctx.font = '12px Poppins, sans-serif';
    const wrapped = wrapText(ctx, needed, width - 48);
    wrapped.forEach((line, i) => ctx.fillText(line, 24, 220 + i * 18));

    // Footer
    ctx.fillStyle = '#64748b';
    ctx.font = '11px Poppins, sans-serif';
    ctx.fillText('by Coxmic Jassi — LPU Pass/Fail Calculator', 24, height - 20);

    const link = document.createElement('a');
    link.download = `lpu-result-${title.replace(/\s+/g, '-').toLowerCase()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    showToast('Result downloaded as PNG!');
  }

  function wrapText(ctx, text, maxWidth) {
    const words = text.split(' ');
    const lines = [];
    let current = '';
    words.forEach((word) => {
      const test = current ? `${current} ${word}` : word;
      if (ctx.measureText(test).width > maxWidth) {
        if (current) lines.push(current);
        current = word;
      } else {
        current = test;
      }
    });
    if (current) lines.push(current);
    return lines.slice(0, 4);
  }

  /* ============================================================
     COPY & SHARE
     ============================================================ */

  function buildResultText(calc, result) {
    return [
      `📊 LPU Pass/Fail Calculator by Coxmic Jassi`,
      `Subject: ${calc.title}`,
      `Total: ${result.total}/100`,
      `Percentage: ${result.percentage}%`,
      `Status: ${result.passed ? 'PASS ✅' : 'FAIL ❌'}`,
      `Marks Needed: ${(result.neededHTML || '').replace(/<[^>]*>/g, '')}`,
      ``,
      `Calculate yours: ${window.location.href}`
    ].join('\n');
  }

  async function copyResult(calc, result) {
    const text = buildResultText(calc, result);
    try {
      await navigator.clipboard.writeText(text);
      showToast('Result copied to clipboard!');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('Result copied to clipboard!');
    }
  }

  async function shareResult(calc, result) {
    const text = buildResultText(calc, result);
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'LPU Pass/Fail Result',
          text
        });
        return;
      } catch { /* user cancelled or error */ }
    }
    await copyResult(calc, result);
    showToast('Share not supported — result copied instead!');
  }

  /* ============================================================
     RENDER CALCULATOR CARDS
     ============================================================ */

  function renderCalculators() {
    const grid = document.getElementById('calculatorGrid');
    if (!grid) return;

    // SVG gradient definition for progress rings
    const svgDefs = `
      <svg width="0" height="0" style="position:absolute">
        <defs>
          <linearGradient id="progressGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#3b82f6"/>
            <stop offset="100%" stop-color="#8b5cf6"/>
          </linearGradient>
        </defs>
      </svg>`;
    grid.insertAdjacentHTML('beforebegin', svgDefs);

    grid.innerHTML = CALCULATORS.map((calc) => {
      const saved = Storage.getMarks(calc.id);
      const fieldsHTML = calc.fields.map((f) => `
        <div class="form-group">
          <label for="${calc.id}-${f.id}">
            ${f.label}
            <span>Max ${f.max}</span>
          </label>
          <div class="input-wrapper">
            <input
              type="text"
              inputmode="decimal"
              id="${calc.id}-${f.id}"
              name="${f.id}"
              data-max="${f.max}"
              data-label="${f.label}"
              placeholder="0"
              value="${saved[f.id] !== undefined ? saved[f.id] : ''}"
              autocomplete="off"
            >
          </div>
          <span class="error-msg" id="${calc.id}-${f.id}-error"></span>
        </div>
      `).join('');

      return `
        <article class="calc-card glass" id="card-${calc.id}" data-calc-id="${calc.id}">
          <div class="calc-card-header">
            <div class="calc-icon">${ICONS[calc.icon]}</div>
            <div>
              <h3 class="calc-card-title">${calc.title}</h3>
              <p class="calc-card-desc">${calc.description}</p>
            </div>
          </div>
          <form class="calc-form" id="form-${calc.id}" novalidate>
            ${fieldsHTML}
          </form>
          <div class="calc-actions">
            <button type="button" class="btn btn-calculate" data-action="calculate" data-calc="${calc.id}">
              Calculate
            </button>
            <button type="button" class="btn btn-reset" data-action="reset" data-calc="${calc.id}">
              Reset
            </button>
          </div>
          <div class="result-card" id="result-${calc.id}" aria-live="polite">
            <div class="result-header">
              <div class="result-status">
                <div class="tick-icon" style="display:none">${ICONS.check}</div>
                <span class="status-badge">—</span>
              </div>
              <div class="result-actions">
                <button type="button" class="btn-icon" data-action="copy" data-calc="${calc.id}" title="Copy Result">${ICONS.copy}</button>
                <button type="button" class="btn-icon" data-action="share" data-calc="${calc.id}" title="Share Result">${ICONS.share}</button>
                <button type="button" class="btn-icon" data-action="download" data-calc="${calc.id}" title="Download PNG">${ICONS.download}</button>
              </div>
            </div>
            <div class="result-body">
              <div class="progress-ring-wrapper">
                <div class="progress-ring">
                  <svg viewBox="0 0 120 120">
                    <circle class="ring-bg" cx="60" cy="60" r="52"/>
                    <circle class="ring-fill" cx="60" cy="60" r="52"/>
                  </svg>
                  <div class="progress-value">
                    <span class="percent">0%</span>
                    <span class="label">Score</span>
                  </div>
                </div>
              </div>
              <div class="result-stat">
                <span class="label">Total Marks</span>
                <span class="value" data-stat="total">—</span>
              </div>
              <div class="result-stat">
                <span class="label">Percentage</span>
                <span class="value" data-stat="percentage">—</span>
              </div>
              <div class="result-needed"></div>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  /* ============================================================
     CALCULATOR LOGIC
     ============================================================ */

  function getCalcConfig(calcId) {
    return CALCULATORS.find((c) => c.id === calcId);
  }

  function readFormValues(calc) {
    const values = {};
    let hasError = false;

    calc.fields.forEach((field) => {
      const input = document.getElementById(`${calc.id}-${field.id}`);
      const errorEl = document.getElementById(`${calc.id}-${field.id}-error`);
      if (!input) return;

      const result = validateField(input.value, field.max, field.label);
      values[field.id] = result.valid ? result.value : result.value;

      if (errorEl) {
        errorEl.textContent = result.valid ? '' : result.message;
      }
      input.classList.toggle('error', !result.valid);

      if (!result.valid) hasError = true;
    });

    return { values, hasError };
  }

  function calculate(calcId) {
    const calc = getCalcConfig(calcId);
    if (!calc) return;

    const { values, hasError } = readFormValues(calc);
    if (hasError) {
      showToast('Please fix the errors before calculating.');
      return;
    }

    // Save marks to localStorage
    const saveObj = {};
    calc.fields.forEach((f) => {
      const input = document.getElementById(`${calc.id}-${f.id}`);
      saveObj[f.id] = input ? input.value : '';
    });
    Storage.saveMarks(calcId, saveObj);

    const total = calc.calculate(values);
    const percentage = (total / calc.maxTotal) * 100;
    const passed = calc.checkPass(values, total);
    const neededHTML = calc.getMarksNeeded(values, total);

    displayResult(calcId, { total, percentage, passed, neededHTML });

    // Add to history
    const history = Storage.addHistory({
      calcId,
      title: calc.title,
      total,
      percentage: Math.round(percentage),
      passed,
      timestamp: Date.now()
    });
    renderHistory(history);

    if (passed) Confetti.launch();
  }

  function displayResult(calcId, result) {
    const card = document.getElementById(`result-${calcId}`);
    if (!card) return;

    card.classList.add('visible');
    card.classList.remove('pass', 'fail');
    card.classList.add(result.passed ? 'pass' : 'fail');

    const badge = card.querySelector('.status-badge');
    const tickIcon = card.querySelector('.tick-icon');
    const totalEl = card.querySelector('[data-stat="total"]');
    const percentEl = card.querySelector('[data-stat="percentage"]');
    const neededEl = card.querySelector('.result-needed');
    const progressRing = card.querySelector('.progress-ring');

    if (badge) {
      badge.textContent = result.passed ? 'PASS' : 'FAIL';
      badge.className = `status-badge ${result.passed ? 'pass' : 'fail'}`;
    }

    if (tickIcon) {
      tickIcon.style.display = result.passed ? 'flex' : 'none';
    }

    if (totalEl) {
      totalEl.textContent = `${result.total} / 100`;
      totalEl.className = `value ${result.passed ? 'pass-text' : 'fail-text'}`;
    }

    if (percentEl) {
      percentEl.textContent = `${Math.round(result.percentage)}%`;
      percentEl.className = `value ${result.passed ? 'pass-text' : 'fail-text'}`;
    }

    if (neededEl) {
      neededEl.innerHTML = result.passed
        ? '✅ ' + result.neededHTML
        : '⚠️ Marks Needed To Pass: ' + result.neededHTML;
      neededEl.className = `result-needed ${result.passed ? 'pass-msg' : ''}`;
    }

    if (progressRing) {
      updateProgressRing(progressRing, result.percentage);
    }

    // Store latest result on card for copy/share/download
    card._lastResult = result;
    card._calcTitle = getCalcConfig(calcId)?.title || calcId;

    // Smooth scroll to result on mobile
    if (window.innerWidth < 768) {
      card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function resetCalculator(calcId) {
    const calc = getCalcConfig(calcId);
    if (!calc) return;

    calc.fields.forEach((field) => {
      const input = document.getElementById(`${calc.id}-${field.id}`);
      const errorEl = document.getElementById(`${calc.id}-${field.id}-error`);
      if (input) {
        input.value = '';
        input.classList.remove('error');
      }
      if (errorEl) errorEl.textContent = '';
    });

    const resultCard = document.getElementById(`result-${calcId}`);
    if (resultCard) {
      resultCard.classList.remove('visible', 'pass', 'fail');
      delete resultCard._lastResult;
    }

    Storage.clearMarks(calcId);
    showToast(`${calc.title} reset successfully.`);
  }

  function resetAllCalculators() {
    CALCULATORS.forEach((calc) => resetCalculator(calc.id));
    Storage.clearAllMarks();
    showToast('All calculators have been reset.');
  }

  /* ============================================================
     HISTORY
     ============================================================ */

  function renderHistory(history) {
    const list = document.getElementById('historyList');
    if (!list) return;

    const items = history || Storage.getHistory();

    if (items.length === 0) {
      list.innerHTML = '<li class="history-empty">No calculations yet. Try a calculator above!</li>';
      return;
    }

    list.innerHTML = items.map((item) => `
      <li class="history-item">
        <span class="subject">${item.title}</span>
        <span class="score">${item.total}/100 (${item.percentage}%)</span>
        <span class="badge ${item.passed ? 'pass' : 'fail'}">${item.passed ? 'PASS' : 'FAIL'}</span>
        <span class="time">${formatTime(new Date(item.timestamp))}</span>
      </li>
    `).join('');
  }

  /* ============================================================
     THEME TOGGLE
     ============================================================ */

  function initTheme() {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
    const theme = saved || (prefersLight ? 'light' : 'dark');
    document.documentElement.setAttribute('data-theme', theme);
  }

  function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem(STORAGE_KEYS.theme, next);
  }

  /* ============================================================
     NAVIGATION & UI
     ============================================================ */

  function initNavigation() {
    const toggle = document.getElementById('navToggle');
    const links = document.getElementById('navLinks');
    const navLinks = document.querySelectorAll('.nav-link');

    if (toggle && links) {
      toggle.addEventListener('click', () => {
        const open = links.classList.toggle('open');
        toggle.classList.toggle('active', open);
        toggle.setAttribute('aria-expanded', open);
      });

      navLinks.forEach((link) => {
        link.addEventListener('click', () => {
          links.classList.remove('open');
          toggle.classList.remove('active');
          toggle.setAttribute('aria-expanded', 'false');
        });
      });
    }

    // Active nav link on scroll
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach((section) => {
        const top = section.offsetTop - 100;
        if (window.scrollY >= top) current = section.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
      });
    });
  }

  function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;

    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    });

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initLoading() {
    const overlay = document.getElementById('loadingOverlay');
    window.addEventListener('load', () => {
      setTimeout(() => overlay?.classList.add('hidden'), 600);
    });
  }

  /* ============================================================
     EVENT DELEGATION
     ============================================================ */

  function initEvents() {
    const grid = document.getElementById('calculatorGrid');
    if (!grid) return;

    // Button actions
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-action]');
      if (!btn) return;

      const action = btn.dataset.action;
      const calcId = btn.dataset.calc;

      switch (action) {
        case 'calculate':
          calculate(calcId);
          break;
        case 'reset':
          resetCalculator(calcId);
          break;
        case 'copy': {
          const card = document.getElementById(`result-${calcId}`);
          const calc = getCalcConfig(calcId);
          if (card?._lastResult && calc) copyResult(calc, card._lastResult);
          else showToast('Calculate first to copy result.');
          break;
        }
        case 'share': {
          const card = document.getElementById(`result-${calcId}`);
          const calc = getCalcConfig(calcId);
          if (card?._lastResult && calc) shareResult(calc, card._lastResult);
          else showToast('Calculate first to share result.');
          break;
        }
        case 'download': {
          const card = document.getElementById(`result-${calcId}`);
          const calc = getCalcConfig(calcId);
          if (card?.classList.contains('visible') && calc) downloadResultPNG(card, calc.title);
          else showToast('Calculate first to download result.');
          break;
        }
      }
    });

    // Live input validation & auto-save
    grid.addEventListener('input', (e) => {
      const input = e.target.closest('input[data-max]');
      if (!input) return;

      const calcCard = input.closest('[data-calc-id]');
      const calcId = calcCard?.dataset.calcId;
      const max = parseFloat(input.dataset.max);
      const label = input.dataset.label;

      // Block non-numeric characters except decimal point
      const cleaned = input.value.replace(/[^0-9.]/g, '');
      const parts = cleaned.split('.');
      if (parts.length > 2) {
        input.value = parts[0] + '.' + parts.slice(1).join('');
      } else if (cleaned !== input.value) {
        input.value = cleaned;
      }

      const result = validateField(input.value, max, label);
      const errorEl = document.getElementById(`${input.id}-error`);
      if (errorEl) errorEl.textContent = result.valid ? '' : result.message;
      input.classList.toggle('error', !result.valid);

      // Auto-save marks
      if (calcId) {
        const calc = getCalcConfig(calcId);
        if (calc) {
          const saveObj = {};
          calc.fields.forEach((f) => {
            const inp = document.getElementById(`${calc.id}-${f.id}`);
            saveObj[f.id] = inp ? inp.value : '';
          });
          Storage.saveMarks(calcId, saveObj);
        }
      }
    });

    // Enter key triggers calculate
    grid.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const form = e.target.closest('.calc-form');
        if (form) {
          e.preventDefault();
          const calcId = form.id.replace('form-', '');
          calculate(calcId);
        }
      }
    });

    // Reset all button
    document.getElementById('resetAllBtn')?.addEventListener('click', resetAllCalculators);

    // Theme toggle
    document.getElementById('themeToggle')?.addEventListener('click', toggleTheme);
  }

  /* ============================================================
     INITIALIZE APP
     ============================================================ */

  function init() {
    initTheme();
    renderCalculators();
    renderHistory();
    initEvents();
    initNavigation();
    initBackToTop();
    initLoading();
    Confetti.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
