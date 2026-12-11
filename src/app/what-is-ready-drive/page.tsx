import type { Metadata } from "next";

import { BATTERY_PLATFORMS, BuyButton, Mark, OutlineLink, PrimaryLink, TopoLines } from "~/components/brand";
import { SiteFooter, SiteHeader, SkipLink } from "~/components/site-chrome";

/*
 * "What is Ready Drive?" The plain-English explainer, written from the
 * Overview doc. It uses the same header, footer, buttons and section patterns
 * as the homepage. Claim rules: no "Made in USA", no water or fire claims on
 * any bag, and the Start here app and route planner shown as in progress.
 */

export const metadata: Metadata = {
  title: "What is Ready Drive? · Ready Drive",
  description:
    "A pocket-size library of survival guides, medical info, maps and books that works with no internet, on your phone, tablet or computer.",
};

const questions = [
  "How do I treat this burn or this deep cut?",
  "How do I make this water safe to drink?",
  "How do I get home if the main road is closed?",
  "How do I keep food from spoiling with no fridge?",
];

const ways = [
  {
    model: "RD-128",
    name: "Ready Stick",
    lead: "A 128 GB keychain drive in a Faraday pouch.",
    holds: [
      "10 plain-English beginner guides",
      "All of Wikipedia (text)",
      "A medical encyclopedia",
      "Street maps for all 50 states",
      "Field manuals",
      "1,500 classic books and Bibles",
      "A translator for 5 languages",
    ],
    best: "A first step, a glovebox or a gift",
    price: "$69",
    handle: "ready-stick-rd-128",
    shop: "Shop the Ready Stick · $69",
  },
  {
    model: "RD-1000",
    name: "Ready Drive",
    lead: "A 1 TB drive in a Faraday bag. Everything on the Stick, plus:",
    holds: [
      "3 more guides, including living off the land",
      "Wikipedia with pictures",
      "Topographic and nautical maps",
      "More than 70,000 books",
      "A translator for 20+ languages",
    ],
    best: "The household library",
    price: "$349",
    handle: "ready-drive-rd-1000",
    shop: "Shop the Ready Drive · $349",
    recommended: true,
  },
  {
    model: "PK-1",
    name: "Ready Power Kit",
    lead: "Everything you need in one larger Faraday bag:",
    holds: [
      "The full 1 TB Ready Drive",
      "A tablet, loaded and ready to read it on",
      "A power module for DeWalt, Milwaukee or Ryobi batteries (battery not included)",
    ],
    best: "A screen and power in one grab-and-go kit",
    price: "From $649",
    handle: "ready-power-kit-pk-1",
    shop: "Shop the Power Kit · from $649",
  },
];

const people = [
  { tag: "Just starting", title: "People who feel unprepared", body: "You know you should have a plan but don't know where to start. The guides tell you what to do first." },
  { tag: "Gifts", title: "Gift givers", body: "A useful gift for a parent, a new driver or a friend who lives out of town." },
  { tag: "No signal", title: "Anywhere without a signal", body: "Hunters, snowmobilers, backcountry skiers, overlanders, boaters, pilots, cabin owners, truckers and mission teams." },
  { tag: "Learning", title: "Homeschool families", body: "An encyclopedia, a library of classic books and hands-on skills, all with no internet." },
  { tag: "Experienced", title: "Experienced preppers", body: "One organized, searchable library in place of a shelf of binders and a folder of downloads." },
];

const howSteps = [
  { n: "01", title: "Set it up once, on a normal day", body: "Install two free apps, Kiwix and Organic Maps. The Day One card in the box walks you through it. Phones and tablets: download your state's map while you have internet." },
  { n: "02", title: "Put it where you'll need it", body: "A kitchen drawer, the glovebox, the truck, the cabin or your pack. Store it somewhere safe and dry." },
  { n: "03", title: "When you need it, plug it in", body: "It works with Windows, Mac, Android, iPhone and iPad. No signal needed." },
  { n: "04", title: "Start with the guides", body: "Each guide says what to do first, in plain English. Go deeper in the medical encyclopedia, Wikipedia and the books." },
];

const coming = [
  { title: "Start here app with offline search", body: "Type a question and get answers from the drive, with the source shown, all with no internet. For Windows and Mac computers." },
  { title: "Route planner for computers", body: "Plan a route on a computer and print it before you leave. Phones and tablets already give turn-by-turn directions with Organic Maps." },
];

type Answer = { text: string; good: boolean };
const y = (text = "Yes"): Answer => ({ text, good: true });
const n = (text: string): Answer => ({ text, good: false });

const others = ["Phone with internet", "Printed books", "Other offline drives"] as const;

const whyRows: { label: string; others: [Answer, Answer, Answer]; ready: string }[] = [
  { label: "Works with no signal", others: [n("No"), y(), y()], ready: "Yes" },
  { label: "Fits in a pocket", others: [y(), n("No"), y()], ready: "Yes" },
  { label: "Works on phones, tablets and Mac", others: [y(), y("Not needed"), n("Often Windows only")], ready: "Yes" },
  { label: "Plain-English guides that say what to do first", others: [n("Varies"), n("Some"), n("Rarely")], ready: "Yes" },
  { label: "Offline maps", others: [n("No"), n("Paper only"), n("Some")], ready: "Yes" },
  { label: "No subscription", others: [n("Data plan needed"), y(), y()], ready: "Yes" },
];

const different = [
  { title: "Built for beginners", body: "Guides written in plain English that say what to do first, not a pile of files to sort through." },
  { title: "Works on the devices you own", body: "Phones, tablets, Windows and Mac. Some offline drives only work on Windows." },
  { title: "Honest and local", body: "Loaded, tested and packed by hand in North Idaho, from public-domain and openly licensed content." },
  { title: "Calm, not scary", body: "Written like a steady neighbor. No doom, no fear selling. Just what to do." },
];

function Tick({ good }: { good: boolean }) {
  return good ? (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-accent">
      <path d="M2.5 8.5l3.5 3.5 7.5-8" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  ) : (
    <svg aria-hidden="true" viewBox="0 0 16 16" className="mt-1 size-4 shrink-0 text-ink-subtle">
      <path d="M3 8h10" fill="none" stroke="currentColor" strokeWidth="2.2" />
    </svg>
  );
}

export default function WhatIsReadyDrivePage() {
  return (
    <>
      <SkipLink />
      <SiteHeader />

      <main id="main">
        {/* ---------- Intro ---------- */}
        <section className="relative overflow-hidden">
          <TopoLines />
          <div className="relative mx-auto flex max-w-[1440px] flex-col gap-7 px-4 py-16 md:px-10 lg:px-20 lg:py-[104px]">
            <span className="spec inline-flex items-center gap-3 text-accent">
              <Mark className="size-11" />
              What is Ready Drive?
            </span>
            <h1 className="max-w-[980px] font-display text-5xl leading-none tracking-[-.01em] md:text-7xl">
              A library of practical know-how that works with no internet.
            </h1>
            <p className="max-w-[760px] text-xl leading-[1.6] text-ink md:text-[22px]">
              Ready Drive is a rugged USB drive loaded with plain-English guides, a medical
              encyclopedia, all of Wikipedia, street maps, field manuals, a translator and thousands
              of books. You plug it into a phone, tablet or computer and read it, even when the
              power and cell towers are down.
            </p>
            <p className="spec text-ink-muted">Loaded, tested and packed in North Idaho</p>
            <div className="mt-1.5 flex flex-wrap gap-4">
              <PrimaryLink href="#shop">Shop Ready Drive</PrimaryLink>
              <OutlineLink href="#three-ways">Compare the three</OutlineLink>
            </div>
          </div>
        </section>

        {/* ---------- Why it matters ---------- */}
        <section className="border-t border-line">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-16 md:px-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:p-20">
            <div>
              <h2 className="font-display text-[34px] leading-[1.1] md:text-5xl">Why it matters</h2>
              <p className="mt-5 max-w-[620px] text-xl leading-[1.6] text-ink-muted">
                Most of what we know how to do now lives on the internet. When the internet goes
                away, so does the answer. A winter storm, a wildfire that takes out the towers, or
                just a hunting camp, a boat or a cabin with no signal.
              </p>
              <p className="mt-5 max-w-[620px] text-xl leading-[1.6] text-ink">
                Ready Drive puts those answers in your pocket, on a device you already own. It needs
                no signal, no account and no subscription.
              </p>
            </div>
            <ul className="grid gap-px self-start border border-line bg-line sm:grid-cols-2">
              {questions.map((q, i) => (
                <li key={q} className="flex flex-col gap-3 bg-surface-raised p-6">
                  <span className="spec-s text-accent">Question {String(i + 1).padStart(2, "0")}</span>
                  <p className="font-semiwide text-xl leading-tight font-extrabold">{q}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- Three ways to get ready ---------- */}
        <section id="three-ways" className="scroll-mt-4 border-t border-line">
          <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-10 lg:p-20">
            <span className="spec inline-flex items-center gap-3 text-accent">
              <Mark className="size-11" />
              RD-128 · RD-1000 · PK-1
            </span>
            <h2 className="mt-3 font-display text-[34px] leading-[1.1] md:text-5xl">
              Three ways to get ready
            </h2>
            <p className="mt-5 max-w-[720px] text-xl leading-[1.6] text-ink-muted">
              Each step up holds more and does more. All three hold the core library.
            </p>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              {ways.map((w) => (
                <article
                  key={w.model}
                  className={`flex flex-col gap-3 rounded-md bg-surface-raised p-8 ${
                    w.recommended ? "border-[1.5px] border-accent" : "border border-line"
                  }`}
                >
                  <span className="spec inline-flex items-center gap-2 text-accent">
                    <Mark className="size-10" />
                    {w.model}
                    {w.recommended ? " · Recommended" : ""}
                  </span>
                  <h3 className="font-semiwide text-[28px] leading-tight font-extrabold">{w.name}</h3>
                  <p className="text-[18px] leading-[1.55] text-ink">{w.lead}</p>
                  <ul className="flex flex-col gap-2 border-t border-line pt-4">
                    {w.holds.map((h) => (
                      <li key={h} className="flex gap-3 text-[18px] leading-[1.5] text-ink-muted">
                        <Tick good />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <p className="spec-s mt-2 text-ink-subtle">Best for · {w.best}</p>
                  <span className="mt-auto pt-2 text-xl font-bold">{w.price}</span>
                </article>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 rounded-md border border-accent bg-surface-raised p-6 md:flex-row md:items-center md:gap-8 md:p-8">
              <span className="spec shrink-0 text-accent">What&apos;s a Faraday bag?</span>
              <p className="text-[18px] leading-[1.6] text-ink-muted">
                A shielded bag that helps protect the electronics inside from radio signals and
                electrical surges.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- Who it's for (Cloud) ---------- */}
        <section className="on-cloud bg-cloud text-graphite">
          <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-10 lg:px-20 lg:py-[72px]">
            <h2 className="font-display text-[34px] leading-[1.1] md:text-5xl">Who it&apos;s for</h2>
            <div className="mt-10 grid gap-px border border-cloud-line bg-cloud-line sm:grid-cols-2 lg:grid-cols-5">
              {people.map((p) => (
                <article key={p.tag} className="flex flex-col gap-2 bg-cloud p-6">
                  <span className="spec-s text-graphite-muted">{p.tag}</span>
                  <h3 className="font-semiwide text-xl leading-tight font-extrabold">{p.title}</h3>
                  <p className="text-[18px] leading-[1.55] text-graphite-muted">{p.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Easy to use ---------- */}
        <section className="mx-auto max-w-[1440px] px-4 py-16 md:px-10 lg:p-20">
          <h2 className="font-display text-[34px] leading-[1.1] md:text-5xl">Easy to use</h2>
          <p className="mt-5 max-w-[720px] text-xl leading-[1.6] text-ink-muted">
            If you can open a photo on your phone, you can use Ready Drive.
          </p>
          <ol className="mt-10 grid border-t border-line md:grid-cols-2 xl:grid-cols-4">
            {howSteps.map((s, i) => (
              <li
                key={s.n}
                className={`flex flex-col gap-3 border-b border-line py-8 md:py-10 xl:border-b-0 ${
                  i % 2 === 1 ? "md:border-l md:pl-8" : "md:pr-8"
                } ${i > 0 ? "xl:border-l xl:pl-8" : ""} ${i < howSteps.length - 1 ? "xl:pr-8" : ""}`}
              >
                <span className="spec text-accent">Step {s.n}</span>
                <h3 className="font-semiwide text-2xl font-extrabold">{s.title}</h3>
                <p className="leading-[1.6] text-ink-muted">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-2 rounded-md border border-line bg-surface-raised p-6 md:p-8">
            <span className="spec-s text-ink-subtle">Nothing to sign up for</span>
            <p className="font-semiwide text-xl font-extrabold">
              No account, no password, no monthly fee. Nothing on the drive ever needs a download.
            </p>
          </div>
        </section>

        {/* ---------- Coming before launch ---------- */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-10 lg:p-20">
            <h2 className="font-display text-[34px] leading-[1.1] md:text-5xl">Coming before launch</h2>
            <p className="mt-5 max-w-[720px] text-xl leading-[1.6] text-ink-muted">
              We&apos;re still building these two tools. They aren&apos;t finished yet, and we&apos;ll
              say so here until they are.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {coming.map((c) => (
                <article key={c.title} className="flex flex-col gap-3 rounded-md border border-line bg-surface-raised p-8">
                  <span className="spec-s self-start rounded-sm border border-line-strong px-2.5 py-1 text-ink-muted">
                    In progress
                  </span>
                  <h3 className="font-semiwide text-2xl font-extrabold">{c.title}</h3>
                  <p className="text-[18px] leading-[1.6] text-ink-muted">{c.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Why Ready Drive ---------- */}
        <section className="border-t border-line">
          <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-10 lg:p-20">
            <span className="spec inline-flex items-center gap-3 text-accent">
              <Mark className="size-11" />
              Side by side
            </span>
            <h2 className="mt-3 font-display text-[34px] leading-[1.1] md:text-5xl">Why Ready Drive</h2>
            <p className="mt-5 max-w-[760px] text-xl leading-[1.6] text-ink-muted">
              A phone with internet knows everything until the signal drops. A shelf of books works
              anywhere but is heavy and hard to search. Ready Drive gives you the size of the
              internet with the reliability of a book.
            </p>

            {/* Phones and tablets: one card per question, Ready Drive's answer first */}
            <div className="mt-10 flex flex-col gap-4 lg:hidden">
              {whyRows.map((row) => (
                <article key={row.label} className="rounded-md border border-line bg-surface-raised p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-semiwide text-xl leading-tight font-extrabold">{row.label}</h3>
                    <span className="inline-flex shrink-0 items-center gap-2 rounded-sm border-[1.5px] border-accent px-2.5 py-1 font-bold text-accent">
                      <Mark className="size-6" />
                      {row.ready}
                    </span>
                  </div>
                  <dl className="mt-4 grid gap-2 border-t border-line pt-4">
                    {others.map((o, i) => (
                      <div key={o} className="grid grid-cols-[1fr_auto] gap-4 text-[18px]">
                        <dt className="text-ink-subtle">{o}</dt>
                        <dd className={`flex gap-2 ${row.others[i]!.good ? "text-ink-muted" : "text-ink-subtle"}`}>
                          <Tick good={row.others[i]!.good} />
                          {row.others[i]!.text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>

            {/* Desktop: four columns, Ready Drive's column lit up in amber */}
            <div className="mt-10 hidden lg:block">
              <table className="w-full border-separate border-spacing-0 text-left text-[18px]">
                <thead>
                  <tr>
                    <th scope="col" className="w-[28%] border-b border-line-strong py-4 pr-4">
                      <span className="sr-only">Question</span>
                    </th>
                    {others.map((o) => (
                      <th key={o} scope="col" className="spec-s w-[16%] border-b border-line-strong py-4 pr-4 align-bottom font-normal text-ink-subtle">
                        {o}
                      </th>
                    ))}
                    <th scope="col" className="rounded-t-md border-x-[1.5px] border-t-[1.5px] border-b border-accent border-b-line-strong bg-surface-raised px-5 py-4 align-bottom">
                      <span className="inline-flex items-center gap-2 font-semiwide text-xl font-extrabold">
                        <Mark className="size-10" />
                        Ready Drive
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {whyRows.map((row, r) => (
                    <tr key={row.label} className="align-top">
                      <th scope="row" className="border-b border-line py-5 pr-4 font-bold text-ink">
                        {row.label}
                      </th>
                      {row.others.map((a, i) => (
                        <td key={i} className={`border-b border-line py-5 pr-4 ${a.good ? "text-ink-muted" : "text-ink-subtle"}`}>
                          <span className="flex gap-2">
                            <Tick good={a.good} />
                            {a.text}
                          </span>
                        </td>
                      ))}
                      <td
                        className={`border-x-[1.5px] border-accent bg-surface-raised px-5 py-5 font-bold text-ink ${
                          r === whyRows.length - 1 ? "rounded-b-md border-b-[1.5px]" : "border-b border-b-line"
                        }`}
                      >
                        <span className="flex gap-2">
                          <Tick good />
                          {row.ready}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="mt-16 font-semiwide text-2xl font-extrabold">What makes it different</h3>
            <div className="mt-6 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
              {different.map((d) => (
                <article key={d.title} className="flex flex-col gap-2 bg-surface-raised p-6">
                  <Mark className="size-10" />
                  <h4 className="mt-2 font-semiwide text-xl leading-tight font-extrabold">{d.title}</h4>
                  <p className="text-[18px] leading-[1.55] text-ink-muted">{d.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Shop each product ---------- */}
        <section id="shop" className="relative scroll-mt-4 overflow-hidden border-t border-line">
          <TopoLines />
          <div className="relative mx-auto max-w-[1440px] px-4 py-16 md:px-10 lg:p-20">
            <h2 className="font-display text-[34px] leading-[1.1] md:text-5xl">
              Get ready before you need it.
            </h2>
            <p className="mt-5 max-w-[760px] text-xl leading-[1.6] text-ink-muted">
              Setting up Ready Drive is a ten-minute job: plug it in, install two free apps, put it
              in a drawer. Then it waits, ready when the grid isn&apos;t.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {ways.map((w) => (
                <div
                  key={w.model}
                  className={`flex flex-col gap-4 rounded-md bg-surface-raised p-6 ${
                    w.recommended ? "border-[1.5px] border-accent" : "border border-line"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 font-semiwide text-xl font-extrabold">
                      <Mark className="size-10" />
                      {w.name}
                    </span>
                    <span className="spec-s text-ink-subtle">{w.model}</span>
                  </div>
                  <span className="text-[18px] text-ink-muted">{w.price}</span>
                  <BuyButton
                    handle={w.handle}
                    label={w.shop}
                    primary={w.recommended}
                    batteries={w.model === "PK-1" ? BATTERY_PLATFORMS : undefined}
                  />
                </div>
              ))}
            </div>
            <p className="spec mt-8 text-ink-muted">Loaded, tested and packed in North Idaho</p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
