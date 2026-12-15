import { Menu, X } from "lucide-react";
import { useState } from "react";

import { pick, profile } from "@/data/portfolio";

import { useLanguage } from "./LanguageContext";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { lang, t, toggle } = useLanguage();

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#experience", label: t.nav.experience },
    { href: "#interests", label: t.nav.interests },
    { href: "#certificates", label: t.nav.certificates },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
      <nav
        aria-label={t.navLabel}
        className="glass mx-auto max-w-5xl rounded-[1.75rem] px-3 py-2.5 sm:px-6"
      >
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          <a href="#top" className="flex min-w-0 items-center gap-2.5">
            {profile.avatar ? (
              <span className="bg-gradient-rose hidden size-9 shrink-0 rounded-full p-0.5 min-[380px]:block">
                <img
                  src={profile.avatar}
                  alt=""
                  width={36}
                  height={36}
                  className="size-full rounded-full object-cover"
                />
              </span>
            ) : (
              <span className="bg-gradient-rose hidden size-9 shrink-0 min-[380px]:grid place-items-center rounded-full font-display text-sm font-semibold text-primary-foreground">
                {profile.initials}
              </span>
            )}
            <span
              className={`truncate text-foreground ${lang === "en" ? "font-display text-base font-medium italic sm:text-lg" : "font-bold"}`}
            >
              {pick(profile.name, lang)}
            </span>
          </a>

          <ul className="hidden items-center lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-blush/60 hover:text-rose-deep"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={toggle}
              aria-label={t.switchLanguage}
              data-testid="language-toggle"
              dir="ltr"
              className="flex items-center gap-1 rounded-full border border-rose-soft/70 bg-card/60 p-1 text-xs font-bold transition-shadow hover:shadow-glow"
            >
              <span
                className={`rounded-full px-2 py-1 transition-colors sm:px-2.5 ${lang === "en" ? "bg-gradient-rose text-primary-foreground" : "text-rose-mauve"}`}
              >
                EN
              </span>
              <span
                className={`rounded-full px-2 py-1 transition-colors sm:px-2.5 ${lang === "ar" ? "bg-gradient-rose text-primary-foreground" : "text-rose-mauve"}`}
              >
                عربي
              </span>
            </button>

            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? t.closeMenu : t.openMenu}
              className="grid size-10 shrink-0 place-items-center rounded-full text-rose-deep transition-colors hover:bg-blush/60 lg:hidden"
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        {open && (
          <ul className="mt-2 flex flex-col gap-1 border-t border-border pt-2 pb-1 lg:hidden">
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
