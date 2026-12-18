"use client";

import { useLanguage } from "@/components/LanguageProvider";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faSteam } from "@fortawesome/free-brands-svg-icons";
import { projectContext } from "@/lib/project-context";
import PageShell from "@/components/PageShell";
import PageHeader from "@/components/PageHeader";
import { Reveal } from "@design-system/react/Reveal";
import { ConcentricCircles } from "@design-system/react/ConcentricCircles";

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

// Filibustero's facts come from its Steam page; nothing here is invented.
const filibustero = {
  steam: "https://store.steampowered.com/app/5274870/Filibustero/",
  demo: "https://store.steampowered.com/app/5702010/Filibustero_Demo/",
  // Steam's own screenshot, served from Steam's CDN (no local copy in this repository).
  art: "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/5274870/2e4186be3b272fde4a08cf293f6933710fad565f/ss_2e4186be3b272fde4a08cf293f6933710fad565f.1920x1080.jpg?t=1797578974",
};

// Inside the ink poster the tokens are re-themed (see .feature in globals.css).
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
      />

      {/* The current project: an ink poster, the page's one ring composition. */}
      <section aria-labelledby="filibustero-title" className="feature">
        <ConcentricCircles
          variant="rings" reveal drift={10}
          size="clamp(420px, 40vw, 560px)" x="92%" y="6%" count={16}
          steps={[3.4]} weights={[0.25, 0.25, 0.25, 0.25, 0.25, 7, 0.25, 0.25, 0.25, 0.25, 1.4, 0.25, 0.25, 0.25, 0.25, 0.25]}
          palette={[INK, INK, INK, INK, INK, SOFT, INK, INK, INK, INK, INK, INK, INK, INK, INK, INK]}
          arcs={[1, 1, 0.3, 1, 1, 1, 1, 1, 0.55, 1, 1, 1, 1, 1, 1, 1]}
          className="feature__rings"
        />
        <Reveal className="g-wrap g-grid feature__inner">
          <div className="feature__head g-rise">
            <p className="g-label g-label--rule">{t("Current project")}</p>
            <h2 id="filibustero-title" className="feature__title g-outline mt-6">Filibustero</h2>
            <p className="g-label g-label--muted mt-5">{t("Strategy adventure")} · {t("Published by Pobe Poxo")}</p>
          </div>
          <a href={filibustero.steam} target="_blank" rel="noreferrer" aria-label={`${t("Screenshot")}: Filibustero — ${t("View on Steam")}`} className="pp-plate feature__art g-rise">
            <Image src={filibustero.art} alt="" fill unoptimized sizes="(min-width: 900px) 58vw, 100vw" className="object-cover" />
          </a>
          <div className="feature__text g-rise">
            <p className="feature__lede">{t("Filibustero is a strategy adventure set in nineteenth-century Central America and the Caribbean. Command a ship, navigate political conflicts, trade, explore settlements and lead your crew through a world of competing powers.")}</p>
            <dl className="feature__facts">
              <div><dt className="g-label g-label--muted">{t("Status")}</dt><dd>{t("Coming soon to Early Access")}</dd></div>
              <div><dt className="g-label g-label--muted">{t("Platforms")}</dt><dd>Windows · macOS</dd></div>
            </dl>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a href={filibustero.steam} target="_blank" rel="noreferrer" className="pp-action">
                <FontAwesomeIcon icon={faSteam} className="h-4 w-4" aria-hidden="true" /> {t("View on Steam")}
              </a>
              <a href={filibustero.demo} target="_blank" rel="noreferrer" className="text-link">
                {t("Play the demo")} <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </section>

      <section aria-labelledby="more-heading" className="g-wrap py-16 sm:py-24">
        <h2 id="more-heading" className="g-label g-label--muted">{t("More work")}</h2>
        <ul className="pp-index mt-5">
          {projects.map((project) => (
            <li key={project.title}>
              <Link href={project.href} className="work-row group">
                <span className="pp-plate work-row__art">
                  <Image src={project.image} alt="" fill sizes="160px" className={project.imageClassName.replace("p-8", "p-3")} />
                </span>
                <span className="work-row__main">
                  <span className="g-label g-label--muted">{t(project.type)}</span>
                  <span className="pp-display work-row__title">{project.title}</span>
                  <span className="work-row__desc">{t(project.description)}</span>
                </span>
                <span className="g-label work-row__status">{t(projectContext[project.title].status)}</span>
                <FontAwesomeIcon icon={faArrowRight} className="work-row__arrow h-3 w-3" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="catalogue mt-14 flex flex-col gap-4 sm:flex-row sm:items-baseline sm:justify-between">
          <p className="pp-statement">{t("The complete game catalogue lives on Macicola.")}</p>
          <a href="https://www.macicola.com/games" target="_blank" rel="noreferrer" className="text-link shrink-0">
            {t("See all games on Macicola")} <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </section>
    </PageShell>
  );
}
