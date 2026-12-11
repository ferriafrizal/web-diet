export function calculateMetrics(profile) {
  const weight = Number(profile.weight) || 68;
  const heightCm = Number(profile.height) || 168;
  const age = Number(profile.age) || 21;
  const activity = Number(profile.activity) || 1.375;
  const gender = profile.gender || 'male';
  const goal = profile.goal || 'lose';

  // BMI
  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);

  let bmiCategory = 'Normal';
  if (bmi < 18.5) bmiCategory = 'Kurus (Underweight)';
  else if (bmi < 23) bmiCategory = 'Ideal (Asia)';
  else if (bmi < 25) bmiCategory = 'Berlebih Ringan';
  else if (bmi < 30) bmiCategory = 'Overweight';
  else bmiCategory = 'Obesitas';

  // Mifflin-St Jeor BMR
  const bmr =
    gender === 'male'
      ? 10 * weight + 6.25 * heightCm - 5 * age + 5
      : 10 * weight + 6.25 * heightCm - 5 * age - 161;

  const tdee = Math.round(bmr * activity);

  let targetCalories = tdee;
  let goalNote = 'Sesuai kebutuhan harian';
  if (goal === 'lose') {
    targetCalories = Math.max(1250, tdee - 400);
    goalNote = `Defisit ${tdee - targetCalories} kkal/hari`;
  } else if (goal === 'gain') {
    targetCalories = tdee + 250;
    goalNote = 'Surplus +250 kkal/hari';
  }

  // Protein target (1.4 - 1.6g per kg berat badan, realistis untuk tempe & telur)
  const proteinMultiplier = goal === 'gain' ? 1.6 : 1.4;
  const targetProtein = Math.round(weight * proteinMultiplier);

  return {
    bmi: bmi.toFixed(1),
    bmiCategory,
    bmr: Math.round(bmr),
    tdee,
    targetCalories,
    targetProtein,
    goalNote
  };
}

export function formatRupiah(num) {
  return 'Rp ' + Math.round(num || 0).toLocaleString('id-ID');
}
