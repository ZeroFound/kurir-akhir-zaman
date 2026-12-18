"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { buildWhatsAppUrl, genericWhatsAppMessage } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);

  /* Muncul setelah pengunjung menggulir sedikit, agar tidak menutupi hero. */
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-4 right-4 z-40 transition-all duration-300 sm:bottom-6 sm:right-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      {tooltipOpen && (
        <div
          className="absolute bottom-full right-0 mb-3 w-60 rounded-2xl border border-line bg-white p-4 shadow-[var(--shadow-lift)]"
          role="dialog"
          aria-label="Info hubungi kurir"
        >
          <button
            type="button"
            className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2"
            onClick={() => setTooltipOpen(false)}
            aria-label="Tutup info"
          >
            <X className="h-3.5 w-3.5" />
          </button>
          <p className="pr-6 text-[0.8125rem] font-semibold text-navy">
            Butuh kurir sekarang?
          </p>
          <p className="mt-1 text-[0.75rem] leading-relaxed text-muted">
            Chat kami dan sebutkan lokasi jemput serta tujuannya.
          </p>
          <a
            href={buildWhatsAppUrl(genericWhatsAppMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mt-3 w-full !py-2.5 !text-[0.8125rem]"
          >
            Mulai chat
          </a>
        </div>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-line bg-white text-navy shadow-[var(--shadow-soft)] transition-colors hover:bg-surface-2"
          onClick={() => setTooltipOpen((v) => !v)}
          aria-expanded={tooltipOpen}
          aria-label="Info pemesanan cepat"
          tabIndex={visible ? 0 : -1}
        >
          <MessageCircle className="h-5 w-5" />
        </button>

        <a
          href={buildWhatsAppUrl(genericWhatsAppMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary !px-5 shadow-[var(--shadow-lift)]"
          aria-label="Hubungi kurir lewat WhatsApp"
          tabIndex={visible ? 0 : -1}
        >
          <WhatsAppGlyph />
          <span className="hidden text-[0.875rem] sm:inline">Chat Kurir</span>
        </a>
      </div>
    </div>
  );
}

function WhatsAppGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="h-[1.15em] w-[1.15em]" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.13c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.23 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.7-.8-.23-.09-.39-.13-.56.12-.16.25-.64.8-.79.96-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.16-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.23.9 2.42 1.02 2.59.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.22-.17-.47-.29z" />
    </svg>
  );
}
