export const DAYS = [
  { id: 'senin', label: 'Senin', short: 'Sen' },
  { id: 'selasa', label: 'Selasa', short: 'Sel' },
  { id: 'rabu', label: 'Rabu', short: 'Rab' },
  { id: 'kamis', label: 'Kamis', short: 'Kam' },
  { id: 'jumat', label: 'Jumat', short: 'Jum' },
  { id: 'sabtu', label: 'Sabtu', short: 'Sab' },
  { id: 'minggu', label: 'Minggu', short: 'Min' }
];

// Menu utama anak kos berbasis TEMPE, TELUR, dan SAYURAN (7 hari bervariasi)
export const MEAL_PLANS = {
  senin: [
    {
      id: 'sen-1', time: '07:00', slot: 'Sarapan', mode: 'ricecooker',
      title: 'Telur Rebus + Tempe Kukus + Bayam Bening',
      ingredients: ['2 butir telur rebus', '2 potong tempe kukus (80g)', '1 mangkuk sayur bayam', '½ centong nasi / 4 sdm oat'],
      calories: 410, protein: 28, cost: 8000,
      tip: 'Rebus telur dan kukus tempe bersamaan di rice cooker supaya hemat listrik & waktu.'
    },
    {
      id: 'sen-2', time: '10:00', slot: 'Snack Pagi', mode: 'both',
      title: 'Timun Segar & Pisang',
      ingredients: ['1 buah pisang sedang', '½ buah timun potong', '1 gelas air putih'],
      calories: 120, protein: 2, cost: 3000,
      tip: 'Bantu tahan lapar sampai makan siang tanpa jajan gorengan.'
    },
    {
      id: 'sen-3', time: '12:30', slot: 'Makan Siang', mode: 'warteg',
      title: 'Nasi ½ Porsi + Tempe Orek + Telur Dadar + Sayur Sop',
      ingredients: ['½–¾ porsi nasi putih', '1 porsi tempe orek (sedikit minyak)', '1 butir telur dadar', '1 mangkuk sayur sop (wortel, kol, buncis)'],
      calories: 560, protein: 30, cost: 13000,
      tip: 'Di warteg minta nasi setengah dan perbanyak kuah + isi sayurnya.'
    },
    {
      id: 'sen-4', time: '16:00', slot: 'Pre-Workout', mode: 'ricecooker',
      title: '1 Telur Rebus + Air Putih',
      ingredients: ['1 butir telur rebus', '1–2 gelas air putih'],
      calories: 75, protein: 6, cost: 2500,
      tip: 'Dimakan 45–60 menit sebelum olahraga sore jam 17.00 agar bertenaga.'
    },
    {
      id: 'sen-5', time: '19:00', slot: 'Makan Malam', mode: 'ricecooker',
      title: 'Tempe Panggang Teflon + Orak-Arik Telur Sawi',
      ingredients: ['3 potong tempe panggang (100g)', '2 butir telur orak-arik', '1 ikat kecil sawi hijau/pakcoy', 'Tomat & timun lalapan'],
      calories: 440, protein: 33, cost: 9000,
      tip: 'Tanpa nasi di malam hari, fokus protein tempe-telur + serat sayur biar kenyang awet.'
    }
  ],
  selasa: [
    {
      id: 'sel-1', time: '07:00', slot: 'Sarapan', mode: 'ricecooker',
      title: 'Orak-Arik Telur Tauge + Tempe Panggang',
      ingredients: ['2 butir telur orak-arik', '1 genggam tauge & sawi', '2 potong tempe panggang', '½ porsi nasi'],
      calories: 420, protein: 27, cost: 8000,
      tip: 'Gunakan 1 sdt minyak atau sedikit air saat menumis agar tetap rendah kalori.'
    },
    {
      id: 'sel-2', time: '10:00', slot: 'Snack Pagi', mode: 'both',
      title: 'Tempe Kukus Bumbu Ketumbar',
      ingredients: ['2 potong kecil tempe kukus', '1 gelas air putih'],
      calories: 130, protein: 11, cost: 2500,
      tip: 'Marinasi tempe dengan garam & ketumbar bubuk sebelum dikukus.'
    },
    {
      id: 'sel-3', time: '12:30', slot: 'Makan Siang', mode: 'warteg',
      title: 'Nasi ½ Porsi + Telur Balado + Tempe Bacem + Tumis Kangkung',
      ingredients: ['½–¾ porsi nasi', '1 butir telur balado', '2 potong tempe bacem', '1 porsi tumis kangkung'],
      calories: 580, protein: 29, cost: 13000,
      tip: 'Tiriskan minyak sambal balado supaya tidak berlebihan.'
    },
    {
      id: 'sel-4', time: '16:00', slot: 'Pre-Workout', mode: 'both',
      title: 'Buah Pepaya / Pisang + Air Putih',
      ingredients: ['1 potong pepaya / 1 pisang', '1 gelas air putih'],
      calories: 100, protein: 1, cost: 3000,
      tip: 'Karbohidrat ringan membantu performa latihan kaki sore hari.'
    },
    {
      id: 'sel-5', time: '19:00', slot: 'Makan Malam', mode: 'ricecooker',
      title: 'Sup Buncis Wortel + 2 Telur Rebus + Tempe Rebus Sambal',
      ingredients: ['2 butir telur rebus', '3 potong tempe rebus', '1 mangkuk sayur buncis & wortel', 'Sambal tomat segar'],
      calories: 420, protein: 32, cost: 8500,
      tip: 'Makanan berkuah hangat di malam hari bikin perut nyaman & cepat kenyang.'
    }
  ],
  rabu: [
    {
      id: 'rab-1', time: '07:00', slot: 'Sarapan', mode: 'ricecooker',
      title: 'Telur Ceplok Air + Tumis Sawi Putih + Tempe',
      ingredients: ['2 butir telur ceplok air (poached)', '2 potong tempe kukus', '1 mangkuk sawi putih', '½ porsi nasi'],
      calories: 400, protein: 28, cost: 8000,
      tip: 'Ceplok telur pakai sedikit air di teflon/rice cooker: nol minyak tambahan!'
    },
    {
      id: 'rab-2', time: '10:00', slot: 'Snack Pagi', mode: 'both',
      title: 'Wortel Kukus / Timun + 1 Telur Rebus',
      ingredients: ['1 butir telur rebus', 'Potongan timun/wortel', '1 gelas air putih'],
      calories: 105, protein: 7, cost: 3000,
      tip: 'Tinggi protein & serat, cocok buat pengganjal jam kuliah/kerja.'
    },
    {
      id: 'rab-3', time: '12:30', slot: 'Makan Siang', mode: 'warteg',
      title: 'Pecel Sayur Komplit + Tempe + Telur Rebus',
      ingredients: ['½ porsi nasi', 'Sayur pecel (bayam, tauge, kacang panjang, kol)', '2 potong tempe', '1 butir telur rebus', '1–2 sdm bumbu pecel'],
      calories: 540, protein: 28, cost: 12000,
      tip: 'Minta bumbu pecel secukupnya (jangan banjir) karena kacang cukup padat kalori.'
    },
    {
      id: 'rab-4', time: '16:00', slot: 'Pre-Workout', mode: 'both',
      title: 'Pisang Kecil / Teh Tawar Hangat',
      ingredients: ['1 pisang kecil', '1 gelas teh tawar / air putih'],
      calories: 90, protein: 1, cost: 2500,
      tip: 'Ringan di perut supaya nyaman saat latihan perut (core) jam 17.00.'
    },
    {
      id: 'rab-5', time: '19:00', slot: 'Makan Malam', mode: 'ricecooker',
      title: 'Tempe Penyet Kukus + 2 Telur Rebus + Lalapan',
      ingredients: ['3 potong tempe kukus penyet', '2 butir telur rebus', 'Timun, kol, kemangi, tomat', 'Sambal bawang segar (sedikit minyak)'],
      calories: 435, protein: 33, cost: 8500,
      tip: 'Rasa pedas segar bikin diet anak kos tetap nikmat tanpa gorengan.'
    }
  ],
  kamis: [
    {
      id: 'kam-1', time: '07:00', slot: 'Sarapan', mode: 'ricecooker',
      title: 'Omelet Sayur (2 Telur + Kol & Wortel) + Tempe',
      ingredients: ['2 butir telur kocok dengan irisan kol & wortel', '2 potong tempe panggang', '½ porsi nasi'],
      calories: 430, protein: 28, cost: 8500,
      tip: 'Campurkan irisan kol & wortel halus ke adonan telur agar volume porsi lebih besar.'
    },
    {
      id: 'kam-2', time: '10:00', slot: 'Snack Pagi', mode: 'both',
      title: 'Buah Potong (Semangka / Melon / Pisang)',
      ingredients: ['1 porsi buah segar', '1 gelas air putih'],
      calories: 100, protein: 1, cost: 3500,
      tip: 'Bantu hidrasi tubuh dan jaga fokus di pagi hari.'
    },
    {
      id: 'kam-3', time: '12:30', slot: 'Makan Siang', mode: 'warteg',
      title: 'Nasi ½ Porsi + Capcay Sayur + Tempe + Telur Semur',
      ingredients: ['½–¾ porsi nasi', '1 porsi capcay (sawi, wortel, brokoli/kembang kol)', '2 potong tempe', '1 butir telur semur'],
      calories: 570, protein: 29, cost: 13500,
      tip: 'Capcay warteg kaya ragam sayuran dalam satu piring.'
    },
    {
      id: 'kam-4', time: '16:00', slot: 'Pre-Workout', mode: 'ricecooker',
      title: '1 Telur Rebus + Air Putih',
      ingredients: ['1 butir telur rebus', '1 gelas air putih'],
      calories: 75, protein: 6, cost: 2500,
      tip: 'Asupan protein cepat sebelum latihan punggung & lengan.'
    },
    {
      id: 'kam-5', time: '19:00', slot: 'Makan Malam', mode: 'ricecooker',
      title: 'Tumis Brokoli/Sawi Tempe + 2 Telur Rebus',
      ingredients: ['3 potong tempe potong dadu', '2 butir telur rebus', '1 mangkuk brokoli / sawi hijau + bawang putih'],
      calories: 445, protein: 34, cost: 9500,
      tip: 'Masak tumis pakai sedikit air (braising) + saus tiram 1 sdt biar gurih & rendah kalori.'
    }
  ],
  jumat: [
    {
      id: 'jum-1', time: '07:00', slot: 'Sarapan', mode: 'ricecooker',
      title: '2 Telur Rebus + Tempe Panggang + Sayur Bening Bayam',
      ingredients: ['2 butir telur rebus', '2 potong tempe panggang', '1 mangkuk bayam & jagung sedikit', '½ porsi nasi'],
      calories: 415, protein: 28, cost: 8000,
      tip: 'Menu cepat 10 menit sebelum berangkat aktivitas Jumat.'
    },
    {
      id: 'jum-2', time: '10:00', slot: 'Snack Pagi', mode: 'both',
      title: 'Tempe Kukus + Tomat Segar',
      ingredients: ['2 potong kecil tempe kukus', '1 buah tomat segar', '1 gelas air putih'],
      calories: 130, protein: 10, cost: 2500,
      tip: 'Antioksidan dari tomat + protein nabati dari tempe.'
    },
    {
      id: 'jum-3', time: '12:30', slot: 'Makan Siang', mode: 'warteg',
      title: 'Nasi ½ Porsi + Sayur Asem + Tempe + Telur Dadar',
      ingredients: ['½–¾ porsi nasi', '1 mangkuk sayur asem (labu, kacang panjang, jagung)', '2 potong tempe', '1 butir telur dadar'],
      calories: 550, protein: 28, cost: 12500,
      tip: 'Sayur asem segar & rendah kalori, sangat cocok untuk diet.'
    },
    {
      id: 'jum-4', time: '16:00', slot: 'Pre-Workout', mode: 'both',
      title: '1 Pisang + Air Putih',
      ingredients: ['1 buah pisang', '1–2 gelas air putih'],
      calories: 105, protein: 1, cost: 2500,
      tip: 'Energi bersih untuk sesi Full Body Burn jam 17.00.'
    },
    {
      id: 'jum-5', time: '19:00', slot: 'Makan Malam', mode: 'ricecooker',
      title: 'Orak-Arik Telur Buncis + Tempe Kukus',
      ingredients: ['2 butir telur orak-arik', '1 genggam buncis & wortel iris', '3 potong tempe kukus', 'Lalapan timun'],
      calories: 440, protein: 33, cost: 9000,
      tip: 'Bantu pemulihan otot setelah sesi Full Body.'
    }
  ],
  sabtu: [
    {
      id: 'sab-1', time: '07:30', slot: 'Sarapan', mode: 'ricecooker',
      title: 'Oatmeal Gurih Telur + Tempe + Sawi',
      ingredients: ['4 sdm oatmeal masak air', '2 butir telur ceplok air', '2 potong tempe dadu', '1 mangkuk sawi hijau'],
      calories: 430, protein: 30, cost: 9000,
      tip: 'Bubur oatmeal gurih (tambah bawang putih & lada) bikin kenyang sampai siang!'
    },
    {
      id: 'sab-2', time: '10:30', slot: 'Snack Pagi', mode: 'both',
      title: 'Buah Segar + Air Putih',
      ingredients: ['1 porsi buah (pepaya/pisang/apel)', '1 gelas air putih'],
      calories: 100, protein: 1, cost: 3500,
      tip: 'Ganti minuman manis akhir pekan dengan buah potong.'
    },
    {
      id: 'sab-3', time: '12:30', slot: 'Makan Siang', mode: 'warteg',
      title: 'Gado-Gado / Lotek Sayur + Telur Rebus + Tempe',
      ingredients: ['Sayur rebus (kangkung, tauge, kol, labu, kacang panjang)', '2 potong tempe', '1–2 butir telur rebus', '2 sdm saus kacang', 'Lontong/nasi ½ porsi'],
      calories: 560, protein: 29, cost: 13000,
      tip: 'Minta tanpa kerupuk goreng berlebihan agar kalori tetap terkendali.'
    },
    {
      id: 'sab-4', time: '16:00', slot: 'Pre-Workout', mode: 'ricecooker',
      title: '1 Telur Rebus + Air Putih',
      ingredients: ['1 butir telur rebus', '1 gelas air putih'],
      calories: 75, protein: 6, cost: 2500,
      tip: 'Siap hadapi sesi kardio & mobilitas sore.'
    },
    {
      id: 'sab-5', time: '19:00', slot: 'Makan Malam', mode: 'ricecooker',
      title: 'Sup Telur Sawi + Tempe Panggang Kecap',
      ingredients: ['2 butir telur kocok masuk kuah sup', '1 mangkuk sawi & tomat', '3 potong tempe panggang (oles 1 sdt kecap)'],
      calories: 430, protein: 32, cost: 8500,
      tip: 'Sup telur sawi bisa dibuat di rice cooker cuma dalam 7 menit.'
    }
  ],
  minggu: [
    {
      id: 'min-1', time: '08:00', slot: 'Sarapan', mode: 'ricecooker',
      title: 'Telur Dadar Bayam + Tempe Panggang + Nasi ½',
      ingredients: ['2 butir telur dadar campur bayam', '2 potong tempe panggang', '½ porsi nasi'],
      calories: 425, protein: 28, cost: 8000,
      tip: 'Sarapan santai hari Minggu sambil siapkan belanja stok minggu depan.'
    },
    {
      id: 'min-2', time: '10:30', slot: 'Snack Pagi', mode: 'both',
      title: 'Buah Potong & Air Mineral',
      ingredients: ['1 porsi buah segar', '1 gelas air putih'],
      calories: 100, protein: 1, cost: 3500,
      tip: 'Jaga hidrasi saat hari pemulihan.'
    },
    {
      id: 'min-3', time: '12:30', slot: 'Makan Siang', mode: 'warteg',
      title: 'Nasi ½ Porsi + Sayur Lodeh/Sop + Tempe + Telur Rebus',
      ingredients: ['½–¾ porsi nasi', '1 mangkuk sayur sop/lodeh (kuah sedikit)', '2 potong tempe', '1–2 butir telur'],
      calories: 570, protein: 30, cost: 13000,
      tip: 'Boleh sedikit fleksibel di makan siang Minggu, tetap utamakan protein & sayur.'
    },
    {
      id: 'min-4', time: '16:00', slot: 'Snack Sore', mode: 'both',
      title: 'Timun + Tomat + 1 Telur Rebus',
      ingredients: ['1 butir telur rebus', 'Timun & tomat potong'],
      calories: 100, protein: 7, cost: 3000,
      tip: 'Ringan sebelum sesi stretching sore.'
    },
    {
      id: 'min-5', time: '19:00', slot: 'Makan Malam', mode: 'ricecooker',
      title: 'Tempe Kukus + 2 Telur Rebus + Tumis Kangkung/Buncis',
      ingredients: ['3 potong tempe kukus', '2 butir telur rebus', '1 mangkuk tumis kangkung atau buncis'],
      calories: 430, protein: 33, cost: 8500,
      tip: 'Tutup minggu dengan makan malam bersih biar Senin bangun lebih segar.'
    }
  ]
};

export const GROCERY_ITEMS = [
  { id: 'g-tempe', name: 'Tempe 3–4 papan (potong & simpan kulkas/bumbui)', price: 'Rp 20.000' },
  { id: 'g-telur', name: 'Telur ayam 1 kg (± 16 butir)', price: 'Rp 28.000' },
  { id: 'g-bayam', name: 'Sayur hijau (Bayam, Sawi / Pakcoy, Kangkung)', price: 'Rp 18.000' },
  { id: 'g-buncis', name: 'Sayur tahan lama (Wortel, Buncis, Kol)', price: 'Rp 15.000' },
  { id: 'g-lalap', name: 'Timun & Tomat segar (lalapan & sambal)', price: 'Rp 12.000' },
  { id: 'g-tauge', name: 'Tauge / Kacang panjang / Brokoli', price: 'Rp 12.000' },
  { id: 'g-buah', name: 'Buah hemat (1 sisir Pisang / Pepaya)', price: 'Rp 18.000' },
  { id: 'g-karbo', name: 'Beras / Oatmeal (secukupnya untuk 1 minggu)', price: 'Rp 20.000' },
  { id: 'g-bumbu', name: 'Bumbu dasar (Bawang putih, garam, lada, ketumbar, kecap)', price: 'Rp 12.000' }
];

// Helper repetisi berdasarkan level
export const LEVEL_CONFIG = {
  beginner: { label: 'Pemula', repScale: 0.7, setBonus: 0, restBonus: 15 },
  intermediate: { label: 'Menengah', repScale: 1.0, setBonus: 0, restBonus: 0 },
  advanced: { label: 'Lanjut', repScale: 1.3, setBonus: 1, restBonus: -10 }
};

// Jadwal Olahraga Kamar Kos Lengkap per Jam & Repetisi
export const WORKOUT_PLANS = {
  senin: {
    focus: 'Upper Body & Push (Dada, Bahu, Trisep)',
    desc: 'Fokus membentuk kekuatan tubuh bagian atas di kamar kos tanpa alat gym.',
    estDuration: '40 menit total',
    estCalories: 245,
    sessions: [
      {
        title: 'Sesi Pagi — Aktivasi & Pemanasan',
        timeRange: '06:00 – 06:20',
        exercises: [
          {
            id: 'sen-p1', time: '06:00', name: 'Pemanasan Dinamis (Putar Bahu, Leher, Pinggul)',
            sets: 1, reps: '5 menit', isTime: true, workSec: 300, restSec: 0, calories: 25,
            guide: 'Putar sendi bahu ke depan/belakang 15x, putar pinggul 10x, jalan di tempat santai.'
          },
          {
            id: 'sen-p2', time: '06:06', name: 'Morning Push-Up (Pemanasan Otot Dada)',
            sets: 2, baseReps: 10, unit: 'kali', workSec: 40, restSec: 45, calories: 30,
            guide: 'Badan lurus dari kepala sampai tumit, turun perlahan hingga dada hampir menyentuh lantai. Pemula boleh lutut menempel lantai.'
          },
          {
            id: 'sen-p3', time: '06:13', name: 'Plank Pagi',
            sets: 2, baseReps: 30, unit: 'detik', isTime: true, workSec: 30, restSec: 30, calories: 20,
            guide: 'Kencangkan perut dan bokong, jaga punggung lurus tidak melengkung.'
          }
        ]
      },
      {
        title: 'Sesi Sore — Latihan Inti Push Day',
        timeRange: '17:00 – 17:35',
        exercises: [
          {
            id: 'sen-s1', time: '17:00', name: 'Regular Push-Up',
            sets: 3, baseReps: 12, unit: 'kali', workSec: 45, restSec: 45, calories: 50,
            guide: 'Tangan selebar bahu, siku mengarah 45° ke belakang. Tarik napas saat turun, buang napas saat mendorong ke atas.'
          },
          {
            id: 'sen-s2', time: '17:09', name: 'Incline Push-Up (Tumpuan Kasur / Meja Kos)',
            sets: 3, baseReps: 15, unit: 'kali', workSec: 45, restSec: 45, calories: 40,
            guide: 'Letakkan tangan di pinggir kasur/meja yang kokoh, lakukan push-up terkontrol untuk melatih dada bawah.'
          },
          {
            id: 'sen-s3', time: '17:17', name: 'Pike Push-Up (Fokus Bahu)',
            sets: 3, baseReps: 10, unit: 'kali', workSec: 40, restSec: 50, calories: 40,
            guide: 'Bentuk tubuh seperti huruf V terbalik (pinggul naik), tekuk siku turunkan kepala ke arah lantai.'
          },
          {
            id: 'sen-s4', time: '17:25', name: 'Tricep Dips (Di Pinggir Kasur / Kursi)',
            sets: 3, baseReps: 12, unit: 'kali', workSec: 40, restSec: 45, calories: 30,
            guide: 'Punggung dekat kasur/kursi, turunkan tubuh dengan menekuk siku lalu dorong kembali ke atas.'
          },
          {
            id: 'sen-s5', time: '17:31', name: 'Pendinginan & Stretching Dada/Bahu',
            sets: 1, reps: '4 menit', isTime: true, workSec: 240, restSec: 0, calories: 10,
            guide: 'Tarik lengan menyilang dada 20 detik/sisi, regangkan bahu dan pergelangan tangan.'
          }
        ]
      }
    ]
  },
  selasa: {
    focus: 'Lower Body (Kaki, Paha & Bokong)',
    desc: 'Membakar kalori lebih besar dengan melatih otot terbesar tubuh (kaki & glutes) tanpa lompat berisik.',
    estDuration: '40 menit total',
    estCalories: 270,
    sessions: [
      {
        title: 'Sesi Pagi — Aktivasi Kaki',
        timeRange: '06:00 – 06:18',
        exercises: [
          {
            id: 'sel-p1', time: '06:00', name: 'Pemanasan Sendi Lutut & Pinggul',
            sets: 1, reps: '4 menit', isTime: true, workSec: 240, restSec: 0, calories: 20,
            guide: 'Putar pergelangan kaki, ayun kaki depan-belakang, dan jalan di tempat.'
          },
          {
            id: 'sel-p2', time: '06:05', name: 'Morning Bodyweight Squat',
            sets: 2, baseReps: 15, unit: 'kali', workSec: 45, restSec: 40, calories: 35,
            guide: 'Kaki selebar bahu, dorong pinggul ke belakang seperti mau duduk, dada tetap tegak.'
          },
          {
            id: 'sel-p3', time: '06:12', name: 'Standing Calf Raises (Jinjit)',
            sets: 2, baseReps: 20, unit: 'kali', workSec: 40, restSec: 30, calories: 20,
            guide: 'Berdiri tegak, angkat tumit setinggi mungkin, tahan 1 detik lalu turunkan perlahan.'
          }
        ]
      },
      {
        title: 'Sesi Sore — Latihan Inti Kaki & Glutes',
        timeRange: '17:00 – 17:38',
        exercises: [
          {
            id: 'sel-s1', time: '17:00', name: 'Bodyweight Squat',
            sets: 4, baseReps: 15, unit: 'kali', workSec: 50, restSec: 45, calories: 65,
            guide: 'Turun sampai paha sejajar lantai, jaga lutut tidak masuk ke dalam. Bisa pegang botol air 1.5L untuk beban tambahan.'
          },
          {
            id: 'sel-s2', time: '17:10', name: 'Reverse Lunges (Bergantian Kanan & Kiri)',
            sets: 3, baseReps: 12, unit: 'kali / kaki', workSec: 55, restSec: 45, calories: 55,
            guide: 'Langkahkan satu kaki ke belakang, turunkan lutut belakang perlahan hampir menyentuh lantai.'
          },
          {
            id: 'sel-s3', time: '17:19', name: 'Glute Bridge (Tiduran di Lantai/Matras)',
            sets: 3, baseReps: 15, unit: 'kali', workSec: 45, restSec: 40, calories: 35,
            guide: 'Berbaring telentang lutut ditekuk, dorong pinggul ke atas sambil kencangkan bokong.'
          },
          {
            id: 'sel-s4', time: '17:27', name: 'Wall Sit (Duduk Sandar Tembok Kos)',
            sets: 3, baseReps: 40, unit: 'detik', isTime: true, workSec: 40, restSec: 45, calories: 30,
            guide: 'Sandarkan punggung rata ke tembok, lutut membentuk sudut 90°, tahan sambil atur napas.'
          },
          {
            id: 'sel-s5', time: '17:34', name: 'Stretching Paha & Betis',
            sets: 1, reps: '4 menit', isTime: true, workSec: 240, restSec: 0, calories: 10,
            guide: 'Tarik punggung kaki ke belakang (quad stretch) dan raih ujung kaki (hamstring stretch).'
          }
        ]
      }
    ]
  },
  rabu: {
    focus: 'Core (Perut) & Kardio Kamar Kos',
    desc: 'Mengencangkan otot perut dan membakar lemak dengan gerakan low-impact ramah kamar kos.',
    estDuration: '35 menit total',
    estCalories: 230,
    sessions: [
      {
        title: 'Sesi Pagi — Bangunkan Metabolisme',
        timeRange: '06:00 – 06:16',
        exercises: [
          {
            id: 'rab-p1', time: '06:00', name: 'Marching in Place (Jalan di Tempat Angkat Lutut)',
            sets: 2, baseReps: 60, unit: 'detik', isTime: true, workSec: 60, restSec: 30, calories: 30,
            guide: 'Angkat lutut setinggi pinggul dengan ritme cepat tapi tetap tanpa hentakan keras.'
          },
          {
            id: 'rab-p2', time: '06:06', name: 'Push-Up Ringan',
            sets: 2, baseReps: 10, unit: 'kali', workSec: 40, restSec: 40, calories: 25,
            guide: 'Jaga konsistensi latihan upper body meski hari fokus perut.'
          },
          {
            id: 'rab-p3', time: '06:12', name: 'Dead Bug (Aktivasi Core)',
            sets: 2, baseReps: 12, unit: 'kali', workSec: 40, restSec: 30, calories: 20,
            guide: 'Telentang, turunkan tangan kanan dan kaki kiri bergantian sambil punggung bawah menempel lantai.'
          }
        ]
      },
      {
        title: 'Sesi Sore — Core & Fat Burn',
        timeRange: '17:00 – 17:32',
        exercises: [
          {
            id: 'rab-s1', time: '17:00', name: 'Abdominal Crunch (Sit-Up Ringan)',
            sets: 3, baseReps: 15, unit: 'kali', workSec: 45, restSec: 40, calories: 35,
            guide: 'Angkat bahu dari lantai pakai otot perut, jangan menarik leher dengan tangan.'
          },
          {
            id: 'rab-s2', time: '17:08', name: 'Mountain Climbers',
            sets: 3, baseReps: 20, unit: 'kali', workSec: 40, restSec: 45, calories: 50,
            lowImpactNote: 'Mode Kamar Kos: lakukan dengan tempo terkontrol (tanpa lompat) agar tidak berisik.',
            guide: 'Posisi plank tinggi, tarik lutut kanan dan kiri bergantian ke arah dada.'
          },
          {
            id: 'rab-s3', time: '17:16', name: 'Lying Leg Raises (Perut Bawah)',
            sets: 3, baseReps: 12, unit: 'kali', workSec: 45, restSec: 45, calories: 35,
            guide: 'Telentang, tangan di bawah pinggul, angkat kedua kaki lurus ke atas lalu turunkan perlahan tanpa menyentuh lantai.'
          },
          {
            id: 'rab-s4', time: '17:24', name: 'Forearm Plank',
            sets: 3, baseReps: 40, unit: 'detik', isTime: true, workSec: 40, restSec: 45, calories: 25,
            guide: 'Tumpuan di siku, pandangan ke lantai, napas teratur.'
          },
          {
            id: 'rab-s5', time: '17:29', name: 'Cobra Stretch & Child Pose',
            sets: 1, reps: '3 menit', isTime: true, workSec: 180, restSec: 0, calories: 10,
            guide: 'Regangkan otot perut dan punggung bawah.'
          }
        ]
      }
    ]
  },
  kamis: {
    focus: 'Punggung, Postur & Lengan',
    desc: 'Memperbaiki postur tubuh anak kos yang sering duduk/menatap laptop sekaligus melatih lengan.',
    estDuration: '38 menit total',
    estCalories: 225,
    sessions: [
      {
        title: 'Sesi Pagi — Mobilitas Punggung',
        timeRange: '06:00 – 06:16',
        exercises: [
          {
            id: 'kam-p1', time: '06:00', name: 'Cat-Cow Stretch & Arm Circles',
            sets: 1, reps: '5 menit', isTime: true, workSec: 300, restSec: 0, calories: 20,
            guide: 'Lengkungkan dan turunkan punggung perlahan posisi merangkak, lanjut putar lengan.'
          },
          {
            id: 'kam-p2', time: '06:06', name: 'Bodyweight Squat Pagi',
            sets: 2, baseReps: 12, unit: 'kali', workSec: 40, restSec: 40, calories: 30,
            guide: 'Gerakan ritmis untuk melancarkan aliran darah pagi.'
          }
        ]
      },
      {
        title: 'Sesi Sore — Punggung & Lengan (Pakai Botol Air Opsional)',
        timeRange: '17:00 – 17:35',
        exercises: [
          {
            id: 'kam-s1', time: '17:00', name: 'Superman Hold / Back Extension',
            sets: 3, baseReps: 15, unit: 'kali', workSec: 45, restSec: 40, calories: 35,
            guide: 'Tengkurap di lantai/matras, angkat dada dan kaki bersamaan, tahan 2 detik di atas.'
          },
          {
            id: 'kam-s2', time: '17:08', name: 'Bicep Curl (Botol Air 1.5L / Tas Isi Buku)',
            sets: 3, baseReps: 15, unit: 'kali / lengan', workSec: 50, restSec: 40, calories: 40,
            guide: 'Siku menempel di samping badan, angkat beban perlahan ke arah bahu.'
          },
          {
            id: 'kam-s3', time: '17:16', name: 'Plank Shoulder Taps',
            sets: 3, baseReps: 16, unit: 'kali total', workSec: 45, restSec: 45, calories: 40,
            guide: 'Posisi push-up, tepuk bahu kiri pakai tangan kanan bergantian, jaga pinggul tidak goyang.'
          },
          {
            id: 'kam-s4', time: '17:24', name: 'Close-Grip / Diamond Push-Up',
            sets: 3, baseReps: 10, unit: 'kali', workSec: 40, restSec: 50, calories: 45,
            guide: 'Rapatkan kedua tangan lebih dekat di bawah dada untuk melatih trisep & dada tengah. Boleh pakai tumpuan lutut.'
          },
          {
            id: 'kam-s5', time: '17:31', name: 'Pendinginan Punggung & Lengan',
            sets: 1, reps: '4 menit', isTime: true, workSec: 240, restSec: 0, calories: 15,
            guide: 'Child pose dan peregangan trisep di belakang kepala.'
          }
        ]
      }
    ]
  },
  jumat: {
    focus: 'Full Body Fat Burn',
    desc: 'Kombinasi push-up, squat, kardio low-impact, dan core untuk pembakaran kalori maksimal.',
    estDuration: '40 menit total',
    estCalories: 285,
    sessions: [
      {
        title: 'Sesi Pagi — Warm-Up & Push',
        timeRange: '06:00 – 06:18',
        exercises: [
          {
            id: 'jum-p1', time: '06:00', name: 'Pemanasan Seluruh Tubuh',
            sets: 1, reps: '4 menit', isTime: true, workSec: 240, restSec: 0, calories: 20,
            guide: 'Gerakkan bahu, pinggang, lutut, dan jalan di tempat.'
          },
          {
            id: 'jum-p2', time: '06:05', name: 'Push-Up Pagi',
            sets: 2, baseReps: 12, unit: 'kali', workSec: 40, restSec: 45, calories: 35,
            guide: 'Lakukan penuh fokus dengan rentang gerak penuh.'
          },
          {
            id: 'jum-p3', time: '06:12', name: 'Plank',
            sets: 2, baseReps: 35, unit: 'detik', isTime: true, workSec: 35, restSec: 35, calories: 20,
            guide: 'Kencangkan perut, jangan tahan napas.'
          }
        ]
      },
      {
        title: 'Sesi Sore — Circuit Full Body',
        timeRange: '17:00 – 17:36',
        exercises: [
          {
            id: 'jum-s1', time: '17:00', name: 'Squat to Overhead Reach',
            sets: 3, baseReps: 15, unit: 'kali', workSec: 45, restSec: 40, calories: 50,
            guide: 'Squat turun, saat berdiri angkat kedua tangan lurus ke atas.'
          },
          {
            id: 'jum-s2', time: '17:08', name: 'Regular Push-Up',
            sets: 3, baseReps: 12, unit: 'kali', workSec: 45, restSec: 45, calories: 50,
            guide: 'Jaga inti tubuh tetap kencang seperti papan.'
          },
          {
            id: 'jum-s3', time: '17:16', name: 'Step-Back Burpee (Versi Kamar Kos)',
            sets: 3, baseReps: 10, unit: 'kali', workSec: 50, restSec: 50, calories: 60,
            lowImpactNote: 'Tanpa lompat: langkahkan kaki satu per satu ke belakang ke posisi plank, lalu langkahkan maju dan berdiri.',
            guide: 'Sangat efektif membakar kalori tanpa mengganggu tetangga kos.'
          },
          {
            id: 'jum-s4', time: '17:25', name: 'Bicycle Crunch',
            sets: 3, baseReps: 20, unit: 'kali total', workSec: 45, restSec: 40, calories: 40,
            guide: 'Gerakkan siku kanan ke lutut kiri secara bergantian dengan tempo terkontrol.'
          },
          {
            id: 'jum-s5', time: '17:32', name: 'Pendinginan Full Body',
            sets: 1, reps: '4 menit', isTime: true, workSec: 240, restSec: 0, calories: 10,
            guide: 'Tarik napas dalam dan regangkan seluruh otot utama.'
          }
        ]
      }
    ]
  },
  sabtu: {
    focus: 'Kardio Ringan & Daya Tahan',
    desc: 'Bisa jalan cepat di sekitar kos saat pagi, ditambah latihan kardio singkat sore hari.',
    estDuration: '45 menit total',
    estCalories: 310,
    sessions: [
      {
        title: 'Sesi Pagi — Jalan Cepat / Jogging Santai',
        timeRange: '06:30 – 07:00',
        exercises: [
          {
            id: 'sab-p1', time: '06:30', name: 'Jalan Cepat (Brisk Walk) atau Jogging Santai',
            sets: 1, reps: '30 menit', isTime: true, workSec: 1800, restSec: 0, calories: 180,
            guide: 'Keliling sekitar area kos/kampus. Jika hujan, ganti dengan jalan di tempat cepat di kamar 20 menit.'
          }
        ]
      },
      {
        title: 'Sesi Sore — Kardio & Core Singkat',
        timeRange: '17:00 – 17:25',
        exercises: [
          {
            id: 'sab-s1', time: '17:00', name: 'Step Jacks / Jumping Jacks',
            sets: 3, baseReps: 30, unit: 'kali', workSec: 45, restSec: 35, calories: 45,
            lowImpactNote: 'Mode Kamar Kos: gunakan Step Jacks (langkahkan kaki ke samping kanan/kiri tanpa melompat).',
            guide: 'Ayunkan tangan di atas kepala seirama langkah kaki.'
          },
          {
            id: 'sab-s2', time: '17:08', name: 'High Knee March (Angkat Lutut Cepat)',
            sets: 3, baseReps: 40, unit: 'detik', isTime: true, workSec: 40, restSec: 35, calories: 40,
            guide: 'Angkat lutut setinggi pinggang sambil mengayunkan lengan.'
          },
          {
            id: 'sab-s3', time: '17:16', name: 'Forearm Plank',
            sets: 3, baseReps: 45, unit: 'detik', isTime: true, workSec: 45, restSec: 40, calories: 30,
            guide: 'Tantang diri menahan plank lebih lama di akhir pekan.'
          },
          {
            id: 'sab-s4', time: '17:22', name: 'Stretching Santai',
            sets: 1, reps: '3 menit', isTime: true, workSec: 180, restSec: 0, calories: 15,
            guide: 'Dinginkan detak jantung perlahan.'
          }
        ]
      }
    ]
  },
  minggu: {
    focus: 'Active Recovery & Stretching',
    desc: 'Hari pemulihan otot agar tidak cedera dan pertumbuhan otot optimal untuk minggu berikutnya.',
    estDuration: '35 menit total',
    estCalories: 130,
    sessions: [
      {
        title: 'Sesi Pagi — Jalan Santai & Berjemur',
        timeRange: '07:00 – 07:20',
        exercises: [
          {
            id: 'min-p1', time: '07:00', name: 'Jalan Santai Pagi + Sinar Matahari',
            sets: 1, reps: '20 menit', isTime: true, workSec: 1200, restSec: 0, calories: 85,
            guide: 'Jalan santai cari udara segar atau sekalian jalan kaki ke pasar beli stok tempe, telur & sayuran.'
          }
        ]
      },
      {
        title: 'Sesi Sore — Full Body Stretching',
        timeRange: '17:00 – 17:18',
        exercises: [
          {
            id: 'min-s1', time: '17:00', name: 'Peregangan Leher, Bahu & Dada',
            sets: 1, reps: '5 menit', isTime: true, workSec: 300, restSec: 0, calories: 15,
            guide: 'Tahan setiap posisi peregangan 20–30 detik tanpa memaksa.'
          },
          {
            id: 'min-s2', time: '17:06', name: 'Peregangan Punggung (Cat-Cow & Child Pose)',
            sets: 1, reps: '6 menit', isTime: true, workSec: 360, restSec: 0, calories: 15,
            guide: 'Lepaskan ketegangan punggung bawah setelah seminggu beraktivitas.'
          },
          {
            id: 'min-s3', time: '17:12', name: 'Peregangan Paha, Pinggul & Betis',
            sets: 1, reps: '6 menit', isTime: true, workSec: 360, restSec: 0, calories: 15,
            guide: 'Butterfly stretch, hamstring stretch, dan calf stretch.'
          }
        ]
      }
    ]
  }
};

// Kebiasaan harian pendukung untuk timeline terpadu
export const DAILY_HABITS = [
  { time: '05:45', title: 'Bangun & Minum 1–2 Gelas Air Putih', desc: 'Rehidrasi tubuh setelah tidur sebelum olahraga pagi.' },
  { time: '15:00', title: 'Minum Air & Peregangan 3 Menit', desc: 'Cegah ngantuk sore dan jaga postur jika sedang belajar/kerja.' },
  { time: '21:30', title: 'Stop Makan Berat & Minum Air Hangat', desc: 'Beri jeda pencernaan minimal 2 jam sebelum tidur.' },
  { time: '22:30', title: 'Tidur Cukup (Target 7–8 Jam)', desc: 'Pemulihan otot dan hormon pengatur nafsu makan terjadi saat tidur.' }
];
