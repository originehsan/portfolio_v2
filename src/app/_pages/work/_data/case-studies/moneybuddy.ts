import type { ProjectCaseStudy } from "@/lib/portfolio-types";

export const moneybuddy = {
  slug: "moneybuddy",
  title: "MoneyBuddy",
  kicker: "Personal Finance / Flutter",
  cardHeadline: "MoneyBuddy — group expense splitting with real settlement math",
  summary:
    "A personal finance app for expense tracking, group splits, savings goals, and EMI monitoring, built on Flutter, GetX, and Firebase, with a debt-minimization algorithm that computes the minimum number of transactions to settle a group — the same logic Splitwise uses.",
  role: "Sole builder",
  experienceContext: "Personal project",
  client: "Personal project",
  technologies: ["Flutter", "GetX", "Firebase", "Firestore", "ML Kit", "REST APIs"],
  challenge:
    "Letting group members exist without requiring an account: add someone by name alone, no signup, matching how people actually use Splitwise. The simpler alternative was requiring every member to be a registered user with an email, which gives a clean, unique identity key for free. Skipping that meant identifying a person by email when available and by name when not, a dual-key identity system.",
  approach:
    "I resolved the identity conflict the dual-key system caused by re-keying every balance computation consistently by name rather than an unreliable display-name getter, then built the app as feature-first MVVM with GetX, layering on-device ML Kit receipt OCR and Keystore-backed PIN security on top of Firebase and Firestore.",
  outcome:
    "A working two-pass greedy settlement algorithm (O(n log n)) alongside on-device ML Kit OCR for receipt scanning and PIN security backed by Android Keystore, across 16 screens built in tracked feature batches: goals and EMI tracking, FCM budget and EMI-reminder notifications, a receipt scanner, and PIN lock.",
  contributions: [
    "Designed the two-pass greedy settlement algorithm (O(n log n)) that computes the minimum number of transactions to close out a group's balances.",
    "Diagnosed and fixed a dual-key identity bug where balances keyed off a display-name getter silently diverged from the plain name used in settlement records.",
    "Implemented on-device ML Kit OCR for receipt scanning and PIN security backed by Android Keystore.",
    "Delivered 16 screens across tracked feature batches: goals and EMI tracking, FCM budget and EMI-reminder notifications, receipt scanner, and PIN lock.",
  ],
  metrics: [
    { value: "16 screens", label: "delivered across tracked feature batches" },
    { value: "O(n log n)", label: "two-pass greedy settlement algorithm" },
    { value: "2 fix passes", label: "to resolve a cross-layer identity bug" },
  ],
  visual: "screenshot",
  visualLabel:
    "MoneyBuddy group-expense app: settlement math, receipt OCR, and PIN-secured accounts. Placeholder shown until an approved screenshot is available.",
  repoUrl: "https://github.com/originehsan/MoneyBuddy",
  screenshot: {
    src: "/images/projects/moneybuddy/cover.png",
    alt: "MoneyBuddy app showing the settlement balances screen after the debt-minimization algorithm runs",
  },
  caseStudy: {
    oneLineSummary:
      "MoneyBuddy is a group-expense app whose simplest feature, adding a member by name, quietly broke its core settlement math until a dual-key identity bug was traced and fixed.",
    sections: [
      {
        id: "overview",
        title: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: "MoneyBuddy handles expense tracking, group splits, savings goals, and EMI monitoring. Underneath the everyday screens sits a debt-minimization algorithm that computes the minimum number of transactions needed to settle a group, the same approach Splitwise uses.",
          },
        ],
      },
      {
        id: "no-signup-members",
        title: "Members without accounts",
        eyebrow: "The design decision",
        blocks: [
          {
            type: "paragraph",
            text: "People split expenses with friends and family who will never install the app just to be added to a group. The product needed to let a member exist by name alone, no signup, matching how people actually use Splitwise.",
          },
          {
            type: "paragraph",
            text: "The simpler alternative was requiring every member to be a registered user with an email, which gives a clean, unique identity key for free. Skipping that meant the app had to identify a person using email when available and name when not, a dual-key identity system.",
          },
        ],
      },
      {
        id: "the-bug",
        title: "How the dual-key system broke balances",
        eyebrow: "What went wrong",
        blocks: [
          {
            type: "paragraph",
            text: "That dual-key system quietly broke the core feature. Balances were computed by keying off displayName, which silently returned email if present and name if not. For the only member with an email, that key became the email address, but settlement records stored the payer as the plain name.",
          },
          {
            type: "paragraph",
            text: "Since the two never matched, that member's own debt never reconciled against their own balance, so they never showed up as owing anyone, and everyone else defaulted to owing them, regardless of who actually paid.",
          },
          {
            type: "callout",
            title: "How it was found",
            text: "Debug prints and raw logcat output, confirmed against the actual runtime values, not a guess from reading the code.",
          },
        ],
      },
      {
        id: "the-fix",
        title: "Fixing it took two passes",
        blocks: [
          {
            type: "paragraph",
            text: "It took two fix passes across the controller, service, and detail-screen layers before balances displayed correctly: first normalizing strings, then re-keying every balance computation by name consistently instead of the unreliable display getter.",
          },
        ],
      },
      {
        id: "scope-and-cuts",
        title: "What shipped, and what didn't",
        blocks: [
          {
            type: "callout",
            title: "Honest scope note",
            text: "It's feature-first MVVM with GetX, not Clean Architecture, worth stating plainly rather than reaching for a more impressive-sounding pattern name it doesn't actually use.",
          },
          {
            type: "callout",
            title: "Cut for time",
            text: "Voice input for adding expenses was attempted via speech_to_text, but pulled entirely after hitting an NDK version conflict, a real feature a later version would need to properly re-add rather than route around.",
          },
        ],
      },
    ],
    closingQuote:
      "The interesting bug wasn't in the settlement math. It was in deciding who a person even is when they never signed up.",
  },
} satisfies ProjectCaseStudy;
