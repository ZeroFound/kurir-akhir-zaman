const fs = require("fs");
const path = require("path");

const outDir = "out";
const html = fs.readFileSync(path.join(outDir, "index.html"), "utf8");

console.log("== Isi halaman ==");
const content = [
  ["headline hero", "Antar Sampai Tujuan"],
  ["tagline", "Antar Cepat. Tarif Bersahabat"],
  ["tarif 3.000", "3.000"],
  ["tarif 25.000", "25.000"],
  ["nomor WhatsApp", "wa.me/6285738355448"],
  ["nomor tampil", "0857-3835-5448"],
  ["FAQ", "Bagaimana cara memesan kurir"],
  ["area Masbagik", "Masbagik"],
  ["konfirmasi admin", "Konfirmasi tarif kepada admin"],
  ["metadata SEO", "Kurir Lokal Pancor, Selong"],
  ["JSON-LD", "LocalBusiness"],
];
for (const [label, needle] of content) {
  console.log(`${html.includes(needle) ? "OK   " : "GAGAL"}  ${label}`);
}

console.log("\n== Aset yang dirujuk ==");
const refs = new Set();
for (const m of html.matchAll(/(?:href|src)="(\/_next\/[^"]+)"/g)) refs.add(m[1]);
for (const m of html.matchAll(/"(\/_next\/static\/[^"]+)"/g)) refs.add(m[1]);

let missing = 0;
for (const ref of refs) {
  const rel = ref.replace(/^\//, "").split("?")[0];
  const full = path.join(outDir, rel);
  if (!fs.existsSync(full)) {
    missing++;
    console.log("  HILANG:", ref);
  }
}
console.log(`  ${refs.size} aset dirujuk, ${missing} hilang`);

console.log("\n== Path absolut (aman untuk root Cloudflare) ==");
const abs = (html.match(/(?:href|src)="\/_next/g) || []).length;
console.log(`  ${abs} referensi berawalan "/" — disajikan dari root domain`);

console.log("\n== Tidak ada permintaan ke alamat lokal ==");
console.log(" ", /localhost|127\.0\.0\.1|:3000/.test(html) ? "ADA (periksa)" : "tidak ada");
