import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const privatePaths = [
    "/book/companion",
    "/api/book-companion",
    "/admin",
    "/api/admin",
    "/api/analytics",
  ];

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: privatePaths,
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
        disallow: privatePaths,
      },
    ],
    sitemap: "https://cankalsoftware.com/sitemap.xml",
  };
}
