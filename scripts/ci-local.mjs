// CI lokal: langkah yang sama dengan job "tes" di .github/workflows/situs.yml.
//   node scripts/ci-local.mjs
import { spawnSync } from "node:child_process";

const steps = [
  "npm install --no-save --no-package-lock playwright@1.63.0",
  "npx playwright install chromium", // CI memakai --with-deps (paket sistem Linux)
  "npm test",
];

for (const cmd of steps) {
  console.log(`\n==> ${cmd}`);
  const { status } = spawnSync(cmd, { shell: true, stdio: "inherit" });
  if (status !== 0) {
    console.error(`CI lokal GAGAL di langkah: ${cmd}`);
    process.exit(status ?? 1);
  }
}
console.log("\nCI lokal HIJAU");
