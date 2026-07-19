import puppeteer from "puppeteer-core";
import { mkdirSync } from "fs";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const URL = process.env.URL || "http://localhost:3002";
const OUT = process.env.OUT || "/tmp/cl-shots";
mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const STEPS = [
  { name: "hero", y: 0, wait: 2200 },
  { name: "fightcard-a", sel: "#fightcard" },
  { name: "fightcard-b", sel: "#fightcard", frac: 0.5 },
  { name: "rounds", sel: "#rounds" },
  { name: "rounds-b", sel: "#rounds", frac: 0.7 },
  { name: "judges", sel: "#judges" },
  { name: "backers", sel: "#backers" },
  { name: "contact", sel: "#contact" },
];

async function jump(page, step) {
  await page.evaluate(({ sel, y, frac }) => {
    const L = window.lenis;
    let target = y || 0;
    if (sel) {
      const el = document.querySelector(sel);
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (frac != null) {
          const travel = el.offsetHeight - window.innerHeight;
          target = top + Math.max(0, travel) * frac;
        } else {
          target = top - 8;
        }
      }
    }
    if (L && L.scrollTo) L.scrollTo(target, { immediate: true });
    else window.scrollTo(0, target);
  }, step);
}

async function shootViewport(label, width, height) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor: 1 });
  await page.goto(URL, { waitUntil: "networkidle2", timeout: 60000 });
  try {
    await page.evaluateHandle("document.fonts.ready");
  } catch {}
  await sleep(1200);

  // pre-sweep to trigger reveals + lazy images
  const h = await page.evaluate(() => document.body.scrollHeight);
  for (let yy = 0; yy < h; yy += height * 0.6) {
    await page.evaluate((t) => {
      if (window.lenis) window.lenis.scrollTo(t, { immediate: true });
      else window.scrollTo(0, t);
    }, yy);
    await sleep(130);
  }
  await sleep(400);

  for (const step of STEPS) {
    await jump(page, step);
    await sleep(step.wait || 1100);
    await page.screenshot({ path: `${OUT}/${label}-${step.name}.png` });
    process.stdout.write(`  ok ${label}-${step.name}\n`);
  }
  await page.close();
}

const browser = await puppeteer.launch({
  executablePath: CHROME,
  headless: "new",
  args: ["--no-sandbox", "--hide-scrollbars"],
});

console.log("Desktop 1440x900...");
await shootViewport("desktop", 1440, 900);
console.log("Mobile 390x844...");
await shootViewport("mobile", 390, 844);

await browser.close();
console.log("Done ->", OUT);
