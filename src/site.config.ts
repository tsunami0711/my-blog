export const siteConfig = {
  name: "STACK NOTES",
  author: "tsunami",
  description: "编程、系统与工具链的技术笔记",
  locale: "zh_CN",
  language: "zh-CN",
  url: "https://stack-notes.example.com",
  rssPath: "/rss.xml",
  themeColor: "#1164e8",
  socialImage: "/og-default.svg",
} as const;

export function getSiteUrl(rawUrl = siteConfig.url) {
  return rawUrl.endsWith("/") ? rawUrl.slice(0, -1) : rawUrl;
}
