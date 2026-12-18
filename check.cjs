const s = require("fs").readFileSync("page.html", "utf8");

const checks = [
  ["badge Kategori di kartu mobile", /letter-spacing[^>]*>Kategori<\/p>/g],
  ["baris tabel data", /<tr class="border-t/g],
  ["sel <td> tabel", /<td/g],
  ["wilayah kategori 1", /Jl\. TGH\. Zainuddin Abdul Majid/g],
  ["label Konfirmasi admin", /Konfirmasi tarif kepada admin/g],
  ["tautan wa.me", /wa\.me\/6285738355448/g],
  ["input nama kalkulator", /id="calc-name"/g],
  ["select kategori", /id="calc-tier"/g],
  ["pilihan luar kategori", /value="unknown"/g],
  ["tombol hamburger", /aria-controls="menu-mobile"/g],
  ["peta ilustrasi", /Bukan skala sebenarnya/g],
];

for (const [label, re] of checks) {
  const count = (s.match(re) || []).length;
  console.log(`${count > 0 ? "OK   " : "GAGAL"}  ${label}: ${count}`);
}

const tierRows = (s.match(/<tr class="border-t/g) || []).length;
console.log("\nJumlah baris tabel tarif:", tierRows, tierRows === 3 ? "(benar: 3 kategori)" : "(PERIKSA)");

const prices = ["3.000", "8.000", "12.000", "15.000", "25.000"];
console.log(
  "Semua nominal sumber muncul:",
  prices.every((p) => s.includes(p)) ? "ya" : "TIDAK",
);

console.log("Kata 'lorem ipsum' ada:", /lorem ipsum/i.test(s) ? "YA (salah)" : "tidak");
console.log(
  "Nomor telepon lain di luar konfigurasi:",
  /(?:^|[^\d])(?:\+?62|0)8\d{2}[- ]?\d{4}[- ]?\d{4}(?!\d)/.test(
    s.split("6285738355448").join("").split("0857-3835-5448").join(""),
  )
    ? "ADA (periksa)"
    : "tidak",
);
