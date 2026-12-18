import { Check, MapPin, Navigation } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { serviceAreaNotice, serviceAreas } from "@/config/areas";
import { siteConfig } from "@/config/site";

export function ServiceArea() {
  return (
    <section id="area" className="border-y border-line bg-surface-2 py-16 md:py-20">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12">
          <Reveal className="max-w-lg">
            <span className="eyebrow">Area pengiriman</span>
            <h2 className="mt-3 text-balance text-[1.75rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[2.25rem]">
              Melayani sekitar Pancor &amp; Selong
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
              Kami berbasis di {siteConfig.region.district}, {siteConfig.region.province}.
              Titik jemput paling sering berada di Pancor, Selong, dan Rakam, dengan jangkauan
              hingga kecamatan sekitarnya.
            </p>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {serviceAreas.map((area) => (
                <li
                  key={area.name}
                  className="flex items-start gap-2.5 rounded-xl border border-line bg-white px-3.5 py-3"
                >
                  <span
                    className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                      area.status === "inti" ? "bg-navy text-white" : "bg-orange-soft text-orange"
                    }`}
                  >
                    {area.status === "inti" ? (
                      <Check className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <Navigation className="h-2.5 w-2.5" aria-hidden="true" />
                    )}
                  </span>
                  <span>
                    <span className="block text-[0.875rem] font-semibold text-ink">
                      {area.name}
                    </span>
                    <span className="mt-0.5 block text-[0.6875rem] text-muted">
                      {area.status === "inti" ? "Wilayah utama" : "Perlu konfirmasi"}
                    </span>
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-5 rounded-xl border border-orange/30 bg-orange-soft px-4 py-3 text-[0.8125rem] leading-relaxed text-ink/80">
              {serviceAreaNotice}
            </p>
          </Reveal>

          {/* Peta ilustratif (tanpa klaim koordinat presisi) */}
          <Reveal className="relative">
            <div className="relative overflow-hidden rounded-[1.5rem] border border-line bg-white p-4 shadow-[var(--shadow-soft)] sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-muted">
                  Ilustrasi jangkauan
                </p>
                <span className="rounded-full bg-surface-2 px-2.5 py-1 text-[0.6875rem] font-semibold text-muted">
                  Bukan skala sebenarnya
                </span>
              </div>

              <svg
                viewBox="0 0 420 320"
                className="h-auto w-full"
                role="img"
                aria-label="Ilustrasi area layanan: Pancor di tengah, dikelilingi Selong, Rakam, Majidi, Sukamulia, Labuhan Haji, dan Masbagik"
              >
                <defs>
                  <radialGradient id="areaGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#F47B20" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#F47B20" stopOpacity="0" />
                  </radialGradient>
                </defs>

                <rect width="420" height="320" rx="18" fill="#F3F6FA" />

                {/* Cincin kategori jarak */}
                <circle cx="210" cy="160" r="132" fill="none" stroke="#DFE7F2" strokeWidth="1.5" strokeDasharray="4 6" />
                <circle cx="210" cy="160" r="94" fill="none" stroke="#DFE7F2" strokeWidth="1.5" strokeDasharray="4 6" />
                <circle cx="210" cy="160" r="58" fill="none" stroke="#DFE7F2" strokeWidth="1.5" strokeDasharray="4 6" />
                <circle cx="210" cy="160" r="132" fill="url(#areaGlow)" />

                {/* Sektor perjalanan */}
                <path
                  d="M210 160 L96 96"
                  stroke="#F47B20"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                  className="route-dash"
                  opacity="0.75"
                />
                <path
                  d="M210 160 L330 108"
                  stroke="#F47B20"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                  opacity="0.5"
                />
                <path
                  d="M210 160 L316 232"
                  stroke="#10295D"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                  opacity="0.35"
                />
                <path
                  d="M210 160 L112 240"
                  stroke="#10295D"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="6 6"
                  opacity="0.35"
                />

                {/* Titik pusat */}
                <circle cx="210" cy="160" r="19" fill="#10295D" />
                <circle cx="210" cy="160" r="7" fill="#fff" />
                <text x="210" y="196" textAnchor="middle" fontSize="12" fontWeight="700" fill="#10295D">
                  Pancor
                </text>

                {/* Wilayah sekunder */}
                {[
                  { x: 96, y: 82, label: "Rakam", primary: true },
                  { x: 336, y: 96, label: "Selong", primary: true },
                  { x: 322, y: 240, label: "Majidi", primary: true },
                  { x: 104, y: 250, label: "Sukamulia" },
                  { x: 44, y: 172, label: "Labuhan Haji" },
                  { x: 372, y: 176, label: "Masbagik" },
                ].map((area) => (
                  <g key={area.label}>
                    <circle
                      cx={area.x}
                      cy={area.y}
                      r={area.primary ? 8 : 6}
                      fill={area.primary ? "#F47B20" : "#FFFFFF"}
                      stroke={area.primary ? "#F47B20" : "#9FB0C6"}
                      strokeWidth="2"
                    />
                    <text
                      x={area.x}
                      y={area.y + (area.y > 200 ? 22 : -14)}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight={area.primary ? 700 : 500}
                      fill={area.primary ? "#14233F" : "#69778C"}
                    >
                      {area.label}
                    </text>
                  </g>
                ))}
              </svg>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.6875rem] text-muted">
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-navy" aria-hidden="true" />
                  Titik pusat layanan
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange" aria-hidden="true" />
                  Wilayah disebut pada materi promosi
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full border-2 border-[#9FB0C6] bg-white" aria-hidden="true" />
                  Jangkauan, dikonfirmasi admin
                </span>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-center gap-2 text-[0.6875rem] text-muted">
              <MapPin className="h-3.5 w-3.5 text-orange" aria-hidden="true" />
              Peta interaktif belum tersedia — ilustrasi ini hanya menunjukkan kedekatan wilayah.
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
