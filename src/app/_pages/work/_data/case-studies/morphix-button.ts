import type { ProjectCaseStudy } from "@/lib/portfolio-types";

export const morphixButton = {
  slug: "morphix-button",
  title: "morphix_button",
  kicker: "Open Source / Dart Package",
  cardHeadline: "morphix_button — a rename that cost more than a rename",
  summary:
    "An animated async button package for Flutter that manages loading, success, and error states internally, so consumers do not have to coordinate multiple booleans and swap widgets manually. Published on pub.dev with 110+ downloads.",
  role: "Sole builder",
  experienceContext: "Open-source package",
  client: "Open-source package",
  technologies: ["Dart", "SpringSimulation", "CustomPainter"],
  challenge:
    "Renaming an already-published pub.dev package isn't a metadata edit: pub.dev doesn't allow renaming or deleting a published package, so a clearer name meant publishing an entirely new package and migrating existing users, on top of a real disposal-timing crash discovered once the button was used with a genuine async callback.",
  approach:
    "I republished the code under the new name and marked the original discontinued with a changelog pointer, then fixed the disposal crash with one shared disposed-state check that runs before any of the button's seven animation controllers touch a value, rather than guarding each one separately.",
  outcome:
    "12 production issues were fixed before release, including multi-tap, post-disposal setState, and uncaught synchronous exceptions, shipping with zero third-party runtime dependencies and documented integration paths for Riverpod, Bloc, GetX, and plain MVVM.",
  contributions: [
    "Republished the package under a clearer name after confirming pub.dev does not allow renaming or deleting a published package, and marked the original discontinued with a migration changelog.",
    "Fixed a disposal-timing crash with a single shared disposed-state check covering all seven animation controllers, instead of separate guards on each.",
    "Guarded against rapid multi-taps, post-disposal setState, and uncaught synchronous exceptions escaping the tap callback.",
    "Documented external-controller integration for Riverpod, Bloc, GetX, and plain MVVM so the package has zero required state-management dependency.",
  ],
  metrics: [
    { value: "12", label: "production issues fixed pre-release" },
    { value: "110+", label: "pub.dev downloads" },
    { value: "0", label: "third-party runtime dependencies" },
  ],
  visual: "screenshot",
  visualLabel:
    "morphix_button animated async button: a seven-controller animation system, particle-burst success state, and state-tied haptic feedback.",
  repoUrl: "https://github.com/originehsan/morphix_button",
  screenshot: {
    src: "/images/projects/morphix-button/cover.gif",
    alt: "morphix_button animated success state with checkmark and particle burst",
  },
  caseStudy: {
    oneLineSummary:
      "morphix_button is an animated async button package whose own rename, forced by pub.dev's no-rename policy, turned out to be more work than the animation system it ships.",
    sections: [
      {
        id: "overview",
        title: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: "morphix_button is an animated async button package for Flutter that manages loading, success, and error states internally, so consumers do not have to coordinate multiple booleans and swap widgets manually. Published on pub.dev with 110+ downloads.",
          },
        ],
      },
      {
        id: "challenge",
        title: "A rename that isn't just a rename",
        eyebrow: "The challenge",
        blocks: [
          {
            type: "paragraph",
            text: "The package was originally published as morphix. After it was live, I decided that morphix_button was a clearer name for people searching pub.dev. That could not be handled as a normal package rename. Pub.dev does not allow a published package to be renamed or deleted, so changing the name meant creating and publishing a new package. The simpler option was to keep morphix and improve its discoverability through package metadata. I chose the full rename instead, accepting the additional migration work.",
          },
          {
            type: "paragraph",
            text: "There was also a separate runtime problem that only became visible when the button was used with a real asynchronous callback.",
          },
        ],
      },
      {
        id: "approach",
        title: "Republishing, and fixing a real crash",
        blocks: [
          {
            type: "paragraph",
            text: "Republishing under the new name: I copied the existing lib/ and example/ code into a new package and published it as morphix_button. The original morphix package was then marked as discontinued. Its final version contains no code changes; the changelog exists to point existing users to the new package name.",
          },
          {
            type: "paragraph",
            text: "Handling disposal during an async action: The button drives seven animation controllers for different states and effects: collapse, expand, spinner, checkmark, shake, color, and shadow. The tap handler can remain suspended while an API call is running. A user could tap the button, navigate away before that call completed, and leave the widget disposed while the callback was still waiting. When the callback resumed, it could try to start the success animation on a controller that Flutter had already disposed. That produced a real runtime crash. I fixed this with one shared disposed-state check before animation work, rather than adding separate guards around all seven controllers.",
          },
        ],
      },
      {
        id: "outcome",
        title: "What shipped",
        blocks: [
          {
            type: "paragraph",
            text: "I fixed 12 production issues before release, including guarding against rapid multi-taps by setting the lock before the first await, preventing setState after disposal using the disposed flag together with mounted, and wrapping the tap callback in a microtask so a synchronous exception does not escape into the widget tree.",
          },
          {
            type: "paragraph",
            text: "The animation system uses explicit Spring physics and per-state timings rather than relying on a single default duration. The success state also renders a 12-particle burst with randomized velocity and a 600ms fade. Haptic feedback is tied to state: light feedback on tap, a medium-then-light sequence on success, and heavy feedback on error. The package has zero third-party runtime dependencies and uses only the Flutter SDK at runtime. External-controller integration is documented for Riverpod, Bloc, GetX, and plain MVVM, so the package does not depend on a particular state-management library.",
          },
        ],
      },
      {
        id: "known-limitations",
        title: "What's left open",
        eyebrow: "Known limitations",
        blocks: [
          {
            type: "callout",
            title: "Known limitations",
            text: "There is no recorded feature that was explicitly deferred for a future version or cut from the package, so there is no specific v2 item to present as a known limitation.",
          },
        ],
      },
    ],
    closingQuote:
      "The hardest bug wasn't in the seven animation controllers. It was making sure none of them tried to animate after the widget was already gone.",
  },
} satisfies ProjectCaseStudy;
