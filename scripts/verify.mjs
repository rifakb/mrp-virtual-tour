// Verifikasi lokal: dijalankan oleh pengguna, bukan otomatis.
// Pakai: npm run verify            (berhenti di kegagalan pertama)
//        npm run verify -- --continue  (jalankan semua tahap, tetap exit 1 bila ada yang gagal)
//
// Efek samping: tahap build membuat folder dist/. Tidak ada akses jaringan atau database.
import { spawnSync } from 'node:child_process';

const KEEP_GOING = process.argv.includes('--continue');

const STAGES = [
  { name: 'Tes data tur (vitest)', args: ['run', 'test'] },
  { name: 'Build produksi (vite build)', args: ['run', 'build'] },
];
const NOT_CONFIGURED = ['Format check', 'Lint', 'Typecheck'];

const results = [];
let failed = false;

for (const stage of STAGES) {
  if (failed && !KEEP_GOING) {
    results.push([stage.name, 'SKIPPED']);
    continue;
  }
  console.log(`\n=== ${stage.name} ===`);
  // shell: true agar "npm" ditemukan di Windows (npm.cmd). Argumen bersifat tetap, bukan input pengguna.
  const run = spawnSync('npm', stage.args, { stdio: 'inherit', shell: true });
  const ok = run.status === 0;
  results.push([stage.name, ok ? 'PASS' : 'FAIL']);
  if (!ok) failed = true;
}
for (const name of NOT_CONFIGURED) results.push([name, 'NOT CONFIGURED']);

console.log('\n=== Ringkasan ===');
for (const [name, status] of results) console.log(`${status.padEnd(15)} ${name}`);

process.exit(failed ? 1 : 0);
