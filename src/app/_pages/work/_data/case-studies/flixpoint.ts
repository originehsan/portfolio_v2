import type { ProjectCaseStudy } from "@/lib/portfolio-types";

export const flixpoint = {
  slug: "flixpoint",
  title: "FlixPoint",
  kicker: "Mobile / Flutter",
  cardHeadline: "FlixPoint — movie ticket booking without double-booked seats",
  summary:
    "Pick a movie, pick seats, pay, get a QR-coded PDF ticket. The interesting engineering problem is small but real: what happens when two people tap the same seat at the same time.",
  role: "Sole builder",
  experienceContext: "Personal project",
  client: "Personal project",
  technologies: ["Flutter", "Firebase", "Firestore", "Provider", "TMDB API", "Hive"],
  challenge:
    "Preventing two users from booking the same seat at once, without either booking silently succeeding and producing a double-booked seat.",
  approach:
    "I solved seat contention with Firestore atomic transactions, making the read-and-book step indivisible: if two bookings collide, one wins and the other is rejected. Seats also carry a 2-minute soft lock while someone is mid-selection, so a seat doesn't show as permanently taken if they just close the app. Payment went through two rewrites after the first package proved unreliable, and checkout ends in a demo confirmation rather than a real charge.",
  outcome:
    "A booking flow where concurrent seat selection is resolved deterministically rather than by luck: movie browsing via the TMDB API, atomic seat reservation with a soft-lock window, a rebuilt UPI payment integration, and a QR-coded PDF ticket at the end.",
  contributions: [
    "Implemented atomic Firestore transactions so concurrent seat bookings resolve to exactly one winner instead of both silently succeeding.",
    "Added a 2-minute soft lock on in-progress seat selections so an abandoned session releases the seat instead of blocking it permanently.",
    "Rewrote the payment flow from the dead upi_india package onto upi_pay after diagnosing a silent app-discovery filter bug hiding all UPI apps from the payment screen.",
    "Generated QR-coded PDF tickets and integrated the TMDB API for movie browsing.",
  ],
  metrics: [
    { value: "Atomic", label: "Firestore transactions resolve seat-booking collisions" },
    { value: "2 min", label: "soft lock on an in-progress seat selection" },
    { value: "2 payment SDKs", label: "attempted before a working UPI integration" },
  ],
  visual: "screenshot",
  visualLabel:
    "FlixPoint movie-ticket booking app: seat selection, atomic booking, and QR-coded tickets.",
  repoUrl: "https://github.com/originehsan/FlixPoint",
  screenshot: {
    src: "/images/projects/flixpoint/cover.png",
    alt: "FlixPoint seat selection screen showing available, selected, and booked seats",
  },
  caseStudy: {
    oneLineSummary:
      "FlixPoint is a movie-ticket booking app built around one real concurrency problem, two people tapping the same seat at once, and a payment integration that broke twice before it worked.",
    sections: [
      {
        id: "overview",
        title: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: "The user flow is simple: pick a movie, pick seats, pay, get a QR-coded PDF ticket. The interesting engineering problem is small but real: what happens when two people tap the same seat at the same time.",
          },
        ],
      },
      {
        id: "seat-contention",
        title: "Preventing a double-booked seat",
        eyebrow: "The concurrency problem",
        blocks: [
          {
            type: "paragraph",
            text: "I solved this with Firestore atomic transactions, making the read-and-book step indivisible. If two bookings collide, one wins and the other is rejected instead of both silently succeeding.",
          },
          {
            type: "paragraph",
            text: "Seats also carry a 2-minute soft lock while someone is mid-selection, so a seat doesn't show as permanently taken if they just close the app without finishing checkout.",
          },
        ],
      },
      {
        id: "payment-rewrite",
        title: "The payment side broke twice",
        eyebrow: "What actually broke",
        blocks: [
          {
            type: "paragraph",
            text: "The payment side gave more trouble than the booking logic. It started with upi_india, a dead package that didn't work reliably on newer Android builds, which meant rewriting the whole payment flow on upi_pay instead: a genuinely different API shape, not a quick swap.",
          },
          {
            type: "paragraph",
            text: "Even after that, UPI apps weren't showing up on the payment screen at all. The app-discovery filter was set to a \"working\" status instead of \"all\", so Android was silently hiding apps that didn't report back a status it expected. A one-line fix once found, but it took a while to pin down.",
          },
          {
            type: "callout",
            title: "Payment reality",
            text: "Real UPI payments need a registered merchant account, not realistic for a student project, so checkout ends in a demo confirmation instead, stated outright rather than implied as production-ready.",
          },
          {
            type: "callout",
            title: "Cut for time",
            text: "Razorpay was on the table at one point too, but KYC and merchant setup were more than the timeline could absorb.",
          },
        ],
      },
    ],
    closingQuote:
      "The seat-booking logic worked on the first real attempt. The payment integration is the part that taught me to distrust a package until I've seen it work on a real device.",
  },
} satisfies ProjectCaseStudy;
