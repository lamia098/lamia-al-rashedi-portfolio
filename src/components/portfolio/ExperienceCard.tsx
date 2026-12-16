import { ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";

import { experience, pick } from "@/data/portfolio";

import { Card } from "./Card";
import { useLanguage } from "./LanguageContext";

/** Calendar tile with today's date next to the experience entries. */
export function ExperienceCard({ delay }: { delay: number }) {
  const { lang, t } = useLanguage();
  const [openId, setOpenId] = useState<string | null>(null);
  // Today's date is only known in the visitor's browser, so it appears after load.
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => setToday(new Date()), []);

  const locale = lang === "ar" ? "ar-SA-u-ca-gregory-nu-latn" : "en-US";
  const part = (options: Intl.DateTimeFormatOptions) =>
    today ? new Intl.DateTimeFormat(locale, options).format(today) : "";

  return (
    <Card id="experience" delay={delay} className="flex-1">
      <div className="grid gap-6 sm:grid-cols-[auto_minmax(0,1fr)]">
        <div
          data-testid="calendar"
          className="flex min-h-36 flex-col items-center justify-center rounded-[1.25rem] border border-border bg-background/55 px-7 py-5 text-center sm:w-40"
        >
          <span className="label-caps">{today ? part({ weekday: "long" }) : t.today}</span>
          <span
            data-testid="calendar-day"
            className="mt-2 text-7xl leading-none font-extralight text-foreground tabular-nums"
          >
            {today ? today.getDate() : "–"}
          </span>
          <span className="label-caps mt-3 text-foreground/80">
            {part({ month: "long" })} {today ? today.getFullYear() : ""}
          </span>
        </div>

        <div className="min-w-0">
          <h2 className="label-caps">{t.nav.experience}</h2>
          <ol className="mt-4 space-y-6">
            {experience.map((item) => {
              const open = openId === item.id;
              return (
                <li key={item.id}>
                  <h3 className="text-xl font-normal text-foreground">{pick(item.role, lang)}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {pick(item.organization, lang)}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <span className="label-caps rounded-full border border-border px-3 py-1.5">
                      {pick(item.dates, lang)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setOpenId(open ? null : item.id)}
                      aria-expanded={open}
                      className="pill-glass label-caps h-8 px-3.5 text-foreground"
                    >
                      {open ? t.hideDetails : t.details}
                      <ChevronDown
                        className={`size-3.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>
                  {open && (
                    <div className="animate-in fade-in-0 slide-in-from-top-1 duration-300">
                      <ul className="mt-5 space-y-3">
                        {item.bullets[lang].map((bullet) => (
                          <li
                            key={bullet}
                            className="flex gap-3 text-sm leading-relaxed text-foreground/80"
                          >
                            <span
                              aria-hidden
                              className="mt-2 size-1 shrink-0 rounded-full bg-foreground/50"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            dir="ltr"
                            className="rounded-full border border-border bg-foreground/5 px-3 py-1 text-xs text-foreground/80"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </Card>
  );
}
