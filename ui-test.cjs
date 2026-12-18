const { chromium } = require("playwright");

const BASE = process.env.BASE_URL || "http://localhost:3211";
const results = [];
const log = (ok, msg) => {
  results.push({ ok, msg });
  console.log(`${ok ? "OK   " : "GAGAL"}  ${msg}`);
};

(async () => {
  const browser = await chromium.launch();
  const errors = [];

  /* ── DESKTOP ─────────────────────────────────────────── */
  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await desktop.newPage();

  page.on("console", (m) => {
    if (m.type() === "error") errors.push(`console: ${m.text()}`);
  });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  page.on("requestfailed", (r) => {
    errors.push(`requestfailed: ${r.url()} ${r.failure()?.errorText}`);
  });

  await page.goto(BASE, { waitUntil: "networkidle" });

  /* Overflow horizontal */
  const overflowDesktop = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  log(overflowDesktop <= 0, `desktop: tanpa horizontal overflow (${overflowDesktop}px)`);

  /* Gambar/aset rusak */
  const broken = await page.evaluate(() =>
    Array.from(document.images)
      .filter((img) => !img.complete || img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.src),
  );
  log(broken.length === 0, `desktop: tidak ada gambar rusak (${broken.length})`);

  /* Navbar sticky */
  await page.mouse.wheel(0, 1200);
  await page.waitForTimeout(600);
  const headerBox = await page.locator("header").first().boundingBox();
  log(headerBox !== null && headerBox.y <= 1, `navbar sticky saat scroll (y=${headerBox?.y})`);

  /* Tombol WhatsApp mengambang muncul */
  const floatVisible = await page
    .locator('a[aria-label="Hubungi kurir lewat WhatsApp"]')
    .evaluate((el) => getComputedStyle(el.parentElement.parentElement).opacity !== "0");
  log(floatVisible, "tombol WhatsApp mengambang tampil setelah scroll");

  /* Navigasi anchor */
  await page.click('nav[aria-label="Navigasi utama"] >> text=FAQ');
  await page.waitForTimeout(900);
  const faqInView = await page.evaluate(() => {
    const el = document.getElementById("faq");
    const r = el.getBoundingClientRect();
    return r.top >= -5 && r.top < 200;
  });
  log(faqInView, "klik menu FAQ menggulir ke section (offset navbar terjaga)");

  /* Accordion FAQ */
  const secondBtn = page.locator("#faq-button-cara-tarif");
  await secondBtn.click();
  await page.waitForTimeout(250);
  const expanded = await secondBtn.getAttribute("aria-expanded");
  log(expanded === "true", "accordion FAQ membuka jawaban");

  /* Validasi form: submit kosong */
  await page.click('button[type="submit"]:has-text("Hitung estimasi")');
  await page.waitForTimeout(200);
  const errCount = await page.locator('[id^="err-"]').count();
  log(errCount === 3, `validasi menampilkan ${errCount} pesan error saat form kosong`);

  /* Isi form lengkap */
  await page.fill("#calc-name", "Ahmad");
  await page.fill("#calc-pickup", "Pancor, dekat masjid");
  await page.fill("#calc-destination", "Pusat Kota Selong");
  await page.selectOption("#calc-tier", "2");
  await page.locator('label:has-text("Barang Berat")').click();

  await page.click('button[type="submit"]:has-text("Hitung estimasi")');
  await page.waitForTimeout(900);

  const estimateVisible = await page.locator('text=Estimasi untuk Pancor ke Kota').count();
  log(estimateVisible > 0, "kalkulator menampilkan hasil estimasi");

  const bodyText = await page.locator("#kalkulator").innerText();
  const hasRange = bodyText.includes("10–15 menit") && bodyText.includes("3–6 KM");
  log(hasRange, "hasil memuat estimasi waktu dan kategori jarak yang benar");

  const hasAdminNote = bodyText.includes("Konfirmasi tarif kepada admin");
  log(hasAdminNote, "faktor tanpa nominal menampilkan 'Konfirmasi tarif kepada admin'");

  /* Tautan WhatsApp berisi format pesan yang diminta */
  const waHref = await page
    .locator('a:has-text("Konfirmasi via WhatsApp")')
    .getAttribute("href");
  const decoded = decodeURIComponent(waHref || "");
  const required = ["Nama: Ahmad", "Lokasi penjemputan: Pancor", "Lokasi tujuan: Pusat Kota Selong", "Jenis layanan", "Estimasi tarif"];
  const missing = required.filter((k) => !decoded.includes(k));
  log(missing.length === 0, `pesan WhatsApp memuat data wajib${missing.length ? ` (kurang: ${missing})` : ""}`);
  log((waHref || "").startsWith("https://wa.me/6285738355448?text="), "nomor WhatsApp sesuai konfigurasi");

  /* Kategori "luar kategori" */
  await page.selectOption("#calc-tier", "unknown");
  await page.waitForTimeout(150);
  await page.click('button[type="submit"]:has-text("Hitung estimasi")');
  await page.waitForTimeout(700);
  const unknownMsg = await page.locator('text=Silakan hubungi admin untuk mendapatkan estimasi tarif').count();
  log(unknownMsg > 0, "kategori tidak diketahui menampilkan pesan hubungi admin");

  await page.screenshot({ path: "preview-desktop.png", fullPage: true });

  /* Semua section harus terlihat tanpa bergantung pada animasi/JS. */
  const invisibleSections = await page.evaluate(() => {
    return Array.from(document.querySelectorAll("main section")).filter((el) => {
      const style = getComputedStyle(el);
      return Number(style.opacity) < 0.99 || style.visibility === "hidden";
    }).length;
  });
  log(invisibleSections === 0, `semua section terlihat tanpa scroll (${invisibleSections} tersembunyi)`);

  /* Screenshot terarah: memastikan form tidak tertutup navbar sticky. */
  await page.locator("#kalkulator").scrollIntoViewIfNeeded();
  await page.waitForTimeout(400);
  await page.locator("#kalkulator").screenshot({ path: "preview-kalkulator.png" });
  await page.locator("#beranda").screenshot({ path: "preview-hero.png" });
  await desktop.close();

  /* ── MOBILE ──────────────────────────────────────────── */
  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
    deviceScaleFactor: 2,
  });
  const mpage = await mobile.newPage();
  mpage.on("console", (m) => {
    if (m.type() === "error") errors.push(`mobile console: ${m.text()}`);
  });
  mpage.on("pageerror", (e) => errors.push(`mobile pageerror: ${e.message}`));

  await mpage.goto(BASE, { waitUntil: "networkidle" });

  const overflowMobile = await mpage.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  log(overflowMobile <= 0, `mobile 390px: tanpa horizontal overflow (${overflowMobile}px)`);

  /* Teks terlalu kecil */
  const tinyText = await mpage.evaluate(() => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let count = 0;
    let node;
    while ((node = walker.nextNode())) {
      if (!node.textContent.trim()) continue;
      const el = node.parentElement;
      if (!el || el.closest("svg")) continue;
      const size = parseFloat(getComputedStyle(el).fontSize);
      if (size < 11) count++;
    }
    return count;
  });
  log(tinyText === 0, `mobile: tidak ada teks di bawah 11px (${tinyText})`);

  if (tinyText > 0) {
    const detail = await mpage.evaluate(() => {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      const found = [];
      let node;
      while ((node = walker.nextNode())) {
        if (!node.textContent.trim()) continue;
        const el = node.parentElement;
        if (!el || el.closest("svg")) continue;
        const size = parseFloat(getComputedStyle(el).fontSize);
        if (size < 11) {
          found.push({
            size,
            text: node.textContent.trim().slice(0, 50),
            cls: (el.className || "").toString().slice(0, 70),
          });
        }
      }
      return found;
    });
    detail.forEach((d) => console.log("      →", JSON.stringify(d)));
  }

  /* Tabel tarif disembunyikan, kartu tarif tampil */
  const tableVisible = await mpage.locator("table").isVisible();
  log(!tableVisible, "mobile: tabel tarif disembunyikan (diganti kartu)");

  /* Hamburger menu */
  const burger = mpage.locator('button[aria-controls="menu-mobile"]');
  await burger.click();
  await mpage.waitForTimeout(300);
  const menuOpen = await mpage.locator("#menu-mobile").isVisible();
  const ariaExpanded = await burger.getAttribute("aria-expanded");
  log(menuOpen && ariaExpanded === "true", "mobile: hamburger membuka menu");

  await mpage.screenshot({ path: "preview-mobile-menu.png" });

  await mpage.locator('#menu-mobile a[href="#area"]').click();
  await mpage.waitForTimeout(900);
  const menuClosed = !(await mpage.locator("#menu-mobile").isVisible());
  log(menuClosed, "mobile: menu tertutup setelah memilih tautan");

  /* Tombol min 44px */
  const smallTargets = await mpage.evaluate(() => {
    const els = Array.from(document.querySelectorAll("a.btn, button")).filter(
      (el) => el.offsetParent !== null,
    );
    return els.filter((el) => {
      const r = el.getBoundingClientRect();
      return r.height > 0 && r.height < 40;
    }).length;
  });
  log(smallTargets === 0, `mobile: tombol tinggi >= 40px (${smallTargets} terlalu kecil)`);

  await mpage.screenshot({ path: "preview-mobile.png", fullPage: true });
  await mobile.close();

  /* ── TABLET ──────────────────────────────────────────── */
  const tablet = await browser.newContext({ viewport: { width: 820, height: 1080 } });
  const tpage = await tablet.newPage();
  await tpage.goto(BASE, { waitUntil: "networkidle" });
  const overflowTablet = await tpage.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
  log(overflowTablet <= 0, `tablet 820px: tanpa horizontal overflow (${overflowTablet}px)`);
  await tpage.screenshot({ path: "preview-tablet.png", fullPage: true });
  await tablet.close();

  /* ── ERROR CONSOLE ───────────────────────────────────── */
  log(errors.length === 0, `error console/network: ${errors.length}`);
  errors.forEach((e) => console.log("      →", e));

  await browser.close();

  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} pemeriksaan lolos`);
  process.exit(failed.length === 0 ? 0 : 1);
})();
