/**
 * Area layanan.
 *
 * `status` menjelaskan tingkat keyakinan operasional:
 * - "inti"      : disebut langsung pada materi promosi pemilik.
 * - "terdekat"  : disebut sebagai wilayah tujuan, ketersediaan tetap perlu dikonfirmasi.
 *
 * Tidak ada klaim bahwa seluruh wilayah selalu terjangkau.
 */

export type ServiceAreaStatus = "inti" | "terdekat";

export type ServiceArea = {
  name: string;
  status: ServiceAreaStatus;
  note: string;
};

export const serviceAreas: ServiceArea[] = [
  {
    name: "Pancor",
    status: "inti",
    note: "Wilayah utama layanan, termasuk sekitar Jl. TGH. Zainuddin Abdul Majid.",
  },
  {
    name: "Pusat Kota Selong",
    status: "inti",
    note: "Tujuan tersering, masuk kategori jarak menengah.",
  },
  {
    name: "Rakam",
    status: "inti",
    note: "Disebut sebagai wilayah tujuan layanan.",
  },
  {
    name: "Majidi",
    status: "terdekat",
    note: "Termasuk jangkauan kategori menengah, ketersediaan dikonfirmasi admin.",
  },
  {
    name: "Sukamulia",
    status: "terdekat",
    note: "Jangkauan jauh, dikonfirmasi admin sebelum pemesanan.",
  },
  {
    name: "Labuhan Haji",
    status: "terdekat",
    note: "Jangkauan jauh, dikonfirmasi admin sebelum pemesanan.",
  },
  {
    name: "Masbagik",
    status: "terdekat",
    note: "Jangkauan jauh, dikonfirmasi admin sebelum pemesanan.",
  },
];

export const serviceAreaNotice =
  "Daftar ini adalah wilayah yang biasa dilayani. Untuk lokasi di luar daftar atau di pinggiran, silakan hubungi admin terlebih dahulu — ketersediaan kurir dan tarif dapat berbeda.";
