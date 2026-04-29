import { access, readdir, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const siteUrl = (process.env.SITE_URL ?? "https://stack-notes.example.com").replace(/\/$/, "");

const requiredStaticFiles = [
  "dist/index.html",
  "dist/archive/index.html",
  "dist/about/index.html",
  "dist/rss.xml",
  "dist/sitemap-index.xml",
  "dist/sitemap-0.xml",
];

for (const file of requiredStaticFiles) {
  await access(file);
}

const postDirectories = await readdir("dist/posts", { withFileTypes: true });
const postHtmlFiles = postDirectories
  .filter((entry) => entry.isDirectory())
  .map((directory) => `dist/posts/${directory.name}/index.html`);

if (postHtmlFiles.length < 3) {
  throw new Error(`Expected at least 3 generated posts, found ${postHtmlFiles.length}.`);
}

for (const file of postHtmlFiles) {
  await access(file);
}

const home = await readFile("dist/index.html", "utf8");
const requiredHomeText = ["STACK NOTES", "ARTICLES", "DEV DIGEST", "by tsunami"];
const requiredHomeMarkup = [
  '<meta name="description" content="编程、系统与工具链的技术笔记">',
  `<link rel="canonical" href="${siteUrl}/">`,
  '<meta property="og:site_name" content="STACK NOTES">',
  '<meta property="og:locale" content="zh_CN">',
  '<meta name="twitter:card" content="summary_large_image">',
  '<link rel="alternate" type="application/rss+xml"',
];

for (const text of requiredHomeText) {
  if (!home.includes(text)) {
    throw new Error(`Missing expected homepage text: ${text}`);
  }
}

for (const markup of requiredHomeMarkup) {
  if (!home.includes(markup)) {
    throw new Error(`Missing expected homepage markup: ${markup}`);
  }
}

const archive = await readFile("dist/archive/index.html", "utf8");
const about = await readFile("dist/about/index.html", "utf8");

if (!archive.includes("文章归档")) {
  throw new Error("Archive page is missing its Chinese heading.");
}

if (!archive.includes("为什么我要做 STACK NOTES")) {
  throw new Error("Archive page is missing the starter intro post.");
}

const requiredAboutText = ["写作坐标", "工程记录", "AI 工具链", "项目复盘", "联系 tsunami"];

for (const text of requiredAboutText) {
  if (!about.includes(text)) {
    throw new Error(`Missing expected about page text: ${text}`);
  }
}

const rss = await readFile("dist/rss.xml", "utf8");
const requiredRssText = [
  "STACK NOTES",
  "为什么我要做 STACK NOTES",
  `${siteUrl}/posts/building-an-astro-tech-blog/`,
];

for (const text of requiredRssText) {
  if (!rss.includes(text)) {
    throw new Error(`Missing expected RSS text: ${text}`);
  }
}

const sitemap = await readFile("dist/sitemap-0.xml", "utf8");

if (!sitemap.includes(`${siteUrl}/`)) {
  throw new Error("Sitemap is missing the site homepage URL.");
}

if (!sitemap.includes(`${siteUrl}/posts/`)) {
  throw new Error("Sitemap is missing post URLs.");
}

const htmlFiles = [...requiredStaticFiles, ...postHtmlFiles];
const localUrlPattern = /\b(?:href|src)="([^"]+)"/g;

function isIgnoredUrl(url) {
  return (
    url.startsWith("#") ||
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("mailto:") ||
    url.startsWith("tel:") ||
    url.startsWith("data:")
  );
}

function urlToDistPath(url, sourceFile) {
  const cleanUrl = url.split("#")[0].split("?")[0];

  if (cleanUrl === "" || cleanUrl === "/") {
    return "dist/index.html";
  }

  if (cleanUrl.startsWith("/")) {
    return cleanUrl.endsWith("/")
      ? join("dist", cleanUrl, "index.html")
      : join("dist", cleanUrl);
  }

  return cleanUrl.endsWith("/")
    ? join(dirname(sourceFile), cleanUrl, "index.html")
    : join(dirname(sourceFile), cleanUrl);
}

for (const file of htmlFiles) {
  const html = await readFile(file, "utf8");
  const matches = html.matchAll(localUrlPattern);

  for (const match of matches) {
    const url = match[1];

    if (isIgnoredUrl(url)) {
      continue;
    }

    const target = urlToDistPath(url, file);

    try {
      await access(target);
    } catch {
      throw new Error(`Broken internal link in ${file}: ${url} -> ${target}`);
    }
  }
}

console.log("Site smoke checks passed.");
