import type { ProjectCaseStudy } from "@/lib/portfolio-types";

export const flutterOfflineCache = {
  slug: "flutter-offline-cache",
  title: "flutter_offline_cache",
  kicker: "Open Source / Dart Package",
  cardHeadline: "A caching package that had to solve its own concurrency bug",
  summary:
    "A stale-while-revalidate caching package for Flutter that deduplicates concurrent requests to the same cache key, so multiple screens requesting the same data share one in-flight network call instead of starting separate requests. Published on pub.dev with 125+ downloads.",
  role: "Sole builder",
  experienceContext: "Open-source package",
  client: "Open-source package",
  technologies: ["Dart", "Dio", "Hive CE", "RxDart", "flutter_secure_storage"],
  challenge:
    "The difficult part was not caching data. It was deciding which concurrent response was allowed to write it. With concurrent Riverpod provider evaluations, two fetches for the same cache key could run at the same time, and letting whichever request finished last overwrite the cache is wrong when the slower request holds older data.",
  approach:
    "I built a generation-token system: every fetch pipeline receives an incrementing ID, and a write is accepted only when its ID is greater than or equal to the generation already stored for that cache entry, so an older pipeline cannot overwrite a newer one just because it finished later. That fix exposed a second bug, an in-memory counter that reset to zero on every app restart and rejected valid writes against generation numbers from a previous session, fixed by seeding the counter from wall-clock time instead of zero.",
  outcome:
    "Cache state modeled as a sealed class with 6 exhaustive cases, so every state must be handled by the compiler rather than left implicit. Cached data is encrypted with AES-256 using a cryptographically secure random key persisted through flutter_secure_storage. 22 bugs were found and fixed before v1, and the package is published to pub.dev with 125+ downloads.",
  contributions: [
    "Designed a generation-token system so an older, slower-finishing fetch can never overwrite a newer cache write.",
    "Traced and fixed a session-restart bug where a zero-seeded generation counter rejected valid writes against a previous session's higher generation numbers.",
    "Modeled cache state as a sealed class with 6 exhaustive cases, checked by the compiler rather than left implicit.",
    "Implemented AES-256 encryption of cached data with a cryptographically secure key persisted through flutter_secure_storage.",
  ],
  metrics: [
    { value: "125+", label: "pub.dev downloads" },
    { value: "22 bugs", label: "found and fixed before v1" },
    { value: "6 cases", label: "exhaustive sealed-class cache states" },
  ],
  visual: "screenshot",
  visualLabel:
    "flutter_offline_cache: a stale-while-revalidate caching package with request deduplication and AES-256 encryption.",
  repoUrl: "https://github.com/originehsan/flutter_offline_cache",
  screenshot: {
    src: "/images/projects/flutter-offline-cache/cover.png",
    alt: "flutter_offline_cache example app showing live cached cryptocurrency price data with a refresh countdown",
  },
  caseStudy: {
    oneLineSummary:
      "flutter_offline_cache is a caching package whose own concurrency-safety mechanism introduced a second bug that had to be found and fixed before the first was actually solved.",
    sections: [
      {
        id: "overview",
        title: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: "flutter_offline_cache is a stale-while-revalidate caching package for Flutter that deduplicates concurrent requests to the same cache key. Multiple screens requesting the same data share one in-flight network call instead of starting separate requests. Published on pub.dev with 125+ downloads.",
          },
        ],
      },
      {
        id: "the-real-problem",
        title: "Caching wasn't the hard part",
        eyebrow: "The challenge",
        blocks: [
          {
            type: "paragraph",
            text: "The difficult part was not caching data. It was deciding which concurrent response was allowed to write it. With concurrent Riverpod provider evaluations, two fetches for the same cache key could be running at the same time.",
          },
          {
            type: "paragraph",
            text: "The simple approach was to let whichever request finished last overwrite the cache. That is wrong when the slower request contains older data: a newer request can finish first, update the cache, and then be silently overwritten by the older request when it finally completes.",
          },
        ],
      },
      {
        id: "generation-tokens",
        title: "A generation-token system",
        blocks: [
          {
            type: "paragraph",
            text: "Every fetch pipeline receives an incrementing ID, and a write is accepted only when its ID is greater than or equal to the generation already stored for that cache entry. An older pipeline cannot overwrite a newer one just because it happened to finish later.",
          },
        ],
      },
      {
        id: "bug-two",
        title: "The fix exposed a second bug",
        eyebrow: "What actually broke",
        blocks: [
          {
            type: "paragraph",
            text: "The generation counter was stored as a normal instance variable and started at zero. After an app restart, the new instance started counting from zero again. A previous session could already have written a pipeline ID of 22, so the first pipeline of the new session had ID 1 and was rejected because 22 is greater than 1.",
          },
          {
            type: "paragraph",
            text: "The mechanism designed to prevent stale writes could therefore prevent all writes after a restart. Found by tracing the actual generation numbers from a real session, and fixed by seeding the counter from wall-clock time instead of zero, so a new session starts above the generation values written by previous sessions.",
          },
        ],
      },
      {
        id: "outcome-and-limits",
        title: "What shipped, and what was cut",
        blocks: [
          {
            type: "paragraph",
            text: "Cache state is modeled as a sealed class with 6 exhaustive cases, so every state must be handled by the compiler rather than left implicit. Cached data is encrypted with AES-256, using a cryptographically secure random key persisted through flutter_secure_storage. 22 bugs were found and fixed before v1.",
          },
          {
            type: "callout",
            title: "Known limitation",
            text: "A proposed forceRevalidate feature was removed rather than shipped after testing showed its state could survive across app restarts and affect later sessions incorrectly, cut from the package rather than patched into the current design.",
          },
        ],
      },
    ],
    closingQuote:
      "The bug that mattered wasn't the one I set out to fix. It was the one my own fix introduced.",
  },
} satisfies ProjectCaseStudy;
