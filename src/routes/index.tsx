import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpLeft, BrainCircuit, Heart, Mail, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

import { CertificateGallery } from "@/components/portfolio/CertificateGallery";
import { LinkedInIcon } from "@/components/portfolio/LinkedInIcon";
import { Navbar } from "@/components/portfolio/Navbar";
import { NeuralBackground } from "@/components/portfolio/NeuralBackground";
import { Reveal } from "@/components/portfolio/Reveal";
import { TypingText } from "@/components/portfolio/TypingText";
import { certificates, interestTags, profile, projects, typingPhrases } from "@/data/portfolio";

const description =
  "الموقع الشخصي للمياء الرشيدي — متخصصة في الذكاء الاصطناعي التوليدي ومهتمة بالأمن السيبراني.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "لمياء الرشيدي | Lamia Al-Rashedi" },
      { name: "description", content: description },
      { property: "og:title", content: "لمياء الرشيدي | Lamia Al-Rashedi" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const interests = [
  {
    icon: BrainCircuit,
    en: "Generative AI",
    ar: "الذكاء الاصطناعي التوليدي",
    text: "بناء حلول ذكية باستخدام النماذج اللغوية الكبيرة والوكلاء الأذكياء.",
  },
  {
    icon: ShieldCheck,
    en: "Cybersecurity",
    ar: "الأمن السيبراني",
    text: "اهتمام بحماية الأنظمة والبيانات وفهم أساليب الاختراق الأخلاقي.",
  },
];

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
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <p className="glass mx-auto mb-8 inline-block rounded-full px-5 py-2 text-sm font-medium text-rose-deep">
                مرحباً، أنا
              </p>
              <h1 className="text-gradient-rose pb-4 text-6xl leading-[1.25] font-extrabold sm:text-7xl md:text-8xl">
                {profile.nameAr}
              </h1>
              <p
                dir="ltr"
                className="mt-2 font-display text-2xl text-foreground/80 italic sm:text-3xl"
              >
                {profile.nameEn}
              </p>
            </Reveal>
            <Reveal delay={150} className="mt-8">
              <TypingText phrases={typingPhrases} />
            </Reveal>
            <Reveal delay={300} className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <a href="#certificates" className={primaryButton}>
                شهاداتي
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className={ghostButton}>
                <LinkedInIcon className="size-4" />
                <span dir="ltr">LinkedIn</span>
              </a>
            </Reveal>
          </div>
        </section>

        {/* About */}
        <Section id="about" title="نبذة عني" label="About me">
          <Reveal>
            <div className="glass flex flex-col items-center gap-8 rounded-lg p-8 sm:p-12 md:flex-row md:gap-12">
              <div className="bg-gradient-rose shrink-0 rounded-full p-1 shadow-glow">
                {profile.avatar ? (
                  <img
                    src={profile.avatar}
                    alt={profile.nameAr}
                    loading="lazy"
                    className="size-36 rounded-full border-4 border-card object-cover sm:size-44"
                  />
                ) : (
                  <div className="grid size-36 place-items-center rounded-full border-4 border-card bg-blush font-display text-5xl font-semibold text-rose-deep sm:size-44">
                    {profile.initials}
                  </div>
                )}
              </div>
              <div className="text-center md:text-start">
                <p className="text-xl leading-loose text-foreground sm:text-2xl sm:leading-loose">
                  {profile.bio}
                </p>
                <p dir="ltr" className="mt-5 font-display text-rose-mauve italic">
                  — {profile.nameEn}
                </p>
              </div>
            </div>
          </Reveal>
        </Section>

        {/* Interests */}
        <Section id="interests" title="اهتماماتي" label="Interests">
          <div className="grid gap-6 md:grid-cols-2">
            {interests.map((item, i) => (
              <Reveal key={item.en} delay={i * 120}>
                <article className="glass hover-glow h-full rounded-lg p-8 sm:p-10">
                  <span className="grid size-16 place-items-center rounded-2xl bg-blush text-rose-deep">
                    <item.icon className="size-8" strokeWidth={1.5} />
                  </span>
                  <p dir="ltr" className="mt-8 text-end font-display text-2xl text-rose-mauve italic">
                    {item.en}
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold text-foreground">{item.ar}</h3>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{item.text}</p>
                </article>
              </Reveal>
            ))}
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
        <Section id="certificates" title="شهاداتي" label="Certificates">
          <CertificateGallery certificates={certificates} />
        </Section>

        {/* Projects */}
        <Section id="projects" title="مشاريعي" label="Projects">
          <div className="grid gap-6 md:grid-cols-3">
            {projects.map((project, i) => (
              <Reveal key={project.id} delay={i * 100}>
                <article className="glass hover-glow flex h-full flex-col rounded-lg p-7">
                  <div className="bg-gradient-rose h-1 w-12 rounded-full" />
                  <h3 className="mt-5 text-xl font-bold text-foreground">{project.title}</h3>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                    {project.description}
                  </p>
                  <ul dir="ltr" className="mt-5 flex flex-wrap justify-end gap-2">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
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
                    عرض المشروع
                    <ArrowUpLeft className="size-4" />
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
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-5xl">تواصل معي</h2>
              <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed opacity-90">
                يسعدني التواصل وتبادل الأفكار حول الذكاء الاصطناعي والأمن السيبراني.
              </p>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="mt-9 inline-flex items-center justify-center gap-3 rounded-full bg-card px-10 py-4 text-lg font-bold text-rose-deep shadow-soft transition-transform duration-300 hover:-translate-y-0.5"
              >
                <LinkedInIcon className="size-5" />
                تواصل عبر LinkedIn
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
