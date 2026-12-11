const STORAGE_KEY = 'kosfit_anak_kos_v1';

export function getTodayISO() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getTodayDayId() {
  const map = ['minggu', 'senin', 'selasa', 'rabu', 'kamis', 'jumat', 'sabtu'];
  return map[new Date().getDay()];
}

export function getDefaultState() {
  const today = getTodayISO();
  return {
    theme: 'light',
    mealMode: 'all',
    workoutLevel: 'intermediate',
    lowImpact: true,
    profile: {
      gender: 'male',
      age: 21,
      height: 168,
      weight: 68,
      targetWeight: 62,
      activity: 1.375,
      goal: 'lose',
      budget: 35000
    },
    // Data harian disimpan per hariId (senin..minggu) atau tanggal
    eatenMeals: {},      // { [mealId]: true }
    customMeals: {},     // { [dayId]: [{ id, name, time, calories, protein, cost }] }
    completedSets: {},   // { [exerciseId]: [true, false, ...] }
    waterByDay: {},      // { [dayId]: number }
    groceryChecked: {},  // { [groceryId]: true }
    weightLogs: [
      { date: today, weight: 68 }
    ],
    activeDates: [today]
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultState();
    const parsed = JSON.parse(raw);
    const def = getDefaultState();
    return {
      ...def,
      ...parsed,
      profile: { ...def.profile, ...(parsed.profile || {}) }
    };
  } catch {
    return getDefaultState();
  }
}

export function saveState(state) {
  try {
    const today = getTodayISO();
    if (!state.activeDates.includes(today)) {
      state.activeDates.push(today);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function computeStreak(activeDates = []) {
  if (!activeDates.length) return 1;
  const unique = [...new Set(activeDates)].sort().reverse();
  let streak = 1;
  for (let i = 0; i < unique.length - 1; i++) {
    const d1 = new Date(unique[i] + 'T00:00:00');
    const d2 = new Date(unique[i + 1] + 'T00:00:00');
    const diffDays = Math.round((d1 - d2) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) streak++;
    else break;
  }
  return streak;
}

export function clearState() {
  localStorage.removeItem(STORAGE_KEY);
  return getDefaultState();
}
