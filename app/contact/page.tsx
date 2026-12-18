"use client";

import { useLanguage } from "@/components/LanguageProvider";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faXTwitter, faTiktok, faInstagram } from "@fortawesome/free-brands-svg-icons";
import PageShell from "@/components/PageShell";
import PageHeader from "@/components/PageHeader";
import { Reveal } from "@design-system/react/Reveal";

const services = [
  { title: "Game Development", description: "Small games, gameplay systems, and development support." },
  { title: "Playable Prototypes", description: "Turning ideas into functional, testable experiences." },
  { title: "Interactive Experiences", description: "Interactive websites, promotional minigames, and creative software." },
];

const socialLinks = [
  { label: "X", handle: "@pobepoxo", href: "https://x.com/pobepoxo", icon: faXTwitter },
  { label: "TikTok", handle: "@pobepoxo", href: "https://tiktok.com/@pobepoxo", icon: faTiktok },
  { label: "Instagram", handle: "@pobepoxo", href: "https://instagram.com/pobepoxo", icon: faInstagram },
];

const INK = "var(--g-ink)", SOFT = "var(--g-accent-2)";

export default function Contact() {
  const { t } = useLanguage();
  return (
    <PageShell>
      <PageHeader
        kicker={t("Contact")}
        lines={[{ text: t("Want to work with us?"), tone: "solid", scale: 0.62 }]}
        lede={
          <>
            <p className="pp-body text-lg leading-8">
              {t("We’re available for freelance work involving games, prototypes, and interactive software. If you have an idea you’d like to build, tell us a little about it.")}
            </p>
            <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <a href="mailto:maci@pobepoxo.com" className="pp-action">
                <FontAwesomeIcon icon={faEnvelope} className="h-4 w-4" />
                {t("Start a project")}
              </a>
              <a href="mailto:maci@pobepoxo.com" className="text-base underline decoration-neutral-400 underline-offset-4 transition hover:decoration-neutral-900">
                maci@pobepoxo.com
              </a>
            </div>
          </>
        }
        rings={{
          size: "clamp(360px, 44vw, 600px)", x: "90%", y: "38%", count: 10,
          steps: [3, 3, 3, 3, 3, 3, 3, 3, 3, 3], weights: [0.25, 0.25, 0.25, 0.25, 0.25, 0.25, 3.5, 0.25, 0.25, 0.25],
          palette: [INK, INK, INK, INK, INK, INK, SOFT, INK, INK, INK], arcs: [1, 0.18, 1, 1, 0.4, 1, 1, 1, 1, 1],
        }}
      />

      <div className="g-wrap py-14 sm:py-20">
        <Reveal as="section" aria-labelledby="services-heading" className="g-grid">
          <div className="g-rise col-span-12 md:col-span-4">
            <h2 id="services-heading" className="pp-display" style={{ fontSize: "var(--g-display-xxs)" }}>{t("How we can help")}</h2>
            <p className="pp-body mt-4 text-sm">{t("We can help with programming, custom artwork, or both, depending on what your project needs.")}</p>
          </div>
          <ul className="g-rise pp-index col-span-12 mt-8 md:col-span-7 md:col-start-6 md:mt-0" style={{ "--g-rise-delay": ".12s" } as React.CSSProperties}>
            {services.map((service) => (
              <li key={service.title} className="grid gap-1 py-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] sm:gap-6">
                <h3 className="text-sm font-semibold text-[color:var(--g-ink)]">{t(service.title)}</h3>
                <p className="text-sm leading-6 text-[color:var(--g-text)]">{t(service.description)}</p>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className="mt-16 pt-8" style={{ borderTop: "var(--g-rule)" }}>
          <h2 className="g-label g-label--muted">{t("You can also find us here:")}</h2>
          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-4">
            {socialLinks.map((social) => (
              <a key={social.label} href={social.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm text-[color:var(--g-text)] transition hover:text-[color:var(--g-ink)]" aria-label={`${social.label}: ${social.handle}`}>
                <FontAwesomeIcon icon={social.icon} className="h-4 w-4" />
                {social.handle}
              </a>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
