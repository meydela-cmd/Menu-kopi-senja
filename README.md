# Menu Kedai Kopi Senja

Aplikasi web statis (HTML/CSS/JS, tanpa build) yang menampilkan **3 rekomendasi menu berdasarkan cuaca**.

- Cuaca otomatis dari lokasi browser memakai [Open-Meteo](https://open-meteo.com/) (tanpa API key). Jika lokasi ditolak/gagal, pilih cuaca manual lewat tombol.
- Data menu (`menu.js`) adalah **dummy**; ubah nama, harga, dan `skor` per cuaca sesuai kebutuhan.
- Logika rekomendasi ada di `rekomendasi.js`: urut berdasarkan skor, lalu diusahakan beda kategori.

## Menjalankan lokal
```bash
# tanpa login: python3 -m http.server 8000 -d public
# dengan login: lihat bagian di bawah (wrangler dev)
```

## Tes logika
```bash
node test.js
```

## Login & database (Cloudflare Workers + D1)

Semua halaman menu butuh login; hanya `login.html`, `login.js`, dan `style.css` yang publik. Sesi disimpan di D1 (token di-hash), cookie `HttpOnly`/`Secure`/`SameSite=Strict`, password di-hash PBKDF2-SHA256, dan ada pembatasan 5 percobaan gagal per IP per 15 menit.

Password tidak disimpan di repo. Buat user lewat skrip (hasilnya `seed.sql` diabaikan git):
```bash
node scripts/buat-user.mjs <username> <password> > seed.sql
```

Setup (butuh `wrangler` dan login Cloudflare):
```bash
npx wrangler d1 create kopi-senja-db          # salin database_id ke wrangler.jsonc
npx wrangler d1 migrations apply DB --remote
npx wrangler d1 execute DB --remote --file=seed.sql
npx wrangler deploy                            # nama worker: menu-kopi-senja
```
Uji lokal: ganti `--remote` dengan `--local`, lalu `npx wrangler dev`.

Belum ada deployment dari repo ini.
