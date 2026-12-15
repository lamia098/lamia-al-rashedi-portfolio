import { Menu, X } from "lucide-react";
import { useState } from "react";

import { profile } from "@/data/portfolio";

const links = [
  { href: "#about", label: "نبذة عني" },
  { href: "#interests", label: "اهتماماتي" },
  { href: "#certificates", label: "شهاداتي" },
  { href: "#projects", label: "مشاريعي" },
  { href: "#contact", label: "تواصل معي" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
      <nav
        aria-label="التنقل الرئيسي"
        className="glass mx-auto max-w-5xl rounded-[1.75rem] px-4 py-2.5 sm:px-6"
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#top" className="flex min-w-0 items-center gap-3">
            <span className="bg-gradient-rose grid size-9 shrink-0 place-items-center rounded-full font-display text-sm font-semibold text-primary-foreground">
              {profile.initials}
            </span>
            <span className="truncate font-bold text-foreground">{profile.nameAr}</span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-blush/60 hover:text-rose-deep"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
            className="grid size-10 shrink-0 place-items-center rounded-full text-rose-deep transition-colors hover:bg-blush/60 md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {open && (
          <ul className="mt-2 flex flex-col gap-1 border-t border-border pt-2 pb-1 md:hidden">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl px-4 py-3 font-medium text-foreground transition-colors hover:bg-blush/60"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </nav>
    </header>
  );
}
