import { MapPin, MessageCircle, Receipt, ScanSearch } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/Brand";

const steps = [
  {
    icon: MapPin,
    title: "Tentukan lokasi penjemputan",
    text: "Sebutkan titik jemput, misalnya rumah, toko, atau kampus di sekitar Pancor.",
  },
  {
    icon: ScanSearch,
    title: "Tentukan lokasi tujuan",
    text: "Isi tujuan pengantaran beserta nama penerima agar kurir tidak salah alamat.",
  },
  {
    icon: Receipt,
    title: "Periksa estimasi biaya",
    text: "Gunakan kalkulator atau lihat tabel kategori jarak untuk melihat kisaran tarif.",
  },
  {
    icon: MessageCircle,
    title: "Konfirmasi via WhatsApp",
    text: "Kirim rincian pemesanan, admin mengonfirmasi tarif akhir dan ketersediaan kurir.",
  },
];

export function OrderingSteps() {
  return (
    <section id="cara-pesan" className="py-16 md:py-20">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Cara pemesanan</span>
          <h2 className="mt-3 text-balance text-[1.75rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[2.25rem]">
            Empat langkah, kurir siap berangkat
          </h2>
        </Reveal>

        <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, index) => (
            <Reveal key={title} as="li" delay={index * 70} className="relative">
              <div className="card h-full p-5">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange-soft">
                    <Icon className="h-5 w-5 text-orange" aria-hidden="true" />
                  </span>
                  <span className="text-2xl font-extrabold tabular-nums text-navy/10">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-4 text-[0.9375rem] font-bold leading-snug text-navy">
                  {title}
                </h3>
                <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">{text}</p>
              </div>

              {/* Garis penghubung di desktop */}
              {index < steps.length - 1 && (
                <span
                  className="pointer-events-none absolute top-1/2 -right-2 hidden h-px w-4 bg-line lg:block"
                  aria-hidden="true"
                />
              )}
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-8 flex flex-col items-start justify-between gap-4 rounded-[var(--radius-card)] bg-navy p-6 sm:flex-row sm:items-center md:p-7">
          <div>
            <p className="text-[1.0625rem] font-bold text-white">Sudah tahu tujuan dan titik jemput?</p>
            <p className="mt-1 text-sm text-white/70">
              Kirim rinciannya sekarang, kami bantu hitung tarif akhirnya.
            </p>
          </div>
          <WhatsAppButton className="btn btn-primary w-full shrink-0 sm:w-auto">
            Chat via WhatsApp
          </WhatsAppButton>
        </Reveal>
      </div>
    </section>
  );
}
