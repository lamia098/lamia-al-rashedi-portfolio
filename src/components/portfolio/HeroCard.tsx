import { ArrowRight } from "lucide-react";

import { heroStats, pick, profile, typingPhrases } from "@/data/portfolio";

import { Avatar } from "./Card";
import { useLanguage } from "./LanguageContext";
import { Reveal } from "./Reveal";
import { ToggleSwitch } from "./ToggleSwitch";
import { TypingText } from "./TypingText";

/** Tall hero tile framed like a tablet screen. */
export function HeroCard({
  glow,
  onGlowChange,
  className,
}: {
  glow: boolean;
  onGlowChange: (on: boolean) => void;
  className?: string;
}) {
  const { lang, t } = useLanguage();
  const isArabic = lang === "ar";

  return (
    <Reveal className={className ?? ""}>
      <section className="card-glass h-full p-2.5 sm:p-3">
        <span
          aria-hidden
          className="absolute top-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-foreground/25 sm:top-1.5"
        />
        <div className="flex h-full min-h-[34rem] flex-col rounded-[1.25rem] border border-border bg-background/55 p-6 sm:p-10">
          <div className="flex items-center justify-between">
            <span className="label-caps tabular-nums">01</span>
            <a href="#about" className="label-caps transition-colors hover:text-foreground">
              {t.readMore}
            </a>
          </div>

          <div className="flex flex-1 flex-col justify-center py-10">
            <Avatar src={profile.avatar} initials={profile.initials} className="size-24 sm:size-28" />
            <h1
              className={`mt-8 text-foreground ${
                isArabic
                  ? "text-5xl leading-snug font-extralight sm:text-7xl"
                  : "font-display text-[clamp(2.25rem,9.5vw,5rem)] leading-tight font-normal whitespace-nowrap italic"
              }`}
            >
              {pick(profile.name, lang)}
            </h1>
            {isArabic && (
              <p dir="ltr" className="mt-1 text-end font-display text-2xl text-muted-foreground italic">
                {profile.nameEn}
              </p>
            )}
            <p className="label-caps mt-5 text-foreground/80">{t.heroSubtitle}</p>
            <div className="mt-5">
              <TypingText
                key={lang}
                phrases={typingPhrases[lang]}
                pauseLabel={t.pauseTyping}
                playLabel={t.playTyping}
              />
            </div>
            <ul className="mt-7 flex flex-wrap gap-2">
              {heroStats.map((stat) => (
                <li
                  key={pick(stat, "en")}
                  className="rounded-full border border-border bg-foreground/5 px-3.5 py-1.5 text-xs font-normal text-foreground/85"
                >
                  {pick(stat, lang)}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4">
            <a href="#certificates" className="pill-glass label-caps h-12 px-6 text-foreground">
              {t.viewCertificates}
              <ArrowRight className="size-3.5 rtl:-scale-x-100" />
            </a>
            <div className="flex items-center gap-3">
              <span className="label-caps">{t.glow}</span>
              <ToggleSwitch checked={glow} onChange={onGlowChange} label={t.glowToggle} />
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}
