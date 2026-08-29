import { homeContent as en } from "./content";
import type { ExperienceItem, PortfolioContent, ProjectMetric, SocialLink } from "@/lib/portfolio-types";
import type { Locale } from "@/lib/i18n";
import { caseStudies } from "@/app/_pages/work/_data/case-studies";
import { getLocalizedCaseStudies, jaProjectTranslations } from "@/app/_pages/work/_data/case-studies/locales";

const jaSocialLinks: SocialLink[] = en.socialLinks.map((link) => ({
  ...link,
  ariaLabel:
    link.label === "GitHub"
      ? "GitHubでEhsan Aliを見る（新しいタブで開きます）"
      : link.label === "LinkedIn"
        ? "LinkedInでEhsan Aliを見る（新しいタブで開きます）"
        : "LeetCodeでEhsan Aliを見る（新しいタブで開きます）",
}));

const jaProofMetrics: ProjectMetric[] = [
  { value: "最終学年", label: "コンピューターサイエンス専攻の学生" },
  { value: "モバイル & バックエンド", label: "Flutter、Node.js、REST API" },
  { value: "生成AI", label: "RAGパイプラインとLLM連携" },
  { value: "240+", label: "pub.devパッケージの累計ダウンロード数" },
  { value: "1400+", label: "CodeChefレーティング" },
];

const jaExperience: ExperienceItem[] = [
  {
    ...en.experience[0],
    role: "アプリリード",
    period: "2024年10月 - 現在",
    location: "AKGEC技術系サークル · ガジアバード",
    highlights: [
      "1年でApp Leadに昇格し、データ構造・アルゴリズム・システム設計の基礎について20人以上の後輩を指導",
      "300人以上の学生向け技術イベントを主導し、学生チームと共に企画から実施までを担当",
    ],
  },
  {
    ...en.experience[1],
    role: "ソフトウェア開発インターン",
    period: "2025年7月 - 8月",
    location: "リモート",
    highlights: [
      "10,000人以上の顧客が利用するクロスプラットフォームアプリ向けにFlutter UIモジュールを構築し、REST APIを統合。JSONレスポンスをDartモデルにマッピングし、各画面のローディング・成功・エラー状態を実装",
    ],
  },
];

const jaAchievements: string[] = [
  "最終学年のうちにpub.devでオープンソースのDartパッケージを2つ公開し、累計240件以上のダウンロードを獲得",
  "CodeChefで1400以上のレーティング、LeetCodeで250問以上を解答",
  "ICAC（Inter Campus Algorithmic Cup）決勝でトップ10入賞",
  "Shiv Nadar University主催のBreeze Hackathonでトップ5入賞 — 音声IVRによる旅行プランナー「RoamGini」を開発",
];

export const portfolioContentByLocale: Record<Locale, PortfolioContent> = {
  en: { ...en, projects: caseStudies },
  ja: {
    ...en,
    profile: {
      ...en.profile,
      role: "ソフトウェアエンジニア",
      heroEyebrow: "ソフトウェアエンジニア · Web・モバイル・バックエンド",
      heroTitle: "信頼できるソフトウェアを作ります",
      heroAccent: "複雑な現場の仕事のために。",
      rotatingRoles: ["モバイルアプリ", "生成AI", "バックエンド"],
      heroDescription:
        "Ehsan Aliです。Web、モバイル、バックエンド、データを扱うシステムを横断して働くソフトウェアエンジニアです。",
      about:
        "Ehsan Aliです。Ajay Kumar Garg Engineering Collegeでコンピューターサイエンスを専攻する最終学年の学生で、**モバイルアプリ**、**生成AI**、**バックエンド**を横断して開発しています。pub.devで2つのDartパッケージを公開しており、**累計240件以上のダウンロード**があります。現在は競技プログラミングの分析プラットフォーム「**Magnus**」を開発中です。AKGECの技術系サークルであるTeam Conatusで**App Lead**を務め、アプリ開発、データ構造とアルゴリズム、システム設計について**20人以上の後輩**を指導しています。実際に人が使うものを作り続けられる**SDE・モバイルアプリケーション開発者**のインターンからフルタイム登用（**PPO**）の機会を探しています。",
      education:
        "コンピューターサイエンス工学 学士（B.Tech） · Ajay Kumar Garg Engineering College · 2023年10月 – 現在",
    },
    socialLinks: jaSocialLinks,
    proofMetrics: jaProofMetrics,
    experience: jaExperience,
    achievements: jaAchievements,
    projects: getLocalizedCaseStudies(jaProjectTranslations),
    skillGroups: [
      { ...en.skillGroups[0], label: "言語" },
      { ...en.skillGroups[1], label: "Web・モバイル" },
      { ...en.skillGroups[2], label: "バックエンド・データ" },
      { ...en.skillGroups[3], label: "デリバリー" },
    ],
  },
};
