import Link from "next/link";

import { LogoWithTagline } from "~/components/brand";
import { SignupForm } from "~/components/signup-form";

/**
 * The header and footer every page shares. Links start with "/" so they
 * work from any page and jump to the right homepage section.
 */
export const navLinks = [
  { href: "/#models", label: "Drives" },
  { href: "/#compare", label: "Compare" },
  { href: "/#power-kit", label: "Power Kits" },
  { href: "/#see-it-work", label: "See It Work" },
  { href: "/#library", label: "The Library" },
  { href: "/#our-shop", label: "Our Shop" },
];

const footerLinks = [{ href: "/what-is-ready-drive", label: "What is Ready Drive?" }, ...navLinks];

const policyLinks = [
  { href: "/shipping-returns", label: "Shipping and returns" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/not-medical-advice", label: "Not medical advice" },
];

export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-2 focus-visible:left-1/2 focus-visible:z-50 focus-visible:-translate-x-1/2 focus-visible:rounded-sm focus-visible:bg-accent focus-visible:px-4 focus-visible:py-2 focus-visible:font-bold focus-visible:text-on-accent"
    >
      Skip to content
    </a>
  );
}

export function SiteHeader() {
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-5 md:px-10 lg:px-20 lg:py-6">
        <Link href="/" aria-label="Ready Drive home">
          <LogoWithTagline />
        </Link>
        <nav aria-label="Main" className="hidden gap-8 text-[18px] text-ink-muted md:flex">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="/#models"
          className="rounded-sm border-[1.5px] border-accent px-[18px] py-2.5 text-base font-bold hover:bg-accent hover:text-on-accent"
        >
          Shop
        </a>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-4 py-14 md:px-10 lg:flex-row lg:justify-between lg:px-20">
        <div className="flex flex-col gap-4">
          <LogoWithTagline size="lg" />
          <p className="max-w-[360px] text-ink-muted">
            Knowledge that outlasts the grid. Offline survival libraries, loaded, tested and
            packed in North Idaho.
          </p>
          <div className="mt-4 max-w-[480px]">
            <SignupForm />
          </div>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 content-start gap-x-16 gap-y-3 text-ink-muted">
          {footerLinks.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-4 py-6 md:px-10 lg:flex-row lg:items-center lg:justify-between lg:px-20">
          <p className="spec-s text-ink-subtle">© 2026 Ready Drive · Idaho-owned small business</p>
          <nav aria-label="Policies" className="flex flex-wrap gap-x-6 gap-y-2 text-[16px] text-ink-subtle">
            {policyLinks.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-ink">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
