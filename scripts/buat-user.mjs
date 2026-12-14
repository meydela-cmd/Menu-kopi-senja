// Mencetak SQL untuk membuat/memperbarui user. Password TIDAK disimpan di repo:
//   node scripts/buat-user.mjs <username> <password> > seed.sql
import { hashPassword } from "../src/auth.js";
const [username, password] = process.argv.slice(2);
if (!username || !password) { console.error("Pemakaian: node scripts/buat-user.mjs <username> <password>"); process.exit(1); }
const q = s => "'" + s.replaceAll("'", "''") + "'";
console.log(`INSERT INTO users (username, password_hash) VALUES (${q(username)}, ${q(await hashPassword(password))})
ON CONFLICT(username) DO UPDATE SET password_hash = excluded.password_hash;`);
