/* =====================================================================
   PORTAL MICROSOFT OFFICE — SMK NEGERI 1 BULAKAMBA
   js/script.js — Interaksi, Animasi Profesional, Toast, Ripple & Konfeti
   ===================================================================== */

(function () {
  'use strict';

  /* ---------- 1. MANAJEMEN XP & LOCAL STORAGE ---------- */
  const XP_KEY = 'office_portal_xp';
  const DONE_KEY = 'office_portal_done';

  function getXP() {
    return parseInt(localStorage.getItem(XP_KEY) || '0', 10);
  }

  function getDoneSet() {
    try {
      return new Set(JSON.parse(localStorage.getItem(DONE_KEY) || '[]'));
    } catch {
      return new Set();
    }
  }

  function saveDoneSet(set) {
    localStorage.setItem(DONE_KEY, JSON.stringify([...set]));
  }

  function updateXpBadges(animated = false) {
    const xp = getXP();
    document.querySelectorAll('#globalXp, #xpBadge').forEach(el => {
      if (el.id !== 'globalXp') el.textContent = `⚡ XP: ${xp}`;
      if (animated) {
        el.style.transition = 'transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1)';
        el.style.transform = 'scale(1.18)';
        setTimeout(() => { el.style.transform = 'scale(1)'; }, 260);
      }
    });
  }

  window.addXp = function (key, amt = 15) {
    const done = getDoneSet();
    if (done.has(key)) return;
    done.add(key);
    saveDoneSet(done);
    const nextXp = getXP() + amt;
    localStorage.setItem(XP_KEY, String(nextXp));
    updateXpBadges(true);
    showToast(`+${amt} XP! Progres tersimpan.`);
  };

  /* ---------- 2. TOAST NOTIFICATION ---------- */
  function showToast(message) {
    let toast = document.getElementById('portalToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'portalToast';
      Object.assign(toast.style, {
        position: 'fixed',
        bottom: '22px',
        right: '22px',
        background: '#0f172a',
        color: '#f8fafc',
        padding: '10px 18px',
        borderRadius: '10px',
        fontSize: '0.86rem',
        fontWeight: '700',
        boxShadow: '0 10px 25px rgba(15,23,42,0.28)',
        zIndex: '9999',
        opacity: '0',
        transform: 'translateY(16px)',
        transition: 'all 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
        pointerEvents: 'none'
      });
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    requestAnimationFrame(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    });
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(16px)';
    }, 1800);
  }

  /* ---------- 3. EFEK RIPPLE PADA TOMBOL ---------- */
  function initRipple() {
    document.addEventListener('click', function (e) {
      const target = e.target.closest('.btn, .tool-btn, .nav-btn, .quiz-opt');
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      Object.assign(ripple.style, {
        position: 'absolute',
        width: `${size}px`,
        height: `${size}px`,
        left: `${e.clientX - rect.left - size / 2}px`,
        top: `${e.clientY - rect.top - size / 2}px`,
        borderRadius: '50%',
        background: 'rgba(255, 255, 255, 0.35)',
        transform: 'scale(0)',
        transition: 'transform 0.45s ease-out, opacity 0.45s ease-out',
        pointerEvents: 'none'
      });
      if (getComputedStyle(target).position === 'static') {
        target.style.position = 'relative';
      }
      target.style.overflow = 'hidden';
      target.appendChild(ripple);
      requestAnimationFrame(() => {
        ripple.style.transform = 'scale(2.2)';
        ripple.style.opacity = '0';
      });
      setTimeout(() => ripple.remove(), 480);
    });
  }

  /* ---------- 4. EFEK KONFETI SAAT JAWABAN BENAR ---------- */
  function burstConfetti(originEl) {
    const rect = originEl
      ? originEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const colors = ['#2b579a', '#107c41', '#c43e1c', '#f59e0b', '#0ea5e9', '#10b981'];

    for (let i = 0; i < 20; i++) {
      const dot = document.createElement('span');
      const angle = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.3;
      const dist = 45 + Math.random() * 85;
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist - 20;

      Object.assign(dot.style, {
        position: 'fixed',
        left: `${cx}px`,
        top: `${cy}px`,
        width: `${6 + Math.random() * 5}px`,
        height: `${6 + Math.random() * 5}px`,
        borderRadius: Math.random() > 0.5 ? '50%' : '2px',
        background: colors[i % colors.length],
        zIndex: '9998',
        pointerEvents: 'none',
        transform: 'translate(-50%, -50%) scale(1)',
        opacity: '1',
        transition: 'transform 0.75s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.75s ease-out'
      });
      document.body.appendChild(dot);

      requestAnimationFrame(() => {
        dot.style.transform = `translate(${dx}px, ${dy}px) rotate(${Math.random() * 360}deg) scale(0.4)`;
        dot.style.opacity = '0';
      });
      setTimeout(() => dot.remove(), 800);
    }
  }

  /* ---------- 5. NAVIGASI TAB HALUS ---------- */
  window.showTab = function (id, btn) {
    document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
    const panel = document.getElementById(id);
    if (panel) panel.classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(b => {
      b.classList.remove('word-active', 'ppt-active', 'excel-active', 'active');
    });

    if (btn) {
      if (id.startsWith('w')) btn.classList.add('word-active');
      else if (id.startsWith('p')) btn.classList.add('ppt-active');
      else if (id.startsWith('e')) btn.classList.add('excel-active');
      else btn.classList.add('active');
    }

    const prefix = id.startsWith('w') ? 'w_tab_' : id.startsWith('p') ? 'p_tab_' : id.startsWith('e') ? 'e_tab_' : 'tab_';
    window.addXp(prefix + id, 10);
  };

  /* ---------- 6. ANIMASI KARTU PORTAL (SCROLL REVEAL) ---------- */
  function initScrollReveal() {
    const targets = document.querySelectorAll('.portal-card, .card, .portal-hero');
    targets.forEach((el, idx) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(18px)';
      el.style.transition = `opacity 0.55s ease ${idx * 0.08}s, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 0.08}s`;
    });

    requestAnimationFrame(() => {
      targets.forEach(el => {
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      });
    });
  }

  /* ---------- 7. INTERAKSI MICROSOFT WORD ---------- */
  window.setAlign = function (val, sc, btn) {
    const paper = document.getElementById('alignPaper');
    if (!paper) return;
    paper.style.opacity = '0.5';
    paper.style.transform = 'scale(0.99)';
    setTimeout(() => {
      paper.style.textAlign = val;
      paper.style.opacity = '1';
      paper.style.transform = 'scale(1)';
    }, 120);

    const status = document.getElementById('alignStatus');
    if (status) status.textContent = `Aktif: ${val.toUpperCase()} (${sc})`;

    btn.parentElement.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    window.addXp('w_align_' + val, 10);
  };

  window.setIndent = function (type, btn) {
    const p = document.getElementById('indentPaper');
    if (!p) return;
    p.style.transition = 'all 0.35s cubic-bezier(0.22, 1, 0.36, 1)';
    p.style.textIndent = '0px';
    p.style.paddingLeft = '32px';
    p.style.paddingRight = '32px';
    if (type === 'first') p.style.textIndent = '48px';
    else if (type === 'hanging') { p.style.paddingLeft = '72px'; p.style.textIndent = '-40px'; }
    else if (type === 'left') p.style.paddingLeft = '85px';
    else if (type === 'right') p.style.paddingRight = '95px';

    btn.parentElement.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    window.addXp('w_indent_' + type, 10);
  };

  window.setSpacing = function (val, btn) {
    const p = document.getElementById('spacingPaper');
    if (!p) return;
    p.style.transition = 'line-height 0.35s ease';
    p.style.lineHeight = val;
    btn.parentElement.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    window.addXp('w_space_' + val, 10);
  };

  window.toggleBiodata = function (mode, btn) {
    const box = document.getElementById('biodataPreview');
    if (!box) return;
    box.style.opacity = '0';
    box.style.transform = 'translateY(6px)';
    setTimeout(() => {
      if (mode === 'bad') {
        box.innerHTML = 'Nama     : Budi<br/>Alamat       : Jakarta<br/>Pekerjaan   : Guru';
      } else {
        box.innerHTML = '<table class="biodata-table"><tr><td><strong>Nama</strong></td><td>:</td><td>Budi</td></tr><tr><td><strong>Alamat</strong></td><td>:</td><td>Jakarta</td></tr><tr><td><strong>Pekerjaan</strong></td><td>:</td><td>Guru</td></tr></table>';
      }
      box.style.opacity = '1';
      box.style.transform = 'translateY(0)';
    }, 150);

    btn.parentElement.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    window.addXp('w_lefttab_' + mode, 15);
  };

  /* ---------- 8. INTERAKSI MICROSOFT POWERPOINT ---------- */
  window.playTransition = function (cls, label) {
    const box = document.getElementById('transitionSlide');
    if (!box) return;
    box.className = 'ppt-slide-box';
    void box.offsetWidth;
    box.classList.add(cls);
    const title = document.getElementById('trTitle');
    if (title) title.textContent = `Transisi Aktif: ${label}`;
    window.addXp('p_tr_' + cls, 10);
  };

  window.playObjAnim = function (cls, label) {
    const actor = document.getElementById('animActor');
    if (!actor) return;
    actor.className = 'anim-actor';
    void actor.offsetWidth;
    actor.classList.add(cls);
    const desc = document.getElementById('animDesc');
    if (desc) desc.textContent = label;
    window.addXp('p_anim_' + cls, 15);
  };

  window.toggleK3lh = function (styled, btn) {
    const box = document.getElementById('k3lhBox');
    if (!box) return;
    box.style.transition = 'all 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
    box.classList.toggle('k3lh-styled', styled);
    btn.parentElement.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    window.addXp('p_k3lh', 15);
  };

  /* ---------- 9. RENDER & EVALUASI KUIS ---------- */
  function initWordQuiz() {
    const container = document.getElementById('wordQuiz');
    if (!container) return;
    const wq = [
      { q: '1. Shortcut untuk mengatur teks menjadi Rata Kiri-Kanan (Justify) adalah...', opts: ['Ctrl + L', 'Ctrl + E', 'Ctrl + J', 'Ctrl + R'], a: 2 },
      { q: '2. Jenis indentasi di mana baris pertama tetap di margin dan baris berikutnya menjorok ke dalam (untuk daftar pustaka) adalah...', opts: ['First Line Indent', 'Hanging Indent (Ctrl+T)', 'Right Indent', 'Center'], a: 1 },
      { q: '3. Shortcut untuk mengatur spasi baris menjadi 1.5 Lines adalah...', opts: ['Ctrl + 1', 'Ctrl + 2', 'Ctrl + 5', 'Ctrl + P'], a: 2 }
    ];
    container.innerHTML = wq.map((item, i) => `
      <div style="margin-bottom:14px">
        <p style="font-weight:700;margin-bottom:6px">${item.q}</p>
        ${item.opts.map((o, j) => `<button class="quiz-opt" onclick="ansW(${i},${j},${item.a},this)">${o}</button>`).join('')}
      </div>
    `).join('');
  }

  function initPptQuiz() {
    const container = document.getElementById('pptQuiz');
    if (!container) return;
    const pq = [
      { q: '1. Kunci perbedaan antara Transitions dan Animations adalah...', opts: ['Transitions menggerakkan isi objek, Animations memindahkan halaman', 'Transitions memindahkan halaman slide, Animations menggerakkan objek di dalam slide', 'Keduanya sama saja'], a: 1 },
      { q: '2. Tombol pintas (shortcut) di keyboard untuk langsung memulai tampilan presentasi adalah...', opts: ['Ctrl + S', 'Ctrl + D', 'F5', 'Delete'], a: 2 },
      { q: '3. Kategori animasi yang digunakan untuk menarik fokus pada objek yang sudah ada di layar (contoh: Spin) adalah...', opts: ['Entrance', 'Emphasis', 'Exit', 'Motion Path'], a: 1 }
    ];
    container.innerHTML = pq.map((item, i) => `
      <div style="margin-bottom:14px">
        <p style="font-weight:700;margin-bottom:6px">${item.q}</p>
        ${item.opts.map((o, j) => `<button class="quiz-opt" onclick="ansP(${i},${j},${item.a},this)">${o}</button>`).join('')}
      </div>
    `).join('');
  }

  window.ansW = function (i, j, a, btn) {
    btn.parentElement.querySelectorAll('.quiz-opt').forEach(b => b.disabled = true);
    if (j === a) {
      btn.classList.add('correct');
      burstConfetti(btn);
      window.addXp('wq_' + i, 20);
    } else {
      btn.classList.add('wrong');
    }
  };

  window.ansP = function (i, j, a, btn) {
    btn.parentElement.querySelectorAll('.quiz-opt').forEach(b => b.disabled = true);
    if (j === a) {
      btn.classList.add('correct');
      burstConfetti(btn);
      window.addXp('pq_' + i, 20);
    } else {
      btn.classList.add('wrong');
    }
  };

  
  /* ---------- INTERAKSI MICROSOFT EXCEL ---------- */
  const formulaData = {
    SUM: { syn: '=SUM(A1:A5)', desc: 'Menjumlahkan seluruh nilai angka pada range A1 sampai A5.', res: '400' },
    AVERAGE: { syn: '=AVERAGE(A1:A5)', desc: 'Menghitung nilai rata-rata dari range A1 sampai A5.', res: '80' },
    MAX: { syn: '=MAX(A1:A5)', desc: 'Mencari nilai tertinggi di dalam range A1 sampai A5.', res: '90' },
    MIN: { syn: '=MIN(A1:A5)', desc: 'Mencari nilai terendah di dalam range A1 sampai A5.', res: '70' },
    COUNT: { syn: '=COUNT(A1:A5)', desc: 'Menghitung banyaknya sel yang berisi angka.', res: '5' },
    IF: { syn: '=IF(A1>=75,"LULUS","REMEDIAL")', desc: 'Menguji kondisi logika. Jika A1 (80) >= 75 maka LULUS.', res: 'LULUS' },
    SQRT: { syn: '=SQRT(81)', desc: 'Menghitung akar kuadrat dari suatu bilangan positif.', res: '9' }
  };

  window.showExcelFormula = function (name, btn) {
    const d = formulaData[name];
    if (!d) return;
    const syn = document.getElementById('fxSyntax');
    const desc = document.getElementById('fxDesc');
    const res = document.getElementById('fxResult');
    if (syn) syn.textContent = d.syn;
    if (desc) desc.textContent = d.desc;
    if (res) res.textContent = 'Hasil: ' + d.res;
    if (btn && btn.parentElement) {
      btn.parentElement.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
    }
    window.addXp('e_fx_' + name, 10);
  };

  const simRows = [
    { name: 'Andi', t: 80, uts: 85, uas: 90 },
    { name: 'Budi', t: 70, uts: 68, uas: 72 },
    { name: 'Citra', t: 92, uts: 88, uas: 95 }
  ];

  function renderExcelSim() {
    const tbody = document.getElementById('excelSimBody');
    const summary = document.getElementById('excelSimSummary');
    if (!tbody || !summary) return;
    const avgs = [];
    tbody.innerHTML = simRows.map((r, i) => {
      const avg = (Number(r.t) + Number(r.uts) + Number(r.uas)) / 3;
      avgs.push(avg);
      const lulus = avg >= 75;
      return `<tr>
        <td>${i + 2}</td>
        <td style="text-align:left;font-weight:700">${r.name}</td>
        <td><input type="number" min="0" max="100" value="${r.t}" onchange="updateExcelSim(${i},'t',this.value)" /></td>
        <td><input type="number" min="0" max="100" value="${r.uts}" onchange="updateExcelSim(${i},'uts',this.value)" /></td>
        <td><input type="number" min="0" max="100" value="${r.uas}" onchange="updateExcelSim(${i},'uas',this.value)" /></td>
        <td style="font-weight:800;color:var(--excel-dark)">${avg.toFixed(1)}</td>
        <td><span class="${lulus ? 'badge-lulus' : 'badge-remedial'}">${lulus ? 'LULUS' : 'REMEDIAL'}</span></td>
      </tr>`;
    }).join('');
    const total = avgs.reduce((a, b) => a + b, 0);
    const kelasAvg = total / avgs.length;
    const mx = Math.max(...avgs);
    const mn = Math.min(...avgs);
    summary.innerHTML = `
      <div class="excel-stat"><span>=AVERAGE(E2:E4)</span><strong>${kelasAvg.toFixed(1)}</strong></div>
      <div class="excel-stat"><span>=MAX(E2:E4)</span><strong>${mx.toFixed(1)}</strong></div>
      <div class="excel-stat"><span>=MIN(E2:E4)</span><strong>${mn.toFixed(1)}</strong></div>
      <div class="excel-stat"><span>=COUNT(E2:E4)</span><strong>${avgs.length}</strong></div>
    `;
  }

  window.updateExcelSim = function (idx, field, val) {
    simRows[idx][field] = Math.max(0, Math.min(100, Number(val) || 0));
    renderExcelSim();
    window.addXp('e_sim_edit', 15);
  };

  function initExcelQuiz() {
    const container = document.getElementById('excelQuiz');
    if (!container) return;
    const eq = [
      { q: '1. Setiap penulisan rumus (formula) di Microsoft Excel wajib diawali dengan tanda...', opts: ['#', '=', '@', '$'], a: 1 },
      { q: '2. Fungsi untuk menghitung nilai rata-rata dari sekumpulan sel adalah...', opts: ['=SUM()', '=COUNT()', '=AVERAGE()', '=MAX()'], a: 2 },
      { q: '3. Jika sel A1 berisi 80, hasil dari rumus =IF(A1>=75,"LULUS","REMEDIAL") adalah...', opts: ['80', 'REMEDIAL', 'LULUS', 'ERROR'], a: 2 }
    ];
    container.innerHTML = eq.map((item, i) => `
      <div style="margin-bottom:14px">
        <p style="font-weight:700;margin-bottom:6px">${item.q}</p>
        ${item.opts.map((o, j) => `<button class="quiz-opt" onclick="ansE(${i},${j},${item.a},this)">${o}</button>`).join('')}
      </div>
    `).join('');
  }

  window.ansE = function (i, j, a, btn) {
    btn.parentElement.querySelectorAll('.quiz-opt').forEach(b => b.disabled = true);
    if (j === a) {
      btn.classList.add('correct');
      burstConfetti(btn);
      window.addXp('eq_' + i, 20);
    } else {
      btn.classList.add('wrong');
    }
  };

  
  /* ---------- 11. ANIMASI ALA NEBULA (PARTIKEL, PROGRESS, 3D TILT) ---------- */
  function initScrollProgress() {
    if (document.getElementById('scrollProgress')) return;
    const bar = document.createElement('div');
    bar.id = 'scrollProgress';
    document.body.prepend(bar);
    const update = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const pct = h > 0 ? (window.scrollY / h) * 100 : 0;
      bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    };
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  
  function initNebulaOrbs() {
    if (document.querySelector('.nebula-orbs')) return;
    const wrap = document.createElement('div');
    wrap.className = 'nebula-orbs';
    wrap.innerHTML = '<div class="nebula-orb orb-1"></div><div class="nebula-orb orb-2"></div><div class="nebula-orb orb-3"></div>';
    document.body.prepend(wrap);
  }

  function initNebulaParticles() {
    if (document.getElementById('nebulaCanvas')) return;
    const canvas = document.createElement('canvas');
    canvas.id = 'nebulaCanvas';
    document.body.prepend(canvas);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const mouse = { x: null, y: null, radius: 130 };
    window.addEventListener('mousemove', e => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });
    window.addEventListener('mouseout', () => {
      mouse.x = null;
      mouse.y = null;
    });

    const palette = ['#38bdf8', '#34d399', '#60a5fa', '#a78bfa', '#f8fafc'];
    const count = Math.min(58, Math.floor((w * h) / 22000));
    const particles = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.55,
      vy: (Math.random() - 0.5) * 0.55,
      r: 1.8 + Math.random() * 2.2,
      color: palette[i % palette.length]
    }));

    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.8;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 125) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = '#38bdf8';
            ctx.globalAlpha = (1 - dist / 125) * 0.25;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = (1 - dist / mouse.radius) * 0.32;
            ctx.lineWidth = 1.2;
            ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      requestAnimationFrame(draw);
    }
    draw();
  }

  function initCardTilt() {
    document.querySelectorAll('.portal-card').forEach(card => {
      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -7;
        const ry = ((x / rect.width) - 0.5) * 7;
        card.style.setProperty('--mx', `${x}px`);
        card.style.setProperty('--my', `${y}px`);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-6px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  
  /* ---------- 12. ANIMASI KETIK (TYPEWRITER) GAYA AGRONOMY | ---------- */
  function initTypewriter() {
    const l1 = document.getElementById('typewriterLine1');
    const l2 = document.getElementById('typewriterLine2');
    const c1 = document.getElementById('cursor1');
    const c2 = document.getElementById('cursor2');
    if (!l1 || !l2) return;

    const text1 = 'Media Pembelajaran Interaktif';
    const text2 = 'Mapel Informatika';
    let i1 = 0;
    let i2 = 0;
    let phase = 'type1';

    l1.textContent = '';
    l2.textContent = '';
    if (c1) c1.style.display = 'inline-block';
    if (c2) c2.style.display = 'none';

    function tick() {
      if (phase === 'type1') {
        i1++;
        l1.textContent = text1.slice(0, i1);
        if (i1 === text1.length) {
          phase = 'type2';
          if (c1) c1.style.display = 'none';
          if (c2) c2.style.display = 'inline-block';
          setTimeout(tick, 280);
          return;
        }
        setTimeout(tick, 75);
      } else if (phase === 'type2') {
        i2++;
        l2.textContent = text2.slice(0, i2);
        if (i2 === text2.length) {
          phase = 'pause';
          setTimeout(tick, 2200);
          return;
        }
        setTimeout(tick, 85);
      } else if (phase === 'pause') {
        phase = 'del2';
        setTimeout(tick, 100);
      } else if (phase === 'del2') {
        i2--;
        l2.textContent = text2.slice(0, i2);
        if (i2 === 0) {
          phase = 'del1';
          if (c2) c2.style.display = 'none';
          if (c1) c1.style.display = 'inline-block';
          setTimeout(tick, 180);
          return;
        }
        setTimeout(tick, 40);
      } else if (phase === 'del1') {
        i1--;
        l1.textContent = text1.slice(0, i1);
        if (i1 === 0) {
          phase = 'type1';
          setTimeout(tick, 400);
          return;
        }
        setTimeout(tick, 35);
      }
    }

    tick();
  }

  /* ---------- 10. INISIALISASI SAAT HALAMAN DIMUAT ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    updateXpBadges(false);
    initRipple();
    initScrollReveal();
    initWordQuiz();
    initPptQuiz();
    renderExcelSim();
    initExcelQuiz();
    initScrollProgress();
    initNebulaOrbs();
    initNebulaParticles();
    initCardTilt();
    initTypewriter();
  });
})();


// =====================================================================
// FITUR LOGIN & PROTEKSI PASSWORD (v27)
// =====================================================================
const ACCESS_PASSWORD = '20326457';
const AUTH_KEY = 'portal_smkn1bulakamba_auth';
let pendingTargetUrl = null;

function isAuthenticated() {
  return sessionStorage.getItem(AUTH_KEY) === 'true';
}

function updateLoginUI() {
  const btn = document.getElementById('loginBtn');
  if (!btn) return;
  if (isAuthenticated()) {
    btn.textContent = 'Logout';
    btn.classList.add('logged-in');
  } else {
    btn.textContent = 'Login';
    btn.classList.remove('logged-in');
  }
}

function openLoginModal(targetUrl = null) {
  if (isAuthenticated() && !targetUrl) {
    if (confirm('Apakah Anda ingin logout dari akses modul?')) {
      sessionStorage.removeItem(AUTH_KEY);
      updateLoginUI();
    }
    return;
  }
  pendingTargetUrl = targetUrl;
  const modal = document.getElementById('loginModal');
  const input = document.getElementById('loginPassword');
  const err = document.getElementById('loginError');
  if (!modal) return;
  if (err) err.textContent = '';
  if (input) input.value = '';
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  setTimeout(() => { if (input) input.focus(); }, 100);
}

function closeLoginModal() {
  const modal = document.getElementById('loginModal');
  if (!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  pendingTargetUrl = null;
}

function submitLogin(e) {
  if (e) e.preventDefault();
  const input = document.getElementById('loginPassword');
  const err = document.getElementById('loginError');
  if (!input) return false;
  if (input.value.trim() === ACCESS_PASSWORD) {
    sessionStorage.setItem(AUTH_KEY, 'true');
    updateLoginUI();
    const goTo = pendingTargetUrl;
    closeLoginModal();
    if (goTo) {
      window.location.href = goTo;
    }
  } else {
    if (err) err.textContent = 'Password salah! Silakan coba lagi.';
    input.focus();
    input.select();
  }
  return false;
}

document.addEventListener('DOMContentLoaded', () => {
  updateLoginUI();
  const modal = document.getElementById('loginModal');
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeLoginModal();
    });
  }
  // Protect Word, Excel, and PowerPoint buttons on index.html
  document.querySelectorAll('.portal-card a.btn').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (!isAuthenticated()) {
        e.preventDefault();
        openLoginModal(link.getAttribute('href'));
      }
    });
  });
});


/* =====================================================================
   PRELOADER / SAFELAYOUT LOADING AUTO HIDE (v30)
   ===================================================================== */
(function () {
  var preloader = document.getElementById('pagePreloader');
  if (!preloader) return;

  function hidePreloader() {
    if (preloader.classList.contains('hide')) return;
    preloader.classList.add('hide');
    setTimeout(function () {
      if (preloader && preloader.parentNode) {
        preloader.style.display = 'none';
      }
    }, 650);
  }

  window.addEventListener('load', function () {
    setTimeout(hidePreloader, 1400);
  });

  // Fallback jika load event lambat
  setTimeout(hidePreloader, 3500);
})();


/* =====================================================================
   MOBILE HAMBURGER MENU TOGGLE (v52)
   ===================================================================== */
function toggleMobileMenu() {
  const nav = document.getElementById('mainNav') || document.querySelector('.nav-pills');
  const btn = document.getElementById('mobileMenuToggle');
  if (!nav) return;
  const isOpen = nav.classList.toggle('mobile-open');
  if (btn) {
    btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    btn.innerHTML = isOpen ? '&times;' : '&#9776;';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.nav-pills .nav-btn').forEach(item => {
    item.addEventListener('click', () => {
      const nav = document.getElementById('mainNav') || document.querySelector('.nav-pills');
      const btn = document.getElementById('mobileMenuToggle');
      if (nav && window.innerWidth <= 768 && nav.classList.contains('mobile-open')) {
        nav.classList.remove('mobile-open');
        if (btn) {
          btn.setAttribute('aria-expanded', 'false');
          btn.innerHTML = '&#9776;';
        }
      }
    });
  });
});


/* =====================================================================
   INTERACTIVE SIMULATORS & LEARNING ANIMATIONS (v56)
   ===================================================================== */
const wordFmtState = { bold: false, italic: false, underline: false, highlight: false };

function toggleWordFmt(type, btn) {
  wordFmtState[type] = !wordFmtState[type];
  if (btn) btn.classList.toggle('active', wordFmtState[type]);
  const textEl = document.getElementById('wordFmtText');
  const exp = document.getElementById('wordFmtExplain');
  if (!textEl) return;
  textEl.style.fontWeight = wordFmtState.bold ? '800' : '400';
  textEl.style.fontStyle = wordFmtState.italic ? 'italic' : 'normal';
  textEl.style.textDecoration = wordFmtState.underline ? 'underline' : 'none';
  if (exp) {
    const info = {
      bold: '<strong>Bold (Ctrl+B)</strong> menebalkan teks agar judul atau kata kunci langsung menonjol.',
      italic: '<strong>Italic (Ctrl+I)</strong> memiringkan teks untuk istilah asing (contoh: <em>word processor</em>).',
      underline: '<strong>Underline (Ctrl+U)</strong> memberi garis bawah untuk penekanan atau kop surat.'
    };
    exp.innerHTML = '💡 ' + (info[type] || '');
  }
}

function setWordSize(size, label, btn) {
  const paper = document.getElementById('wordFmtPaper');
  const exp = document.getElementById('wordFmtExplain');
  if (!paper) return;
  paper.style.fontSize = size;
  if (btn) {
    btn.parentElement.querySelectorAll('.tool-btn').forEach(b => {
      if (b.textContent.includes('pt')) b.classList.remove('active');
    });
    btn.classList.add('active');
  }
  if (exp) exp.innerHTML = '💡 Ukuran huruf diubah menjadi <strong>' + label + '</strong>. Untuk isi dokumen resmi biasanya gunakan <strong>11–12 pt</strong>.';
}

function setWordColor(color, label, btn) {
  const paper = document.getElementById('wordFmtPaper');
  const exp = document.getElementById('wordFmtExplain');
  if (!paper) return;
  paper.style.color = color;
  if (exp) exp.innerHTML = '💡 Warna huruf (Font Color) diubah menjadi <strong>' + label + '</strong>.';
}

function toggleWordHighlight(btn) {
  wordFmtState.highlight = !wordFmtState.highlight;
  if (btn) btn.classList.toggle('active', wordFmtState.highlight);
  const textEl = document.getElementById('wordFmtText');
  const exp = document.getElementById('wordFmtExplain');
  if (!textEl) return;
  textEl.style.background = wordFmtState.highlight ? '#fef08a' : 'transparent';
  textEl.style.padding = wordFmtState.highlight ? '2px 4px' : '0';
  textEl.style.borderRadius = '4px';
  if (exp) exp.innerHTML = '💡 <strong>Text Highlight (Stabilo)</strong> memberi latar warna seperti spidol stabilo untuk menandai catatan penting.';
}

function setWordList(mode, btn) {
  const paper = document.getElementById('wordListPaper');
  const exp = document.getElementById('wordListExplain');
  if (!paper) return;
  if (btn) {
    btn.parentElement.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  if (mode === 'plain') {
    paper.innerHTML = 'Buka Microsoft Word<br/>Ketik isi dokumen<br/>Simpan dengan Ctrl + S<br/>Rapikan format huruf dan paragraf';
    if (exp) exp.innerHTML = '💡 <strong>Teks Biasa:</strong> Terlihat kurang terstruktur dan sulit dibedakan apakah poinnya berurutan atau tidak.';
  } else if (mode === 'bullet') {
    paper.innerHTML = '<ul style="margin-left:22px;line-height:1.8"><li>Buka Microsoft Word</li><li>Ketik isi dokumen</li><li>Simpan dengan Ctrl + S</li><li>Rapikan format huruf dan paragraf</li></ul>';
    if (exp) exp.innerHTML = '💡 <strong>Bullets:</strong> Cocok untuk daftar poin yang urutannya bebas (misalnya daftar alat atau fitur).';
  } else {
    paper.innerHTML = '<ol style="margin-left:22px;line-height:1.8"><li>Buka Microsoft Word</li><li>Ketik isi dokumen</li><li>Simpan dengan Ctrl + S</li><li>Rapikan format huruf dan paragraf</li></ol>';
    if (exp) exp.innerHTML = '💡 <strong>Numbering:</strong> Wajib digunakan untuk langkah-langkah kerja atau prosedur yang harus dilakukan berurutan!';
  }
}

function selectSimCell(td) {
  const grid = document.getElementById('simCellGrid');
  if (!grid || !td) return;
  grid.querySelectorAll('.sim-hl-header, .sim-hl-active').forEach(el => {
    el.classList.remove('sim-hl-header', 'sim-hl-active');
  });
  td.classList.add('sim-hl-active');
  const addr = td.getAttribute('data-addr') || '';
  const val = td.getAttribute('data-val') || '';
  const col = addr.charAt(0);
  const row = addr.slice(1);
  const colTh = grid.querySelector('th[data-col="' + col + '"]');
  const rowTh = grid.querySelector('th[data-row="' + row + '"]');
  if (colTh) colTh.classList.add('sim-hl-header');
  if (rowTh) rowTh.classList.add('sim-hl-header');

  const nameBox = document.getElementById('simCellName');
  const valBox = document.getElementById('simCellValue');
  const exp = document.getElementById('simCellExplain');
  if (nameBox) nameBox.textContent = addr;
  if (valBox) valBox.textContent = val;
  if (exp) exp.innerHTML = '🎯 Kamu memilih sel <strong><code>' + addr + '</code></strong> = perpotongan <strong>Kolom ' + col + '</strong> dan <strong>Baris ' + row + '</strong>. Isinya tampil di Formula Bar: <strong>' + val + '</strong>.';
}

function playPemdasStep(step, btn) {
  const eq = document.getElementById('pemdasEq');
  const exp = document.getElementById('pemdasExplain');
  if (!eq || !exp) return;
  if (btn) {
    btn.parentElement.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  eq.style.animation = 'none';
  void eq.offsetWidth;
  eq.style.animation = 'popScale 0.3s ease';

  if (step === 1) {
    eq.innerHTML = '= 2 + 3 * 4';
    exp.innerHTML = 'Excel melihat ada operator <strong>+</strong> (tambah) dan <strong>*</strong> (kali). Menurut aturan prioritas, <strong>perkalian (*) lebih kuat</strong> daripada penjumlahan (+).';
  } else if (step === 2) {
    eq.innerHTML = '= 2 + <span class="sim-pemdas-highlight">3 * 4</span> &nbsp;→&nbsp; = 2 + 12';
    exp.innerHTML = 'Excel mengerjakan <strong>3 * 4 = 12</strong> terlebih dahulu, meskipun letaknya di sebelah kanan!';
  } else if (step === 3) {
    eq.innerHTML = '= <span class="sim-pemdas-highlight">2 + 12</span> &nbsp;→&nbsp; <strong>14</strong>';
    exp.innerHTML = 'Baru terakhir Excel menjumlahkan <strong>2 + 12 = 14</strong>. Jadi hasilnya <strong>14</strong>, bukan 20.';
  } else {
    eq.innerHTML = '= <span class="sim-pemdas-highlight">(2 + 3)</span> * 4 &nbsp;→&nbsp; 5 * 4 = <strong>20</strong>';
    exp.innerHTML = 'Ingin penjumlahan dikerjakan duluan? Beri tanda <strong>kurung ( )</strong>! Karena kurung adalah prioritas nomor 1.';
  }
}

function toggleSlideRule(mode, btn) {
  const box = document.getElementById('slideRuleBox');
  const exp = document.getElementById('slideRuleExplain');
  if (!box) return;
  if (btn) {
    btn.parentElement.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }
  if (mode === 'bad') {
    box.style.background = '#fff';
    box.style.border = '2px solid #fca5a5';
    box.innerHTML = '<h4 style="color:#991b1b;margin-bottom:6px">Pengertian dan Sejarah Keselamatan dan Kesehatan Kerja di Lingkungan Sekolah</h4><p style="font-size:0.76rem;color:#334155;line-height:1.45">Keselamatan dan kesehatan kerja atau yang biasa disingkat dengan K3LH merupakan sebuah upaya penting yang wajib dilaksanakan oleh seluruh warga sekolah termasuk guru maupun siswa ketika sedang berada di laboratorium komputer maupun bengkel praktik. Hal ini bertujuan agar tidak terjadi kecelakaan kerja seperti tersengat listrik atau cedera akibat posisi duduk yang kurang tepat saat menggunakan komputer dalam waktu lama di sekolah setiap harinya.</p>';
    if (exp) exp.innerHTML = '⚠️ <strong>Masalah:</strong> Audiens akan sibuk membaca tulisan kecil daripada mendengarkan pembicara!';
  } else {
    box.style.background = 'linear-gradient(135deg, #fff7ed 0%, #ffedd5 100%)';
    box.style.border = '2px solid #fb923c';
    box.innerHTML = '<span style="color:var(--ppt);font-weight:800;font-size:0.78rem">PRINSIP 6×6</span><h3 style="color:#9a3412;margin:6px 0 10px">K3LH di Lab Komputer</h3><ul style="margin-left:20px;font-size:0.95rem;color:#431407;line-height:1.8;font-weight:700"><li>⚡ Cek kabel &amp; stop kontak</li><li>🪑 Atur posisi duduk ergonomis</li><li>💧 Jauhkan air dari komputer</li></ul>';
    if (exp) exp.innerHTML = '✅ <strong>Jauh Lebih Jelas:</strong> Hanya poin inti (ringkas, font besar, mudah dibaca dalam 3 detik). Detail dijelaskan lewat lisan pembicara!';
  }
}


/* =====================================================================
   EXCEL STUDIO RUMUS — ANIMASI TABEL PREVIEW RANGE A1:A5 (v57)
   ===================================================================== */
let fxAnimTimers = [];
let currentFxName = 'SUM';

function clearFxAnim() {
  fxAnimTimers.forEach(t => clearTimeout(t));
  fxAnimTimers = [];
  for (let r = 1; r <= 5; r++) {
    const c = document.getElementById('fxCellA' + r);
    const b = document.getElementById('fxCellB' + r);
    if (c) c.classList.remove('fx-cell-scan', 'fx-cell-winner', 'fx-cell-fail');
    if (b) b.classList.remove('fx-cell-scan', 'fx-cell-winner', 'fx-cell-fail');
  }
  const resCell = document.getElementById('fxCellResult');
  if (resCell) resCell.classList.remove('fx-result-pop');
}

window.showExcelFormula = function (name, btn) {
  currentFxName = name;
  const data = [80, 90, 75, 85, 70];
  const map = {
    SUM:     { syn: '=SUM(A1:A5)', desc: 'Menjumlahkan seluruh nilai angka pada range A1 sampai A5.', res: '400', range: 'A1:A5' },
    AVERAGE: { syn: '=AVERAGE(A1:A5)', desc: 'Menghitung nilai rata-rata dari range A1 sampai A5.', res: '80', range: 'A1:A5' },
    MAX:     { syn: '=MAX(A1:A5)', desc: 'Mencari nilai tertinggi di dalam range A1 sampai A5.', res: '90', range: 'A1:A5' },
    MIN:     { syn: '=MIN(A1:A5)', desc: 'Mencari nilai terendah di dalam range A1 sampai A5.', res: '70', range: 'A1:A5' },
    COUNT:   { syn: '=COUNT(A1:A5)', desc: 'Menghitung banyaknya sel yang berisi angka.', res: '5', range: 'A1:A5' },
    IF:      { syn: '=IF(A1>=75,"LULUS","REMEDIAL")', desc: 'Menguji kondisi logika. Jika A1 (80) >= 75 maka LULUS.', res: 'LULUS', range: 'A1' },
    SQRT:    { syn: '=SQRT(81)', desc: 'Menghitung akar kuadrat dari suatu bilangan positif.', res: '9', range: '81' }
  };
  const d = map[name];
  if (!d) return;

  const syn = document.getElementById('fxSyntax');
  const desc = document.getElementById('fxDesc');
  const res = document.getElementById('fxResult');
  const rLabel = document.getElementById('fxRangeLabel');
  const rCell = document.getElementById('fxCellResult');
  const rCellLbl = document.getElementById('fxCellResultLabel');
  const log = document.getElementById('fxStepLog');

  if (syn) syn.textContent = d.syn;
  if (desc) desc.textContent = d.desc;
  if (res) res.textContent = 'Hasil: ' + d.res;
  if (rLabel) rLabel.textContent = d.range;
  if (rCellLbl) rCellLbl.textContent = d.syn;
  if (rCell) rCell.textContent = '...';

  if (btn && btn.parentElement) {
    btn.parentElement.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
  }

  clearFxAnim();
  if (typeof window.addXp === 'function') window.addXp('e_fx_' + name, 10);

  if (!rCell || !log) return;

  if (name === 'SUM') {
    let running = 0;
    data.forEach((val, idx) => {
      fxAnimTimers.push(setTimeout(() => {
        running += val;
        const c = document.getElementById('fxCellA' + (idx + 1));
        if (c) c.classList.add('fx-cell-scan');
        log.innerHTML = '⏳ Membaca <code>A' + (idx + 1) + '</code> = <strong>' + val + '</strong> → Jumlah sementara: <strong>' + running + '</strong>';
      }, idx * 450));
    });
    fxAnimTimers.push(setTimeout(() => {
      rCell.textContent = '400';
      rCell.classList.add('fx-result-pop');
      log.innerHTML = '✅ Selesai! <code>80 + 90 + 75 + 85 + 70</code> = <strong>400</strong>.';
    }, data.length * 450 + 180));
  } else if (name === 'AVERAGE') {
    let running = 0;
    data.forEach((val, idx) => {
      fxAnimTimers.push(setTimeout(() => {
        running += val;
        const c = document.getElementById('fxCellA' + (idx + 1));
        if (c) c.classList.add('fx-cell-scan');
        log.innerHTML = '⏳ Menjumlahkan <code>A' + (idx + 1) + '</code> (' + val + ') → Total: <strong>' + running + '</strong>';
      }, idx * 420));
    });
    fxAnimTimers.push(setTimeout(() => {
      rCell.textContent = '80';
      rCell.classList.add('fx-result-pop');
      log.innerHTML = '✅ Selesai! Total <strong>400 ÷ 5 sel</strong> = <strong>80</strong>.';
    }, data.length * 420 + 180));
  } else if (name === 'COUNT') {
    data.forEach((val, idx) => {
      fxAnimTimers.push(setTimeout(() => {
        const c = document.getElementById('fxCellA' + (idx + 1));
        if (c) c.classList.add('fx-cell-scan');
        log.innerHTML = '⏳ Cek <code>A' + (idx + 1) + '</code>: berisi angka (' + val + ') → Hitungan: <strong>' + (idx + 1) + '</strong>';
      }, idx * 420));
    });
    fxAnimTimers.push(setTimeout(() => {
      rCell.textContent = '5';
      rCell.classList.add('fx-result-pop');
      log.innerHTML = '✅ Selesai! Ditemukan <strong>5 sel</strong> berisi angka pada range <code>A1:A5</code>.';
    }, data.length * 420 + 180));
  } else if (name === 'MAX') {
    let best = -Infinity, bestIdx = 0;
    data.forEach((val, idx) => {
      fxAnimTimers.push(setTimeout(() => {
        const c = document.getElementById('fxCellA' + (idx + 1));
        if (c) c.classList.add('fx-cell-scan');
        if (val > best) { best = val; bestIdx = idx + 1; }
        log.innerHTML = '⏳ Bandingkan <code>A' + (idx + 1) + '</code> (' + val + ') → Tertinggi sementara: <strong>' + best + ' (A' + bestIdx + ')</strong>';
      }, idx * 450));
    });
    fxAnimTimers.push(setTimeout(() => {
      const win = document.getElementById('fxCellA' + bestIdx);
      if (win) { win.classList.remove('fx-cell-scan'); win.classList.add('fx-cell-winner'); }
      rCell.textContent = '90';
      rCell.classList.add('fx-result-pop');
      log.innerHTML = '✅ Nilai tertinggi ada di <code>A' + bestIdx + '</code> = <strong>90</strong>!';
    }, data.length * 450 + 180));
  } else if (name === 'MIN') {
    let best = Infinity, bestIdx = 0;
    data.forEach((val, idx) => {
      fxAnimTimers.push(setTimeout(() => {
        const c = document.getElementById('fxCellA' + (idx + 1));
        if (c) c.classList.add('fx-cell-scan');
        if (val < best) { best = val; bestIdx = idx + 1; }
        log.innerHTML = '⏳ Bandingkan <code>A' + (idx + 1) + '</code> (' + val + ') → Terendah sementara: <strong>' + best + ' (A' + bestIdx + ')</strong>';
      }, idx * 450));
    });
    fxAnimTimers.push(setTimeout(() => {
      const win = document.getElementById('fxCellA' + bestIdx);
      if (win) { win.classList.remove('fx-cell-scan'); win.classList.add('fx-cell-fail'); }
      rCell.textContent = '70';
      rCell.classList.add('fx-result-pop');
      log.innerHTML = '✅ Nilai terendah ada di <code>A' + bestIdx + '</code> = <strong>70</strong>!';
    }, data.length * 450 + 180));
  } else if (name === 'IF') {
    const c1 = document.getElementById('fxCellA1');
    fxAnimTimers.push(setTimeout(() => {
      if (c1) c1.classList.add('fx-cell-scan');
      log.innerHTML = '⏳ Uji kondisi pada <code>A1</code>: apakah <strong>80 &gt;= 75</strong>?';
    }, 250));
    fxAnimTimers.push(setTimeout(() => {
      if (c1) { c1.classList.remove('fx-cell-scan'); c1.classList.add('fx-cell-winner'); }
      rCell.textContent = 'LULUS';
      rCell.classList.add('fx-result-pop');
      log.innerHTML = '✅ Benar (TRUE)! Karena <strong>80 &gt;= 75</strong>, hasilnya adalah <strong>LULUS</strong>.';
    }, 950));
  } else if (name === 'SQRT') {
    log.innerHTML = '⏳ Menghitung akar kuadrat dari <strong>81</strong> (angka berapa dikali dirinya sendiri = 81?)...';
    fxAnimTimers.push(setTimeout(() => {
      rCell.textContent = '9';
      rCell.classList.add('fx-result-pop');
      log.innerHTML = '✅ Selesai! Karena <strong>9 × 9 = 81</strong>, maka <code>=SQRT(81)</code> = <strong>9</strong>.';
    }, 650));
  }
};

function replayExcelFormulaAnim() {
  const activeBtn = document.querySelector('#excelFormulaBar .tool-btn.active');
  window.showExcelFormula(currentFxName, activeBtn);
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('fxSimTable')) {
    const firstBtn = document.querySelector('#excelFormulaBar .tool-btn.active');
    window.showExcelFormula('SUM', firstBtn);
  }
});
