import type { ProjectCaseStudy } from "@/lib/portfolio-types";

export const reconpilot = {
  slug: "reconpilot",
  title: "ReconPilot",
  kicker: "Backend / Node.js / Fintech",
  cardHeadline: "ReconPilot — a settlement reconciliation engine that refuses to let AI make the final call",
  summary:
    "Built for the Razorpay AI Buildathon, Track 4: AI Finance Controller, ReconPilot combines deterministic settlement matching with a Gemini-powered investigation layer. AI can investigate a case and recommend an outcome, but it does not finalize one. Unresolved cases are sent to human review.",
  role: "Sole builder",
  experienceContext: "Razorpay AI Buildathon · Track 4: AI Finance Controller",
  client: "Personal project built for the Razorpay AI Buildathon",
  technologies: ["Node.js", "React", "TypeScript", "MySQL", "Gemini API"],
  challenge:
    "The pipeline re-scanned the full settlement dataset on every run, duplicating audit-log rows for already-resolved cases, and a separate bug could make a settlement disappear entirely when it was the only mismatch on an order.",
  approach:
    "I added an excludeResolved filter reusing the existing resolution-lookup logic to stop reprocessing resolved cases, and introduced a dedicated amount_mismatch case type routed straight to human review instead of silently dropping it.",
  outcome:
    "The test suite reached 187/187 passing, with zero mismatches across 176 resolutions and zero corrupted settlements matched to the wrong order.",
  contributions: [
    "Added an excludeResolved filter reusing the existing resolution-lookup logic to stop reprocessing already-resolved settlement cases.",
    "Diagnosed and fixed a dropped-settlement bug by introducing a dedicated amount_mismatch case type routed to maximum-priority human review.",
    "Added 3 regression tests covering the fixed mismatch-routing path.",
    "Built a synthetic dataset of 194 settlements across 180 orders spanning 7 categories, from clean matches to corrupted and ambiguous cases.",
  ],
  metrics: [
    { value: "187/187", label: "tests passing" },
    { value: "194 / 180", label: "settlements across orders in the synthetic dataset" },
    { value: "0", label: "mismatches across 176 resolutions" },
  ],
  visual: "screenshot",
  visualLabel:
    "ReconPilot settlement-reconciliation engine: deterministic matching, Gemini-assisted investigation, and a human review queue.",
  repoUrl: "https://github.com/originehsan/Recon_Pilot",
  screenshot: {
    src: "/images/projects/reconpilot/cover.png",
    alt: "ReconPilot dashboard interface",
  },
  caseStudy: {
    oneLineSummary:
      "ReconPilot is a settlement reconciliation engine where AI can investigate and recommend, but a human always makes the final call on an unresolved case.",
    sections: [
      {
        id: "overview",
        title: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: "Built for the Razorpay AI Buildathon, Track 4: AI Finance Controller, ReconPilot combines deterministic settlement matching with a Gemini-powered investigation layer. AI can investigate a case and recommend an outcome, but it does not finalize one. Unresolved cases are sent to human review.",
          },
        ],
      },
      {
        id: "challenge",
        title: "Duplicate work and a disappearing settlement",
        eyebrow: "The challenge",
        blocks: [
          {
            type: "paragraph",
            text: "The first version re-scanned the full settlement dataset on every pipeline run. During repeated testing, a resolved case could generate 13 duplicate audit-log rows, while already-resolved settlements were sent to Gemini again even though their resolution was already known.",
          },
          {
            type: "paragraph",
            text: "A separate bug surfaced during final QA. When an order matched a settlement but the amount did not, and that settlement was the only mismatch on the order, the settlement could disappear completely. It was not resolved, reviewed, logged, or counted as failed.",
          },
        ],
      },
      {
        id: "approach",
        title: "Fixing both without touching Gemini",
        blocks: [
          {
            type: "paragraph",
            text: "Preventing repeated processing: I added an optional excludeResolved filter for normal pipeline runs. It reuses the same head-of-chain existence check already used by the resolution lookup logic, keeping both paths consistent about what counts as resolved. The change was verified against the live API. One run processed 8 cases, corresponding to the 16 still-unresolved settlements. The next run processed 2.",
          },
          {
            type: "paragraph",
            text: "Fixing the dropped mismatch: The root cause was split across two modules. The exact-match check required the amount to reconcile precisely, while the split-payment detector skipped orders with only one mismatched settlement because it assumed the caller would handle lone mismatches. I introduced an amount_mismatch case type and routed it directly to maximum-priority human review, without calling Gemini. I also added 3 regression tests.",
          },
        ],
      },
      {
        id: "outcome",
        title: "Where it landed",
        blocks: [
          {
            type: "paragraph",
            text: "The test suite reached 187/187 passing. Across 176 resolutions, there were zero mismatches, and zero corrupted settlements were matched to the wrong order. Repeated pipeline runs also stopped reprocessing already-resolved cases when excludeResolved was enabled.",
          },
        ],
      },
      {
        id: "known-limitations",
        title: "What isn't solved yet",
        eyebrow: "Known limitations",
        blocks: [
          {
            type: "callout",
            title: "Known limitations",
            text: "A resolved case currently has no UI path for looking up its resolution ID. The review queue is global rather than scoped to a pipeline run. Re-investigating an already-open review case creates another review entry rather than deduplicating the existing one, reproduced against the live system: 18 runs produced 36 entries for the same open case. Split-payment detection is intentionally limited to 2–3-way splits. Research during the build showed that some BNPL-style arrangements can involve 4–6 legs.",
          },
        ],
      },
      {
        id: "verification",
        title: "How this was tested",
        blocks: [
          {
            type: "callout",
            title: "Test dataset",
            text: "The synthetic dataset contains 194 settlements across 180 orders and covers 7 categories, from clean matches to corrupted and ambiguous cases.",
          },
        ],
      },
    ],
    closingQuote:
      "The system is designed so a wrong AI guess costs a human ten seconds of review, not a wrong reconciliation record.",
  },
} satisfies ProjectCaseStudy;