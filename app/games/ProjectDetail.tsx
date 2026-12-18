"use client";

import { useLanguage } from "@/components/LanguageProvider";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowLeft, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { projectContext } from "@/lib/project-context";
import PageShell from "@/components/PageShell";
import { ExpressiveTitle } from "@design-system/react/ExpressiveTitle";
import { Reveal } from "@design-system/react/Reveal";

type ProjectLink = {
  label: string;
  href: string;
};

type ProjectDetailProps = {
  title: string;
  type: string;
  year: string;
  description: string[];
  technologies: string[];
  hero: string;
  screenshots: string[];
  portrait?: boolean;
  equalScreenshots?: boolean;
  links: ProjectLink[];
};

export default function ProjectDetail({
  title,
  type,
  year,
  description,
  technologies,
  hero,
  screenshots,
  portrait = false,
  equalScreenshots = false,
  links,
}: ProjectDetailProps) {
  const { t } = useLanguage();
  const context = projectContext[title];
  return (
    <PageShell>
      <article className="g-wrap py-14 sm:py-20">
        <Link href="/games" className="inline-flex items-center gap-2 text-sm text-[color:var(--g-muted)] transition hover:text-[color:var(--g-ink)]">
          <FontAwesomeIcon icon={faArrowLeft} className="h-3 w-3" /> {t("Back to projects")}
        </Link>

        <div className="g-grid detail-head mt-10 pb-14" style={{ borderBottom: "var(--g-rule)" }}>
          <div className="detail-head__text">
            <p className="g-label g-label--muted">
              {t(type)} · {year}
            </p>
            <ExpressiveTitle as="h1" animate="load" className="detail-title" lines={[{ text: title, tone: "morph" }]} />
            {context && <p className="g-label mt-5">{t(context.status)}</p>}
            <div className="pp-body mt-6 space-y-4">
              {description.map((paragraph) => <p key={paragraph}>{t(paragraph)}</p>)}
            </div>
            {context && (
              <section className="pp-note mt-6">
                <h2 className="text-sm font-semibold">{t("Our work")}</h2>
                <p className="mt-1 text-sm leading-6 text-[color:var(--g-text)]">{t(context.work)}</p>
              </section>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              {links.map((link) => (
                <a key={link.href} href={link.href} target="_blank" rel="noreferrer" className="pp-action">
                  {t(link.label)} <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="h-3 w-3 shrink-0" />
                </a>
              ))}
            </div>
          </div>

          <div className="pp-plate detail-head__art">
            <Image src={hero} alt={`${t("Preview")}: ${title}`} fill priority sizes="(min-width: 900px) 50vw, 100vw" className={portrait ? "object-contain p-10" : "object-cover"} />
          </div>
        </div>

        <Reveal as="section" className="grid gap-8 py-14 md:grid-cols-[220px_1fr]">
          <div className="g-rise">
            <h2 className="g-label g-label--muted">{t("Made with")}</h2>
            <ul className="mt-4 pp-index">
              {technologies.map((technology) => <li key={technology} className="py-2 text-sm font-medium">{technology}</li>)}
            </ul>
          </div>
          <div className={`g-rise ${portrait ? "grid grid-cols-2 gap-4 sm:grid-cols-4" : "grid gap-5 sm:grid-cols-2"}`} style={{ "--g-rise-delay": ".12s" } as React.CSSProperties}>
            {screenshots.map((screenshot, index) => (
              <div key={screenshot} className={`pp-plate ${portrait ? "aspect-[9/16]" : `aspect-[4/3] ${!equalScreenshots && index === 0 ? "sm:col-span-2" : ""}`}`}>
                <Image src={screenshot} alt={`${t("Screenshot")} ${index + 1}: ${title}`} fill sizes={portrait ? "(min-width: 640px) 20vw, 45vw" : "(min-width: 640px) 60vw, 100vw"} className={portrait ? "object-cover" : "object-contain"} />
              </div>
            ))}
          </div>
        </Reveal>
      </article>
    </PageShell>
  );
}
