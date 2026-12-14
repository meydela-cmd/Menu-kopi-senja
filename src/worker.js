import { verifikasiPassword, tokenAcak, sha256Hex } from "./auth.js";

const HALAMAN_PUBLIK = new Set(["/login.html", "/login.js", "/style.css"]);
const MASA_SESI_DETIK = 7 * 24 * 3600;
const BATAS_GAGAL = 5;          // percobaan gagal per IP
const JENDELA_DETIK = 15 * 60;  // dalam 15 menit
// Hash palsu agar waktu respons sama saat username tidak ada.
const HASH_PALSU = "pbkdf2$100000$AAAAAAAAAAAAAAAAAAAAAA==$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA=";

const json = (data, status = 200, headers = {}) =>
  new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", ...headers } });
const sekarang = () => Math.floor(Date.now() / 1000);

function ambilCookie(request, nama) {
  const m = (request.headers.get("cookie") || "").match(new RegExp(`(?:^|; )${nama}=([^;]+)`));
  return m ? m[1] : null;
}
const cookieSesi = (nilai, umur) =>
  `sesi=${nilai}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${umur}`;

async function sesiAktif(request, env) {
  const token = ambilCookie(request, "sesi");
  if (!token) return null;
  return env.DB.prepare(
    `SELECT u.username FROM sessions s JOIN users u ON u.id = s.user_id
     WHERE s.token_hash = ? AND s.expires_at > ?`
  ).bind(await sha256Hex(token), sekarang()).first();
}

async function login(request, env) {
  let body;
  try { body = await request.json(); } catch { return json({ error: "Permintaan tidak valid" }, 400); }
  const { username, password } = body || {};
  if (typeof username !== "string" || typeof password !== "string" || username.length > 64 || password.length > 128)
    return json({ error: "Permintaan tidak valid" }, 400);

  const ip = request.headers.get("cf-connecting-ip") || "tidak-diketahui";
  const batas = sekarang() - JENDELA_DETIK;
  const { n } = await env.DB.prepare("SELECT COUNT(*) AS n FROM login_attempts WHERE ip = ? AND at > ?").bind(ip, batas).first();
  if (n >= BATAS_GAGAL) return json({ error: "Terlalu banyak percobaan. Coba lagi nanti." }, 429);

  const user = await env.DB.prepare("SELECT id, password_hash FROM users WHERE username = ?").bind(username).first();
  const valid = await verifikasiPassword(password, user ? user.password_hash : HASH_PALSU);
  if (!user || !valid) {
    await env.DB.prepare("INSERT INTO login_attempts (ip, at) VALUES (?, ?)").bind(ip, sekarang()).run();
    return json({ error: "Username atau password salah" }, 401);
  }

  const token = tokenAcak();
  await env.DB.batch([
    env.DB.prepare("DELETE FROM login_attempts WHERE ip = ?").bind(ip),
    env.DB.prepare("DELETE FROM sessions WHERE expires_at <= ?").bind(sekarang()),
    env.DB.prepare("INSERT INTO sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)")
      .bind(await sha256Hex(token), user.id, sekarang() + MASA_SESI_DETIK),
  ]);
  return json({ ok: true }, 200, { "set-cookie": cookieSesi(token, MASA_SESI_DETIK) });
}

async function logout(request, env) {
  const token = ambilCookie(request, "sesi");
  if (token) await env.DB.prepare("DELETE FROM sessions WHERE token_hash = ?").bind(await sha256Hex(token)).run();
  return json({ ok: true }, 200, { "set-cookie": cookieSesi("", 0) });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (path === "/api/login" && request.method === "POST") return login(request, env);
    if (path === "/api/logout" && request.method === "POST") return logout(request, env);

    const sesi = await sesiAktif(request, env);
    if (path === "/api/me") return sesi ? json({ username: sesi.username }) : json({ error: "Belum login" }, 401);
    if (path.startsWith("/api/")) return json({ error: "Tidak ditemukan" }, 404);

    if (HALAMAN_PUBLIK.has(path)) {
      if (path === "/login.html" && sesi) return Response.redirect(new URL("/", url), 302);
      return env.ASSETS.fetch(request);
    }
    if (!sesi) return Response.redirect(new URL("/login.html", url), 302);
    if (path === "/") return env.ASSETS.fetch(new Request(new URL("/index.html", url), request));
    return env.ASSETS.fetch(request);
  },
};
