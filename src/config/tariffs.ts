/**
 * Data tarif pengiriman.
 *
 * SUMBER DATA: poster/referensi pemilik layanan.
 * Nominal di bawah ini TIDAK boleh diubah tanpa persetujuan pemilik.
 */

export type TariffTier = {
  id: 1 | 2 | 3;
  label: string;
  /** Estimasi waktu tempuh, sudah dalam bentuk siap tampil. */
  timeEstimate: string;
  /** Rentang jarak, siap tampil. */
  distance: string;
  /** Nominal tidak diubah dari sumber. */
  priceMin: number;
  priceMax: number;
  /** Wilayah yang disebut pada sumber. */
  areas: string;
  /** Penjelasan tambahan untuk membantu pengunjung memilih kategori. */
  hint: string;
};

export const tariffTiers: TariffTier[] = [
  {
    id: 1,
    label: "Dalam Pancor",
    timeEstimate: "5 menit",
    distance: "±1–2 KM",
    priceMin: 3000,
    priceMax: 8000,
    areas: "Dalam Kelurahan Pancor atau sekitar Jl. TGH. Zainuddin Abdul Majid",
    hint: "Jarak sangat dekat, biasanya masih di dalam satu kelurahan.",
  },
  {
    id: 2,
    label: "Pancor ke Kota",
    timeEstimate: "10–15 menit",
    distance: "±3–6 KM",
    priceMin: 8000,
    priceMax: 12000,
    areas: "Pancor ke Pusat Kota Selong, Majidi, atau Rakam",
    hint: "Lintas kelurahan/kecamatan terdekat.",
  },
  {
    id: 3,
    label: "Lintas Kecamatan",
    timeEstimate: "20–30 menit",
    distance: "±7–12 KM",
    priceMin: 15000,
    priceMax: 25000,
    areas: "Pinggiran Selong ke arah Sukamulia, Labuhan Haji, atau Masbagik",
    hint: "Perjalanan lebih jauh ke arah kecamatan lain.",
  },
];

export const tariffNote =
  "Harga merupakan kisaran estimasi. Tarif akhir dapat menyesuaikan jarak aktual, waktu, dan kondisi pengiriman.";

/** Tarif terendah & tertinggi keseluruhan, dipakai untuk ringkasan di hero. */
export const tariffOverall = {
  min: Math.min(...tariffTiers.map((t) => t.priceMin)),
  max: Math.max(...tariffTiers.map((t) => t.priceMax)),
};

export function formatRupiah(value: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })
    .format(value)
    .replace(/\s/g, " ");
}
