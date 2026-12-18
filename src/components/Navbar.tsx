"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/ui/Brand";
import { WhatsAppButton } from "@/components/ui/Brand";

const navLinks = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tarif", label: "Cek Tarif" },
  { href: "#layanan", label: "Layanan" },
  { href: "#area", label: "Area Pengiriman" },
  { href: "#faq", label: "FAQ" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Kunci scroll saat menu mobile terbuka. */
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  /* Tutup menu dengan tombol Escape. */
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${
        scrolled || open
          ? "border-line bg-white/95 backdrop-blur-md shadow-[0_1px_20px_-12px_rgba(16,41,93,0.5)]"
          : "border-transparent bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <a
          href="#beranda"
          className="flex items-center gap-2.5 rounded-lg"
          aria-label="Kurir Akhir Zaman — kembali ke beranda"
          onClick={() => setOpen(false)}
        >
          <BrandMark className="h-10 w-10" />
          <span className="leading-tight">
            <span className="block text-[0.9rem] font-extrabold tracking-tight text-navy sm:text-base">
              KURIR AKHIR ZAMAN
            </span>
            <span className="hidden text-[0.7rem] font-medium tracking-wide text-muted sm:block">
              Antar Cepat. Tarif Bersahabat.
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-ink/80 transition-colors hover:bg-surface-2 hover:text-navy"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <WhatsAppButton className="btn btn-primary hidden sm:inline-flex">
            Pesan Sekarang
          </WhatsAppButton>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white text-navy transition-colors hover:bg-surface-2 lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menu mobile */}
      <div
        id="menu-mobile"
        hidden={!open}
        className="border-t border-line bg-white lg:hidden"
      >
        <nav className="container-page flex flex-col gap-1 py-4" aria-label="Navigasi mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-xl px-4 py-3 text-[0.95rem] font-medium text-ink transition-colors hover:bg-surface-2"
            >
              {link.label}
            </a>
          ))}
          <WhatsAppButton
            className="btn btn-primary mt-2 w-full"
            onClick={() => setOpen(false)}
          >
            Pesan Sekarang
          </WhatsAppButton>
        </nav>
      </div>
    </header>
  );
}
