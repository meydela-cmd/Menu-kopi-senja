const rupiah = n => "Rp " + n.toLocaleString("id-ID");
const $ = id => document.getElementById(id);

function tampilkan(kondisi, suhu, sumber) {
  const k = KONDISI[kondisi];
  $("cuaca-ikon").textContent = k.ikon;
  $("cuaca-label").textContent = k.label + (suhu != null ? ` · ${Math.round(suhu)}°C` : "");
  $("cuaca-pesan").textContent = k.pesan;
  $("cuaca-sumber").textContent = sumber;

  $("rekomendasi").innerHTML = rekomendasi(kondisi, MENU).map((m, i) => `
    <article class="kartu">
      <span class="peringkat">#${i + 1}</span>
      <div class="emoji">${m.emoji}</div>
      <h3>${m.nama}</h3>
      <p class="kategori">${m.kategori}</p>
      <p>${m.deskripsi}</p>
      <p class="harga">${rupiah(m.harga)}</p>
    </article>`).join("");

  document.querySelectorAll("#pilih-cuaca button").forEach(b =>
    b.classList.toggle("aktif", b.dataset.k === kondisi));
}

function tampilMenuLengkap() {
  const grup = {};
  MENU.forEach(m => (grup[m.kategori] ||= []).push(m));
  $("menu-lengkap").innerHTML = Object.entries(grup).map(([kat, items]) => `
    <section><h3>${kat}</h3><ul>${items.map(m =>
      `<li><span>${m.emoji} ${m.nama}</span><span>${rupiah(m.harga)}</span></li>`).join("")}</ul></section>`).join("");
}

async function cuacaOtomatis() {
  $("cuaca-sumber").textContent = "Mencari lokasi…";
  try {
    const pos = await new Promise((ok, gagal) =>
      navigator.geolocation.getCurrentPosition(ok, gagal, { timeout: 8000 }));
    const { latitude, longitude } = pos.coords;
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const { current } = await res.json();
    tampilkan(kondisiDariCuaca(current.weather_code, current.temperature_2m),
      current.temperature_2m, "Cuaca real-time lokasi Anda (Open-Meteo)");
  } catch (e) {
    tampilkan("berawan", null, "Cuaca otomatis tidak tersedia — pilih manual di bawah.");
  }
}

$("pilih-cuaca").innerHTML = Object.entries(KONDISI).map(([k, v]) =>
  `<button data-k="${k}">${v.ikon} ${v.label}</button>`).join("");
$("pilih-cuaca").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b) tampilkan(b.dataset.k, null, "Dipilih manual");
});
$("btn-otomatis").addEventListener("click", cuacaOtomatis);

tampilMenuLengkap();
cuacaOtomatis();

$("btn-keluar").addEventListener("click", async () => {
  await fetch("/api/logout", { method: "POST" });
  location.href = "/login.html";
});
