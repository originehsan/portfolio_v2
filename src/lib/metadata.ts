import type { Metadata, Viewport } from "next"; 
 
import { 
  getAlternateLanguages, 
  getHomePath, 
  getMoreWorkPath, 
  getSetupPath, 
  type Locale, 
} from "@/lib/i18n"; 
import { getSiteUrl } from "@/lib/site"; 
import { uiCopyByLocale } from "@/lib/ui-copy"; 
 
export function getRootMetadata(locale: Locale): Metadata { 
  const siteUrl = getSiteUrl(); 
  const ui = uiCopyByLocale[locale]; 
  const canonical = getHomePath(locale); 
 
  return { 
    metadataBase: new URL(siteUrl), 
    title: { 
      default: ui.metadata.defaultTitle, 
      template: ui.metadata.titleTemplate, 
    }, 
    description: ui.metadata.description, 
    keywords: ui.metadata.keywords, 
    authors: [{ name: "Ehsan Ali", url: siteUrl }], 
    creator: "Ehsan Ali", 
    alternates: { 
      canonical, 
      languages: getAlternateLanguages("/"), 
    }, 
    openGraph: { 
      type: "website", 
      url: canonical, 
      siteName: "Ehsan Ali", 
      title: ui.metadata.defaultTitle, 
      description: ui.metadata.openGraphDescription, 
      images: [ 
        { 
          url: "/og.jpg", 
          width: 1200, 
          height: 630, 
          alt: ui.metadata.defaultTitle, 
        }, 
      ], 
    }, 
    twitter: { 
      card: "summary_large_image", 
      title: ui.metadata.defaultTitle, 
      description: ui.metadata.twitterDescription, 
      images: ["/og.jpg"], 
    }, 
    robots: { index: true, follow: true }, 
  }; 
} 
 
export function getHomeMetadata(locale: Locale): Metadata { 
  return getRootMetadata(locale); 
} 
 
export function getSetupMetadata(locale: Locale): Metadata { 
  const canonical = getSetupPath(locale); 
  const title = locale === "ja" ? "セットアップとAIワークフロー" : "Setup and AI Workflow"; 
  const description = 
    locale === "ja" 
      ? "Ehsan AliがClaudeとGitHub Copilotをどのように活用しているか、そしてコンテキスト管理と小さく検証されたステップによって、どのように作業を整理しているかについて。" 
      : "How Ehsan Ali uses Claude and GitHub Copilot while building, and how the work stays organized through context management and small, verified steps."; 
  const ogTitle = locale === "ja" ? `${title} - Ehsan Ali` : "Setup and AI Workflow - Ehsan Ali"; 
 
  return { 
    title, 
    description, 
    alternates: { 
      canonical, 
      languages: getAlternateLanguages("/setup"), 
    }, 
    openGraph: { 
      type: "website", 
      url: canonical, 
      title: ogTitle, 
      description, 
      images: [ 
        { 
          url: "/og.jpg", 
          width: 1200, 
          height: 630, 
          alt: ogTitle, 
        }, 
      ], 
    }, 
    twitter: { 
      card: "summary_large_image", 
      title, 
      description, 
      images: ["/og.jpg"], 
    }, 
  }; 
} 
 
export function getMoreWorkMetadata(locale: Locale): Metadata { 
  const canonical = getMoreWorkPath(locale); 
  const title = locale === "ja" ? "その他の実績" : "More work"; 
  const description = 
    locale === "ja" 
      ? "注目のケーススタディ以外の、Ehsan Aliによる個人開発・オープンソースプロジェクト。" 
      : "Personal and open-source projects from Ehsan Ali, beyond the featured case studies."; 
  const ogTitle = locale === "ja" ? `${title} - Ehsan Ali` : "More work - Ehsan Ali"; 
 
  return { 
    title, 
    description, 
    alternates: { 
      canonical, 
      languages: getAlternateLanguages("/work"), 
    }, 
    openGraph: { 
      type: "website", 
      url: canonical, 
      title: ogTitle, 
      description, 
      images: [ 
        { 
          url: "/og.jpg", 
          width: 1200, 
          height: 630, 
          alt: ogTitle, 
        }, 
      ], 
    }, 
    twitter: { 
      card: "summary_large_image", 
      title, 
      description, 
      images: ["/og.jpg"], 
    }, 
  }; 
} 
 
export const viewport: Viewport = { 
  width: "device-width", 
  initialScale: 1, 
  colorScheme: "light dark", 
  themeColor: [ 
    { media: "(prefers-color-scheme: light)", color: "#f5f5f5" }, 
    { media: "(prefers-color-scheme: dark)", color: "#060607" }, 
  ], 
}; 