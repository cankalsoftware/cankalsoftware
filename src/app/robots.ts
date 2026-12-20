import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/book/companion", "/api/book-companion"],
      },
      {
        userAgent: [
          "Googlebot",
          "Bingbot",
          "OAI-SearchBot",
          "GPTBot",
          "ChatGPT-User",
          "PerplexityBot",
          "ClaudeBot",
          "Google-Extended",
          "Yandex",
        ],
        allow: "/",
        disallow: ["/book/companion", "/api/book-companion"],
      },
    ],
    sitemap: "https://cankalsoftware.com/sitemap.xml",
  };
}
