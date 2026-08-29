import type { ProjectCaseStudy } from "@/lib/portfolio-types";

export const paramparaAi = {
  slug: "parampara-ai",
  title: "Parampara AI",
  kicker: "Conversational AI / Voice Agent",
  cardHeadline: "Parampara AI",
  summary:
    "Parampara AI lets you talk to an archived master craftsperson instead of reading a recipe. You ask a question out loud, and the character answers in her own voice, grounded in the project's knowledge base and able to use context from earlier turns. The build implements one character end to end: \"Rajasthani Achaar Wali Amma,\" teaching mango pickle making through a RAG pipeline with Qdrant, Gemini for reasoning, and Rime for Hindi speech synthesis.",
  // role/experienceContext/contributions describe ONLY Ehsan's own work on this
  // 4-person team project. The RAG pipeline, retrieval system, and backend were
  // built by teammate Abhinav Singh per the project README. See the "my-role"
  // section below and docs/design-system/content.md's evidence rules.
  role: "Repository setup, real-time voice prototype (LiveKit), demo recording",
  experienceContext:
    "Collaborative project with a 4-person team, with distinct individual contributions",
  client: "Team project",
  technologies: ["LiveKit", "Qdrant", "Gemini API", "Rime"],
  challenge:
    "The team needed a voice AI that could answer in a specific character's voice, stay grounded in the project's knowledge base, and retain context across a conversation rather than treating each question as an isolated query.",
  approach:
    "The team built a RAG pipeline over Qdrant with a second collection for per-session memory, Gemini for grounded in-character reasoning, and Rime for Hindi speech synthesis. A partial-seeding retrieval bug was found and fixed during the build, taking retrieval from 8 of 17 knowledge chunks to all 17.",
  outcome:
    "One character, \"Rajasthani Achaar Wali Amma,\" was implemented end to end, with retrieval, memory, and voice synthesis working together.",
  contributions: [
    "Repository setup and project structure",
    "Real-time voice prototype using LiveKit (WebRTC duplex voice)",
    "Demo recording",
  ],
  metrics: [
    { value: "17 chunks", label: "knowledge base" },
    { value: "2 collections", label: "Qdrant retrieval + session memory" },
    {
      value: "8/17 → 17/17",
      label: "knowledge chunks fixed to be retrievable",
    },
  ],
  visual: "screenshot",
  visualLabel:
    "Parampara AI voice-agent demo: a RAG-grounded in-character conversation with Qdrant memory and Hindi speech synthesis by Rime.",
  repoUrl: "https://github.com/originehsan/Agentic_Achar",
  screenshot: {
    src: "/images/projects/parampara-ai/cover.png",
    alt: "Parampara AI conversational interface",
  },
  caseStudy: {
    oneLineSummary:
      "Parampara AI is a voice agent that lets users have a contextual conversation with a craftsperson character. This case study separates the team's pipeline from the real-time voice prototype I personally built.",
    sections: [
      {
        id: "overview",
        title: "Overview",
        blocks: [
          {
            type: "paragraph",
            text: "Parampara AI lets you talk to an archived master craftsperson instead of reading a recipe. You ask a question out loud, and the character answers in her own voice, grounded in the project's knowledge base and able to use context from earlier turns. The build implements one character end to end: \"Rajasthani Achaar Wali Amma,\" teaching mango pickle making.",
          },
        ],
      },
      {
        id: "team-build",
        title: "How the team's pipeline works",
        eyebrow: "The pipeline",
        blocks: [
          {
            type: "paragraph",
            text: "Every question is embedded and matched against a 17-chunk knowledge base in Qdrant. A second Qdrant collection stores per-session conversation memory, allowing later questions to retrieve relevant context from earlier turns. Gemini generates a short, grounded, in-character reply, and Rime synthesizes it as Hindi speech using a Coda voice model.",
          },
          {
            type: "paragraph",
            text: "A retrieval bug was found and fixed during the build. A partial-seeding issue meant only 8 of 17 knowledge chunks were retrievable, causing some correct questions to return \"I don't remember that.\" The fix compared stored chunk IDs against the full knowledge base and backfilled the missing chunks, taking retrieval from 8/17 to 17/17.",
          },
        ],
      },
      {
        id: "my-role",
        title: "What I actually built",
        eyebrow: "My role",
        blocks: [
          {
            type: "paragraph",
            text: "I owned repository setup, built a real-time voice prototype using LiveKit to explore a live WebRTC duplex voice experience as an alternative to the team's turn-based pipeline, and recorded the demo.",
          },
        ],
      },
      {
        id: "honest-scope",
        title: "What this prototype isn't",
        eyebrow: "Honest scope",
        blocks: [
          {
            type: "callout",
            title: "Honest scope",
            text: "The LiveKit prototype is exploratory and is separate from the team's main pipeline. Its retrieval hook is not wired to the team's Qdrant knowledge base, so it does not provide the grounding or session memory implemented in the main pipeline. The knowledge base is also synthetic and written in an interview style rather than derived from a real transcribed conversation.",
          },
        ],
      },
    ],
    closingQuote:
      "The team's pipeline handles grounding and conversation memory. My prototype explores how the same character could work in a live, two-way voice conversation.",
  },
} satisfies ProjectCaseStudy;