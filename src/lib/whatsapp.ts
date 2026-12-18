/**
 * Utilitas pembuatan tautan WhatsApp.
 * Nomor diambil dari konfigurasi tunggal agar mudah diganti.
 */

import { siteConfig } from "@/config/site";

export function buildWhatsAppUrl(message: string): string {
  const number = siteConfig.whatsapp.number.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

type OrderMessageInput = {
  name: string;
  pickup: string;
  destination: string;
  serviceLabel: string;
  estimate?: string | null;
  extraFactors?: string[];
  note?: string | null;
};

/** Pesan pemesanan standar (sesuai format yang diminta). */
export function buildOrderMessage({
  name,
  pickup,
  destination,
  serviceLabel,
  estimate,
  extraFactors,
  note,
}: OrderMessageInput): string {
  const lines = [
    "Halo Kurir Akhir Zaman, saya ingin memesan kurir.",
    "",
    `Nama: ${name}`,
    `Lokasi penjemputan: ${pickup}`,
    `Lokasi tujuan: ${destination}`,
    `Jenis layanan: ${serviceLabel}`,
  ];

  if (estimate) {
    lines.push(`Estimasi tarif: ${estimate}`);
  }

  if (extraFactors && extraFactors.length > 0) {
    lines.push(`Kondisi tambahan: ${extraFactors.join(", ")}`);
  }

  if (note && note.trim().length > 0) {
    lines.push(`Catatan: ${note.trim()}`);
  }

  lines.push("", "Mohon konfirmasi tarif akhir dan ketersediaan kurir. Terima kasih.");
  return lines.join("\n");
}

export const genericWhatsAppMessage =
  "Halo Kurir Akhir Zaman, saya ingin bertanya mengenai layanan pengiriman dan tarifnya.";
