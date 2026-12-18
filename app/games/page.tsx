"use client";

import { useLanguage } from "@/components/LanguageProvider";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { projectContext } from "@/lib/project-context";
import PageShell from "@/components/PageShell";
import PageHeader from "@/components/PageHeader";
import { Reveal } from "@design-system/react/Reveal";

const projects = [
  {
    title: "MoBooKit",
    type: "Mobile game",
    description: "A virtual pet built around a quirky robot companion, small rituals, and playful minigames.",
    image: "/assets/projects/mobookit.png",
    href: "/games/mobookit",
    imageClassName: "object-contain p-8",
  },
  {
    title: "Cuculcan",
    type: "Interactive map & open data",
    description: "An interactive geographic platform for exploring Central American boundaries and administrative data.",
    image: "/assets/projects/cuculcan.png",
    href: "/games/cuculcan",
    imageClassName: "object-cover",
  },
  {
    title: "Rug Pull Simulator",
    type: "Experimental game",
    description: "A short, chaotic game about hype, greed, and trying to cash out before everything crashes.",
    image: "/assets/projects/rug-pull-simulator.png",
    href: "/games/rug-pull-simulator",
    imageClassName: "object-cover",
  },
  {
    title: "Animaléctrica",
    type: "Educational simulation",
    description: "A tycoon-style game about electrical generation, environmental impact, and the wildlife of Honduras.",
    image: "/assets/Animalectrica/animal0.png",
    href: "/games/animalectrica",
    imageClassName: "object-cover",
  },
];

const INK = "var(--g-ink)", SOFT = "var(--g-accent-2)";

export default function Games() {
  const { t } = useLanguage();
  return (
    <PageShell>
      <PageHeader
        kicker={t("Selected work")}
        label={t("Games & interactive things")}
        lines={[
          { text: t("Games"), tone: "outline", upper: true },
          { text: t("& interactive things"), tone: "solid", scale: 0.36, shift: "0.08em" },
        ]}
        lede={<p className="pp-body text-base sm:text-lg">{t("Pobe Poxo is an art and interactive studio in Central America. We make playful digital experiences, useful experiments, and unusual little worlds.")}</p>}
        rings={{
          size: "clamp(420px, 58vw, 760px)", x: "88%", y: "46%", count: 14,
          steps: [4], weights: [0.25, 0.25, 0.25, 0.25, 5, 0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 1.2, 0.25, 0.25],
          palette: [INK, INK, INK, INK, SOFT, INK, INK, INK, INK, INK, INK, INK, INK, INK],
          arcs: [1, 1, 1, 1, 1, 1, 0.34, 1, 1, 1, 1, 1, 1, 1], drift: 10,
        }}
      />

      <div className="g-wrap">
        {projects.map((project, index) => (
          <Reveal as="article" key={project.title} className={`g-grid project-row ${index % 2 === 1 ? "project-row--flip" : ""}`} style={index > 0 ? { borderTop: "var(--g-rule)" } : undefined}>
            <Link href={project.href} aria-label={`${t("View project")}: ${project.title}`} className="pp-plate project-row__art g-rise">
              <Image src={project.image} alt={`${t("Preview")}: ${project.title}`} fill sizes="(min-width: 900px) 58vw, 100vw" className={project.imageClassName} />
            </Link>
            <div className="project-row__text g-rise">
              <p className="g-label g-label--muted">{t(project.type)}</p>
              <h2 className="pp-display project-row__title">{project.title}</h2>
              <p className="g-label mt-4">{t(projectContext[project.title].status)}</p>
              <p className="pp-body mt-4">{t(project.description)}</p>
              <div className="pp-note mt-5">
                <h3 className="text-sm font-semibold">{t("Our work")}</h3>
                <p className="mt-1 text-sm leading-6 text-[color:var(--g-text)]">{t(projectContext[project.title].work)}</p>
              </div>
              <Link href={project.href} className="text-link mt-7">
                {t("View project")} <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        ))}
      </div>
    </PageShell>
  );
}
