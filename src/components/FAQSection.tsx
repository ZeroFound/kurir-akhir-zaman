"use client";

import { useState } from "react";
import { ChevronDown, MessageCircleQuestion } from "lucide-react";
import { faqItems } from "@/config/faq";
import { WhatsAppButton } from "@/components/ui/Brand";
import { Reveal } from "@/components/ui/Reveal";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(faqItems[0]?.id ?? null);

  return (
    <section id="faq" className="py-16 md:py-20">
      <div className="container-page grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <Reveal className="lg:sticky lg:top-24 lg:self-start">
          <span className="eyebrow">FAQ</span>
          <h2 className="mt-3 text-balance text-[1.75rem] font-extrabold leading-tight tracking-tight text-navy sm:text-[2.25rem]">
            Pertanyaan yang sering diajukan
          </h2>
          <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">
            Belum terjawab? Tanyakan langsung ke admin — dijawab manusia, bukan robot.
          </p>

          <div className="mt-6 rounded-2xl border border-line bg-surface-2 p-5">
            <MessageCircleQuestion className="h-6 w-6 text-orange" aria-hidden="true" />
            <p className="mt-3 text-sm font-semibold text-navy">Ada kebutuhan khusus?</p>
            <p className="mt-1 text-[0.8125rem] leading-relaxed text-muted">
              Sampaikan lokasi dan barangnya, kami bantu tentukan tarif yang wajar.
            </p>
            <WhatsAppButton className="btn btn-primary mt-4 w-full">Tanya admin</WhatsAppButton>
          </div>
        </Reveal>

        <Reveal>
          <div className="divide-y divide-line overflow-hidden rounded-[var(--radius-card)] border border-line bg-white shadow-[var(--shadow-soft)]">
            {faqItems.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-2/70 sm:px-6 sm:py-5"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${item.id}`}
                      id={`faq-button-${item.id}`}
                      onClick={() => setOpenId(isOpen ? null : item.id)}
                    >
                      <span className="flex-1 text-[0.9375rem] font-semibold leading-snug text-navy">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`mt-0.5 h-5 w-5 shrink-0 text-muted transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-orange" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${item.id}`}
                    role="region"
                    aria-labelledby={`faq-button-${item.id}`}
                    hidden={!isOpen}
                    className="px-5 pb-5 sm:px-6"
                  >
                    <p className="text-[0.875rem] leading-relaxed text-muted">{item.answer}</p>
                    {item.needsConfirmation && (
                      <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-orange-soft px-3 py-1 text-[0.6875rem] font-semibold text-orange">
                        Perlu konfirmasi admin
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
