import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/container";
import { JsonLd } from "@/components/json-ld";
import { SiteFooter } from "@/components/site-footer";
import { ScrollAccent } from "@/components/scroll-accent";
import { setupContentByLocale } from "./_data/locales";
import { getHomePath, getSetupPath, type Locale } from "@/lib/i18n";
import { getPortfolioContent } from "@/lib/portfolio";
import { getSiteUrl } from "@/lib/site";
import { uiCopyByLocale } from "@/lib/ui-copy";

/** Wrap any phrase in **double asterisks** to render it bold. */
function richText(input: string) {
  return input.split(/(\*\*[^*]+\*\*)/g).map((part, index) =>
    part.startsWith("**") && part.endsWith("**") ? (
      <strong key={index}>{part.slice(2, -2)}</strong>
    ) : (
      part
    ),
  );
}

function SetupEyebrow({
  anchor,
  children,
  fallback = false,
}: {
  anchor: string;
  children: string;
  fallback?: boolean;
}) {
  return (
    <p className="eyebrow scroll-accent-eyebrow">
      <span
        className={
          fallback
            ? "scroll-accent-heading-target scroll-accent-fallback"
            : "scroll-accent-heading-target"
        }
        data-scroll-accent-anchor={anchor}
        data-scroll-accent-phase="heading"
        aria-hidden="true"
      />
      {children}
    </p>
  );
}

export function SetupPage({ locale }: { locale: Locale }) {
  const siteUrl = getSiteUrl();
  const ui = uiCopyByLocale[locale];
  const content = setupContentByLocale[locale];
  const { profile, socialLinks } = getPortfolioContent(locale);
  const canonicalPath = getSetupPath(locale);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: content.meta.name,
          description: content.meta.description,
          url: `${siteUrl}${canonicalPath}`,
          mainEntity: {
            "@type": "Person",
            name: profile.name,
            jobTitle: profile.role,
          },
        }}
      />
      <ScrollAccent />
      <main id="main-content" className="setup-main">
        <section className="setup-hero" aria-labelledby="setup-title">
          <Container>
            <div className="setup-hero-grid">
              <div className="setup-hero-copy">
                <h1 id="setup-title">{content.hero.title}</h1>
                <div className="hero-actions setup-hero-actions">
                  <Link className="secondary-cta" href={getHomePath(locale)}>
                    {content.hero.backHome}
                    <ArrowRight aria-hidden="true" size={17} />
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section className="setup-section" id="workflow" aria-labelledby="workflow-heading">
          <Container>
            <div className="setup-section-heading">
              <SetupEyebrow anchor="workflow" fallback>
                {content.workflow.eyebrow}
              </SetupEyebrow>
              <h2 id="workflow-heading">{content.workflow.heading}</h2>
              {content.workflow.paragraphs.map((paragraph, index) => (
                <p key={index}>{richText(paragraph)}</p>
              ))}
            </div>
          </Container>
        </section>

        <section className="setup-section setup-section-muted" id="build" aria-labelledby="build-heading">
          <Container>
            <div className="setup-section-heading">
              <SetupEyebrow anchor="build">
                {content.build.eyebrow}
              </SetupEyebrow>
              <h2 id="build-heading">{content.build.heading}</h2>
              {content.build.paragraphs.map((paragraph, index) => (
                <p key={index}>{richText(paragraph)}</p>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter
        copy={{ ...ui.footer, brandAria: ui.header.brandAria, navigation: ui.header.navigation }}
        locale={locale}
        profile={profile}
        socialLinks={socialLinks}
      />
    </>
  );
}
