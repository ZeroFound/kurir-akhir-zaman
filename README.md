# Kurir Akhir Zaman — Landing Page

Landing page layanan kurir lokal untuk **Pancor, Selong, Rakam, dan sekitarnya** (Lombok Timur, NTB).
Dibangun dengan Next.js App Router, TypeScript, Tailwind CSS v4, dan Lucide Icons.

Tagline: **Antar Cepat. Tarif Bersahabat.**

---

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build produksi
npm start        # jalankan hasil build
```

## Mengganti nomor WhatsApp

Nomor tersimpan di **satu tempat**: `src/config/site.ts`

```ts
whatsapp: {
  number: "6285738355448",        // format internasional, tanpa + dan spasi
  displayNumber: "0857-3835-5448" // yang tampil di halaman
}
```

Semua tautan WhatsApp (navbar, hero, kalkulator, CTA, footer, tombol mengambang) dibuat melalui
`buildWhatsAppUrl()` di `src/lib/whatsapp.ts`, sehingga perubahan di satu tempat berlaku menyeluruh.

## Mengubah tarif

`src/config/tariffs.ts` — tiga kategori tarif sesuai data sumber. Nominal, estimasi waktu, jarak,
dan wilayah boleh diubah; **struktur kategorinya jangan diubah tanpa persetujuan pemilik**.

## Menetapkan biaya tambahan

`src/config/fees.ts` — lima faktor (waktu tunggu, barang berat, COD, jastip, malam/hujan).
Nominal sengaja diset `null` karena belum ditetapkan pemilik:

```ts
cost: { id: "tunggu", label: "Biaya waktu tunggu", amount: null, unit: null }
//      ubah `amount` menjadi angka rupiah setelah pemilik menetapkannya
```

Selama `amount` masih `null`, UI menampilkan **"Konfirmasi tarif kepada admin"** dan kalkulator
memberi catatan bahwa biaya tersebut belum termasuk. Begitu angka diisi, biaya otomatis masuk ke
total estimasi.

## Area layanan

`src/config/areas.ts`. Setiap area punya `status`:

- `inti` — wilayah yang disebut pada materi promosi pemilik.
- `terdekat` — jangkauan yang masih perlu dikonfirmasi admin.

Situs tidak mengklaim seluruh wilayah selalu terjangkau.

## Informasi operasional

`src/config/site.ts` → `operationalNotes`:

```ts
operatingHours: null,  // isi string bila jam operasional sudah pasti
officeAddress: null,   // isi bila alamat kantor tersedia
socials: null,         // isi bila akun media sosial tersedia
```

Nilai `null` akan tampil sebagai "dikonfirmasi admin" — tidak ada data operasional fiktif.

## Struktur

```
src/
  app/
    layout.tsx        metadata SEO, font, JSON-LD LocalBusiness
    page.tsx          komposisi seluruh section
    globals.css       design token (palet, radius, shadow, komponen)
  config/
    site.ts           nomor WhatsApp, identitas, catatan operasional
    tariffs.ts        tiga kategori tarif + pewarnaan rupiah
    fees.ts           lima faktor penyesuaian + biaya tambahan
    areas.ts          area layanan + disclaimer
    faq.ts            isi FAQ
  lib/whatsapp.ts     pembuat tautan & format pesan pemesanan
  hooks/useReveal.ts  animasi masuk berbasis IntersectionObserver
  components/
    Navbar.tsx            sticky navbar + hamburger mobile
    HeroSection.tsx       headline, CTA, ilustrasi, kartu ringkas
    TariffSection.tsx     tabel (desktop) / kartu (mobile)
    TariffCalculator.tsx  form estimasi + validasi + pesan WhatsApp
    ServiceFactors.tsx    lima faktor penyesuaian tarif
    OrderingSteps.tsx     empat langkah pemesanan
    ServiceArea.tsx       daftar wilayah + peta ilustratif SVG
    FAQSection.tsx        accordion
    ContactCTA.tsx        CTA penutup
    Footer.tsx            navigasi, wilayah, kontak
    FloatingWhatsApp.tsx  tombol mengambang
    illustrations/        ilustrasi kurir (SVG, tanpa aset eksternal)
    ui/                   Reveal, Brand (logo, tombol WhatsApp)
```

## Catatan teknis

- **Tidak ada aset gambar eksternal.** Ilustrasi kurir, logo, dan peta dibuat sebagai SVG
  inline, sehingga tidak ada broken image dan tidak ada permintaan jaringan tambahan.
- **Kalkulator tidak mengarang jarak.** Tidak ada routing API; pengunjung memilih kategori jarak
  manual. Pilihan "Tidak tahu / di luar kategori" menampilkan pesan hubungi admin.
- **Animasi aman.** Konten selalu `opacity: 1`; efek masuk hanya animasi, dan otomatis dimatikan
  pada `prefers-reduced-motion`.
- **Aksesibilitas.** Fokus keyboard terlihat, accordion memakai `aria-expanded`/`aria-controls`,
  input punya label, error diumumkan lewat `aria-live`.
- **Data.** Tidak ada testimoni, rating, statistik, jam operasional, alamat, atau akun sosial
  yang dibuat-buat. Angka yang belum diketahui ditandai "dikonfirmasi admin".

## Berkembang lebih lanjut

- Integrasi peta/routing (mis. Leaflet + OSM) untuk menghitung kategori jarak otomatis, lalu
  mengganti pilihan manual di `TariffCalculator`.
- Menambahkan halaman legal (S&K, barang terlarang) bila layanan beroperasi penuh.
- `index.html` di root adalah prototipe awal satu-halaman sebelum proyek Next.js ini dibuat;
  dapat dihapus bila tidak diperlukan lagi.
