import { Clock, Info, MapPinned, Route } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { formatRupiah, tariffNote, tariffTiers } from "@/config/tariffs";

export function TariffSection() {
  return (
    <section id="tarif" className="border-y border-line bg-surface-2 py-16 md:py-20">
      <div className="container-page">
        <Reveal className="max-w-2xl">
          <span className="eyebrow">Tarif pengiriman</span>
          <h2 className="mt-3 text-balance text-[1.75rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[2.25rem]">
            Tarif jelas sejak awal
          </h2>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
            Tarif disusun berdasarkan kategori jarak. Pilih kategori yang paling mendekati lokasi
            Anda, lalu gunakan kalkulator di bawahnya untuk memperkirakan biaya.
          </p>
        </Reveal>

        {/* Tabel — desktop & tablet lebar */}
        <Reveal className="mt-10 hidden md:block">
          <div className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-[var(--shadow-soft)]">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">
                Kategori tarif pengiriman Kurir Akhir Zaman berdasarkan jarak dan wilayah
              </caption>
              <thead>
                <tr className="bg-navy text-white">
                  <th scope="col" className="px-6 py-4 text-sm font-semibold">
                    Kategori
                  </th>
                  <th scope="col" className="px-6 py-4 text-sm font-semibold">
                    Estimasi waktu
                  </th>
                  <th scope="col" className="px-6 py-4 text-sm font-semibold">
                    Jarak
                  </th>
                  <th scope="col" className="px-6 py-4 text-sm font-semibold">
                    Kisaran tarif
                  </th>
                  <th scope="col" className="px-6 py-4 text-sm font-semibold">
                    Wilayah
                  </th>
                </tr>
              </thead>
              <tbody>
                {tariffTiers.map((tier) => (
                  <tr
                    key={tier.id}
                    className="border-t border-line align-top transition-colors hover:bg-surface-2/60"
                  >
                    <td className="px-6 py-5">
                      <span className="inline-flex items-center gap-2.5">
                        <span className="grid h-8 w-8 place-items-center rounded-lg bg-navy/5 text-xs font-bold text-navy">
                          {tier.id}
                        </span>
                        <span>
                          <span className="block text-sm font-bold text-navy">{tier.label}</span>
                          <span className="mt-0.5 block text-xs text-muted">{tier.hint}</span>
                        </span>
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-6 py-5 text-sm font-medium text-ink">
                      <Clock className="mr-1.5 inline h-4 w-4 text-orange" aria-hidden="true" />
                      {tier.timeEstimate}
                    </td>
                    <td className="whitespace-nowrap px-6 py-5 text-sm font-medium text-ink">
                      {tier.distance}
                    </td>
                    <td className="whitespace-nowrap px-6 py-5">
                      <span className="text-[0.9375rem] font-extrabold text-orange">
                        {formatRupiah(tier.priceMin)}
                      </span>
                      <span className="mx-1 text-sm text-muted">–</span>
                      <span className="text-[0.9375rem] font-extrabold text-orange">
                        {formatRupiah(tier.priceMax)}
                      </span>
                    </td>
                    <td className="max-w-[18rem] px-6 py-5 text-sm leading-relaxed text-muted">
                      {tier.areas}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>

        {/* Kartu — mobile */}
        <div className="mt-8 grid gap-4 md:hidden">
          {tariffTiers.map((tier, index) => (
            <Reveal
              key={tier.id}
              as="article"
              delay={index * 60}
              className="card overflow-hidden"
            >
              <div className="flex items-start justify-between gap-3 border-b border-line px-5 py-4">
                <div>
                  <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-muted">
                    Kategori {tier.id}
                  </p>
                  <h3 className="mt-0.5 text-base font-bold text-navy">{tier.label}</h3>
                </div>
                <span className="whitespace-nowrap rounded-full bg-orange-soft px-3 py-1.5 text-sm font-extrabold text-orange">
                  {formatRupiah(tier.priceMin)}–{formatRupiah(tier.priceMax)}
                </span>
              </div>
              <dl className="space-y-3 px-5 py-4 text-sm">
                <div className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-muted">Estimasi waktu</dt>
                    <dd className="font-semibold text-ink">{tier.timeEstimate}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Route className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-muted">Jarak</dt>
                    <dd className="font-semibold text-ink">{tier.distance}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPinned className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                  <div>
                    <dt className="text-xs text-muted">Wilayah</dt>
                    <dd className="leading-relaxed text-ink">{tier.areas}</dd>
                  </div>
                </div>
              </dl>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 flex items-start gap-3 rounded-2xl border border-line bg-white p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-navy/70" aria-hidden="true" />
          <p className="text-[0.8125rem] leading-relaxed text-muted">{tariffNote}</p>
        </Reveal>
      </div>
    </section>
  );
}
