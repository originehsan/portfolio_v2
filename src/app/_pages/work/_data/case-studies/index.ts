import { flixpoint } from "./flixpoint";
import { flutterOfflineCache } from "./flutter-offline-cache";
import { moneybuddy } from "./moneybuddy";
import { morphixButton } from "./morphix-button";
import { paramparaAi } from "./parampara-ai";
import { reconpilot } from "./reconpilot";
import type { ProjectCaseStudy } from "@/lib/portfolio-types";

/** Featured on the homepage's 3-card deck (see home/page.tsx's `homepageProjects` filter). */
export const featuredCaseStudySlugs = ["moneybuddy", "parampara-ai", "reconpilot"] as const;

export const caseStudies: ProjectCaseStudy[] = [
  moneybuddy,
  flixpoint,
  flutterOfflineCache,
  reconpilot,
  morphixButton,
  paramparaAi,
];
