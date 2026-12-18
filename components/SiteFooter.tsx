"use client";

import { useLanguage } from "@/components/LanguageProvider";
export default function SiteFooter() {
  const { t } = useLanguage();
  return (
    <footer className="pp-footer mt-auto">
      <div className="g-wrap flex flex-col gap-2 py-8 sm:flex-row sm:items-baseline sm:justify-between">
        <p className="pp-display text-sm tracking-normal">Pobe Poxo</p>
        <p className="g-label g-label--muted">{t("Art & interactive things · Central America")}</p>
      </div>
    </footer>
  );
}
