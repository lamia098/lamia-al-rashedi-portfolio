import { useEffect, useRef, useState } from "react";

import { pick, profile } from "@/data/portfolio";

import { Card } from "./Card";
import { useLanguage } from "./LanguageContext";
import { ToggleSwitch } from "./ToggleSwitch";

const BARS = Array.from({ length: 44 }, (_, i) => ({
  peak: 0.35 + 0.65 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.45)),
  delay: -((i * 0.137) % 1.3),
  duration: 1 + ((i * 7) % 5) * 0.14,
}));

/** Types the text out once, the first time it scrolls into view. */
function TypedOnce({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [count, setCount] = useState(text.length);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setCount(0);
    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      timer = setInterval(() => {
        setCount((current) => {
          if (current >= text.length) {
            clearInterval(timer);
            return current;
          }
          return current + 1;
        });
      }, 38);
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [text]);

  return (
    <p ref={ref} className="relative text-sm leading-relaxed text-foreground/90 sm:text-base">
      {/* The full line keeps the height steady and is what screen readers read. */}
      <span className="opacity-0">{text}</span>
      <span aria-hidden data-testid="skills-typed" className="absolute inset-0">
        {text.slice(0, count)}
        <span className="ms-0.5 inline-block h-4 w-px translate-y-0.5 bg-foreground" />
      </span>
    </p>
  );
}

export function SkillsCard({ delay }: { delay: number }) {
  const { lang, t } = useLanguage();
  const [playing, setPlaying] = useState(true);
  const barRef = useRef<HTMLDivElement>(null);

  // The progress bar follows how far the page has been scrolled.
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const value = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      const bar = barRef.current;
      if (!bar) return;
      bar.style.width = `${value * 100}%`;
      bar.parentElement?.setAttribute("aria-valuenow", String(Math.round(value * 100)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <Card delay={delay}>
      <div className="flex items-center justify-between gap-4">
        <h2 className="label-caps">{t.analyzing}</h2>
        <ToggleSwitch checked={playing} onChange={setPlaying} label={t.waveToggle} />
      </div>
      <div
        aria-hidden
        dir="ltr"
        data-testid="waveform"
        className="mt-6 flex h-20 items-center justify-between gap-[3px]"
      >
        {BARS.map((bar, i) => (
          <span
            key={i}
            className={`animate-wave h-full w-1 rounded-full bg-foreground/75 ${
              playing ? "" : "[animation-play-state:paused]"
            } ${i % 2 ? "max-sm:hidden" : ""}`}
            style={{
              ["--peak" as string]: bar.peak.toFixed(3),
              animationDelay: `${bar.delay.toFixed(3)}s`,
              animationDuration: `${bar.duration.toFixed(2)}s`,
            }}
          />
        ))}
      </div>
      <div
        role="progressbar"
        aria-label={t.pageProgress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        className="mt-6 h-1 overflow-hidden rounded-full bg-foreground/10"
      >
        <div
          ref={barRef}
          className="h-full w-0 rounded-full bg-foreground transition-[width] duration-200 ease-out"
        />
      </div>
      <div className="mt-5">
        <TypedOnce key={lang} text={pick(profile.skillsLine, lang)} />
      </div>
    </Card>
  );
}
