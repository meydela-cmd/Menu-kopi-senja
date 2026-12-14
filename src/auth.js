// Hash & verifikasi password memakai Web Crypto (jalan di Cloudflare Workers dan Node 20+).
// Format tersimpan: pbkdf2$<iterasi>$<salt base64>$<hash base64>
// Catatan: Workers membatasi PBKDF2 maksimal 100.000 iterasi.
export const ITERASI = 100000;

const b64 = buf => btoa(String.fromCharCode(...new Uint8Array(buf)));
const unb64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));

async function turunkan(password, salt, iterasi) {
  const kunci = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  return crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations: iterasi }, kunci, 256);
}

export async function hashPassword(password) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return `pbkdf2$${ITERASI}$${b64(salt)}$${b64(await turunkan(password, salt, ITERASI))}`;
}

function samaWaktuTetap(a, b) {
  if (a.length !== b.length) return false;
  let beda = 0;
  for (let i = 0; i < a.length; i++) beda |= a[i] ^ b[i];
  return beda === 0;
}

export async function verifikasiPassword(password, tersimpan) {
  const [skema, iter, salt, hash] = (tersimpan || "").split("$");
  if (skema !== "pbkdf2") return false;
  const hasil = new Uint8Array(await turunkan(password, unb64(salt), Number(iter)));
  return samaWaktuTetap(hasil, unb64(hash));
}

export function tokenAcak() {
  return [...crypto.getRandomValues(new Uint8Array(32))].map(b => b.toString(16).padStart(2, "0")).join("");
}

export async function sha256Hex(teks) {
  const d = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(teks));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, "0")).join("");
}
