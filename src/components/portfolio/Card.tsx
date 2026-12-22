import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./Reveal";

/** One bento tile: `className` places it in the grid, `cardClassName` styles the glass surface. */
export function Card({
  id,
  className,
  cardClassName,
  delay = 0,
  children,
}: {
  id?: string;
  className?: string;
  cardClassName?: string;
  delay?: number;
  children: ReactNode;
}) {
  return (
    <Reveal {...(id ? { id } : {})} {...(className ? { className } : {})} delay={delay}>
      <div className={cn("card-glass h-full p-6 sm:p-7", cardClassName)}>{children}</div>
    </Reveal>
  );
}

export function Avatar({ src, initials, className }: { src: string | null; initials: string; className?: string }) {
  return (
    <span
      className={cn(
        "block shrink-0 overflow-hidden rounded-full border border-foreground/25 bg-card-raised p-0.5",
        className,
      )}
    >
      {src ? (
        <img src={src} alt="" className="size-full rounded-full object-cover" />
      ) : (
        <span className="grid size-full place-items-center rounded-full font-display text-sm italic">
          {initials}
        </span>
      )}
    </span>
  );
}
