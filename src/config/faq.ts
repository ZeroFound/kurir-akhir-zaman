/**
 * Isi FAQ.
 * Jawaban hanya memakai informasi yang sudah tersedia di materi sumber.
 * Hal operasional yang belum diketahui ditandai jelas sebagai "perlu konfirmasi admin".
 */

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
  /** true bila jawaban memuat hal yang masih perlu dikonfirmasi. */
  needsConfirmation?: boolean;
};

export const faqItems: FaqItem[] = [
  {
    id: "cara-pesan",
    question: "Bagaimana cara memesan kurir?",
    answer:
      "Tentukan lokasi penjemputan dan lokasi tujuan, lalu periksa estimasi biaya pada kalkulator tarif di halaman ini. Setelah itu lanjutkan konfirmasi pemesanan melalui WhatsApp agar kurir dapat dijadwalkan.",
  },
  {
    id: "cara-tarif",
    question: "Bagaimana cara mengetahui tarif pengiriman?",
    answer:
      "Tarif dibagi menjadi tiga kategori jarak: ±1–2 KM (Rp3.000–Rp8.000), ±3–6 KM (Rp8.000–Rp12.000), dan ±7–12 KM (Rp15.000–Rp25.000). Anda dapat memakai kalkulator estimasi, atau menanyakan langsung kepada admin melalui WhatsApp.",
  },
  {
    id: "harga-berubah",
    question: "Apakah harga bisa berubah?",
    answer:
      "Ya. Nominal yang tercantum adalah kisaran estimasi. Tarif akhir dapat menyesuaikan jarak aktual, waktu, dan kondisi pengiriman. Nominal pasti dikonfirmasi admin sebelum pengiriman dilakukan.",
  },
  {
    id: "jastip",
    question: "Apakah melayani jasa titip?",
    answer:
      "Jasa titip (jastip) tercantum sebagai salah satu faktor layanan yang diperhitungkan. Besaran biaya jastip belum ditetapkan, sehingga masih perlu konfirmasi tarif kepada admin.",
    needsConfirmation: true,
  },
  {
    id: "cod",
    question: "Apakah melayani COD?",
    answer:
      "COD tercantum sebagai salah satu faktor layanan. Ketentuan dan biaya layanan COD belum ditetapkan, sehingga perlu konfirmasi tarif kepada admin sebelum pemesanan.",
    needsConfirmation: true,
  },
  {
    id: "malam",
    question: "Apakah melayani pengiriman malam hari?",
    answer:
      "Pengiriman malam hari tercantum sebagai faktor penyesuaian tarif tersendiri. Jam operasional dan ketersediaan kurir pada malam hari belum ditetapkan, sehingga perlu konfirmasi admin.",
    needsConfirmation: true,
  },
  {
    id: "luar-area",
    question: "Bagaimana jika lokasi berada di luar area layanan?",
    answer:
      "Silakan hubungi admin melalui WhatsApp untuk mendapatkan estimasi tarif. Lokasi di luar kategori jarak yang tercantum tidak dihitung otomatis oleh kalkulator agar tidak menghasilkan angka yang keliru.",
  },
];
