/**
 * Faktor penyesuaian tarif dan biaya tambahan.
 *
 * PENTING: nominal biaya tambahan BELUM ditentukan oleh pemilik.
 * Selama `amount` bernilai null, UI akan menampilkan "Konfirmasi tarif kepada admin".
 * Isi `amount` (dan `unit` bila perlu) hanya setelah pemilik menetapkan angkanya.
 */

export type AdditionalCost = {
  id: string;
  label: string;
  /** Nominal tetap dalam rupiah. `null` = belum ditentukan. */
  amount: number | null;
  /** Satuan perhitungan, mis. "per 10 menit". `null` bila belum ada. */
  unit: string | null;
};

export type ServiceFactorId = "tunggu" | "berat" | "cod" | "jastip" | "malam";

export type ServiceFactor = {
  id: ServiceFactorId;
  title: string;
  description: string;
  /** Ikon Lucide, dipetakan di komponen. */
  icon: "clock" | "weight" | "wallet" | "shoppingBag" | "cloudRain";
  /** Biaya tambahan terkait faktor ini. Kosong = belum ada nominal. */
  cost: AdditionalCost | null;
};

export const serviceFactors: ServiceFactor[] = [
  {
    id: "tunggu",
    title: "Waktu Tunggu",
    description:
      "Kurir menunggu di lokasi penjemputan atau tujuan lebih lama dari waktu wajar pengantaran.",
    icon: "clock",
    cost: { id: "tunggu", label: "Biaya waktu tunggu", amount: null, unit: null },
  },
  {
    id: "berat",
    title: "Barang Berat",
    description:
      "Paket dengan berat atau ukuran di atas pengiriman biasa sehingga memerlukan penanganan khusus.",
    icon: "weight",
    cost: { id: "berat", label: "Biaya barang berat", amount: null, unit: null },
  },
  {
    id: "cod",
    title: "COD",
    description:
      "Kurir membantu menagih pembayaran tunai kepada penerima dan meneruskan dana kepada pengirim.",
    icon: "wallet",
    cost: { id: "cod", label: "Biaya layanan COD", amount: null, unit: null },
  },
  {
    id: "jastip",
    title: "Jastip",
    description:
      "Jasa titip beli: kurir membelikan barang atau makanan sesuai pesanan, lalu mengantarkannya.",
    icon: "shoppingBag",
    cost: { id: "jastip", label: "Biaya jasa titip", amount: null, unit: null },
  },
  {
    id: "malam",
    title: "Malam / Hujan",
    description:
      "Pengiriman di luar kondisi normal, misalnya malam hari atau saat hujan, yang menambah risiko perjalanan.",
    icon: "cloudRain",
    cost: { id: "malam", label: "Biaya malam / hujan", amount: null, unit: null },
  },
];

/** Label tunggal agar konsisten di seluruh UI. */
export const CONFIRM_WITH_ADMIN = "Konfirmasi tarif kepada admin";

export function hasConfiguredAmount(cost: AdditionalCost | null): boolean {
  return cost !== null && cost.amount !== null;
}
