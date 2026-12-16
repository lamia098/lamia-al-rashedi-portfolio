import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Cpu,
  Heart,
  Lock,
  ShieldCheck,
  Sparkles,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";

import { interestList, pick, profile } from "@/data/portfolio";

import { Avatar, Card } from "./Card";
import { useLanguage } from "./LanguageContext";

const interestIcons: Record<string, LucideIcon> = {
  genai: BrainCircuit,
  security: ShieldCheck,
  agents: Bot,
  prompt: Sparkles,
  ml: Cpu,
  hacking: Terminal,
  privacy: Lock,
};

export function OnlineCard({ delay }: { delay: number }) {
  const { lang, t } = useLanguage();
  return (
    <Card delay={delay}>
      <div className="flex items-center gap-2.5">
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-online opacity-70 motion-reduce:hidden" />
          <span className="relative inline-flex size-2 rounded-full bg-online" />
        </span>
        <p className="label-caps">{t.online}</p>
      </div>
      <div className="mt-5 grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3.5">
        <Avatar src={profile.avatar} initials={profile.initials} className="size-12" />
        <div className="min-w-0">
          <p
            className={`truncate text-foreground ${lang === "en" ? "font-display text-xl italic" : "text-lg font-normal"}`}
          >
            {pick(profile.name, lang)}
          </p>
          <p dir="ltr" className="truncate text-start text-xs text-muted-foreground rtl:text-end">
            {profile.handle}
          </p>
        </div>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label={t.openLinkedin}
          className="pill-glass size-11 shrink-0 text-foreground"
        >
          <ArrowUpRight className="size-4 rtl:-scale-x-100" />
        </a>
      </div>
    </Card>
  );
}

export function InterestsCard({ delay }: { delay: number }) {
  const { lang, t } = useLanguage();
  const [showMore, setShowMore] = useState(false);
  const shown = interestList.filter((item) => showMore || !item.more);

  return (
    <Card delay={delay}>
      <div className="flex items-center justify-between">
        <h2 className="label-caps">{t.interestsLabel}</h2>
        <button
          type="button"
          onClick={() => setShowMore((more) => !more)}
          aria-expanded={showMore}
          className="label-caps transition-colors hover:text-foreground"
        >
          {showMore ? t.less : t.more}
        </button>
      </div>
      <ul className="mt-4 space-y-3">
        {shown.map((item) => {
          const Icon = interestIcons[item.id] ?? Sparkles;
          return (
            <li key={item.id} className="flex items-center gap-3.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-border bg-foreground/5 text-foreground/85">
                <Icon className="size-4" strokeWidth={1.4} />
              </span>
              <span className="min-w-0 flex-1 truncate text-sm text-foreground">
                {pick(item.title, lang)}
              </span>
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-foreground/35" />
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

/** The "About" card: the bio as a chat message. */
export function MessageCard({ delay }: { delay: number }) {
  const { lang, t } = useLanguage();
  const [liked, setLiked] = useState(false);

  return (
    <Card id="about" delay={delay} className="flex-1" cardClassName="flex flex-col">
      <div className="flex items-center justify-between gap-3">
        <h2 className="label-caps">{t.newMessage}</h2>
        <button
          type="button"
          onClick={() => setLiked((value) => !value)}
          aria-pressed={liked}
          aria-label={t.like}
          className="pill-glass size-9 shrink-0 text-foreground"
        >
          <Heart
            className={`size-4 transition-transform duration-300 ${liked ? "scale-110 fill-foreground" : ""}`}
            strokeWidth={1.5}
          />
        </button>
      </div>
      <div className="mt-5 flex items-end gap-2.5">
        <Avatar src={profile.avatar} initials={profile.initials} className="size-8" />
        <p
          data-testid="bio"
          className={`min-w-0 flex-1 rounded-[1.25rem] rounded-es-md border border-border bg-foreground/[0.06] px-4 py-3.5 text-sm text-foreground/90 ${
            lang === "ar" ? "leading-loose" : "leading-relaxed"
          }`}
        >
          {pick(profile.bio, lang)}
        </p>
      </div>
    </Card>
  );
}
