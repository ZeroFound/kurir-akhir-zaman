const { chromium } = require("playwright");

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3211", { waitUntil: "networkidle" });

  const tiny = await page.evaluate(() => {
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
          text: node.textContent.trim().slice(0, 60),
          tag: el.tagName,
          cls: (el.className || "").toString().slice(0, 80),
        });
      }
    }
    return found;
  });

  console.log(JSON.stringify(tiny, null, 2));
  await browser.close();
})();
