import { Mark } from "~/components/brand";
import { SiteFooter, SiteHeader, SkipLink } from "~/components/site-chrome";

/** Where customers write to us. Shown on every policy page. */
export const CONTACT_EMAIL = "hello@getreadydrive.com";

export type PolicySection = { heading: string; body: React.ReactNode };

/** One plain-reading policy page with the site's header and footer. */
export function PolicyPage({
  eyebrow,
  title,
  intro,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  intro: React.ReactNode;
  updated: string;
  sections: PolicySection[];
}) {
  return (
    <>
      <SkipLink />
      <SiteHeader />
      <main id="main">
        <section className="mx-auto max-w-[1440px] px-4 py-16 md:px-10 lg:p-20">
          <span className="spec inline-flex items-center gap-3 text-accent">
            <Mark className="size-11" />
            {eyebrow}
          </span>
          <h1 className="mt-3 font-display text-[40px] leading-[1.1] md:text-6xl">{title}</h1>
          <div className="mt-5 max-w-[760px] text-xl leading-[1.6] text-ink-muted">{intro}</div>
          <p className="spec-s mt-6 text-ink-subtle">Last updated {updated}</p>
          <div className="mt-10 max-w-[820px] border-t border-line">
            {sections.map((s) => (
              <div key={s.heading} className="border-b border-line py-8">
                <h2 className="font-semiwide text-2xl font-extrabold">{s.heading}</h2>
                <div className="mt-3 flex flex-col gap-3 text-[18px] leading-[1.65] text-ink-muted [&_a]:text-ink [&_a]:underline [&_ul]:list-disc [&_ul]:pl-6">
                  {s.body}
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-[18px] text-ink-muted">
            Questions? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink underline">
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
