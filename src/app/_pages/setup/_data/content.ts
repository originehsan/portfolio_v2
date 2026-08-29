export type SetupContent = {
  hero: {
    title: string;
    backHome: string;
  };
  workflow: {
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
  };
  build: {
    eyebrow: string;
    heading: string;
    paragraphs: readonly string[];
  };
  meta: {
    name: string;
    description: string;
  };
};

export const setupContent: SetupContent = {
  hero: {
    title: "Setup and AI Workflow",
    backHome: "Back home",
  },
  workflow: {
    eyebrow: "Tooling",
    heading: "Tools in my workflow",
    paragraphs: [
      "**Claude** is the tool I reach for most while building. I use it for architecture decisions, for writing and reviewing code, and for working through bugs step by step rather than guessing at a fix and hoping it holds.",
      "**GitHub Copilot** handles inline completion, mostly for the repetitive parts — the boilerplate that shows up constantly in Flutter, where a lot of widget and state code follows the same shape every time.",
      "For anything security- or correctness-critical, I don't rely on a single model's answer. I'll run the same architecture question through a few independent LLMs before writing any code, then look at where they agree and where they don't. Disagreement is usually more useful than agreement — it tells me exactly where to think harder before committing to an approach.",
    ],
  },
  build: {
    eyebrow: "Process",
    heading: "How I build: keep context stable, keep the work small",
    paragraphs: [
      "For anything beyond a small change, I keep the project context separate from the task I'm working on. In **Claude Projects**, I keep the architecture, the decisions already made, the constraints, and the current state of the project together in one place. Individual changes get their own focused chat instead of getting folded into one long conversation that slowly turns into the entire project history.",
      "On a recent build, I broke the work into small, independently verified steps instead of working through a long list of changes at once. Each step started from wherever the project actually was, changed exactly one clearly defined thing, and had its own verification check before I moved to the next one. When something did go wrong later, it was much easier to trace back to the specific step that caused it, instead of working backward through a pile of unrelated changes.",
      "Performance work follows the same instinct. On one project, I started with a list of 38-plus possible optimizations, then tested each one against how the app was actually being used rather than how it looked on paper. Thirty of them made the cut. The rest got left out — not because they were wrong, but because they were only on the list in the first place because they show up on every generic best-practices checklist, not because this app actually needed them.",
    ],
  },
  meta: {
    name: "Setup and AI Workflow",
    description:
      "How Ehsan Ali uses Claude and GitHub Copilot while building, and how the work stays organized through context management and small, verified steps.",
  },
};
