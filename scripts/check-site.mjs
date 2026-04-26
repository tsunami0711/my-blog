import { access, readFile } from "node:fs/promises";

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

console.log("Site smoke checks passed.");
