import { afterEach, describe, expect, it, vi } from "vitest";

import robots from "@/app/robots";
import sitemap from "@/app/sitemap";

describe("metadata routes", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it("publishes canonical home and case-study routes for all supported locales", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://portfolio.example/");

    expect(sitemap().map((entry) => entry.url)).toEqual([
      "https://portfolio.example",
      "https://portfolio.example/ja",
      "https://portfolio.example/setup",
      "https://portfolio.example/ja/setup",
      "https://portfolio.example/work",
      "https://portfolio.example/ja/work",
      "https://portfolio.example/work/moneybuddy",
      "https://portfolio.example/ja/work/moneybuddy",
      "https://portfolio.example/work/flixpoint",
      "https://portfolio.example/ja/work/flixpoint",
      "https://portfolio.example/work/flutter-offline-cache",
      "https://portfolio.example/ja/work/flutter-offline-cache",
      "https://portfolio.example/work/reconpilot",
      "https://portfolio.example/ja/work/reconpilot",
      "https://portfolio.example/work/morphix-button",
      "https://portfolio.example/ja/work/morphix-button",
      "https://portfolio.example/work/parampara-ai",
      "https://portfolio.example/ja/work/parampara-ai",
    ]);
  });

  it("adds alternate-language sitemap entries", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://portfolio.example/");

    expect(sitemap()[6]).toMatchObject({
      url: "https://portfolio.example/work/moneybuddy",
      alternates: {
        languages: {
          en: "https://portfolio.example/work/moneybuddy",
          ja: "https://portfolio.example/ja/work/moneybuddy",
          "x-default": "https://portfolio.example/work/moneybuddy",
        },
      },
    });
  });

  it("allows public crawling and points to the canonical sitemap", () => {
    vi.stubEnv("NEXT_PUBLIC_SITE_URL", "https://portfolio.example");

    expect(robots()).toMatchObject({
      rules: { userAgent: "*", allow: "/" },
      sitemap: "https://portfolio.example/sitemap.xml",
      host: "https://portfolio.example",
    });
  });
});
