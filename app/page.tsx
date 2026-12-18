"use client";

import { useLanguage } from "@/components/LanguageProvider";
import AnimatedLogo from "@/components/AnimatedLogo";
import SiteFooter from "@/components/SiteFooter";
import Link from "next/link";
import LanguageSwitch from "@/components/LanguageSwitch";
import { ConcentricCircles } from "@design-system/react/ConcentricCircles";
import { ExpressiveTitle } from "@design-system/react/ExpressiveTitle";

const INK = "var(--g-ink)", SOFT = "var(--g-accent-2)";

export default function Home() {
  const { t } = useLanguage();
  return (
    <div className="home flex min-h-screen flex-col">
      <div className="home-topbar g-wrap flex w-full justify-end pt-5"><LanguageSwitch /></div>
      <main className="g-wrap g-grid home-hero flex-1">
        {/* A lens around the logo: even hairlines, one heavy grey band and two
            gauge arcs. The paper core is wider than the logo, so nothing crops it.
            The logo itself is untouched and sits outside the decorative layer. */}
        <div className="home-hero__mark">
          <ConcentricCircles
            variant="rings"
            size="calc(var(--logo-w) * 1.62)"
            count={11}
            core={72}
            steps={[2.6]}
            weights={[0.22, 0.22, 0.22, 2.4, 0.22, 0.22, 0.9, 0.22, 0.22, 0.22, 0.22]}
            palette={[INK, INK, INK, SOFT, INK, INK, INK, INK, INK, INK, INK]}
            arcs={[1, 1, 0.24, 1, 1, 1, 0.58, 1, 1, 1, 1]}
          />
          <AnimatedLogo />
        </div>

        <div className="home-hero__text">
          <ExpressiveTitle
            as="h1"
            animate="load"
            label="Pobe Poxo"
            className="home-hero__title"
            lines={[
              { text: "Pobe", tone: "solid", upper: true },
              { text: "Poxo", tone: "outline", upper: true, shift: "0.5em" },
            ]}
          />
          <p className="g-label g-label--muted pp-ipa mt-6" aria-label={`${t("Pronunciation")}: /ˈpo.βe ˈpo.tʃo/`}>/ˈpo.βe ˈpo.tʃo/</p>
          <p className="pp-statement mt-4 max-w-sm text-lg leading-8">{t("Art, games & interactive things.")}</p>
          <nav aria-label={t("Main navigation")} className="home-index pp-index">
            {[{ href: "/about", label: "About" }, { href: "/games", label: "Games" }, { href: "/contact", label: "Contact" }].map(({ href, label }) => (
              <Link key={href} href={href} className="pp-display">
                <span className="pp-index-word">{t(label)}</span>
                <span className="pp-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </nav>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
