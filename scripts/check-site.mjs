import { access, readFile } from "node:fs/promises";
import { dirname, join } from "node:path";

const requiredFiles = [
  "dist/index.html",
  "dist/archive/index.html",
  "dist/about/index.html",
  "dist/posts/building-an-astro-tech-blog/index.html",
  "dist/posts/java-stream-debugging-notes/index.html",
];

for (const file of requiredFiles) {
  await access(file);
}

const home = await readFile("dist/index.html", "utf8");
const requiredHomeText = ["STACK NOTES", "ARTICLES", "DEV DIGEST", "by tsunami"];

for (const text of requiredHomeText) {
  if (!home.includes(text)) {
    throw new Error(`Missing expected homepage text: ${text}`);
  }
}

const archive = await readFile("dist/archive/index.html", "utf8");

if (!archive.includes("文章归档")) {
  throw new Error("Archive page is missing its Chinese heading.");
}

const htmlFiles = [...requiredFiles];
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
