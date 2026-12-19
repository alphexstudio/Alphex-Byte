const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const ROOT = path.resolve(__dirname, "..");
const SITE = "https://byte.alphexai.com";
const ARTICLES_FILE = path.join(ROOT, "articles.js");
const OUTPUT_FILE = path.join(ROOT, "sitemap.xml");

// Evaluate the existing data-only articles.js file and read its ARTICLES array.
const source = fs.readFileSync(ARTICLES_FILE, "utf8");
const articles = vm.runInNewContext(`${source}\n; ARTICLES`, Object.create(null), {
  timeout: 1000
});

if (!Array.isArray(articles)) {
  throw new Error("Could not find an ARTICLES array in articles.js");
}

const escapeXml = (value) =>
  String(value).replace(/[<>&'""]/g, (char) => ({
    "<": "&lt;",
    ">": "&gt;",
    "&": "&amp;",
    "'": "&apos;",
    '"': "&quot;"
  })[char]);

const urls = [
  `${SITE}/`,
  `${SITE}/about`,
  `${SITE}/contact`,
  `${SITE}/privacy`,
  `${SITE}/terms`
];

const seen = new Set(urls);
for (const article of articles) {
  if (!article || typeof article.slug !== "string" ||
      !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(article.slug)) {
    throw new Error(`Invalid or missing article slug: ${JSON.stringify(article)}`);
  }

  const url = `${SITE}/article?slug=${encodeURIComponent(article.slug)}`;
  if (!seen.has(url)) {
    urls.push(url);
    seen.add(url);
  }
}

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`),
  '</urlset>',
  ''
].join("\n");

fs.writeFileSync(OUTPUT_FILE, xml, "utf8");
console.log(`Generated sitemap.xml with ${urls.length} URLs (${articles.length} articles).`);
