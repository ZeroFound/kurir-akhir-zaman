import {
  CloudRain,
  Clock,
  ShoppingBag,
  Wallet,
  Weight,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { CONFIRM_WITH_ADMIN, serviceFactors, hasConfiguredAmount } from "@/config/fees";
import { formatRupiah } from "@/config/tariffs";

const iconMap: Record<string, LucideIcon> = {
  clock: Clock,
  weight: Weight,
  wallet: Wallet,
  shoppingBag: ShoppingBag,
  cloudRain: CloudRain,
};

export function ServiceFactors() {
  return (
    <section id="layanan" className="border-y border-line bg-surface-2 py-16 md:py-20">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Faktor penyesuaian</span>
          <h2 className="mt-3 text-balance text-[1.75rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[2.25rem]">
            Hal yang membuat tarif menyesuaikan
          </h2>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
            Tarif dasar berlaku untuk pengiriman biasa. Kondisi berikut diperhitungkan
            terpisah dan dikonfirmasi sebelum kurir berangkat.
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {serviceFactors.map((factor, index) => {
            const Icon = iconMap[factor.icon] ?? Clock;
            const configured = hasConfiguredAmount(factor.cost);

            return (
              <Reveal key={factor.id} as="li" delay={index * 60} className="card flex flex-col p-5">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy/5">
                  <Icon className="h-5 w-5 text-navy" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-[1rem] font-bold text-navy">{factor.title}</h3>
                <p className="mt-2 flex-1 text-[0.8125rem] leading-relaxed text-muted">
                  {factor.description}
                </p>
                <p className="mt-4 border-t border-line pt-3 text-[0.75rem] font-semibold">
                  {configured ? (
                    <span className="text-orange">{formatRupiah(factor.cost!.amount!)}</span>
                  ) : (
                    <span className="text-muted">{CONFIRM_WITH_ADMIN}</span>
                  )}
                </p>
              </Reveal>
            );
          })}

          {/* Kartu penutup: ajakan konfirmasi */}
          <Reveal
            as="li"
            delay={serviceFactors.length * 60}
            className="flex flex-col justify-between rounded-[var(--radius-card)] bg-navy p-5 text-white"
          >
            <div>
              <h3 className="text-[1rem] font-bold">Kondisi lain?</h3>
              <p className="mt-2 text-[0.8125rem] leading-relaxed text-white/75">
                Punya kebutuhan khusus — barang rapuh, ukuran besar, atau pengiriman mendesak?
                Sampaikan langsung agar tarifnya dihitung sesuai kondisi sebenarnya.
              </p>
            </div>
            <a
              href="#kalkulator"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange transition-transform hover:translate-x-0.5"
            >
              Hitung estimasi dulu
              <span aria-hidden="true">→</span>
            </a>
          </Reveal>
        </ul>
      </div>
    </section>
  );
}
