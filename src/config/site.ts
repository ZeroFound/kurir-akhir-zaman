/**
 * Konfigurasi utama situs.
 * Semua hal yang mungkin berubah (nomor WhatsApp, identitas) dikumpulkan di sini
 * agar tidak perlu menyentuh komponen UI.
 */

export const siteConfig = {
  /** Nomor WhatsApp pemilik. Format internasional tanpa "+" dan tanpa spasi. */
  whatsapp: {
    /** Ganti nomor di sini saja. Contoh format: "6285738355448" */
    number: "6285738355448",
    /** Versi yang ditampilkan ke pengunjung (hanya untuk tampilan). */
    displayNumber: "0857-3835-5448",
  },

  brand: {
    name: "Kurir Akhir Zaman",
    nameUpper: "KURIR AKHIR ZAMAN",
    tagline: "Antar Cepat. Tarif Bersahabat.",
    description:
      "Layanan kurir lokal dan jasa titip untuk wilayah Pancor, Selong, Rakam, dan sekitarnya, Lombok Timur, Nusa Tenggara Barat.",
  },

  region: {
    district: "Lombok Timur",
    province: "Nusa Tenggara Barat",
    /** Wilayah inti yang disebut pada materi promosi. */
    coreAreas: ["Pancor", "Selong", "Rakam"],
  },

  url: "https://kurirakhirzaman.example",
} as const;

/**
 * Catatan operasional yang BELUM dikonfirmasi pemilik.
 * Dibuat eksplisit sebagai `null` agar UI menampilkan "konfirmasi admin",
 * bukan mengarang informasi.
 */
export const operationalNotes = {
  /** Jam operasional belum ditetapkan. Isi dengan string bila sudah pasti. */
  operatingHours: null as string | null,
  /** Alamat kantor belum tersedia. */
  officeAddress: null as string | null,
  /** Akun media sosial belum tersedia. */
  socials: null as null | { label: string; url: string }[],
} as const;

export type SiteConfig = typeof siteConfig;
