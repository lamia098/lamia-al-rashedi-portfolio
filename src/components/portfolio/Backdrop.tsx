/** Fixed page background: grey glow, slow smoke blobs and the faint "L" watermark. */
export function Backdrop({ glow }: { glow: boolean }) {
  const blob = `animate-drift absolute rounded-full bg-foreground blur-[110px] ${
    glow ? "" : "[animation-play-state:paused]"
  }`;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        data-testid="backdrop-glow"
        className={`absolute inset-0 transition-opacity duration-1000 ${glow ? "opacity-100" : "opacity-0"}`}
      >
        <div className="bg-glow absolute inset-0" />
        <div className={`${blob} -top-40 left-[-10%] size-[34rem] opacity-[0.07]`} />
        <div
          className={`${blob} top-[35%] right-[-12%] size-[30rem] opacity-[0.05]`}
          style={{ animationDelay: "-9s", animationDuration: "34s" }}
        />
        <div
          className={`${blob} bottom-[-14rem] left-[25%] size-[36rem] opacity-[0.045]`}
          style={{ animationDelay: "-17s", animationDuration: "40s" }}
        />
      </div>
      <span
        dir="ltr"
        className="absolute right-[-0.04em] bottom-[-0.22em] font-display text-[70vw] leading-none text-foreground/[0.04] italic select-none lg:text-[40rem]"
      >
        L
      </span>
    </div>
  );
}
