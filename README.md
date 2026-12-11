# 🥗 KosFit — Web Diet & Olahraga Anak Kos

Aplikasi web statis **mobile-first** untuk mengatur jadwal makan sehat anak kos (menu utama **tempe, telur, dan aneka sayuran**) serta jadwal olahraga kamar kos lengkap per jam dan jumlah repetisi. 100% statis dan siap langsung di-hosting gratis di **GitHub Pages**.

## ✨ Fitur Utama
- **Timeline Harian Terpadu (05.45 – 22.30)**: Menggabungkan jadwal minum, olahraga pagi, sarapan, snack, makan siang, olahraga sore, makan malam, dan waktu tidur.
- **Menu Diet Anak Kos (Tempe, Telur & Sayuran)**: Variasi 7 hari (Senin–Minggu) lengkap dengan jam makan, kalori, protein, estimasi harga (Rp), filter mode *Rice Cooker* vs *Warteg*, tambah menu custom, serta daftar belanja mingguan.
- **Jadwal Olahraga Kamar Kos Lengkap**: Detail jam latihan, target set × repetisi (contoh: `17:00 Regular Push-Up: 3 set × 12 kali`), pilihan level (*Pemula / Menengah / Lanjut*), mode *Low-Impact* (tanpa lompat berisik), checklist per set, dan **Timer Latihan Interaktif**.
- **Kalkulator Target & Grafik Berat Badan**: Hitung BMI, TDEE, target kalori & protein harian, water tracker, dan grafik perkembangan berat badan.
- **Penyimpanan Lokal + Backup JSON**: Semua data tersimpan otomatis di `localStorage` browser dan bisa di-export/import JSON.

---

## 🚀 Cara Hosting Gratis di GitHub Pages

1. **Buat Repository Baru di GitHub**
   - Login ke [GitHub](https://github.com), klik **New repository**.
   - Beri nama misalnya `kosfit`, pilih **Public**, lalu klik **Create repository**.

2. **Upload File Proyek**
   - Upload seluruh isi folder `kosfit-web/` (`index.html`, `.nojekyll`, `README.md`, folder `css/`, dan folder `js/`) ke branch `main`.
   - Atau lewat Git di terminal:
     ```bash
     git init
     git add .
     git commit -m "Initial commit: KosFit web diet & olahraga anak kos"
     git branch -M main
     git remote add origin https://github.com/<username-kamu>/kosfit.git
     git push -u origin main
     ```

3. **Aktifkan GitHub Pages**
   - Buka repository di GitHub → klik tab **Settings** → pilih menu **Pages** di sidebar kiri.
   - Di bagian **Build and deployment** → **Source**, pilih **Deploy from a branch**.
   - Pilih branch **`main`** dan folder **`/ (root)`**, lalu klik **Save**.

4. **Selesai!**
   - Tunggu 1–2 menit, lalu buka link `https://<username-kamu>.github.io/kosfit/` dari HP atau laptop.
