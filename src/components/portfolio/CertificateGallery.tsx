import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, ArrowUpRight, Award, X } from "lucide-react";

import { pick, TOP_CERTIFICATES, type Certificate } from "@/data/portfolio";

import { Card } from "./Card";
import { useLanguage } from "./LanguageContext";
import { Reveal } from "./Reveal";

function Placeholder({ className }: { className: string }) {
  return (
    <span className={`grid place-items-center bg-card-raised text-muted-foreground ${className}`}>
      <Award className="size-5" strokeWidth={1.25} />
    </span>
  );
}

/** Short "song list" of the first certificates with a button that opens the full gallery. */
export function CertificateListCard({
  certificates,
  expanded,
  onOpen,
  onToggleAll,
  className,
  delay,
}: {
  certificates: Certificate[];
  expanded: boolean;
  onOpen: (certificate: Certificate) => void;
  onToggleAll: () => void;
  className?: string;
  delay?: number;
}) {
  const { lang, t } = useLanguage();
  return (
    <Card
      id="certificates"
      {...(className ? { className } : {})}
      {...(delay ? { delay } : {})}
      cardClassName="flex flex-col"
    >
      <div className="flex items-center justify-between">
        <h2 className="label-caps">{t.certificatesLabel}</h2>
        <span className="label-caps tabular-nums">{certificates.length}</span>
      </div>
      <ul className="mt-5 flex-1 divide-y divide-border">
        {certificates.slice(0, TOP_CERTIFICATES).map((certificate) => (
          <li key={certificate.id}>
            <button
              type="button"
              onClick={() => onOpen(certificate)}
              aria-label={`${t.viewCertificate}: ${pick(certificate.title, lang)}`}
              className="group grid w-full grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3.5 py-3.5 text-start"
            >
              {certificate.image ? (
                <img
                  src={certificate.image}
                  alt=""
                  loading="lazy"
                  width={44}
                  height={44}
                  className="size-11 rounded-full border border-border object-cover grayscale"
                />
              ) : (
                <Placeholder className="size-11 rounded-full border border-border" />
              )}
              <span className="min-w-0">
                <span className="block truncate text-sm font-normal text-foreground">
                  {pick(certificate.title, lang)}
                </span>
                <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                  {pick(certificate.issuer, lang)}
                </span>
              </span>
              <span className="pill-glass size-8 text-muted-foreground group-hover:text-foreground">
                <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
              </span>
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onToggleAll}
        aria-expanded={expanded}
        data-testid="view-all-certificates"
        className="pill-glass label-caps mt-4 h-11 w-full text-foreground"
      >
        {expanded ? t.hideAll : `${t.viewAll} ${certificates.length}`}
        {!expanded && <ArrowRight className="size-3.5 rtl:-scale-x-100" />}
      </button>
    </Card>
  );
}

/** Full gallery: grey thumbnails that turn to colour on hover. */
export function CertificateGrid({
  certificates,
  onOpen,
}: {
  certificates: Certificate[];
  onOpen: (certificate: Certificate) => void;
}) {
  const { lang, t } = useLanguage();
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {certificates.map((certificate, i) => (
        <li key={certificate.id}>
          <Reveal delay={(i % 3) * 90} className="h-full">
            <button
              type="button"
              onClick={() => onOpen(certificate)}
              aria-label={`${t.viewCertificate}: ${pick(certificate.title, lang)}`}
              className="card-glass group block h-full w-full p-3 text-start"
            >
              <div className="aspect-[7/5] overflow-hidden rounded-[1.25rem] border border-border bg-card">
                {certificate.image ? (
                  <img
                    src={certificate.image}
                    alt=""
                    loading="lazy"
                    className="size-full object-contain opacity-80 grayscale transition duration-500 group-hover:opacity-100 group-hover:grayscale-0 group-focus-visible:opacity-100 group-focus-visible:grayscale-0"
                  />
                ) : (
                  <Placeholder className="size-full" />
                )}
              </div>
              <div className="px-2.5 pt-4 pb-2">
                <h3 className="text-sm font-normal text-foreground">
                  {pick(certificate.title, lang)}
                </h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  {pick(certificate.issuer, lang)}
                </p>
              </div>
            </button>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

export function CertificateLightbox({
  active,
  onClose,
}: {
  active: Certificate | null;
  onClose: () => void;
}) {
  const { lang, t } = useLanguage();
  return (
    <Dialog.Root open={active !== null} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-background/90 backdrop-blur-md data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 p-4 outline-hidden data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          {active && (
            <>
              <div className="overflow-hidden rounded-[1.25rem] border border-foreground/20">
                {active.image ? (
                  <img
                    src={active.image}
                    alt={pick(active.title, lang)}
                    className="max-h-[76vh] w-auto max-w-full bg-card object-contain"
                  />
                ) : (
                  <Placeholder className="aspect-[4/3] w-[min(90vw,40rem)]" />
                )}
              </div>
              <div className="text-center">
                <Dialog.Title className="text-lg font-normal text-foreground">
                  {pick(active.title, lang)}
                </Dialog.Title>
                <p className="mt-1 text-sm text-muted-foreground">{pick(active.issuer, lang)}</p>
              </div>
            </>
          )}
          <Dialog.Close
            aria-label={t.close}
            className="pill-glass absolute end-4 top-4 size-11 text-foreground"
          >
            <X className="size-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
