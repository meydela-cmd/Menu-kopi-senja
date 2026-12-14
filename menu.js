// Data menu DUMMY Kedai Kopi Senja — semua nama, harga, dan deskripsi hanyalah contoh.
// `skor` = seberapa cocok menu untuk tiap kondisi cuaca (0–10).
const MENU = [
  { id: 1,  nama: "Kopi Tubruk Senja",     kategori: "Kopi Panas",  harga: 15000, emoji: "☕", deskripsi: "Kopi hitam pekat diseduh tradisional, manis gula aren.",
    skor: { cerah: 3, berawan: 6, gerimis: 8, hujan: 9, badai: 8, dingin: 9, panas: 1 } },
  { id: 2,  nama: "Cappuccino Hangat",     kategori: "Kopi Panas",  harga: 24000, emoji: "☕", deskripsi: "Espresso, susu, dan busa lembut.",
    skor: { cerah: 4, berawan: 7, gerimis: 8, hujan: 8, badai: 7, dingin: 9, panas: 1 } },
  { id: 3,  nama: "Kopi Susu Gula Aren",   kategori: "Kopi Dingin", harga: 22000, emoji: "🥤", deskripsi: "Es kopi susu dengan gula aren, favorit sepanjang hari.",
    skor: { cerah: 9, berawan: 8, gerimis: 5, hujan: 2, badai: 1, dingin: 2, panas: 8 } },
  { id: 4,  nama: "Es Americano Lemon",    kategori: "Kopi Dingin", harga: 23000, emoji: "🍋", deskripsi: "Americano dingin dengan perasan lemon yang segar.",
    skor: { cerah: 8, berawan: 6, gerimis: 3, hujan: 1, badai: 1, dingin: 1, panas: 10 } },
  { id: 5,  nama: "Cold Brew Senja",       kategori: "Kopi Dingin", harga: 27000, emoji: "🧊", deskripsi: "Diseduh dingin 16 jam, halus dan rendah asam.",
    skor: { cerah: 9, berawan: 6, gerimis: 3, hujan: 1, badai: 1, dingin: 1, panas: 9 } },
  { id: 6,  nama: "Latte Karamel",         kategori: "Kopi Panas",  harga: 26000, emoji: "🍮", deskripsi: "Latte lembut dengan saus karamel.",
    skor: { cerah: 4, berawan: 8, gerimis: 8, hujan: 7, badai: 7, dingin: 8, panas: 2 } },
  { id: 7,  nama: "Cokelat Panas",         kategori: "Non-Kopi",    harga: 22000, emoji: "🍫", deskripsi: "Cokelat pekat dengan marshmallow.",
    skor: { cerah: 1, berawan: 5, gerimis: 8, hujan: 10, badai: 10, dingin: 10, panas: 0 } },
  { id: 8,  nama: "Teh Jahe Madu",         kategori: "Non-Kopi",    harga: 18000, emoji: "🍵", deskripsi: "Teh hangat dengan jahe dan madu, penghangat badan.",
    skor: { cerah: 1, berawan: 5, gerimis: 8, hujan: 9, badai: 9, dingin: 10, panas: 0 } },
  { id: 9,  nama: "Es Teh Leci",           kategori: "Non-Kopi",    harga: 17000, emoji: "🍹", deskripsi: "Teh dingin dengan buah leci.",
    skor: { cerah: 8, berawan: 5, gerimis: 2, hujan: 0, badai: 0, dingin: 0, panas: 9 } },
  { id: 10, nama: "Matcha Latte Es",       kategori: "Non-Kopi",    harga: 25000, emoji: "🍃", deskripsi: "Matcha creamy disajikan dingin.",
    skor: { cerah: 8, berawan: 6, gerimis: 4, hujan: 1, badai: 1, dingin: 1, panas: 8 } },
  { id: 11, nama: "Es Kopyor Segar",       kategori: "Non-Kopi",    harga: 20000, emoji: "🥥", deskripsi: "Kelapa kopyor dengan sirup dan susu.",
    skor: { cerah: 7, berawan: 4, gerimis: 2, hujan: 0, badai: 0, dingin: 0, panas: 10 } },
  { id: 12, nama: "Roti Bakar Cokelat Keju", kategori: "Camilan",   harga: 20000, emoji: "🍞", deskripsi: "Roti bakar tebal, cokelat leleh, parutan keju.",
    skor: { cerah: 3, berawan: 6, gerimis: 8, hujan: 9, badai: 9, dingin: 8, panas: 1 } },
  { id: 13, nama: "Pisang Goreng Madu",    kategori: "Camilan",     harga: 16000, emoji: "🍌", deskripsi: "Pisang goreng renyah disiram madu.",
    skor: { cerah: 3, berawan: 6, gerimis: 8, hujan: 10, badai: 9, dingin: 8, panas: 1 } },
  { id: 14, nama: "Mie Instan Telur Kedai", kategori: "Makanan",    harga: 19000, emoji: "🍜", deskripsi: "Mie kuah panas dengan telur dan sawi.",
    skor: { cerah: 1, berawan: 4, gerimis: 7, hujan: 10, badai: 10, dingin: 9, panas: 0 } },
  { id: 15, nama: "Croissant Almond",      kategori: "Camilan",     harga: 21000, emoji: "🥐", deskripsi: "Croissant renyah isi krim almond.",
    skor: { cerah: 7, berawan: 8, gerimis: 6, hujan: 5, badai: 4, dingin: 6, panas: 4 } },
  { id: 16, nama: "Kentang Goreng Senja",  kategori: "Camilan",     harga: 17000, emoji: "🍟", deskripsi: "Kentang goreng dengan bumbu rahasia dummy.",
    skor: { cerah: 6, berawan: 7, gerimis: 7, hujan: 7, badai: 6, dingin: 6, panas: 5 } },
  { id: 17, nama: "Affogato",              kategori: "Kopi Dingin", harga: 28000, emoji: "🍨", deskripsi: "Es krim vanila disiram espresso panas.",
    skor: { cerah: 8, berawan: 8, gerimis: 5, hujan: 4, badai: 3, dingin: 3, panas: 9 } },
  { id: 18, nama: "Flat White",            kategori: "Kopi Panas",  harga: 25000, emoji: "☕", deskripsi: "Double ristretto dengan susu microfoam.",
    skor: { cerah: 5, berawan: 9, gerimis: 7, hujan: 6, badai: 6, dingin: 7, panas: 2 } }
];

// Informasi tiap kondisi cuaca (label, ikon, kalimat sapaan)
const KONDISI = {
  cerah:   { label: "Cerah",        ikon: "☀️", pesan: "Langit cerah — saatnya yang segar-segar." },
  berawan: { label: "Berawan",      ikon: "⛅", pesan: "Berawan santai — apa saja cocok, yang hangat juga enak." },
  gerimis: { label: "Gerimis",      ikon: "🌦️", pesan: "Gerimis tipis — mulai terasa ingin yang hangat." },
  hujan:   { label: "Hujan",        ikon: "🌧️", pesan: "Hujan turun — waktunya yang hangat dan mengenyangkan." },
  badai:   { label: "Hujan Petir",  ikon: "⛈️", pesan: "Hujan petir — diam di kedai, pesan yang paling hangat." },
  dingin:  { label: "Dingin",       ikon: "🥶", pesan: "Udara dingin — butuh minuman penghangat." },
  panas:   { label: "Panas Terik",  ikon: "🔥", pesan: "Panas terik — pilih yang paling dingin dan menyegarkan." }
};
