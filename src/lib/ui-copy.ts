import type { Locale } from "@/lib/i18n";

export type UiCopy = {
  metadata: {
    defaultTitle: string;
    titleTemplate: string;
    description: string;
    openGraphDescription: string;
    twitterDescription: string;
    keywords: string[];
    notFoundTitle: string;
    notFoundDescription: string;
    workNotFoundTitle: string;
  };
  header: {
    skipToMain: string;
    brandAria: string;
    backToSelectedWork: string;
    primaryNavigationAria: string;
    navigation: {
      work: string;
      experience: string;
      about: string;
      contact: string;
    };
    home: string;
    resume: string;
    downloadResume: string;
    openUtilities: string;
    utilitiesDialog: string;
    utilitiesHeading: string;
    languageLabel: string;
    languageOptionLabels: Record<"en" | "ja", string>;
    switchLanguageLabel: string;
  };
  theme: {
    switchToDark: string;
    switchToLight: string;
  };
  launch: {
    title: string;
    skip: string;
    resolvingDependencies: string;
    gotDependencies: string;
    launching: string;
    builtAndLaunched: string;
  };
  footer: {
    navigationAria: string;
    email: string;
    builtWithCare: string;
    stack: string;
  };
  home: {
    heroPrimaryCta: string;
    heroSecondaryCta: string;
    heroLocation: string;
    proofAria: string;
    workEyebrow: string;
    workTitle: string;
    workMuted: string;
    workDescription: string;
    workCount: string;
    moreWorkCta: string;
    experienceEyebrow: string;
    experienceTitle: string;
    experienceMuted: string;
    experienceDescription: string;
    aiWorkflow: {
      eyebrow: string;
      title: string;
      titleMuted: string;
      description: string;
      descriptionEmphasis: string;
      cta: string;
      pipelineAria: string;
      testFailed: string;
      testPassed: string;
      planning: Array<{
        label: string;
        tool: string;
      }>;
      branches: Array<{
        task: string;
        steps: Array<{
          label: string;
          tool: string;
        }>;
      }>;
      merge: string;
      ship: {
        label: string;
        tool: string;
      };
    };
    technologyStackAria: string;
    collapseProjects: string;
    showProjects: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutMuted: string;
    aboutAchievementsLabel: string;
    beyondCode: string;
    beyondHeading: string;
    personalInterestsAria: string;
    personalNotes: Array<{
      label: string;
      text: string;
    }>;
    downloadResume: string;
    portraitAria: string;
    portraitAlt: string;
    quickMessage: {
      eyebrow: string;
      title: string;
      muted: string;
      description: string;
      textareaLabel: string;
      placeholder: string;
      keyboardAria: string;
      helper: string;
      send: string;
      sending: string;
      sent: string;
      emptyError: string;
      tooLongError: string;
      rateLimitError: string;
      deliveryError: string;
      notConfiguredError: string;
      honeypotLabel: string;
      characterCount: string;
    };
    contactEyebrow: string;
    contactTitle: string;
    contactDescription: string;
    contactScheduleLabel: string;
    contactScheduleHelper: string;
    contactScheduleFallbackAria: string;
  };
  projectCard: {
    technologiesAria: string;
    readCaseStudy: string;
    readCaseStudyAria: string;
  };
  projectVisual: {
    sync: {
      liveCollaboration: string;
      synced: string;
      today: string;
      designReview: string;
      nudgeAlex: string;
      teamSync: string;
      offlineQueue: string;
      realtimeChanges: string;
    };
    web: {
      label: string;
      headline: string;
      description: string;
      button: string;
      localeBadge: string;
      apmBadge: string;
    };
    operations: {
      overview: string;
      live: string;
      records: string;
      multiSite: string;
      attendance: string;
      automated: string;
      payroll: string;
      overtime: string;
      workflow: string;
      capability: string;
      status: string;
      rules: string;
      configured: string;
      excel: string;
      exportable: string;
      tracked: string;
    };
    learning: {
      deck: string;
      due: string;
      word: string;
      meaning: string;
      smartKanji: string;
      reading: string;
      remember: string;
      gotIt: string;
      forgot: string;
      queue: string;
      protected: string;
    };
  };
  work: {
    selectedWork: string;
    technologiesAria: string;
    factsAria: string;
    articleAria: string;
    role: string;
    experienceContext: string;
    clientCompany: string;
    articleLengthLabel: string;
    articleLength: string;
    articleMap: string;
    sectionsNavigationAria: string;
    contributionEyebrow: string;
    contributionTitle: string;
    nextCaseStudy: string;
    fallbackChallenge: string;
    fallbackApproach: string;
    fallbackOutcome: string;
    caseStudyAlt: string;
    viewSource: string;
    viewSourceAria: string;
  };
  moreWork: {
    eyebrow: string;
    title: string;
    description: string;
    backToHome: string;
  };
  notFound: {
    eyebrow: string;
    title: string;
    description: string;
    viewSelectedWork: string;
    returnHome: string;
  };
};

const en: UiCopy = {
  metadata: {
    defaultTitle: "Ehsan Ali — Software Engineer",
    titleTemplate: "%s — Ehsan Ali",
    description:
      "Software engineer building web, mobile, and backend products with TypeScript, React, Next.js, React Native, Node.js, and PostgreSQL.",
    openGraphDescription:
      "Dependable software for complex, real-world workflows across web, mobile, backend, and data-intensive systems.",
    twitterDescription: "Dependable software for complex, real-world workflows.",
    keywords: [
      "Ehsan Ali",
      "Software Engineer",
      "TypeScript",
      "React",
      "Next.js",
      "React Native",
      "Node.js",
    ],
    notFoundTitle: "Page not found",
    notFoundDescription: "The requested portfolio page could not be found.",
    workNotFoundTitle: "Work not found",
  },
  header: {
    skipToMain: "Skip to main content",
    brandAria: "Ehsan Ali, home",
    backToSelectedWork: "Back to selected work",
    primaryNavigationAria: "Primary navigation",
    navigation: {
      work: "Work",
      experience: "Experience",
      about: "About",
      contact: "Contact",
    },
    home: "Home",
    resume: "Resume",
    downloadResume: "Open resume",
    openUtilities: "Open navigation utilities",
    utilitiesDialog: "Navigation utilities",
    utilitiesHeading: "Navigation utilities",
    languageLabel: "Language",
    languageOptionLabels: {
      en: "EN",
      ja: "日本語",
    },
    switchLanguageLabel: "Switch language",
  },
  theme: {
    switchToDark: "Switch to dark theme",
    switchToLight: "Switch to light theme",
  },
  launch: {
    title: "originehsan-portfolio.vercel.app launch",
    skip: "Skip",
    resolvingDependencies: "Resolving dependencies...",
    gotDependencies: "Got dependencies!",
    launching: "Launching lib/main.dart on Pixel 8 in debug mode...",
    builtAndLaunched: "✓ Built and launched successfully.",
  },
  footer: {
    navigationAria: "Footer navigation",
    email: "Email",
    builtWithCare: "Designed and built with care.",
    stack: "Next.js · HeroUI · TypeScript",
  },
  home: {
    heroPrimaryCta: "View selected work",
    heroSecondaryCta: "Email me",
    heroLocation: "India · Open to software engineering roles",
    proofAria: "Selected engineering metrics",
    workEyebrow: "Selected work",
    workTitle: "Built for real constraints.",
    workMuted: "Designed to hold up.",
    workDescription:
      "Three products that show how I approach learning systems, synchronization, multilingual experiences, and reliable delivery.",
    workCount: "03 case studies",
    moreWorkCta: "View more work",
    experienceEyebrow: "Experience",
    experienceTitle: "Product delivery,",
    experienceMuted: "from interface to infrastructure.",
    experienceDescription:
      "Experience across client products, internal platforms, cloud operations, and real-time research systems.",
    aiWorkflow: {
      eyebrow: "AI workflow",
      title: "Check how I use AI to speed up",
      titleMuted: "development.",
      description: "I use AI like an engineering team around me.",
      descriptionEmphasis:
        "One agent helps plan, others implement, others test, one tries to break the system, and complex work.",
      cta: "View my full setup",
      pipelineAria: "AI workflow from brainstorm to task planning with AO coordination, branching into three tasks. T3 fails its first test, returns through build and review, passes its second test, then all tasks merge through git and ship after GitHub Actions verification",
      testFailed: "Test failed",
      testPassed: "Test passed",
      planning: [
        { label: "Brainstorm", tool: "Claude Opus" },
        { label: "Master PRD", tool: "Spec Kit" },
        { label: "Tasks", tool: "Beads + AO" },
      ],
      branches: [
        {
          task: "t1",
          steps: [
            { label: "Build", tool: "Codex + Opus" },
            { label: "Review", tool: "Chaos pass" },
            { label: "Test", tool: "Sonnet" },
          ],
        },
        {
          task: "t2",
          steps: [
            { label: "Build", tool: "Codex + Opus" },
            { label: "Review", tool: "Chaos pass" },
            { label: "Test", tool: "Sonnet" },
          ],
        },
        {
          task: "t3",
          steps: [
            { label: "Build", tool: "Codex + Opus" },
            { label: "Review", tool: "Chaos pass" },
            { label: "Test", tool: "Sonnet" },
          ],
        },
      ],
      merge: "Git merge",
      ship: { label: "Ship", tool: "GitHub Actions" },
    },
    technologyStackAria: "{name} technology stack",
    collapseProjects: "Collapse projects",
    showProjects: "Show projects",
    aboutEyebrow: "About",
    aboutTitle: "Curiosity became craft,",
    aboutMuted: "and craft became my work.",
    aboutAchievementsLabel: "Achievements",
    beyondCode: "Beyond code",
    beyondHeading: "Courts Cuisine Curiosity.",
    personalInterestsAria: "Personal interests",
    personalNotes: [
      {
        label: "Cricket & badminton",
        text: "Cricket is actually my favorite sport. I usually play as a bowling all-rounder whenever I can get a full match together. That became harder to manage in college, so badminton ended up becoming my regular sport instead. The games are shorter and the courts are easier to find. I have genuinely started enjoying it for its own sake too, especially working on my backhand.",
      },

      {
        label: "Food & Fun ",
        text: "I watch a lot of travel vlogs, mostly because I like seeing how differently people live and what they eat. That is how Lebanese food first caught my attention. It feels pretty underrated to me. I have tried falafel, hummus, and shawarma in Delhi, and I am still curious to see how they compare with the food I grew up eating.",
      },

      {
        label: "Lansdowne",
        text: "I once took a trip to Lansdowne with a group of friends I was not especially close to, so it was my first time traveling like that. I liked how peaceful the hills felt, but what stuck with me was how different everyday life was compared with the plains. Even getting to a market meant going much farther than I was used to. And somehow, a plate of Maggi cost ₹150 there. Back home, it is usually around ₹30.",
      },

    ],
    downloadResume: "Open resume",
    portraitAria: "Portrait and profile summary",
    portraitAlt: "Ehsan Ali, software engineer",
    quickMessage: {
      eyebrow: "Anonymous message",
      title: "Type something here",
      muted: "and press return.",
      description:
        "A simple one-way note. No email, no registration, no reply field.",
      textareaLabel: "Message",
      placeholder: "Type a quick note...",
      keyboardAria: "Mechanical keyboard message input",
      helper: "Press Return to send. The keyboard responds to physical keys too.",
      send: "Send message",
      sending: "Sending...",
      sent: "Thanks. Your message was sent.",
      emptyError: "Write a message before sending.",
      tooLongError: "Keep the message under 500 characters.",
      rateLimitError: "Please wait a little before sending another message.",
      deliveryError: "I could not send that message. Please try again.",
      notConfiguredError: "Message delivery is not configured yet.",
      honeypotLabel: "Website",
      characterCount: "{count}/500",
    },
    contactEyebrow: "Let’s build something dependable",
    contactTitle: "Looking for an engineer who can own the details?",
    contactDescription:
      "I’m open to software engineering roles across product, platform, web, and mobile teams.",
    contactScheduleLabel: "Schedule a 30-minute quick chat",
    contactScheduleHelper: "Google Meet · Times shown in your timezone",
    contactScheduleFallbackAria:
      "Open Google Calendar to schedule a 30-minute quick chat (opens in a new tab)",
  },
  projectCard: {
    technologiesAria: "{title} technologies",
    readCaseStudy: "View case study",
    readCaseStudyAria: "Read the {title} case study",
  },
  projectVisual: {
    sync: {
      liveCollaboration: "Live collaboration",
      synced: "Synced",
      today: "Today",
      designReview: "Design review",
      nudgeAlex: "Notify teammate",
      teamSync: "Team sync",
      offlineQueue: "offline queue · 03",
      realtimeChanges: "Realtime changes",
    },
    web: {
      label: "PRODUCT SITE",
      headline: "Multilingual product experience.",
      description: "Region-ready content on a tested component foundation.",
      button: "Explore content",
      localeBadge: "EN · JP",
      apmBadge: "APM · healthy",
    },
    operations: {
      overview: "Workforce overview",
      live: "Live",
      records: "Records",
      multiSite: "Multi-site",
      attendance: "Attendance",
      automated: "Automated",
      payroll: "Payroll",
      overtime: "Overtime",
      workflow: "Workflow",
      capability: "Capability",
      status: "Status",
      rules: "Rules",
      configured: "Configured",
      excel: "Excel",
      exportable: "Exportable",
      tracked: "Tracked",
    },
    learning: {
      deck: "Study deck",
      due: "Due today",
      word: "食事",
      meaning: "meal",
      smartKanji: "Smart Kanji",
      reading: "食 · しょく",
      remember: "I remember",
      gotIt: "Got it",
      forgot: "Forgot",
      queue: "Review queue",
      protected: "schedule preserved",
    },
  },
  work: {
    selectedWork: "Selected work",
    technologiesAria: "{title} technologies",
    factsAria: "{title} project facts",
    articleAria: "{title} case study article",
    role: "Role",
    experienceContext: "Experience context",
    clientCompany: "Client / company",
    articleLengthLabel: "Article length",
    articleLength: "{count} sections",
    articleMap: "Article map",
    sectionsNavigationAria: "{title} case study sections",
    contributionEyebrow: "My contribution",
    contributionTitle: "What I owned across this build.",
    nextCaseStudy: "Next case study",
    fallbackChallenge: "The challenge",
    fallbackApproach: "The approach",
    fallbackOutcome: "The outcome",
    caseStudyAlt: "{title} case study",
    viewSource: "View source",
    viewSourceAria: "View the {title} source code on GitHub (opens in a new tab)",
  },
  moreWork: {
    eyebrow: "More work",
    title: "Beyond the featured case studies.",
    description:
      "Personal and open-source projects, written up with the same honesty about what broke as the featured work above.",
    backToHome: "Back to home",
  },
  notFound: {
    eyebrow: "404 · Page not found",
    title: "This route doesn’t exist.",
    description:
      "The address may have changed, or the page may never have existed. Ehsan’s selected work and verified experience are still available from the portfolio.",
    viewSelectedWork: "View selected work",
    returnHome: "Return home",
  },
};

export const uiCopyByLocale: Record<Locale, UiCopy> = {
  en,
  ja: {
    metadata: {
      defaultTitle: "Ehsan Ali — ソフトウェアエンジニア",
      titleTemplate: "%s — Ehsan Ali",
      description:
        "TypeScript、React、Next.js、React Native、Node.js、PostgreSQLで、Web、モバイル、バックエンドのプロダクトを作るソフトウェアエンジニアです。",
      openGraphDescription:
        "Web、モバイル、バックエンド、データを扱う現場で、複雑な業務に使える信頼性の高いソフトウェアを作ります。",
      twitterDescription: "複雑な現場の仕事に向けた、信頼できるソフトウェア。",
      keywords: [
        "Ehsan Ali",
        "ソフトウェアエンジニア",
        "TypeScript",
        "React",
        "Next.js",
        "React Native",
        "Node.js",
      ],
      notFoundTitle: "ページが見つかりません",
      notFoundDescription: "指定されたポートフォリオページは見つかりませんでした。",
      workNotFoundTitle: "実績が見つかりません",
    },
    header: {
      skipToMain: "本文へ移動",
      brandAria: "Ehsan Ali、ホーム",
      backToSelectedWork: "主な実績に戻る",
      primaryNavigationAria: "メインナビゲーション",
      navigation: {
        work: "実績",
        experience: "経験",
        about: "紹介",
        contact: "連絡",
      },
      home: "ホーム",
      resume: "履歴書",
      downloadResume: "履歴書を開く",
      openUtilities: "ナビゲーションメニューを開く",
      utilitiesDialog: "ナビゲーションメニュー",
      utilitiesHeading: "ナビゲーションメニュー",
      languageLabel: "言語",
      languageOptionLabels: {
        en: "EN",
        ja: "日本語",
      },
      switchLanguageLabel: "言語を切り替える",
    },
    theme: {
      switchToDark: "ダークテーマに切り替える",
      switchToLight: "ライトテーマに切り替える",
    },
    launch: {
      title: "originehsan-portfolio.vercel.app 起動",
      skip: "スキップ",
      resolvingDependencies: "依存関係を解決中...",
      gotDependencies: "依存関係を取得しました！",
      launching: "lib/main.dartをPixel 8のデバッグモードで起動中...",
      builtAndLaunched: "✓ ビルドして起動しました。",
    },
    footer: {
      navigationAria: "フッターナビゲーション",
      email: "メール",
      builtWithCare: "細部まで大切に設計し、実装しました。",
      stack: "Next.js · HeroUI · TypeScript",
    },
    home: {
      heroPrimaryCta: "主な実績を見る",
      heroSecondaryCta: "メールする",
      heroLocation: "インド · ソフトウェアエンジニアの仕事を探しています",
      proofAria: "主なエンジニアリング指標",
      workEyebrow: "主な実績",
      workTitle: "現場の制約に向き合って作りました。",
      workMuted: "長く使えることを大切に。",
      workDescription:
        "学習システム、同期、多言語体験、安定したリリースにどう取り組んだかを示す3つのプロダクトです。",
      workCount: "03 ケーススタディ",
      moreWorkCta: "その他の実績を見る",
      experienceEyebrow: "経験",
      experienceTitle: "プロダクト開発を、",
      experienceMuted: "画面から基盤まで。",
      experienceDescription:
        "クライアント向けプロダクト、社内基盤、クラウド運用、リアルタイム研究システムでの経験があります。",
      aiWorkflow: {
        eyebrow: "AIワークフロー",
        title: "AIで開発をどう",
        titleMuted: "速くしているか。",
        description: "AIを、自分を支えるエンジニアリングチームのように使っています。",
        descriptionEmphasis:
          "あるエージェントが計画を助け、ほかが実装とテストを担当し、別のエージェントがシステムを壊そうと試みます。複雑な作業はGitとCIを中心にしたオーケストレーションループで扱います。",
        cta: "セットアップ全体を見る",
        pipelineAria: "ブレストからAOで調整したタスク計画へ進み、3つのタスクへ分岐するAIワークフロー。T3は最初のテストに失敗し、実装とレビューに戻り、2回目のテストに合格してから、すべてのタスクをGitでマージし、GitHub Actionsの検証後に公開します",
        testFailed: "テストに失敗",
        testPassed: "テストに合格",
        planning: [
          { label: "ブレスト", tool: "Claude Opus" },
          { label: "Master PRD", tool: "Spec Kit" },
          { label: "タスク", tool: "Beads + AO" },
        ],
        branches: [
          {
            task: "t1",
            steps: [
              { label: "実装", tool: "Codex + Opus" },
              { label: "レビュー", tool: "Chaos pass" },
              { label: "テスト", tool: "Sonnet" },
            ],
          },
          {
            task: "t2",
            steps: [
              { label: "実装", tool: "Codex + Opus" },
              { label: "レビュー", tool: "Chaos pass" },
              { label: "テスト", tool: "Sonnet" },
            ],
          },
          {
            task: "t3",
            steps: [
              { label: "実装", tool: "Codex + Opus" },
              { label: "レビュー", tool: "Chaos pass" },
              { label: "テスト", tool: "Sonnet" },
            ],
          },
        ],
        merge: "Gitマージ",
        ship: { label: "公開", tool: "GitHub Actions" },
      },
      technologyStackAria: "{name} の技術スタック",
      collapseProjects: "プロジェクトを閉じる",
      showProjects: "プロジェクトを見る",
      aboutEyebrow: "紹介",
      aboutTitle: "好奇心が技術になり、",
      aboutMuted: "技術が仕事になりました。",
      aboutAchievementsLabel: "実績",
      beyondCode: "コード以外",
      beyondHeading: "コート、料理、好奇心",
      personalInterestsAria: "個人的な関心",
      personalNotes: [
        {
          label: "クリケットとバドミントン",
          text: "実はクリケットが一番好きなスポーツで、試合が組めるときはボウリング・オールラウンダーとしてプレーします。大学生活で時間を合わせるのが難しくなり、代わりにバドミントンが定番になりました。試合時間が短く、コートも近いので。今ではバドミントン自体が本当に好きになっていて、特にバックハンドのショットがお気に入りです。",
        },
        {
          label: "レバノン料理",
          text: "旅行系のVlogをよく見ていて、単純に人によって暮らし方や食生活がどれだけ違うのかを見るのが好きです。そうしてレバノン料理に興味を持つようになりました — もっと評価されていい料理だと思います。デリーでファラフェル、フムス、シャワルマを試してみて、自分が食べて育った味とどう違うのか気になっています。",
        },
        {
          label: "ランズダウン",
          text: "それほど親しくない友人グループとランズダウンへ旅行したことがあります — そうした形で旅をするのは初めてでした。山あいは静かで、平地とは日常の様子がまるで違うことを実感した最初の経験でした。市場までの距離も平地よりずっと遠くて。あと、Maggi一皿が150ルピーもしました。地元だとだいたい30ルピーくらいです。",
        },
      ],
      downloadResume: "履歴書を開く",
      portraitAria: "写真とプロフィール概要",
      portraitAlt: "Ehsan Ali、ソフトウェアエンジニア",
      quickMessage: {
        eyebrow: "匿名メッセージ",
        title: "ここに入力して",
        muted: "Returnで送信。",
        description:
          "シンプルな一方向のメッセージです。メール、登録、返信先は不要です。",
        textareaLabel: "メッセージ",
        placeholder: "短いメッセージを入力...",
        keyboardAria: "メカニカルキーボードのメッセージ入力",
        helper: "Returnで送信できます。物理キーボードにも反応します。",
        send: "メッセージを送る",
        sending: "送信中...",
        sent: "ありがとうございます。メッセージを送信しました。",
        emptyError: "送信前にメッセージを入力してください。",
        tooLongError: "メッセージは500文字以内にしてください。",
        rateLimitError: "少し待ってから、もう一度送信してください。",
        deliveryError: "送信できませんでした。もう一度お試しください。",
        notConfiguredError: "メッセージ送信はまだ設定されていません。",
        honeypotLabel: "Webサイト",
        characterCount: "{count}/500",
      },
      contactEyebrow: "信頼できるものを一緒に作りましょう",
      contactTitle: "細部まで責任を持てるエンジニアをお探しですか？",
      contactDescription:
        "プロダクト、プラットフォーム、Web、モバイルのチームで、ソフトウェアエンジニアの仕事を探しています。",
      contactScheduleLabel: "30分のクイックチャットを予約",
      contactScheduleHelper: "Google Meet · お使いのタイムゾーンで表示",
      contactScheduleFallbackAria:
        "Google Calendarで30分のクイックチャットを予約する（新しいタブで開きます）",
    },
    projectCard: {
      technologiesAria: "{title} の技術",
      readCaseStudy: "ケーススタディを見る",
      readCaseStudyAria: "{title} のケーススタディを読む",
    },
    projectVisual: {
      sync: {
        liveCollaboration: "リアルタイム共同作業",
        synced: "同期済み",
        today: "今日",
        designReview: "デザイン確認",
        nudgeAlex: "Alexに通知",
        teamSync: "チーム同期",
        offlineQueue: "オフラインキュー · 03",
        realtimeChanges: "リアルタイム変更",
      },
      web: {
        label: "PRODUCT SITE",
        headline: "多言語のプロダクト体験。",
        description: "地域別コンテンツを、テスト済みの部品で支える構成。",
        button: "内容を見る",
        localeBadge: "EN · JP",
        apmBadge: "APM · 良好",
      },
      operations: {
        overview: "人員管理の概要",
        live: "稼働中",
        records: "記録",
        multiSite: "複数拠点",
        attendance: "勤怠",
        automated: "自動化",
        payroll: "給与",
        overtime: "残業",
        workflow: "フロー",
        capability: "機能",
        status: "状態",
        rules: "ルール",
        configured: "設定済み",
        excel: "Excel",
        exportable: "出力可",
        tracked: "記録中",
      },
      learning: {
        deck: "学習デッキ",
        due: "今日の復習",
        word: "食事",
        meaning: "食事",
        smartKanji: "Smart Kanji",
        reading: "食 · しょく",
        remember: "覚えた",
        gotIt: "できた",
        forgot: "忘れた",
        queue: "復習キュー",
        protected: "予定を保持",
      },
    },
    work: {
      selectedWork: "主な実績",
      technologiesAria: "{title} の技術",
      factsAria: "{title} のプロジェクト情報",
      articleAria: "{title} のケーススタディ記事",
      role: "役割",
      experienceContext: "経験の文脈",
      clientCompany: "クライアント / 会社",
      articleLengthLabel: "記事の長さ",
      articleLength: "{count} セクション",
      articleMap: "記事マップ",
      sectionsNavigationAria: "{title} のケーススタディセクション",
      contributionEyebrow: "担当したこと",
      contributionTitle: "この開発で私が担当した範囲。",
      nextCaseStudy: "次のケーススタディ",
      fallbackChallenge: "課題",
      fallbackApproach: "取り組み",
      fallbackOutcome: "結果",
      caseStudyAlt: "{title} のケーススタディ",
      viewSource: "ソースコードを見る",
      viewSourceAria: "{title} のソースコードをGitHubで見る（新しいタブで開きます）",
    },
    moreWork: {
      eyebrow: "その他の実績",
      title: "注目のケーススタディ以外にも。",
      description:
        "個人開発やオープンソースのプロジェクトも、上記の注目のケーススタディと同じように、うまくいかなかった点も含めて正直に書いています。",
      backToHome: "ホームに戻る",
    },
    notFound: {
      eyebrow: "404 · ページが見つかりません",
      title: "このページは存在しません。",
      description:
        "URLが変わったか、ページが作成されていない可能性があります。Ehsanの主な実績と経験はポートフォリオから確認できます。",
      viewSelectedWork: "主な実績を見る",
      returnHome: "ホームに戻る",
    },
  },
};

export function formatCopy(template: string, values: Record<string, string | number>) {
  return Object.entries(values).reduce(
    (result, [key, value]) => result.replaceAll(`{${key}}`, String(value)),
    template,
  );
}
