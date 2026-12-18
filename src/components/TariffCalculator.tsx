"use client";

import { useMemo, useState } from "react";
import {
  AlertCircle,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Loader2,
  MessageCircle,
  Route,
  ShieldAlert,
} from "lucide-react";
import {
  CONFIRM_WITH_ADMIN,
  hasConfiguredAmount,
  serviceFactors,
  type ServiceFactorId,
} from "@/config/fees";
import { formatRupiah, tariffTiers } from "@/config/tariffs";
import { siteConfig } from "@/config/site";
import { buildOrderMessage, buildWhatsAppUrl } from "@/lib/whatsapp";

type TierChoice = "1" | "2" | "3" | "unknown";

type Errors = {
  name?: string;
  pickup?: string;
  destination?: string;
  tier?: string;
};

const serviceOptions = [
  { id: "kirim", label: "Kirim barang" },
  { id: "dokumen", label: "Dokumen" },
  { id: "makanan", label: "Makanan / minuman" },
  { id: "jastip", label: "Jasa titip (beli & antar)" },
];

const conditionOptions: { id: ServiceFactorId; label: string }[] = serviceFactors.map(
  (factor) => ({ id: factor.id, label: factor.title }),
);

const ADMIN_NOTE = `Silakan hubungi admin untuk mendapatkan estimasi tarif.`;

export function TariffCalculator() {
  const [name, setName] = useState("");
  const [pickup, setPickup] = useState("");
  const [destination, setDestination] = useState("");
  const [tier, setTier] = useState<TierChoice>("2");
  const [service, setService] = useState("kirim");
  const [conditions, setConditions] = useState<ServiceFactorId[]>([]);
  const [note, setNote] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  const selectedTier = useMemo(
    () => tariffTiers.find((t) => String(t.id) === tier) ?? null,
    [tier],
  );

  const selectedServiceLabel =
    serviceOptions.find((s) => s.id === service)?.label ?? "Kirim barang";

  const unknown = tier === "unknown";

  const extraFactors = useMemo(() => {
    const list: string[] = [];
    conditions.forEach((id) => {
      const factor = serviceFactors.find((f) => f.id === id);
      if (factor) list.push(factor.title);
    });
    return list;
  }, [conditions]);

  const configuredExtras = useMemo(() => {
    return conditions
      .map((id) => serviceFactors.find((f) => f.id === id)?.cost ?? null)
      .filter((cost) => cost && hasConfiguredAmount(cost));
  }, [conditions]);

  const extrasTotal = configuredExtras.reduce((sum, cost) => sum + (cost?.amount ?? 0), 0);
  const hasUnconfiguredExtras = conditions.length > configuredExtras.length;

  const hasConfiguredExtras = configuredExtras.length > 0;

  function validate(): Errors {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Nama minimal 2 karakter.";
    if (pickup.trim().length < 3) next.pickup = "Isi lokasi penjemputan.";
    if (destination.trim().length < 3) next.destination = "Isi lokasi tujuan.";
    return next;
  }

  function toggleCondition(id: ServiceFactorId) {
    setReady(false);
    setConditions((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function onFieldChange(setter: (value: string) => void) {
    return (value: string) => {
      setter(value);
      setReady(false);
      if (touched) setErrors(validate());
    };
  }

  function handleCalculate(event: React.FormEvent) {
    event.preventDefault();
    setTouched(true);
    const next = validate();
    setErrors(next);

    if (Object.keys(next).length > 0) {
      setReady(false);
      const firstKey = ["name", "pickup", "destination"].find((key) => next[key as keyof Errors]);
      if (firstKey) {
        document.getElementById(`calc-${firstKey}`)?.focus();
      }
      return;
    }

    setLoading(true);
    /* Simulasi singkat agar ada umpan balik visual, bukan angka instan. */
    window.setTimeout(() => {
      setLoading(false);
      setReady(true);
    }, 420);
  }

  const estimateText = selectedTier
    ? `${formatRupiah(selectedTier.priceMin)} – ${formatRupiah(selectedTier.priceMax)}`
    : null;

  const finalNote =
    selectedTier && hasConfiguredExtras
      ? `${estimateText}${extrasTotal > 0 ? ` + ${formatRupiah(extrasTotal)} biaya tambahan` : ""}`
      : estimateText;

  const waMessage = buildOrderMessage({
    name: name.trim(),
    pickup: pickup.trim(),
    destination: destination.trim(),
    serviceLabel: `${selectedServiceLabel}${selectedTier ? ` · ${selectedTier.label} (${selectedTier.distance})` : " · jarak belum diketahui"}`,
    estimate: unknown ? null : finalNote,
    extraFactors,
    note: unknown
      ? `${note ? `${note} — ` : ""}Lokasi saya di luar kategori jarak. Mohon bantuan estimasi tarif.`
      : note,
  });

  return (
    <section id="kalkulator" className="py-16 md:py-20">
      <div className="container-page">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          {/* Pengantar */}
          <div className="max-w-lg">
            <span className="eyebrow">Cek estimasi tarif</span>
            <h2 className="mt-3 text-balance text-[1.75rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[2.25rem]">
              Hitung perkiraan biaya sebelum memesan
            </h2>
            <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
              Isi lokasi dan pilih kategori jarak yang paling mendekati. Kalkulator ini memakai
              tiga kategori tarif resmi kami — bukan hasil perhitungan peta otomatis.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-start gap-3 rounded-2xl border border-line bg-surface-2 p-4">
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-navy/70" aria-hidden="true" />
                <p className="text-[0.8125rem] leading-relaxed text-muted">
                  Belum ada integrasi peta atau routing, jadi jarak dipilih manual. Hasil
                  kalkulasi adalah <strong className="font-semibold text-ink">estimasi</strong>,
                  bukan harga final.
                </p>
              </div>
              <div className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4">
                <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-orange" aria-hidden="true" />
                <p className="text-[0.8125rem] leading-relaxed text-muted">
                  Tarif akhir selalu dikonfirmasi admin lewat WhatsApp{" "}
                  <span className="font-semibold text-ink">{siteConfig.whatsapp.displayNumber}</span>{" "}
                  sebelum pengiriman.
                </p>
              </div>
            </div>
          </div>

          {/* Form kalkulator */}
          <div className="rounded-[1.5rem] border border-line bg-white p-5 shadow-[var(--shadow-soft)] sm:p-7">
            <form onSubmit={handleCalculate} noValidate>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="calc-name" className="field-label">
                    Nama pelanggan
                  </label>
                  <input
                    id="calc-name"
                    className={`field ${errors.name ? "field-error" : ""}`}
                    value={name}
                    onChange={(e) => onFieldChange(setName)(e.target.value)}
                    placeholder="Nama Anda"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "err-name" : undefined}
                  />
                  {errors.name && (
                    <p id="err-name" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="calc-pickup" className="field-label">
                    Lokasi penjemputan
                  </label>
                  <input
                    id="calc-pickup"
                    className={`field ${errors.pickup ? "field-error" : ""}`}
                    value={pickup}
                    onChange={(e) => onFieldChange(setPickup)(e.target.value)}
                    placeholder="Contoh: Pancor, dekat masjid"
                    aria-invalid={Boolean(errors.pickup)}
                    aria-describedby={errors.pickup ? "err-pickup" : undefined}
                  />
                  {errors.pickup && (
                    <p id="err-pickup" className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600">
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.pickup}
                    </p>
                  )}
                </div>

                <div>
                  <label htmlFor="calc-destination" className="field-label">
                    Lokasi tujuan
                  </label>
                  <input
                    id="calc-destination"
                    className={`field ${errors.destination ? "field-error" : ""}`}
                    value={destination}
                    onChange={(e) => onFieldChange(setDestination)(e.target.value)}
                    placeholder="Contoh: Pusat Kota Selong"
                    aria-invalid={Boolean(errors.destination)}
                    aria-describedby={errors.destination ? "err-destination" : undefined}
                  />
                  {errors.destination && (
                    <p
                      id="err-destination"
                      className="mt-1.5 flex items-center gap-1.5 text-xs text-red-600"
                    >
                      <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      {errors.destination}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="calc-tier" className="field-label">
                    Estimasi jarak / kategori
                  </label>
                  <select
                    id="calc-tier"
                    className="field"
                    value={tier}
                    onChange={(e) => {
                      setTier(e.target.value as TierChoice);
                      setReady(false);
                    }}
                  >
                    {tariffTiers.map((t) => (
                      <option key={t.id} value={String(t.id)}>
                        {t.distance} — {t.label} ({formatRupiah(t.priceMin)}–
                        {formatRupiah(t.priceMax)})
                      </option>
                    ))}
                    <option value="unknown">Tidak tahu / di luar kategori</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="calc-service" className="field-label">
                    Jenis layanan
                  </label>
                  <select
                    id="calc-service"
                    className="field"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      setReady(false);
                    }}
                  >
                    {serviceOptions.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="calc-note" className="field-label">
                    Catatan <span className="font-normal text-muted">(opsional)</span>
                  </label>
                  <input
                    id="calc-note"
                    className="field"
                    value={note}
                    onChange={(e) => {
                      setNote(e.target.value);
                      setReady(false);
                    }}
                    placeholder="Misal: titip beli 2 nasi"
                  />
                </div>
              </div>

              {/* Kondisi pengiriman */}
              <fieldset className="mt-5">
                <legend className="field-label">Kondisi pengiriman</legend>
                <div className="flex flex-wrap gap-2">
                  {conditionOptions.map((option) => {
                    const active = conditions.includes(option.id);
                    return (
                      <label
                        key={option.id}
                        className={`cursor-pointer select-none rounded-full border px-3.5 py-2 text-[0.8125rem] font-medium transition-colors ${
                          active
                            ? "border-orange bg-orange-soft text-orange"
                            : "border-line bg-white text-ink/80 hover:border-navy/30"
                        }`}
                      >
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={active}
                          onChange={() => toggleCondition(option.id)}
                        />
                        {option.label}
                      </label>
                    );
                  })}
                </div>
              </fieldset>

              <button type="submit" className="btn btn-navy mt-6 w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Menghitung…
                  </>
                ) : (
                  <>
                    <Calculator className="h-4 w-4" aria-hidden="true" />
                    Hitung estimasi
                  </>
                )}
              </button>
            </form>

            {/* Hasil */}
            <div aria-live="polite" className="mt-5">
              {!ready && (
                <p className="rounded-2xl border border-dashed border-line bg-surface-2 px-4 py-3 text-center text-[0.8125rem] text-muted">
                  Hasil estimasi akan muncul di sini setelah form lengkap.
                </p>
              )}

              {ready && selectedTier && (
                <div className="rounded-2xl border border-line bg-surface-2 p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-navy">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    Estimasi untuk {selectedTier.label}
                  </div>

                  <dl className="mt-4 space-y-3 text-sm">
                    <div className="flex items-start justify-between gap-4">
                      <dt className="flex items-center gap-2 text-muted">
                        <Route className="h-4 w-4" aria-hidden="true" /> Kategori jarak
                      </dt>
                      <dd className="text-right font-semibold text-ink">
                        {selectedTier.distance}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4">
                      <dt className="flex items-center gap-2 text-muted">
                        <Clock className="h-4 w-4" aria-hidden="true" /> Estimasi waktu
                      </dt>
                      <dd className="text-right font-semibold text-ink">
                        {selectedTier.timeEstimate}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 border-t border-line pt-3">
                      <dt className="text-muted">Tarif dasar</dt>
                      <dd className="text-right text-lg font-extrabold text-orange">
                        {estimateText}
                      </dd>
                    </div>
                    {extrasTotal > 0 && (
                      <div className="flex items-start justify-between gap-4">
                        <dt className="text-muted">Biaya tambahan</dt>
                        <dd className="text-right font-semibold text-ink">
                          {formatRupiah(extrasTotal)}
                        </dd>
                      </div>
                    )}
                    {extrasTotal > 0 && (
                      <div className="flex items-start justify-between gap-4 border-t border-line pt-3">
                        <dt className="font-semibold text-ink">Total estimasi</dt>
                        <dd className="text-right text-lg font-extrabold text-navy">
                          {formatRupiah(selectedTier.priceMin + extrasTotal)} –{" "}
                          {formatRupiah(selectedTier.priceMax + extrasTotal)}
                        </dd>
                      </div>
                    )}
                  </dl>

                  {hasUnconfiguredExtras && (
                    <p className="mt-4 flex items-start gap-2 rounded-xl bg-white px-3.5 py-3 text-xs leading-relaxed text-muted">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                      <span>
                        {CONFIRM_WITH_ADMIN} untuk:{" "}
                        <strong className="font-semibold text-ink">
                          {conditions
                            .filter((id) =>
                              serviceFactors.find((f) => f.id === id && !hasConfiguredAmount(f.cost)),
                            )
                            .map((id) => serviceFactors.find((f) => f.id === id)?.title)
                            .join(", ")}
                        </strong>
                        .
                      </span>
                    </p>
                  )}

                  <p className="mt-3 text-[0.6875rem] leading-relaxed text-muted">
                    Hasil ini bukan harga final. Tarif akhir menyesuaikan jarak aktual, waktu, dan
                    kondisi pengiriman.
                  </p>
                </div>
              )}

              {ready && unknown && (
                <div className="rounded-2xl border border-orange/40 bg-orange-soft p-5">
                  <p className="flex items-center gap-2 text-sm font-bold text-ink">
                    <AlertCircle className="h-4 w-4 text-orange" aria-hidden="true" />
                    {ADMIN_NOTE}
                  </p>
                  <p className="mt-2 text-[0.8125rem] leading-relaxed text-muted">
                    Lokasi Anda berada di luar kategori jarak yang kami cantumkan, sehingga
                    kalkulator tidak menghitung angka agar tidak menyesatkan.
                  </p>
                </div>
              )}
            </div>

            {/* Kirim ke WhatsApp */}
            {ready && (
              <a
                href={buildWhatsAppUrl(waMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary mt-4 w-full"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Konfirmasi via WhatsApp
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            )}

            {touched && Object.keys(errors).length > 0 && (
              <p className="mt-3 text-center text-xs text-red-600">
                Lengkapi data bertanda di atas untuk melihat estimasi.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
