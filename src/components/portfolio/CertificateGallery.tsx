import * as Dialog from "@radix-ui/react-dialog";
import { Award, Maximize2, X } from "lucide-react";
import { useState } from "react";

import { pick, type Certificate } from "@/data/portfolio";

import { useLanguage } from "./LanguageContext";
import { Reveal } from "./Reveal";

function CertificateArt({ certificate, large = false }: { certificate: Certificate; large?: boolean }) {
  const { lang, t } = useLanguage();
  const title = pick(certificate.title, lang);
  if (certificate.image) {
    return (
      <img
        src={certificate.image}
        alt={title}
        loading="lazy"
        className={
          large
            ? "max-h-[76vh] w-auto max-w-full bg-card object-contain"
            : "h-full w-full bg-card object-contain"
        }
      />
    );
  }
  return (
    <div
      className={`bg-gradient-soft flex flex-col items-center justify-center gap-4 text-center ${
        large ? "aspect-[4/3] w-[min(90vw,56rem)] p-8" : "h-full w-full p-6"
      }`}
    >
      <span className="bg-gradient-rose grid size-16 place-items-center rounded-full text-primary-foreground shadow-glow">
        <Award className="size-7" />
      </span>
      <p className={`font-bold text-rose-deep ${large ? "text-3xl sm:text-4xl" : "text-xl"}`}>
        {title}
      </p>
      {lang === "ar" && (
        <p className="font-display text-sm italic text-rose-mauve">{t.comingSoon}</p>
      )}
    </div>
  );
}

export function CertificateGallery({ certificates }: { certificates: Certificate[] }) {
  const [active, setActive] = useState<Certificate | null>(null);
  const { lang, t } = useLanguage();

  return (
    <>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((certificate, i) => (
          <Reveal key={certificate.id} delay={i * 80}>
            <button
              type="button"
              onClick={() => setActive(certificate)}
              aria-label={`${t.viewCertificate}: ${pick(certificate.title, lang)}`}
              className="glass hover-glow group block w-full rounded-lg p-4 text-start"
            >
              <div className="relative aspect-[7/5] overflow-hidden bg-card rounded-2xl border-4 border-card shadow-soft outline outline-1 outline-rose-soft/60">
                <CertificateArt certificate={certificate} />
                <span className="glass absolute end-3 top-3 grid size-9 place-items-center rounded-full text-rose-deep opacity-80 transition-opacity group-hover:opacity-100">
                  <Maximize2 className="size-4" />
                </span>
              </div>
              <div className="px-2 pt-4 pb-1">
                <h3 className="text-lg font-bold text-foreground">
                  {pick(certificate.title, lang)}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{pick(certificate.issuer, lang)}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <Dialog.Root open={active !== null} onOpenChange={(open) => !open && setActive(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/85 backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content
            aria-describedby={undefined}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 outline-hidden data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
            onClick={(event) => {
              if (event.target === event.currentTarget) setActive(null);
            }}
          >
            {active && (
              <>
                <div className="overflow-hidden rounded-lg border-4 border-card shadow-glow">
                  <CertificateArt certificate={active} large />
                </div>
                <div className="text-center text-primary-foreground">
                  <Dialog.Title className="text-xl font-bold">
                    {pick(active.title, lang)}
                  </Dialog.Title>
                  <p className="mt-1 text-sm opacity-80">{pick(active.issuer, lang)}</p>
                </div>
              </>
            )}
            <Dialog.Close
              aria-label={t.close}
              className="glass absolute end-4 top-4 grid size-11 place-items-center rounded-full text-rose-deep"
            >
              <X className="size-5" />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
