import { describe, expect, it } from "vitest";

import {
  experience,
  getPortfolioContent,
  getNextProject,
  getProjectBySlug,
  profile,
  projects,
  socialLinks,
} from "@/lib/portfolio";
import { supportedLocales } from "@/lib/i18n";

describe("portfolio content", () => {
  it("contains exactly six unique case studies", () => {
    expect(projects).toHaveLength(6);
    expect(new Set(projects.map((project) => project.slug)).size).toBe(6);
    expect(projects.map((project) => project.slug)).toEqual([
      "moneybuddy",
      "flixpoint",
      "flutter-offline-cache",
      "reconpilot",
      "morphix-button",
      "parampara-ai",
    ]);
  });

  it.each(projects)("provides complete content for $slug", (project) => {
    expect(project.title).toBeTruthy();
    expect(project.summary.length).toBeGreaterThan(80);
    expect(project.challenge).toBeTruthy();
    expect(project.approach).toBeTruthy();
    expect(project.outcome).toBeTruthy();
    expect(project.technologies.length).toBeGreaterThanOrEqual(3);
    expect(project.metrics).toHaveLength(3);
    expect(project.visualLabel).toBeTruthy();
  });

  it("resolves valid slugs and rejects unknown slugs", () => {
    expect(getProjectBySlug("moneybuddy")?.title).toBe("MoneyBuddy");
    expect(getProjectBySlug("reconpilot")?.title).toBe("ReconPilot");
    expect(getProjectBySlug("not-a-real-project")).toBeUndefined();
  });

  it("cycles through next projects", () => {
    expect(getNextProject("moneybuddy").slug).toBe("flixpoint");
    expect(getNextProject("parampara-ai").slug).toBe("moneybuddy");
  });

  it("models experience as company-scoped highlights", () => {
    expect(experience).toHaveLength(2);
    expect(experience.every((item) => item.logoUrl && Array.isArray(item.technologies))).toBe(true);
    expect(
      experience.every((item) => Boolean(item.description) || Boolean(item.highlights?.length)),
    ).toBe(true);
    expect(experience.map((item) => item.company)).toEqual(["Team Conatus", "OniT Services"]);
  });

  it("publishes verified contact links without a phone number", () => {
    expect(profile.email).toMatch(/@/);
    expect(JSON.stringify(profile)).not.toContain("7350913864");
    expect(socialLinks).toHaveLength(3);
    expect(socialLinks.every((link) => link.href.startsWith("https://"))).toBe(true);
  });

  it("keeps localized portfolio content aligned by project slug", () => {
    const englishSlugs = getPortfolioContent("en").projects.map((project) => project.slug);

    for (const locale of supportedLocales) {
      const content = getPortfolioContent(locale);

      expect(content.projects.map((project) => project.slug)).toEqual(englishSlugs);
      expect(content.projects.every((project) => project.summary && project.metrics.length === 3)).toBe(true);
      expect(content.experience).toHaveLength(2);
      expect(content.socialLinks).toHaveLength(3);
    }
  });
});
