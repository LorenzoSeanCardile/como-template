#!/usr/bin/env node
// check-ai-tells.mjs: scans a built site folder for things that make a site look AI-made.
// No dependencies. Usage:
//   node check-ai-tells.mjs [folder] [--lang it|en] [--json]
// folder defaults to "dist". --lang is the main language (default "it"; pages under /en/ are expected in English).
// Exit code 1 if any HARD FAIL is found, 0 otherwise.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name, fallback) => {
  const i = args.indexOf(name);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const positional = args.filter((a, i) => !a.startsWith("--") && !(i > 0 && args[i - 1] === "--lang"));
const root = path.resolve(positional[0] || "dist");
const mainLang = opt("--lang", "it");
const asJson = flag("--json");

const here = path.dirname(fileURLToPath(import.meta.url));
const listPath = [path.join(here, "banned-phrases.json"), path.join(process.cwd(), "scripts", "banned-phrases.json")]
  .find((p) => fs.existsSync(p));
if (!listPath) {
  console.error("banned-phrases.json not found next to the script.");
  process.exit(2);
}
const lists = JSON.parse(fs.readFileSync(listPath, "utf8"));

if (!fs.existsSync(root)) {
  console.error(`Folder not found: ${root}\nRun the build first (npm run build), then try again.`);
  process.exit(2);
}

// ---------- helpers ----------
function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (e.name === "node_modules" || e.name.startsWith(".")) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const decode = (s) =>
  s
    .replace(/&mdash;|&#8212;|&#x2014;/gi, "—")
    .replace(/&ndash;|&#8211;|&#x2013;/gi, "–")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;|&rsquo;|&#8217;/gi, "'")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/&euro;/gi, "€");

const stripTags = (html) =>
  decode(
    html
      .replace(/<!--[\s\S]*?-->/g, " ")
      .replace(/<(script|style|svg|noscript|template)\b[\s\S]*?<\/\1>/gi, " ")
      .replace(/<[^>]+>/g, " ")
  ).replace(/\s+/g, " ").trim();

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const phraseRe = (p) => {
  const start = /^\w/.test(p) ? "(?<![\\p{L}\\p{N}])" : "";
  const end = /\w$/.test(p) ? "(?![\\p{L}\\p{N}])" : "";
  return new RegExp(start + escapeRe(p) + end, "iu");
};
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  return m ? decode(m[2] ?? m[3] ?? m[4] ?? "") : null;
};
const snippet = (text, idx, len = 60) =>
  text.slice(Math.max(0, idx - 30), idx + len).replace(/\s+/g, " ").trim();

// ---------- findings ----------
const LEVELS = {
  H: "HARD FAIL (fix before launch)",
  C: "COPY RULE (rewrite)",
  D: "DESIGN FLAG (justify or change)",
  R: "CONFIRM (check it is real)",
};
const findings = [];
const add = (level, page, rule, detail) => findings.push({ level, page, rule, detail });

// ---------- scan ----------
const files = walk(root);
const htmlFiles = files.filter((f) => f.endsWith(".html"));
if (htmlFiles.length === 0) {
  console.error(`No .html files in ${root}. Is this the build output folder?`);
  process.exit(2);
}

const allDates = [];
let pivaFoundAnywhere = false;

for (const file of htmlFiles) {
  const rel = path.relative(root, file).split(path.sep).join("/");
  const html = fs.readFileSync(file, "utf8");
  const lower = html.toLowerCase();
  const text = stripTags(html);
  const textLower = text.toLowerCase();
  const expectedLang = /^(it|en|de)\//.exec(rel)?.[1] ?? mainLang;
  const is404 = /(^|\/)404(\.html|\/index\.html)$/.test(rel);

  // lang attribute
  const htmlTag = html.match(/<html\b[^>]*>/i)?.[0] || "";
  const lang = (attr(htmlTag, "lang") || "").toLowerCase();
  if (!lang) add("H", rel, "Missing lang attribute", `<html> has no lang; expected lang="${expectedLang}"`);
  else if (!lang.startsWith(expectedLang)) add("H", rel, "Wrong lang attribute", `lang="${lang}", expected "${expectedLang}"`);

  // title + meta description
  const title = stripTags(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "");
  if (!title) add("H", rel, "Missing <title>", "");
  else if (/vite \+ react|^astro$|lovable|untitled|^home$|^document$|my (app|site|website)|basics/i.test(title))
    add("H", rel, "Default <title>", title);
  const metaDesc = (html.match(/<meta[^>]+name=["']description["'][^>]*>/i) || [])[0];
  const desc = metaDesc ? attr(metaDesc, "content") || "" : "";
  if (!is404 && !desc) add("H", rel, "Missing meta description", "");
  else if (/lovable|generated project|vite|astro description|welcome to/i.test(desc))
    add("H", rel, "Default meta description", desc);

  // OpenGraph
  if (!is404) {
    for (const prop of ["og:title", "og:description", "og:image"]) {
      const tag = (html.match(new RegExp(`<meta[^>]+property=["']${prop}["'][^>]*>`, "i")) || [])[0];
      const val = tag ? attr(tag, "content") : null;
      if (!val) add("H", rel, `Missing ${prop}`, "Link previews on WhatsApp/Facebook will be blank");
      else if (/lovable|vercel|netlify|bolt|v0\.dev|gpt-engineer/i.test(val)) add("H", rel, `Platform-default ${prop}`, val);
      else if (prop === "og:image" && val.startsWith("/") && !fs.existsSync(path.join(root, val.split("?")[0])))
        add("H", rel, "og:image file missing from build", val);
    }
  }

  // favicon
  const icon = (html.match(/<link[^>]+rel=["'][^"']*icon[^"']*["'][^>]*>/i) || [])[0];
  if (!icon) add("H", rel, "No favicon link", "");
  else if (/vite\.svg|lovable|favicon\.svg\?v=astro/i.test(attr(icon, "href") || ""))
    add("H", rel, "Default favicon", attr(icon, "href"));

  // builder fingerprints
  const fp = [
    [/lovable(-tagger|\.app|\.dev)?/i, "Lovable"],
    [/gpt-engineer/i, "gpt-engineer"],
    [/made with v0|v0\.dev|built with v0/i, "v0"],
    [/bolt\.new|made in bolt/i, "Bolt"],
    [/vite \+ react/i, "Vite default"],
    [/<meta[^>]+name=["']generator["'][^>]*>/i, "generator meta tag"],
    [/edit with lovable/i, "Lovable badge"],
  ];
  for (const [re, name] of fp) {
    const m = html.match(re);
    if (m) {
      // the Astro generator tag is harmless but still a fingerprint; keep it as a design flag
      if (name === "generator meta tag" && /astro/i.test(m[0])) add("D", rel, "Generator meta tag", m[0]);
      else add("H", rel, `Builder fingerprint: ${name}`, snippet(html, m.index));
    }
  }

  // JS-only page
  if (/<div id=["']root["']>\s*<\/div>/i.test(html) && text.length < 40)
    add("H", rel, "JavaScript-only page", "Empty <div id=\"root\">: nothing shows without JS and Google sees a blank page");

  // placeholders (in raw HTML so URLs and attributes count too)
  for (const p of lists.placeholders) {
    const re = phraseRe(p);
    const m = lower.match(re);
    if (m) add("H", rel, "Placeholder", `"${p}" → ${snippet(html, m.index)}`);
  }

  // fake companies
  for (const p of lists.fakeCompanies) {
    const m = textLower.match(phraseRe(p));
    if (m) add("H", rel, "Fake company name", `"${p}" → ${snippet(text, m.index)}`);
  }

  // leftover dev comments
  for (const c of html.matchAll(/<!--([\s\S]*?)-->/g)) {
    const body = c[1].trim();
    if (/todo|fixme|hack|xxx|section|start|end|placeholder|replace/i.test(body) && !/^\[if /i.test(body))
      add("H", rel, "Leftover HTML comment", `<!-- ${body.slice(0, 60)} -->`);
  }

  // links
  for (const a of html.matchAll(/<a\b[^>]*>/gi)) {
    const href = attr(a[0], "href");
    if (href === null) continue;
    if (href === "#" || href === "" || /^javascript:/i.test(href)) add("H", rel, "Dead link", a[0].slice(0, 90));
    else if (/^https?:\/\/(www\.)?(facebook|instagram|twitter|x|linkedin|tiktok|youtube)\.com\/?$/i.test(href))
      add("H", rel, "Social link to bare homepage", href);
  }

  // forms
  for (const f of html.matchAll(/<form\b[^>]*>/gi)) {
    const action = attr(f[0], "action");
    if (action === null || action === "" || action === "#")
      add("H", rel, "Form with no real destination", `${f[0].slice(0, 80)}: posts nowhere on a static site`);
  }

  // images: alt text + stock/AI sources
  for (const img of html.matchAll(/<img\b[^>]*>/gi)) {
    const alt = attr(img[0], "alt");
    const src = attr(img[0], "src") || "";
    if (alt === null) add("H", rel, "Image without alt", src);
    else if (/^(image|img|photo|foto|immagine|picture|hero( image)?|feature ?\d*|user avatar|avatar|banner|placeholder|logo image|screenshot)$/i.test(alt.trim()))
      add("H", rel, "Generic alt text", `alt="${alt}" (${src})`);
    if (/unsplash|pexels|pixabay|shutterstock|istock/i.test(src)) add("R", rel, "Stock photo", src);
  }

  // dark mode toggle
  if (/toggle (theme|dark mode)|dark mode|tema scuro|modalit[aà] scura|theme-toggle/i.test(lower))
    add("H", rel, "Dark mode toggle", "No theme toggle on client sites");

  // fake chat widgets / demo buttons
  if (/watch (the )?demo|guarda la demo/i.test(textLower)) add("H", rel, "\"Watch demo\" button", "Remove unless it plays a real video");
  if (/chat with us|live chat|chatta con noi/i.test(textLower) && !/wa\.me|api\.whatsapp\.com/i.test(lower))
    add("H", rel, "Chat widget without real chat", "Use a WhatsApp click-to-chat link instead");

  // money and time formats
  for (const m of text.matchAll(/\$\s?\d/g)) add("H", rel, "Dollar price", snippet(text, m.index));
  for (const m of text.matchAll(/\b\d{1,2}(:\d{2})?\s?(AM|PM|a\.m\.|p\.m\.)(?![\p{L}])/giu)) add("H", rel, "12-hour time", snippet(text, m.index));
  for (const m of text.matchAll(/\b(0?[1-9]|1[0-2])\/(1[3-9]|2\d|3[01])\/(19|20)\d{2}\b/g)) add("H", rel, "US-format date", snippet(text, m.index));

  // pricing tiers
  if (/most popular|più popolare|piu popolare|best value|miglior rapporto/i.test(textLower))
    add("R", rel, "\"Most popular\" pricing tier", "Only if the client really sells tiers");
  if (/(€|\$)\s?0\b[\s\S]{0,400}(€|\$)\s?29\b[\s\S]{0,400}(€|\$)\s?99\b/.test(text)) add("H", rel, "Template pricing (0/29/99)", "");

  // dates (for repeated-blog-date check)
  for (const t of html.matchAll(/<time\b[^>]*datetime=["']([^"']+)["']/gi)) allDates.push({ rel, d: t[1].slice(0, 10) });

  // P.IVA
  const piva = /(p\.?\s?iva|partita\s+iva|vat)\D{0,15}(IT)?\s?\d{11}/i.test(text);
  if (piva) pivaFoundAnywhere = true;
  else if (!is404 && expectedLang === "it") add("H", rel, "No P.IVA on page", "Italian business sites must show the Partita IVA (put it in the footer)");

  // ---------- copy rules ----------
  const copyText = [text, title, desc, ...[...html.matchAll(/\salt=["']([^"']*)["']/gi)].map((m) => decode(m[1]))].join(" \n ");
  const copyLower = copyText.toLowerCase();
  const phraseList = expectedLang === "it" ? [...lists.it, ...lists.en] : expectedLang === "en" ? lists.en : [];
  for (const p of phraseList) {
    const m = copyLower.match(phraseRe(p));
    if (m) add("C", rel, "Banned phrase", `"${p}" → ${snippet(copyText, m.index)}`);
  }
  const dashes = [...text.matchAll(/—|\s–\s/g)];
  if (dashes.length) add("C", rel, "Em dashes", `${dashes.length}× e.g. ${snippet(text, dashes[0].index)}`);
  const emoji = [...text.matchAll(/\p{Extended_Pictographic}/gu)].filter((m) => !/[©®™]/.test(m[0]));
  if (emoji.length) add("C", rel, "Emoji in copy", `${emoji.length}× e.g. ${snippet(text, emoji[0].index)}`);

  for (const h of html.matchAll(/<h([1-4])\b[^>]*>([\s\S]*?)<\/h\1>/gi)) {
    const ht = stripTags(h[2]);
    if (!ht) continue;
    if (/:/.test(ht) && !/\d:\d/.test(ht)) add("C", rel, "Colon in heading", ht);
    const words = ht.split(/\s+/).filter((w) => /^\p{L}/u.test(w));
    if (words.length >= 4) {
      const rest = words.slice(1).filter((w) => w.length > 2);
      const caps = rest.filter((w) => /^\p{Lu}\p{Ll}/u.test(w));
      if (expectedLang !== "de" && rest.length >= 3 && caps.length / rest.length >= 0.6) add("C", rel, "Title Case heading", ht);
    }
  }

  // ---------- design flags ----------
  if (/bg-clip-text[^"']*text-transparent|text-transparent[^"']*bg-clip-text|background-clip:\s*text/i.test(html))
    add("D", rel, "Gradient text", "Gradient on headline words reads as AI default");
  if (/backdrop-blur/i.test(html)) add("D", rel, "Frosted-glass blur", "backdrop-blur in use");
  if (/bg-\[radial-gradient|blur-3xl|blur-\[1\d\dpx\]/i.test(html)) add("D", rel, "Blurry gradient blobs", "");
  if (/bg-grid|bg-dot|background-image:\s*(linear|radial)-gradient\([^)]*1px/i.test(html)) add("D", rel, "Grid/dot background pattern", "");
  if (/lucide-sparkles|lucide-rocket|lucide-zap/i.test(html)) add("D", rel, "Cliché icon (Sparkles/Rocket/Zap)", "");
  for (const s of html.matchAll(/<svg\b[\s\S]*?<\/svg>/gi)) {
    if (s[0].length > 10240) add("D", rel, "Huge inline SVG", `${Math.round(s[0].length / 1024)} KB`);
  }
  const fonts = new Set([...html.matchAll(/family=([A-Za-z+]+)/g)].map((m) => m[1].replace(/\+/g, " ")));
  for (const f of ["Inter", "Geist", "Plus Jakarta Sans", "Space Grotesk"]) {
    if (fonts.has(f) || new RegExp(`font-family:[^;]*${f}`, "i").test(html)) add("D", rel, "Default AI font", f);
  }

  // ---------- confirm-it's-real ----------
  for (const m of text.matchAll(/\b\d{2,}\s?\+(?!\d)|\b\d{2,3}\s?%/g)) add("R", rel, "Stat to verify", snippet(text, m.index));
  for (const m of textLower.matchAll(/(clienti soddisfatti|happy (clients|customers)|anni di esperienza|years of experience)/g))
    add("R", rel, "Stat to verify", snippet(text, m.index));
  if (/<blockquote|testimonial|recension|reviews?\b|★|⭐/i.test(html)) add("R", rel, "Testimonials/reviews", "Confirm every one is a real review the client approved");
}

// cross-page checks
const dateCounts = {};
for (const { d } of allDates) dateCounts[d] = (dateCounts[d] || 0) + 1;
for (const [d, n] of Object.entries(dateCounts)) {
  if (n >= 3) add("H", "(site)", "Repeated post dates", `${n} items dated ${d}: looks like generated blog posts`);
}
if (!files.some((f) => /sitemap.*\.xml$/.test(f))) add("R", "(site)", "No sitemap", "Add @astrojs/sitemap");
if (!files.some((f) => path.basename(f) === "robots.txt")) add("R", "(site)", "No robots.txt", "Add public/robots.txt");
if (!files.some((f) => /(^|[\\/])404(\.html|[\\/]index\.html)$/.test(path.relative(root, f))))
  add("D", "(site)", "No custom 404 page", "Add src/pages/404.astro in the client's voice");

// collapse page-level duplicates of the same rule+detail (shared header/footer)
const merged = new Map();
for (const f of findings) {
  const key = `${f.level}|${f.rule}|${f.detail}`;
  if (!merged.has(key)) merged.set(key, { ...f, pages: [f.page] });
  else merged.get(key).pages.push(f.page);
}
const results = [...merged.values()];

// ---------- output ----------
const hard = results.filter((r) => r.level === "H").length;
if (asJson) {
  console.log(JSON.stringify({ folder: root, pages: htmlFiles.length, hardFails: hard, findings: results }, null, 2));
} else {
  console.log(`\nAI-tells check: ${htmlFiles.length} page(s) in ${path.relative(process.cwd(), root) || "."}\n`);
  for (const lvl of ["H", "C", "D", "R"]) {
    const items = results.filter((r) => r.level === lvl);
    if (!items.length) continue;
    console.log(`=== ${LEVELS[lvl]}: ${items.length} ===`);
    for (const r of items) {
      const where = r.pages.length > 3 ? `${r.pages.slice(0, 3).join(", ")} +${r.pages.length - 3} more` : r.pages.join(", ");
      console.log(`- ${r.rule}${r.detail ? `: ${r.detail}` : ""}\n    on: ${where}`);
    }
    console.log("");
  }
  console.log(hard ? `✗ ${hard} hard fail(s). Not ready to launch.` : "✓ No hard fails. Still review the copy, design and confirm items above.");
}
process.exit(hard ? 1 : 0);
