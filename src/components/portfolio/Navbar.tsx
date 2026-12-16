import { Menu, Search, X } from "lucide-react";
import { useState } from "react";

import { pick, profile } from "@/data/portfolio";

import { Avatar } from "./Card";
import { useLanguage } from "./LanguageContext";

function SearchPill({
  query,
  onQueryChange,
  className,
}: {
  query: string;
  onQueryChange: (value: string) => void;
  className: string;
}) {
  const { t } = useLanguage();
  return (
    <label className={`pill-glass h-9 gap-2 px-3.5 text-muted-foreground ${className}`}>
      <Search className="size-3.5 shrink-0" aria-hidden />
      <input
        type="text"
        role="searchbox"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder={t.searchPlaceholder}
        aria-label={t.searchPlaceholder}
        className="min-w-0 flex-1 bg-transparent text-xs text-foreground outline-hidden placeholder:text-muted-foreground"
      />
      {query && (
        <button
          type="button"
          onClick={() => onQueryChange("")}
          aria-label={t.clearSearch}
          className="shrink-0 hover:text-foreground"
        >
          <X className="size-3.5" />
        </button>
      )}
    </label>
  );
}

export function Navbar({
  query,
  onQueryChange,
}: {
  query: string;
  onQueryChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const { lang, t, toggle } = useLanguage();

  const links = [
    { href: "#about", label: t.nav.about },
    { href: "#experience", label: t.nav.experience },
    { href: "#certificates", label: t.nav.certificates },
    { href: "#projects", label: t.nav.projects },
    { href: "#contact", label: t.nav.contact },
  ];
  const side = (active: boolean) =>
    `rounded-full px-2.5 py-1 transition-colors duration-300 ${
      active ? "bg-foreground text-background" : "text-muted-foreground"
    }`;

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4">
      <nav
        aria-label={t.navLabel}
        className="card-glass mx-auto max-w-6xl px-3 py-2.5 hover:translate-y-0 sm:px-5"
      >
        <div className="flex items-center justify-between gap-3">
          <a href="#top" className="flex min-w-0 items-center gap-2.5">
            <Avatar src={profile.avatar} initials={profile.initials} className="size-9" />
            <span
              className={`truncate text-foreground lg:hidden xl:inline ${
                lang === "en" ? "font-display text-lg italic" : "text-base font-normal"
              }`}
            >
              {pick(profile.name, lang)}
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="label-caps rounded-full px-3 py-2 transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-2">
            <SearchPill query={query} onQueryChange={onQueryChange} className="hidden w-52 lg:flex" />
            <button
              type="button"
              onClick={toggle}
              aria-label={t.switchLanguage}
              data-testid="language-toggle"
              dir="ltr"
              className="pill-glass h-9 gap-0.5 p-1 text-xs font-normal"
            >
              <span className={side(lang === "en")}>EN</span>
              <span className={side(lang === "ar")}>عربي</span>
            </button>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-label={open ? t.closeMenu : t.openMenu}
              className="pill-glass size-9 shrink-0 lg:hidden"
            >
              {open ? <X className="size-4" /> : <Menu className="size-4" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="mt-3 border-t border-border pt-3 pb-1 lg:hidden">
            <SearchPill query={query} onQueryChange={onQueryChange} className="flex w-full" />
            <ul className="mt-2 flex flex-col">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="label-caps block rounded-2xl px-3 py-3.5 transition-colors hover:text-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
