import { Phone } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/Brand";
import { siteConfig } from "@/config/site";

export function ContactCTA() {
  return (
    <section id="kontak" className="pb-16 md:pb-20">
      <div className="container-page">
        <Reveal className="relative overflow-hidden rounded-[1.5rem] bg-navy px-6 py-12 text-center md:px-12 md:py-16">
          {/* Ornamen */}
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(28rem 18rem at 100% 0%, rgba(244,123,32,0.30), transparent 60%), radial-gradient(24rem 16rem at 0% 100%, rgba(255,255,255,0.10), transparent 60%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-balance text-[1.75rem] font-extrabold leading-tight tracking-tight text-white sm:text-[2.5rem]">
              Perlu Kurir? Kami Siap Membantu!
            </h2>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/75">
              Kirim rincian penjemputan dan tujuan, admin akan mengonfirmasi tarif akhir serta
              ketersediaan kurir.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <WhatsAppButton className="btn btn-primary w-full sm:w-auto">
                Hubungi Kurir Sekarang
              </WhatsAppButton>
              <a
                href={`tel:+${siteConfig.whatsapp.number}`}
                className="btn w-full border border-white/25 text-white transition-colors hover:bg-white/10 sm:w-auto"
              >
                <Phone className="h-[1.1em] w-[1.1em]" aria-hidden="true" />
                {siteConfig.whatsapp.displayNumber}
              </a>
            </div>

            <p className="mt-5 text-[0.75rem] text-white/55">
              Nomor WhatsApp resmi. Jam operasional sedang dikonfirmasi admin.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
