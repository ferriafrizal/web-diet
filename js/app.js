import {
  DAYS,
  MEAL_PLANS,
  GROCERY_ITEMS,
  LEVEL_CONFIG,
  WORKOUT_PLANS,
  DAILY_HABITS
} from './data.js';
import { calculateMetrics, formatRupiah } from './calculator.js';
import {
  loadState,
  saveState,
  clearState,
  getTodayDayId,
  getTodayISO,
  computeStreak
} from './storage.js';

let state = loadState();
let selectedDay = getTodayDayId();
let activeTab = 'dashboard';

// Timer state
let timerInterval = null;
let timerTotalSec = 40;
let timerRemainingSec = 40;
let timerRunning = false;

// ==================== UTILITIES ====================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('show'), 2500);
}

function playBeep() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.4);
  } catch {
    // Ignore if audio context blocked
  }
}

function getScaledExercise(ex) {
  const cfg = LEVEL_CONFIG[state.workoutLevel] || LEVEL_CONFIG.intermediate;
  const sets = ex.sets > 1 ? Math.max(1, ex.sets + cfg.setBonus) : ex.sets;
  let targetLabel = ex.reps || '';
  let workSec = ex.workSec || 40;

  if (ex.baseReps) {
    const scaled = Math.max(5, Math.round(ex.baseReps * cfg.repScale));
    targetLabel = `${sets} set × ${scaled} ${ex.unit}`;
    if (ex.isTime) workSec = scaled;
  } else {
    targetLabel = sets > 1 ? `${sets} set × ${ex.reps}` : ex.reps;
  }

  const restSec = ex.restSec > 0 ? Math.max(15, ex.restSec + cfg.restBonus) : 0;
  return { sets, targetLabel, workSec, restSec };
}

function getAllExercisesForDay(dayId) {
  const plan = WORKOUT_PLANS[dayId];
  if (!plan) return [];
  return plan.sessions.flatMap((s) => s.exercises);
}

function isExerciseCompleted(ex) {
  const { sets } = getScaledExercise(ex);
  const arr = state.completedSets[ex.id] || [];
  if (sets <= 0) return false;
  for (let i = 0; i < sets; i++) {
    if (!arr[i]) return false;
  }
  return true;
}

// ==================== THEME & NAVIGATION ====================
function applyTheme() {
  const isDark = state.theme === 'dark';
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');

  const desktopBtn = document.getElementById('theme-toggle-desktop');
  const mobileBtn = document.getElementById('theme-toggle-mobile');
  if (desktopBtn) {
    desktopBtn.querySelector('.theme-icon').textContent = isDark ? '☀️' : '🌙';
    desktopBtn.querySelector('.theme-label').textContent = isDark ? 'Mode Terang' : 'Mode Gelap';
  }
  if (mobileBtn) {
    mobileBtn.textContent = isDark ? '☀️' : '🌙';
  }
}

function toggleTheme() {
  state.theme = state.theme === 'dark' ? 'light' : 'dark';
  saveState(state);
  applyTheme();
}

function switchTab(tabId) {
  activeTab = tabId;
  document.querySelectorAll('.tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === `tab-${tabId}`);
  });
  document.querySelectorAll('.nav-btn, .nav-mobile-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.tab === tabId);
  });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== DAY PILLS ====================
function renderDayPills() {
  const containers = [
    document.getElementById('global-day-pills'),
    document.getElementById('meal-day-pills'),
    document.getElementById('workout-day-pills')
  ];

  const todayId = getTodayDayId();

  containers.forEach((container) => {
    if (!container) return;
    container.innerHTML = DAYS.map((d) => {
      const isActive = d.id === selectedDay;
      const isToday = d.id === todayId;
      return `<button type="button" class="day-pill ${isActive ? 'active' : ''}" data-day="${d.id}" role="tab" aria-selected="${isActive}">
        ${d.short}${isToday ? ' •' : ''}
      </button>`;
    }).join('');
  });
}

function selectDay(dayId) {
  selectedDay = dayId;
  renderAll();
}

// ==================== DASHBOARD ====================
function updateClockAndBanner() {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  const currentTimeStr = `${hh}:${mm}`;

  const clockEl = document.getElementById('live-clock');
  if (clockEl) clockEl.textContent = currentTimeStr;

  const dayObj = DAYS.find((d) => d.id === selectedDay) || DAYS[0];
  const dateStr = now.toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short'
  });

  const mobileDate = document.getElementById('mobile-date-label');
  if (mobileDate) mobileDate.textContent = dateStr;

  const greetingDay = document.getElementById('greeting-day');
  if (greetingDay) greetingDay.textContent = `Jadwal ${dayObj.label} • ${dateStr}`;

  // Build next upcoming schedule
  const timeline = buildUnifiedTimeline(selectedDay);
  const nextItem = timeline.find((item) => item.time >= currentTimeStr) || timeline[0];
  const banner = document.getElementById('next-activity-banner');
  if (banner && nextItem) {
    banner.textContent = `Berikutnya (${nextItem.time}): ${nextItem.title}`;
  }
}

function buildUnifiedTimeline(dayId) {
  const items = [];

  DAILY_HABITS.forEach((h) => {
    items.push({
      time: h.time,
      type: 'habit',
      tag: 'Kebiasaan',
      title: h.title,
      desc: h.desc,
      done: false
    });
  });

  const meals = MEAL_PLANS[dayId] || [];
  meals.forEach((m) => {
    items.push({
      time: m.time,
      type: 'meal',
      tag: m.slot,
      title: m.title,
      desc: `${m.calories} kkal • ${m.protein}g protein • ${formatRupiah(m.cost)}`,
      done: !!state.eatenMeals[m.id]
    });
  });

  const customMeals = state.customMeals[dayId] || [];
  customMeals.forEach((cm) => {
    items.push({
      time: cm.time,
      type: 'meal',
      tag: 'Custom',
      title: cm.name,
      desc: `${cm.calories} kkal • ${cm.protein}g protein • ${formatRupiah(cm.cost)}`,
      done: true
    });
  });

  const exercises = getAllExercisesForDay(dayId);
  exercises.forEach((ex) => {
    const scaled = getScaledExercise(ex);
    items.push({
      time: ex.time,
      type: 'workout',
      tag: 'Olahraga',
      title: `${ex.name} (${scaled.targetLabel})`,
      desc: scaled.restSec > 0 ? `Istirahat ${scaled.restSec} detik/set • ±${ex.calories} kkal` : `±${ex.calories} kkal`,
      done: isExerciseCompleted(ex)
    });
  });

  return items.sort((a, b) => a.time.localeCompare(b.time));
}

function renderDashboard() {
  const metrics = calculateMetrics(state.profile);
  const meals = MEAL_PLANS[selectedDay] || [];
  const customMeals = state.customMeals[selectedDay] || [];

  let calIn = 0;
  let protIn = 0;
  let spent = 0;

  meals.forEach((m) => {
    if (state.eatenMeals[m.id]) {
      calIn += m.calories;
      protIn += m.protein;
      spent += m.cost;
    }
  });

  customMeals.forEach((cm) => {
    calIn += Number(cm.calories) || 0;
    protIn += Number(cm.protein) || 0;
    spent += Number(cm.cost) || 0;
  });

  const calPct = Math.min(100, Math.round((calIn / metrics.targetCalories) * 100));
  const protPct = Math.min(100, Math.round((protIn / metrics.targetProtein) * 100));

  document.getElementById('kpi-cal-current').textContent = calIn;
  document.getElementById('kpi-cal-target').textContent = metrics.targetCalories;
  document.getElementById('kpi-cal-pct').textContent = `${calPct}%`;
  document.getElementById('kpi-cal-bar').style.width = `${calPct}%`;

  document.getElementById('kpi-prot-current').textContent = protIn;
  document.getElementById('kpi-prot-target').textContent = metrics.targetProtein;
  document.getElementById('kpi-prot-pct').textContent = `${protPct}%`;
  document.getElementById('kpi-prot-bar').style.width = `${protPct}%`;

  const exercises = getAllExercisesForDay(selectedDay);
  const doneWork = exercises.filter(isExerciseCompleted).length;
  const workPct = exercises.length ? Math.round((doneWork / exercises.length) * 100) : 0;

  document.getElementById('kpi-work-done').textContent = doneWork;
  document.getElementById('kpi-work-total').textContent = exercises.length;
  document.getElementById('kpi-work-pct').textContent = `${workPct}%`;
  document.getElementById('kpi-work-bar').style.width = `${workPct}%`;

  const budgetLimit = Number(state.profile.budget) || 35000;
  const budgetPct = Math.min(100, Math.round((spent / budgetLimit) * 100));
  document.getElementById('kpi-budget-spent').textContent = formatRupiah(spent);
  document.getElementById('kpi-budget-limit').textContent = formatRupiah(budgetLimit);
  document.getElementById('kpi-budget-bar').style.width = `${budgetPct}%`;
  document.getElementById('kpi-budget-status').textContent = spent <= budgetLimit ? 'Aman Hemat' : 'Lewat Budget';

  // Water
  const cups = state.waterByDay[selectedDay] || 0;
  document.getElementById('water-current').textContent = cups;
  const waterWrap = document.getElementById('water-cups');
  waterWrap.innerHTML = Array.from({ length: 8 }, (_, i) => {
    const filled = i < cups;
    return `<button type="button" class="water-cup ${filled ? 'filled' : ''}" data-cup-index="${i + 1}" aria-label="${i + 1} gelas air">💧</button>`;
  }).join('');

  // Streak
  const streak = computeStreak(state.activeDates);
  document.getElementById('sidebar-streak').textContent = streak;
  document.getElementById('mobile-streak').textContent = streak;

  // Timeline
  const dayObj = DAYS.find((d) => d.id === selectedDay) || DAYS[0];
  document.getElementById('timeline-day-name').textContent = dayObj.label;

  const timeline = buildUnifiedTimeline(selectedDay);
  const timelineEl = document.getElementById('daily-timeline');
  timelineEl.innerHTML = timeline
    .map(
      (item) => `
      <div class="timeline-item ${item.type} ${item.done ? 'done' : ''}">
        <div class="timeline-time tabular-nums">${escapeHtml(item.time)}</div>
        <div class="timeline-info">
          <strong>${item.done ? '✅ ' : ''}${escapeHtml(item.title)}</strong>
          <span>${escapeHtml(item.desc)}</span>
        </div>
        <span class="timeline-tag">${escapeHtml(item.tag)}</span>
      </div>`
    )
    .join('');

  updateClockAndBanner();
}

// ==================== MEAL PLANNER ====================
function renderMeals() {
  const modeSelect = document.getElementById('meal-mode-select');
  if (modeSelect) modeSelect.value = state.mealMode;

  const allMeals = MEAL_PLANS[selectedDay] || [];
  const filtered = allMeals.filter((m) => {
    if (state.mealMode === 'all') return true;
    return m.mode === state.mealMode || m.mode === 'both';
  });

  const customMeals = state.customMeals[selectedDay] || [];

  // Summary for all planned + custom meals
  const totalCal = allMeals.reduce((s, m) => s + m.calories, 0) + customMeals.reduce((s, c) => s + Number(c.calories), 0);
  const totalProt = allMeals.reduce((s, m) => s + m.protein, 0) + customMeals.reduce((s, c) => s + Number(c.protein), 0);
  const totalCost = allMeals.reduce((s, m) => s + m.cost, 0) + customMeals.reduce((s, c) => s + Number(c.cost), 0);

  document.getElementById('meal-summary-cal').textContent = `${totalCal} kkal`;
  document.getElementById('meal-summary-prot').textContent = `${totalProt}g`;
  document.getElementById('meal-summary-cost').textContent = formatRupiah(totalCost);

  const modeLabels = {
    ricecooker: '🍳 Masak Kos / Rice Cooker',
    warteg: '🏪 Warteg / Beli Jadi',
    both: '✨ Praktis / Fleksibel'
  };

  const listEl = document.getElementById('meal-list');
  listEl.innerHTML = filtered
    .map((m) => {
      const eaten = !!state.eatenMeals[m.id];
      return `
        <article class="meal-card ${eaten ? 'eaten' : ''}">
          <div class="meal-top">
            <span class="meal-time-badge tabular-nums">🕒 ${escapeHtml(m.time)} • ${escapeHtml(m.slot)}</span>
            <span class="meal-mode-badge">${modeLabels[m.mode] || 'Praktis'}</span>
          </div>
          <h3 class="meal-title">${escapeHtml(m.title)}</h3>
          <div class="meal-ingredients">
            ${m.ingredients.map((ing) => `<span class="ing-chip">${escapeHtml(ing)}</span>`).join('')}
          </div>
          <div class="meal-macros tabular-nums">
            <div><span>Kalori</span><strong>${m.calories} kkal</strong></div>
            <div><span>Protein</span><strong>${m.protein} g</strong></div>
            <div><span>Estimasi</span><strong>${formatRupiah(m.cost)}</strong></div>
          </div>
          <p class="meal-tip">💡 ${escapeHtml(m.tip)}</p>
          <button type="button" class="btn ${eaten ? 'btn-primary' : 'btn-outline'} meal-check-btn" data-toggle-meal="${m.id}">
            ${eaten ? '✅ Sudah Dimakan' : 'Tandai Sudah Dimakan'}
          </button>
        </article>`;
    })
    .join('');

  // Custom meals
  const customSec = document.getElementById('custom-meals-section');
  const customListEl = document.getElementById('custom-meals-list');
  if (customMeals.length > 0) {
    customSec.hidden = false;
    customListEl.innerHTML = customMeals
      .map(
        (cm) => `
        <div class="custom-meal-row">
          <div>
            <strong>🕒 ${escapeHtml(cm.time)} — ${escapeHtml(cm.name)}</strong>
            <div class="muted tabular-nums">${cm.calories} kkal • ${cm.protein}g protein • ${formatRupiah(cm.cost)}</div>
          </div>
          <button type="button" class="btn btn-danger-outline btn-sm" data-delete-custom="${cm.id}">Hapus</button>
        </div>`
      )
      .join('');
  } else {
    customSec.hidden = true;
  }

  // Grocery
  const groceryEl = document.getElementById('grocery-list');
  groceryEl.innerHTML = GROCERY_ITEMS.map((g) => {
    const checked = !!state.groceryChecked[g.id];
    return `
      <label class="grocery-item ${checked ? 'checked' : ''}">
        <input type="checkbox" data-grocery-id="${g.id}" ${checked ? 'checked' : ''} />
        <span>${escapeHtml(g.name)}</span>
        <span class="grocery-price tabular-nums">${escapeHtml(g.price)}</span>
      </label>`;
  }).join('');
}

// ==================== WORKOUT PLANNER ====================
function renderWorkout() {
  const levelSelect = document.getElementById('workout-level-select');
  const lowImpactToggle = document.getElementById('low-impact-toggle');
  if (levelSelect) levelSelect.value = state.workoutLevel;
  if (lowImpactToggle) lowImpactToggle.checked = state.lowImpact;

  const plan = WORKOUT_PLANS[selectedDay];
  if (!plan) return;

  const dayObj = DAYS.find((d) => d.id === selectedDay) || DAYS[0];
  document.getElementById('workout-focus-badge').textContent = `Jadwal ${dayObj.label}`;
  document.getElementById('workout-day-title').textContent = plan.focus;
  document.getElementById('workout-day-desc').textContent = plan.desc;
  document.getElementById('workout-est-duration').textContent = plan.estDuration;
  document.getElementById('workout-est-cal').textContent = `± ${plan.estCalories} kkal`;

  const container = document.getElementById('workout-sessions-container');
  container.innerHTML = plan.sessions
    .map(
      (session) => `
      <section class="session-block">
        <div class="session-header">
          <h2>${escapeHtml(session.title)}</h2>
          <span class="session-time-tag tabular-nums">🕒 ${escapeHtml(session.timeRange)}</span>
        </div>
        <div class="exercise-list">
          ${session.exercises
            .map((ex) => {
              const scaled = getScaledExercise(ex);
              const doneArr = state.completedSets[ex.id] || [];
              const completed = isExerciseCompleted(ex);

              const setButtons = Array.from({ length: scaled.sets }, (_, idx) => {
                const isDone = !!doneArr[idx];
                return `<button type="button" class="set-btn ${isDone ? 'done' : ''}" data-ex-id="${ex.id}" data-set-idx="${idx}">
                  ${isDone ? '✓ ' : ''}Set ${idx + 1}
                </button>`;
              }).join('');

              const lowImpactHtml =
                state.lowImpact && ex.lowImpactNote
                  ? `<p class="exercise-guide"><strong>🔇 Ramah Kos:</strong> ${escapeHtml(ex.lowImpactNote)}</p>`
                  : '';

              return `
                <article class="exercise-card ${completed ? 'completed' : ''}">
                  <div class="exercise-clock tabular-nums">${escapeHtml(ex.time)}</div>
                  <div class="exercise-main">
                    <h3>${completed ? '✅ ' : ''}${escapeHtml(ex.name)}</h3>
                    <div class="exercise-target tabular-nums">
                      <span class="rep-badge">🎯 ${escapeHtml(scaled.targetLabel)}</span>
                      ${scaled.restSec > 0 ? `<span class="rest-badge">⏸ Istirahat ${scaled.restSec} dtk</span>` : ''}
                      <span class="rest-badge">🔥 ±${ex.calories} kkal</span>
                    </div>
                    <p class="exercise-guide">${escapeHtml(ex.guide)}</p>
                    ${lowImpactHtml}
                    <div class="set-checks">${setButtons}</div>
                  </div>
                  <div class="exercise-actions">
                    <button type="button" class="btn btn-outline btn-sm"
                      data-start-timer="${escapeHtml(ex.name)}"
                      data-timer-target="${escapeHtml(scaled.targetLabel)}"
                      data-timer-sec="${scaled.workSec}"
                      data-timer-rest="${scaled.restSec}">
                      ⏱️ Timer
                    </button>
                  </div>
                </article>`;
            })
            .join('')}
        </div>
      </section>`
    )
    .join('');
}

// ==================== PROGRESS & CALCULATOR ====================
function renderProgress() {
  const p = state.profile;
  document.getElementById('prof-gender').value = p.gender;
  document.getElementById('prof-age').value = p.age;
  document.getElementById('prof-height').value = p.height;
  document.getElementById('prof-weight').value = p.weight;
  document.getElementById('prof-target-weight').value = p.targetWeight;
  document.getElementById('prof-activity').value = String(p.activity);
  document.getElementById('prof-goal').value = p.goal;
  document.getElementById('prof-budget').value = p.budget;

  const m = calculateMetrics(p);
  document.getElementById('res-bmi').textContent = m.bmi;
  document.getElementById('res-bmi-cat').textContent = m.bmiCategory;
  document.getElementById('res-tdee').textContent = `${m.tdee} kkal`;
  document.getElementById('res-target-cal').textContent = `${m.targetCalories} kkal`;
  document.getElementById('res-goal-note').textContent = m.goalNote;
  document.getElementById('res-target-prot').textContent = `${m.targetProtein} g`;

  const dateInput = document.getElementById('weight-log-date');
  if (dateInput && !dateInput.value) {
    dateInput.value = getTodayISO();
  }

  renderWeightChart();
}

function renderWeightChart() {
  const logs = [...state.weightLogs].sort((a, b) => a.date.localeCompare(b.date));
  const svg = document.getElementById('weight-chart-svg');
  const listEl = document.getElementById('weight-history-list');

  if (!logs.length) {
    svg.innerHTML = `<text x="250" y="110" text-anchor="middle" fill="currentColor" opacity="0.6">Belum ada data berat badan</text>`;
    listEl.innerHTML = '';
    return;
  }

  const targetW = Number(state.profile.targetWeight) || 62;
  const weights = logs.map((l) => Number(l.weight));
  const minW = Math.floor(Math.min(...weights, targetW) - 2);
  const maxW = Math.ceil(Math.max(...weights, targetW) + 2);
  const rangeW = Math.max(1, maxW - minW);

  const padL = 44;
  const padR = 20;
  const padT = 20;
  const padB = 34;
  const w = 500;
  const h = 220;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;

  const getX = (i) => (logs.length === 1 ? padL + innerW / 2 : padL + (i / (logs.length - 1)) * innerW);
  const getY = (val) => padT + innerH - ((val - minW) / rangeW) * innerH;

  const targetY = getY(targetW);
  const points = logs.map((l, i) => `${getX(i).toFixed(1)},${getY(Number(l.weight)).toFixed(1)}`).join(' ');

  const circles = logs
    .map((l, i) => {
      const cx = getX(i).toFixed(1);
      const cy = getY(Number(l.weight)).toFixed(1);
      const shortDate = l.date.slice(5);
      return `
        <circle cx="${cx}" cy="${cy}" r="5" fill="#10b981" stroke="#ffffff" stroke-width="2" />
        <text x="${cx}" y="${(Number(cy) - 10).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor">${l.weight}</text>
        <text x="${cx}" y="${h - 10}" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.7">${shortDate}</text>`;
    })
    .join('');

  svg.innerHTML = `
    <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + innerH}" stroke="currentColor" opacity="0.18" />
    <line x1="${padL}" y1="${padT + innerH}" x2="${w - padR}" y2="${padT + innerH}" stroke="currentColor" opacity="0.18" />
    <line x1="${padL}" y1="${targetY.toFixed(1)}" x2="${w - padR}" y2="${targetY.toFixed(1)}" stroke="#f59e0b" stroke-dasharray="5,5" stroke-width="1.5" />
    <text x="${padL + 6}" y="${(targetY - 5).toFixed(1)}" font-size="10" font-weight="700" fill="#f59e0b">Target: ${targetW} kg</text>
    <text x="${padL - 8}" y="${padT + 4}" text-anchor="end" font-size="10" fill="currentColor" opacity="0.65">${maxW}</text>
    <text x="${padL - 8}" y="${padT + innerH}" text-anchor="end" font-size="10" fill="currentColor" opacity="0.65">${minW}</text>
    ${logs.length > 1 ? `<polyline fill="none" stroke="#10b981" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${points}" />` : ''}
    ${circles}
  `;

  listEl.innerHTML = [...logs]
    .reverse()
    .map(
      (l) => `
      <div class="weight-row tabular-nums">
        <span>📅 ${escapeHtml(l.date)}</span>
        <strong>${escapeHtml(l.weight)} kg</strong>
        <button type="button" class="btn btn-outline btn-sm" data-del-weight="${escapeHtml(l.date)}">Hapus</button>
      </div>`
    )
    .join('');
}

// ==================== WORKOUT TIMER ====================
function updateTimerDisplay() {
  const mins = String(Math.floor(timerRemainingSec / 60)).padStart(2, '0');
  const secs = String(timerRemainingSec % 60).padStart(2, '0');
  document.getElementById('timer-display').textContent = `${mins}:${secs}`;
}

function setTimerSeconds(sec, status = 'Siap mulai') {
  clearInterval(timerInterval);
  timerRunning = false;
  timerTotalSec = sec;
  timerRemainingSec = sec;
  document.getElementById('timer-status-text').textContent = status;
  updateTimerDisplay();
}

function startTimer() {
  if (timerRunning) return;
  if (timerRemainingSec <= 0) timerRemainingSec = timerTotalSec;
  timerRunning = true;
  document.getElementById('timer-status-text').textContent = 'Sedang berjalan...';
  timerInterval = setInterval(() => {
    timerRemainingSec--;
    updateTimerDisplay();
    if (timerRemainingSec <= 0) {
      clearInterval(timerInterval);
      timerRunning = false;
      document.getElementById('timer-status-text').textContent = 'Selesai! Mantap 💪';
      playBeep();
      showToast('Timer selesai! Lanjut istirahat atau set berikutnya.');
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInterval);
  timerRunning = false;
  document.getElementById('timer-status-text').textContent = 'Dijeda';
}

function openTimerForExercise(name, target, workSec, restSec) {
  document.getElementById('timer-exercise-name').textContent = name || 'Timer Latihan Bebas';
  document.getElementById('timer-exercise-target').textContent = target
    ? `${target}${restSec > 0 ? ` • Istirahat ${restSec} detik` : ''}`
    : 'Atur durasi kerja atau istirahat di bawah';
  const sec = Number(workSec) || 40;
  const presetMap = { 40: 'work', 45: 'rest', 30: 'plank', 60: 'longrest' };
  document.querySelectorAll('[data-timer-preset]').forEach((c) => {
    c.classList.toggle('active', c.dataset.timerPreset === presetMap[sec]);
  });
  setTimerSeconds(sec);
  document.getElementById('timer-dialog').showModal();
}

// ==================== RENDER ALL ====================
function renderAll() {
  applyTheme();
  renderDayPills();
  renderDashboard();
  renderMeals();
  renderWorkout();
  renderProgress();
}

// ==================== EVENTS ====================
function bindEvents() {
  // Navigation
  document.querySelectorAll('.nav-btn, .nav-mobile-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Theme toggles
  document.getElementById('theme-toggle-desktop')?.addEventListener('click', toggleTheme);
  document.getElementById('theme-toggle-mobile')?.addEventListener('click', toggleTheme);

  // Day selection (delegated)
  document.addEventListener('click', (e) => {
    const dayBtn = e.target.closest('.day-pill');
    if (dayBtn && dayBtn.dataset.day) {
      selectDay(dayBtn.dataset.day);
      return;
    }

    // Water cup click
    const cupBtn = e.target.closest('.water-cup');
    if (cupBtn) {
      const idx = Number(cupBtn.dataset.cupIndex);
      const current = state.waterByDay[selectedDay] || 0;
      state.waterByDay[selectedDay] = current === idx ? idx - 1 : idx;
      saveState(state);
      renderDashboard();
      return;
    }

    // Meal toggle
    const mealBtn = e.target.closest('[data-toggle-meal]');
    if (mealBtn) {
      const id = mealBtn.dataset.toggleMeal;
      state.eatenMeals[id] = !state.eatenMeals[id];
      saveState(state);
      renderDashboard();
      renderMeals();
      showToast(state.eatenMeals[id] ? 'Mantap! Menu dicatat sudah dimakan.' : 'Status makan dibatalkan.');
      return;
    }

    // Delete custom meal
    const delCustomBtn = e.target.closest('[data-delete-custom]');
    if (delCustomBtn) {
      const id = delCustomBtn.dataset.deleteCustom;
      state.customMeals[selectedDay] = (state.customMeals[selectedDay] || []).filter((c) => c.id !== id);
      saveState(state);
      renderDashboard();
      renderMeals();
      showToast('Menu custom dihapus.');
      return;
    }

    // Set check toggle
    const setBtn = e.target.closest('.set-btn');
    if (setBtn) {
      const exId = setBtn.dataset.exId;
      const setIdx = Number(setBtn.dataset.setIdx);
      if (!Array.isArray(state.completedSets[exId])) state.completedSets[exId] = [];
      state.completedSets[exId][setIdx] = !state.completedSets[exId][setIdx];
      saveState(state);
      renderDashboard();
      renderWorkout();
      return;
    }

    // Start exercise timer
    const timerBtn = e.target.closest('[data-start-timer]');
    if (timerBtn) {
      openTimerForExercise(
        timerBtn.dataset.startTimer,
        timerBtn.dataset.timerTarget,
        timerBtn.dataset.timerSec,
        timerBtn.dataset.timerRest
      );
      return;
    }

    // Delete weight log
    const delWeightBtn = e.target.closest('[data-del-weight]');
    if (delWeightBtn) {
      const d = delWeightBtn.dataset.delWeight;
      state.weightLogs = state.weightLogs.filter((l) => l.date !== d);
      saveState(state);
      renderWeightChart();
      showToast('Catatan berat badan dihapus.');
      return;
    }

    // Close dialog buttons
    const closeBtn = e.target.closest('.close-dialog');
    if (closeBtn) {
      const dlg = document.getElementById(closeBtn.dataset.close);
      if (dlg) {
        if (dlg.id === 'timer-dialog') pauseTimer();
        dlg.close();
      }
    }
  });

  // Backdrop click to dismiss modal dialogs
  document.querySelectorAll('dialog.modal-dialog').forEach((dlg) => {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg) {
        if (dlg.id === 'timer-dialog') pauseTimer();
        dlg.close();
      }
    });
  });

  // Water +/- buttons
  document.getElementById('btn-water-plus')?.addEventListener('click', () => {
    const cur = state.waterByDay[selectedDay] || 0;
    state.waterByDay[selectedDay] = Math.min(12, cur + 1);
    saveState(state);
    renderDashboard();
  });

  document.getElementById('btn-water-minus')?.addEventListener('click', () => {
    const cur = state.waterByDay[selectedDay] || 0;
    state.waterByDay[selectedDay] = Math.max(0, cur - 1);
    saveState(state);
    renderDashboard();
  });

  // Meal mode filter
  document.getElementById('meal-mode-select')?.addEventListener('change', (e) => {
    state.mealMode = e.target.value;
    saveState(state);
    renderMeals();
  });

  // Grocery checkbox
  document.getElementById('grocery-list')?.addEventListener('change', (e) => {
    if (e.target.matches('[data-grocery-id]')) {
      state.groceryChecked[e.target.dataset.groceryId] = e.target.checked;
      saveState(state);
      renderMeals();
    }
  });

  document.getElementById('btn-reset-grocery')?.addEventListener('click', () => {
    state.groceryChecked = {};
    saveState(state);
    renderMeals();
    showToast('Checklist belanja mingguan di-reset.');
  });

  // Custom meal modal
  document.getElementById('btn-open-custom-meal')?.addEventListener('click', () => {
    document.getElementById('custom-meal-dialog').showModal();
  });

  document.getElementById('custom-meal-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const item = {
      id: 'cm-' + Date.now(),
      name: document.getElementById('cm-name').value.trim(),
      time: document.getElementById('cm-time').value,
      calories: Number(document.getElementById('cm-cal').value) || 0,
      protein: Number(document.getElementById('cm-prot').value) || 0,
      cost: Number(document.getElementById('cm-cost').value) || 0
    };
    if (!item.name) return;
    if (!Array.isArray(state.customMeals[selectedDay])) state.customMeals[selectedDay] = [];
    state.customMeals[selectedDay].push(item);
    saveState(state);
    e.target.reset();
    document.getElementById('cm-time').value = '12:30';
    document.getElementById('custom-meal-dialog').close();
    renderDashboard();
    renderMeals();
    showToast('Menu custom berhasil ditambahkan!');
  });

  // Workout level & low-impact toggle
  document.getElementById('workout-level-select')?.addEventListener('change', (e) => {
    state.workoutLevel = e.target.value;
    saveState(state);
    renderDashboard();
    renderWorkout();
  });

  document.getElementById('low-impact-toggle')?.addEventListener('change', (e) => {
    state.lowImpact = e.target.checked;
    saveState(state);
    renderWorkout();
  });

  // Timer controls
  document.getElementById('btn-open-timer')?.addEventListener('click', () => {
    openTimerForExercise('Timer Latihan Kamar Kos', '', 40, 45);
  });

  document.querySelectorAll('[data-timer-preset]').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('[data-timer-preset]').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      const map = { work: 40, rest: 45, plank: 30, longrest: 60 };
      setTimerSeconds(map[chip.dataset.timerPreset] || 40);
    });
  });

  document.getElementById('btn-timer-start')?.addEventListener('click', startTimer);
  document.getElementById('btn-timer-pause')?.addEventListener('click', pauseTimer);
  document.getElementById('btn-timer-reset')?.addEventListener('click', () => setTimerSeconds(timerTotalSec));

  // Profile calculator form
  document.getElementById('profile-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    state.profile = {
      gender: document.getElementById('prof-gender').value,
      age: Number(document.getElementById('prof-age').value),
      height: Number(document.getElementById('prof-height').value),
      weight: Number(document.getElementById('prof-weight').value),
      targetWeight: Number(document.getElementById('prof-target-weight').value),
      activity: Number(document.getElementById('prof-activity').value),
      goal: document.getElementById('prof-goal').value,
      budget: Number(document.getElementById('prof-budget').value)
    };
    saveState(state);
    renderDashboard();
    renderProgress();
    showToast('Profil & target kalori diperbarui!');
  });

  // Weight log form
  document.getElementById('weight-log-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const date = document.getElementById('weight-log-date').value;
    const weight = Number(document.getElementById('weight-log-val').value);
    if (!date || !weight) return;

    const existing = state.weightLogs.find((l) => l.date === date);
    if (existing) existing.weight = weight;
    else state.weightLogs.push({ date, weight });

    state.profile.weight = weight;
    saveState(state);
    document.getElementById('weight-log-val').value = '';
    renderProgress();
    renderDashboard();
    showToast('Berat badan berhasil dicatat!');
  });

  // Export JSON
  document.getElementById('btn-export-data')?.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kosfit-backup-${getTodayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Backup data berhasil diunduh!');
  });

  // Import JSON
  document.getElementById('input-import-data')?.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object' || !parsed.profile) {
          throw new Error('Invalid format');
        }
        state = { ...state, ...parsed };
        saveState(state);
        renderAll();
        showToast('Data backup berhasil dipulihkan!');
      } catch {
        showToast('File JSON tidak valid.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // Reset all data
  document.getElementById('btn-reset-all')?.addEventListener('click', () => {
    if (window.confirm('Yakin ingin menghapus semua progres dan kembali ke pengaturan awal?')) {
      state = clearState();
      renderAll();
      showToast('Semua data telah di-reset.');
    }
  });
}

// ==================== INIT ====================
bindEvents();
renderAll();
setInterval(updateClockAndBanner, 30000);
