import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Container } from "@/components/container";
import { ProjectCard } from "@/app/_pages/home/_components/project-card";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { featuredCaseStudySlugs } from "./_data/case-studies";
import { getHomePath, type Locale } from "@/lib/i18n";
import { getPortfolioContent } from "@/lib/portfolio";
import { uiCopyByLocale } from "@/lib/ui-copy";

export function MoreWorkPage({ locale }: { locale: Locale }) {
  const ui = uiCopyByLocale[locale];
  const { profile, projects, socialLinks } = getPortfolioContent(locale);
  const moreWorkProjects = projects.filter(
    (project) => !(featuredCaseStudySlugs as readonly string[]).includes(project.slug),
  );

  return (
    <>
      <main id="main-content" className="more-work-main">
        <section className="section-block" aria-labelledby="more-work-heading">
          <Container>
            <Link className="secondary-cta more-work-back" href={getHomePath(locale)}>
              <ArrowLeft aria-hidden="true" size={16} />
              {ui.moreWork.backToHome}
            </Link>
            <SectionHeading
              id="more-work-heading"
              eyebrow={ui.moreWork.eyebrow}
              title={ui.moreWork.title}
              description={ui.moreWork.description}
            />
            <div className="more-work-grid">
              {moreWorkProjects.map((project, index) => (
                <div className="more-work-item" key={project.slug}>
                  <ProjectCard
                    copy={ui.projectCard}
                    locale={locale}
                    project={project}
                    projectVisualCopy={ui.projectVisual}
                    index={index}
                  />
                </div>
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
