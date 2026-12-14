// Logika murni (tanpa DOM) supaya mudah diuji.

// Ubah kode cuaca WMO (Open-Meteo) + suhu (°C) menjadi salah satu kunci KONDISI.
function kondisiDariCuaca(kode, suhu) {
  if ([95, 96, 99].includes(kode)) return "badai";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(kode)) return "hujan";
  if ([51, 53, 55, 56, 57].includes(kode)) return "gerimis";
  if (suhu >= 33) return "panas";
  if (suhu <= 20) return "dingin";
  if ([0, 1].includes(kode)) return "cerah";
  return "berawan";
}

// Ambil `n` menu dengan skor tertinggi untuk kondisi tertentu.
// Urutan seri ditentukan dengan variasi kategori agar tiga pilihan tidak monoton.
function rekomendasi(kondisi, menu, n = 3) {
  const urut = [...menu].sort((a, b) => (b.skor[kondisi] - a.skor[kondisi]) || (a.id - b.id));
  const hasil = [];
  const kategoriTerpakai = new Set();
  // Putaran 1: ambil yang kategorinya belum dipakai
  for (const m of urut) {
    if (hasil.length === n) break;
    if (!kategoriTerpakai.has(m.kategori)) { hasil.push(m); kategoriTerpakai.add(m.kategori); }
  }
  // Putaran 2: isi sisa jika kategori kurang dari n
  for (const m of urut) {
    if (hasil.length === n) break;
    if (!hasil.includes(m)) hasil.push(m);
  }
  return hasil;
}

if (typeof module !== "undefined") module.exports = { kondisiDariCuaca, rekomendasi };
