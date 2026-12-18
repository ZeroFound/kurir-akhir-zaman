import { MapPin, Route, ReceiptText, Timer } from "lucide-react";
import { CourierIllustration } from "@/components/illustrations/CourierIllustration";
import { WhatsAppButton } from "@/components/ui/Brand";
import { siteConfig } from "@/config/site";
import { formatRupiah, tariffOverall, tariffTiers } from "@/config/tariffs";

const highlights = [
  {
    icon: MapPin,
    title: "Area layanan lokal",
    text: `${siteConfig.region.coreAreas.join(", ")} dan sekitarnya`,
  },
  {
    icon: Timer,
    title: "Estimasi jelas",
    text: `Mulai ${tariffTiers[0].timeEstimate} untuk jarak terdekat`,
  },
  {
    icon: ReceiptText,
    title: "Tarif transparan",
    text: `${formatRupiah(tariffOverall.min)} – ${formatRupiah(tariffOverall.max)}`,
  },
];

export function HeroSection() {
  return (
    <section id="beranda" className="relative overflow-hidden bg-white">
      {/* Ornamen latar */}
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(60rem 30rem at 82% -10%, rgba(244,123,32,0.10), transparent 60%), radial-gradient(50rem 28rem at 6% 8%, rgba(16,41,93,0.07), transparent 62%)",
        }}
      />

      <div className="container-page grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:py-20">
        {/* Kolom teks */}
        <div className="max-w-xl">
          <span className="eyebrow rounded-full bg-orange-soft px-3.5 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
            Kurir lokal Lombok Timur
          </span>

          <h1 className="mt-5 text-balance text-[2rem] font-extrabold leading-[1.1] tracking-tight text-navy sm:text-[2.75rem] lg:text-[3.25rem]">
            Kurir Lokal,{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Antar Sampai Tujuan!</span>
              <span
                className="absolute inset-x-0 bottom-1 z-0 h-3 rounded-full bg-orange/25"
                aria-hidden="true"
              />
            </span>
          </h1>

          <p className="mt-5 text-[1.0625rem] leading-relaxed text-muted">
            Layanan pengantaran cepat dan jasa titip untuk wilayah Pancor, Selong, Rakam, dan
            sekitarnya.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <WhatsAppButton className="btn btn-primary w-full sm:w-auto">
              Pesan Sekarang
            </WhatsAppButton>
            <a href="#tarif" className="btn btn-outline w-full sm:w-auto">
              <Route className="h-[1.1em] w-[1.1em] text-orange" aria-hidden="true" />
              Cek Estimasi Tarif
            </a>
          </div>

          <dl className="mt-10 grid gap-4 sm:grid-cols-3">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-2xl border border-line bg-white/70 p-4">
                <dt className="flex items-center gap-2 text-sm font-semibold text-navy">
                  <Icon className="h-4 w-4 text-orange" aria-hidden="true" />
                  {title}
                </dt>
                <dd className="mt-1.5 text-[0.8125rem] leading-snug text-muted">{text}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Kolom ilustrasi */}
        <div className="relative">
          <div className="relative mx-auto max-w-[34rem]">
            <div
              className="absolute inset-x-6 bottom-2 -z-10 h-40 rounded-[2.5rem] bg-gradient-to-r from-navy/10 via-navy/5 to-orange/15 blur-2xl"
              aria-hidden="true"
            />
            <CourierIllustration className="w-full" />
          </div>

          {/* Kartu ringkas di bawah ilustrasi */}
          <div className="mx-auto mt-6 grid max-w-[34rem] gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-soft)]">
              <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-muted">
                Tarif dalam Pancor
              </p>
              <p className="mt-1 flex items-baseline gap-1.5">
                <span className="text-[1.125rem] font-extrabold text-navy">
                  {formatRupiah(tariffTiers[0].priceMin)}
                </span>
                <span className="text-xs text-muted">–</span>
                <span className="text-[0.9375rem] font-bold text-orange">
                  {formatRupiah(tariffTiers[0].priceMax)}
                </span>
              </p>
              <p className="mt-1 text-[0.75rem] text-muted">
                {tariffTiers[0].distance} · {tariffTiers[0].timeEstimate}
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-soft)]">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-orange-soft">
                <Timer className="h-4 w-4 text-orange" aria-hidden="true" />
              </span>
              <span className="text-[0.8125rem] font-semibold leading-tight text-navy">
                Order cepat
                <span className="block text-[0.75rem] font-medium text-muted">
                  lewat WhatsApp, tanpa aplikasi
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
