import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpLeft, ArrowUpRight, BrainCircuit, Heart, Mail, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

import { CertificateGallery } from "@/components/portfolio/CertificateGallery";
import { LanguageProvider, useLanguage } from "@/components/portfolio/LanguageContext";
import { LinkedInIcon } from "@/components/portfolio/LinkedInIcon";
import { Navbar } from "@/components/portfolio/Navbar";
import { NeuralBackground } from "@/components/portfolio/NeuralBackground";
import { Reveal } from "@/components/portfolio/Reveal";
import { TypingText } from "@/components/portfolio/TypingText";
import {
  certificates,
  experience,
  interests,
  interestTags,
  pick,
  profile,
  projects,
  typingPhrases,
} from "@/data/portfolio";

const title = "Lamia Al-Rashedi — Generative AI Specialist";
const description =
  "Portfolio of Lamia Al-Rashedi, a generative AI specialist with a strong interest in cybersecurity.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const interestIcons = { genai: BrainCircuit, security: ShieldCheck };

const primaryButton =
  "bg-gradient-rose inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 font-bold text-primary-foreground shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow";
const ghostButton =
  "glass inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 font-bold text-rose-deep transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow";

function Section({
  id,
  title,
  label,
  children,
}: {
  id: string;
  title: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-5 py-20 sm:py-28">
      <Reveal className="mb-12 text-center">
        <p className="font-display text-sm tracking-[0.25em] text-rose-mauve uppercase italic">
          {label}
        </p>
        <h2 className="mt-3 text-3xl font-extrabold text-foreground sm:text-4xl">{title}</h2>
        <div className="bg-gradient-divider mx-auto mt-5 h-px w-40" />
      </Reveal>
      {children}
    </section>
  );
}

function Index() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  );
}

function Page() {
  const { lang, t } = useLanguage();
  const isArabic = lang === "ar";
  const LinkArrow = isArabic ? ArrowUpLeft : ArrowUpRight;

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip">
      <NeuralBackground />
      <Navbar />

      <main className="relative z-10">
        {/* Hero */}
        <section className="relative flex min-h-screen items-center justify-center px-5 pt-28 pb-20">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -top-24 start-[-10%] size-[26rem] rounded-full bg-blush opacity-70 blur-3xl" />
            <div className="absolute end-[-10%] bottom-0 size-[24rem] rounded-full bg-rose-soft opacity-30 blur-3xl" />
          </div>
          <div className="mx-auto max-w-4xl text-center">
            <Reveal>
              <p className="glass mx-auto mb-8 inline-block rounded-full px-5 py-2 text-sm font-medium text-rose-deep">
                {t.greeting}
              </p>
              <h1
                className={`text-gradient-rose pb-4 leading-[1.25] font-extrabold ${
                  isArabic
                    ? "text-6xl sm:text-7xl md:text-8xl"
                    : "text-[clamp(2rem,10.5vw,3rem)] whitespace-nowrap sm:text-7xl md:text-8xl"
                }`}
              >
                {pick(profile.name, lang)}
              </h1>
              {isArabic && (
                <p
                  dir="ltr"
                  className="mt-2 font-display text-2xl text-foreground/80 italic sm:text-3xl"
                >
                  {profile.nameEn}
                </p>
              )}
            </Reveal>
            <Reveal delay={150} className="mt-8">
              <TypingText
                key={lang}
                phrases={typingPhrases[lang]}
                pauseLabel={t.pauseTyping}
                playLabel={t.playTyping}
              />
            </Reveal>
            <Reveal delay={300} className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <a href="#certificates" className={primaryButton}>
                {t.certificatesButton}
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={ghostButton}>
                <LinkedInIcon className="size-4" />
                <span dir="ltr">LinkedIn</span>
              </a>
            </Reveal>
          </div>
        </section>

        {/* About */}
        <Section id="about" title={t.sections.about.title} label={t.sections.about.label}>
          <Reveal>
            <div className="glass flex flex-col items-center gap-8 rounded-lg p-8 sm:p-12 md:flex-row md:gap-12">
              <div className="bg-gradient-rose shrink-0 rounded-full p-1 shadow-glow">
                {profile.avatar ? (
                  <img
                    src={profile.avatar}
                    alt={pick(profile.name, lang)}
                    loading="lazy"
                    width={176}
                    height={176}
                    className="size-36 rounded-full border-4 border-card object-cover sm:size-44"
                  />
                ) : (
                  <div className="grid size-36 place-items-center rounded-full border-4 border-card bg-blush font-display text-5xl font-semibold text-rose-deep sm:size-44">
                    {profile.initials}
                  </div>
                )}
              </div>
              <div className="text-center md:text-start">
                <p
                  className={`text-xl text-foreground sm:text-2xl ${isArabic ? "leading-loose sm:leading-loose" : "leading-relaxed sm:leading-relaxed"}`}
                >
                  {pick(profile.bio, lang)}
                </p>
                <p dir="ltr" className="mt-5 font-display text-rose-mauve italic">
                  — {profile.nameEn}
                </p>
              </div>
            </div>
          </Reveal>
        </Section>

        {/* Experience */}
        <Section
          id="experience"
          title={t.sections.experience.title}
          label={t.sections.experience.label}
        >
          <div className="relative mx-auto max-w-3xl">
            <div
              aria-hidden
              className="absolute inset-y-0 start-[0.6875rem] w-px bg-rose-soft/60"
            />
            <ol>
              {experience.map((item, i) => (
                <li key={item.id} className="relative ps-10 pb-8 last:pb-0 sm:ps-14">
                  <span
                    aria-hidden
                    className="bg-gradient-rose absolute start-0 top-9 size-6 rounded-full border-4 border-card shadow-glow"
                  />
                  <Reveal delay={i * 120}>
                    <article className="glass hover-glow rounded-lg p-7 sm:p-9">
                      <p className="inline-block rounded-full bg-blush/70 px-4 py-1 text-xs font-bold text-rose-deep">
                        {pick(item.dates, lang)}
                      </p>
                      <h3 className="mt-4 text-2xl font-extrabold text-foreground">
                        {pick(item.role, lang)}
                      </h3>
                      <p className="mt-1 font-medium text-rose-mauve">
                        {pick(item.organization, lang)}
                      </p>
                      <ul className="mt-5 space-y-3">
                        {item.bullets[lang].map((bullet) => (
                          <li
                            key={bullet}
                            className="flex gap-3 leading-relaxed text-muted-foreground"
                          >
                            <span
                              aria-hidden
                              className="mt-2.5 size-1.5 shrink-0 rounded-full bg-rose-soft"
                            />
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                      <ul className="mt-6 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            dir="ltr"
                            className="rounded-full bg-blush/70 px-3 py-1 text-xs font-medium text-rose-deep"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </article>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Section>

        {/* Interests */}
        <Section
          id="interests"
          title={t.sections.interests.title}
          label={t.sections.interests.label}
        >
          <div className="grid gap-6 md:grid-cols-2">
            {interests.map((item, i) => {
              const Icon = interestIcons[item.id];
              return (
                <Reveal key={item.id} delay={i * 120}>
                  <article className="glass hover-glow h-full rounded-lg p-8 sm:p-10">
                    <span className="grid size-16 place-items-center rounded-2xl bg-blush text-rose-deep">
                      <Icon className="size-8" strokeWidth={1.5} />
                    </span>
                    {isArabic && (
                      <p
                        dir="ltr"
                        className="mt-8 text-right font-display text-2xl text-rose-mauve italic"
                      >
                        {item.title.en}
                      </p>
                    )}
                    <h3
                      className={`font-extrabold text-foreground ${isArabic ? "mt-1 text-2xl" : "mt-8 text-3xl"}`}
                    >
                      {item.title[lang]}
                    </h3>
                    <p className="mt-4 leading-relaxed text-muted-foreground">{item.text[lang]}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <Reveal delay={200}>
            <ul dir="ltr" className="mt-10 flex flex-wrap justify-center gap-3">
              {interestTags.map((tag, i) => (
                <li
                  key={tag}
                  className="glass animate-float rounded-full px-5 py-2 text-sm font-medium text-rose-deep"
                  style={{ animationDelay: `${i * 0.6}s` }}
                >
                  {tag}
                </li>
              ))}
            </ul>
          </Reveal>
        </Section>

        {/* Certificates */}
        <Section
          id="certificates"
          title={t.sections.certificates.title}
          label={t.sections.certificates.label}
        >
          <CertificateGallery certificates={certificates} />
        </Section>

        {/* Projects */}
        <Section id="projects" title={t.sections.projects.title} label={t.sections.projects.label}>
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project, i) => (
              <Reveal key={project.id} delay={i * 100}>
                <article className="glass hover-glow flex h-full flex-col rounded-lg p-7">
                  <div className="bg-gradient-rose h-1 w-12 rounded-full" />
                  <h3 className="mt-5 text-xl font-bold text-foreground">
                    {pick(project.title, lang)}
                  </h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                    {pick(project.description, lang)}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        dir="ltr"
                        className="rounded-full bg-blush/70 px-3 py-1 text-xs font-medium text-rose-deep"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={project.link}
                    className="mt-6 inline-flex items-center gap-1.5 self-start rounded-full border border-rose-soft px-5 py-2 text-sm font-bold text-rose-deep transition-colors hover:bg-blush/60"
                  >
                    {t.viewProject}
                    <LinkArrow className="size-4" />
                  </a>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* Contact */}
        <section id="contact" className="px-5 py-20 sm:py-28">
          <Reveal>
            <div className="bg-gradient-rose relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] px-6 py-16 text-center text-primary-foreground shadow-glow sm:py-20">
              <div
                aria-hidden
                className="absolute -top-20 start-[-5rem] size-64 rounded-full bg-blush opacity-25 blur-3xl"
              />
              <p className="font-display text-sm tracking-[0.25em] uppercase italic opacity-80">
                {t.contactLabel}
              </p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">{t.contactTitle}</h2>
              <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed opacity-90">
                {t.contactText}
              </p>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-card px-10 py-4 text-lg font-bold text-rose-deep shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
              >
                <LinkedInIcon className="size-5" />
                {t.linkedinButton}
              </a>
              <p className="mt-7">
                <a
                  href={`mailto:${profile.email}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 opacity-90 underline-offset-4 hover:underline"
                >
                  <Mail className="size-4" />
                  {profile.email}
                </a>
              </p>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="relative z-10 px-5 pb-10 text-center text-sm text-muted-foreground">
        <div className="bg-gradient-divider mx-auto mb-8 h-px max-w-5xl" />
        <p dir="ltr" className="inline-flex items-center gap-2">
          © 2026 Lamia Al-Rashedi
          <Heart className="size-3.5 fill-rose-mauve text-rose-mauve" aria-label="heart" />
        </p>
      </footer>
    </div>
  );
}
