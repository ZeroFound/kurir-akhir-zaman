import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/config/site";
import { buildWhatsAppUrl, genericWhatsAppMessage } from "@/lib/whatsapp";

/** Logo brand: monogram kotak paket bergaya panah kecepatan. */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`relative grid shrink-0 place-items-center rounded-xl bg-navy ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 32" className="h-[62%] w-[62%]" fill="none">
        <path
          d="M16 4.5 27 11v10L16 27.5 5 21V11z"
          stroke="#fff"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path d="M16 4.5 27 11l-11 6.5L5 11z" stroke="#fff" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M16 17.5v10" stroke="#fff" strokeWidth="1.9" />
        <path d="M19.5 14.2h4.6v4.6" stroke="#F47B20" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function BrandLockup({ compact = false }: { compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <BrandMark className="h-10 w-10" />
      <span className="leading-tight">
        <span className="block text-[0.95rem] font-extrabold tracking-tight text-navy sm:text-base">
          KURIR AKHIR ZAMAN
        </span>
        {!compact && (
          <span className="hidden text-[0.6875rem] font-medium tracking-wide text-muted sm:block">
            {siteConfig.brand.tagline}
          </span>
        )}
      </span>
    </span>
  );
}

/** Tombol WhatsApp reusable. */
export function WhatsAppButton({
  children,
  message = genericWhatsAppMessage,
  className = "btn btn-primary",
  showIcon = true,
  onClick,
}: {
  children: React.ReactNode;
  message?: string;
  className?: string;
  showIcon?: boolean;
  onClick?: () => void;
}) {
  return (
    <a
      href={buildWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={onClick}
    >
      {showIcon && <MessageCircle className="h-[1.1em] w-[1.1em]" aria-hidden="true" />}
      <span>{children}</span>
    </a>
  );
}
