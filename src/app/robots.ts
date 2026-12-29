import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/"],
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "msnbot",
          "Slurp",
          "DuckDuckBot",
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
        ],
        allow: "/",
        disallow: ["/admin/"],
      },
    ],
    sitemap: "https://sachinbandebuche.cc.cd/sitemap.xml",
    host: "https://sachinbandebuche.cc.cd",
  };
}
