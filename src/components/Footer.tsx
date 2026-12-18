import { BrandMark } from "@/components/ui/Brand";
import { siteConfig, operationalNotes } from "@/config/site";
import { serviceAreas } from "@/config/areas";

const navLinks = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tarif", label: "Cek Tarif" },
  { href: "#layanan", label: "Layanan" },
  { href: "#area", label: "Area Pengiriman" },
  { href: "#faq", label: "FAQ" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface-2">
      <div className="container-page py-12 md:py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <BrandMark className="h-10 w-10" />
              <span className="leading-tight">
                <span className="block text-[0.95rem] font-extrabold tracking-tight text-navy">
                  KURIR AKHIR ZAMAN
                </span>
                <span className="block text-[0.7rem] font-medium text-muted">
                  {siteConfig.brand.tagline}
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-[0.8125rem] leading-relaxed text-muted">
              {siteConfig.brand.description} Melayani pengantaran barang, dokumen, makanan, dan
              jasa titip dengan tarif yang disampaikan sejak awal.
            </p>

            <div className="mt-5 space-y-1.5 text-[0.8125rem]">
              <p className="text-muted">
                WhatsApp:{" "}
                <a
                  href={`https://wa.me/${siteConfig.whatsapp.number}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-navy underline-offset-2 hover:underline"
                >
                  {siteConfig.whatsapp.displayNumber}
                </a>
              </p>
              <p className="text-muted">
                Wilayah: {siteConfig.region.district}, {siteConfig.region.province}
              </p>
              <p className="text-muted">
                Jam operasional:{" "}
                <span className="font-medium text-ink/70">
                  {operationalNotes.operatingHours ?? "dikonfirmasi admin"}
                </span>
              </p>
            </div>
          </div>

          {/* Navigasi */}
          <nav aria-label="Navigasi footer">
            <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-navy">
              Navigasi
            </p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[0.8125rem] text-muted transition-colors hover:text-navy"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Wilayah */}
          <div>
            <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-navy">
              Wilayah operasional
            </p>
            <ul className="mt-4 space-y-2.5">
              {serviceAreas.map((area) => (
                <li key={area.name} className="text-[0.8125rem] text-muted">
                  {area.name}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-[0.6875rem] leading-relaxed text-muted">
              Ketersediaan tiap wilayah dikonfirmasi admin sebelum pemesanan.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-[0.75rem] text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.brand.nameUpper}. Seluruh hak cipta dilindungi.
          </p>
          <p>Tarif yang tercantum merupakan kisaran estimasi, bukan harga final.</p>
        </div>
      </div>
    </footer>
  );
}
