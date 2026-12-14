# Menu Kedai Kopi Senja

Aplikasi web statis (HTML/CSS/JS, tanpa build) yang menampilkan **3 rekomendasi menu berdasarkan cuaca**.

- Cuaca otomatis dari lokasi browser memakai [Open-Meteo](https://open-meteo.com/) (tanpa API key). Jika lokasi ditolak/gagal, pilih cuaca manual lewat tombol.
- Data menu (`menu.js`) adalah **dummy**; ubah nama, harga, dan `skor` per cuaca sesuai kebutuhan.
- Logika rekomendasi ada di `rekomendasi.js`: urut berdasarkan skor, lalu diusahakan beda kategori.

## Menjalankan lokal
```bash
python3 -m http.server 8000   # buka http://localhost:8000
```

## Tes logika
```bash
node test.js
```

Belum ada deployment.
