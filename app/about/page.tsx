"use client";

import { useLanguage } from "@/components/LanguageProvider";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import PageHeader from "@/components/PageHeader";
import { Reveal } from "@design-system/react/Reveal";

const team = [
  { name: "Gisele Castillo", role: "Production & Writing" },
  { name: "Maci Reynaud", role: "Development & Art" },
  { name: "Mario Cárcamo", role: "3D Modeling, Art & Commissions" },
];

const INK = "var(--g-ink)", SOFT = "var(--g-accent-2)";

export default function About() {
  const { t } = useLanguage();
  return (
    <PageShell>
      <PageHeader
        kicker={t("About the studio")}
        label={[t("games!"), t("games!"), t("games!")].join(" ")}
        lines={[
          { text: t("games!"), tone: "solid" },
          { text: t("games!"), tone: "outline", shift: "0.8em" },
          { text: t("games!"), tone: "outline", shift: "1.6em" },
        ]}
        rings={{
          size: "clamp(380px, 46vw, 620px)", x: "94%", y: "62%", count: 7,
          steps: [6, 6, 6, 14, 6, 6, 6], weights: [0.3, 0.3, 0.3, 9, 0.3, 0.3, 0.3],
          palette: [INK, INK, INK, SOFT, INK, INK, INK], arcs: [1, 1, 0.5, 1, 1, 1, 1],
        }}
      />

      <div className="g-wrap py-14 sm:py-20">
        <Reveal as="section" className="g-grid">
          <div className="g-rise col-span-12 md:col-span-7">
            <p className="pp-statement text-xl leading-9 sm:text-2xl sm:leading-10">{t("We’re Pobe Poxo, an art and interactive studio in Central America.")}</p>
          </div>
          <div className="g-rise col-span-12 mt-6 md:col-span-5 md:mt-2" style={{ "--g-rise-delay": ".12s" } as React.CSSProperties}>
            <p className="pp-body">{t("We bring together writing, development, and visual art to make games, digital experiences, and playful experiments. Sometimes that means a little world to explore. Sometimes it’s a useful tool or an unusual idea worth trying.")}</p>
            <Link href="/games" className="text-link mt-6">{t("Explore our projects")} <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" aria-hidden="true" /></Link>
          </div>
        </Reveal>

        <section aria-labelledby="team-heading" className="mt-20 sm:mt-28">
          <div className="flex flex-col gap-3 pb-5 sm:flex-row sm:items-end sm:justify-between">
            <h2 id="team-heading" className="pp-display" style={{ fontSize: "var(--g-display-xs)" }}>{t("The people behind it")}</h2>
            <p className="g-label g-label--muted">{t("Different practices. Shared projects.")}</p>
          </div>
          <ul className="pp-index">
            {team.map((person) => (
              <li key={person.name} className="team-row">
                <h3 className="pp-display team-row__name">{person.name}</h3>
                <p className="g-label g-label--muted">{t(person.role)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 flex flex-col items-start gap-5 py-8 sm:flex-row sm:items-center sm:justify-between" style={{ borderBottom: "var(--g-rule)" }}>
          <div><h2 className="font-merriweather text-lg font-bold">{t("Have something in mind?")}</h2><p className="pp-body mt-2 text-sm">{t("We also work on games, prototypes, and interactive software with others.")}</p></div>
          <Link href="/contact" className="text-link shrink-0">{t("Let’s talk")} <FontAwesomeIcon icon={faArrowRight} className="h-3 w-3" aria-hidden="true" /></Link>
        </section>
        <aside aria-label={t("Macicola on YouTube")} className="mt-10">
        <a href="https://www.youtube.com/@macicola" target="_blank" rel="noreferrer" className="group flex max-w-sm items-center gap-3 rounded-lg">
          <Image src="/assets/macicola_mascot.png" alt="" width={44} height={40} className="h-10 w-11 shrink-0 object-contain" />
          <span>
            <span className="text-sm font-medium text-neutral-800 underline decoration-transparent underline-offset-4 group-hover:decoration-neutral-900">{t("Check out Macicola on")} <span className="whitespace-nowrap">YouTube <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="ml-1 inline-block h-3 w-3" aria-hidden="true" /></span></span>
            <span className="mt-1 block text-xs leading-5 text-[color:var(--g-muted)]">{t("Where we talk about some of our projects.")}</span>
          </span>
        </a>
        </aside>
      </div>
    </PageShell>
  );
}
