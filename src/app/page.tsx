import Link from "next/link";

import {
  BuyButton,
  DriveIllustration,
  LogoWithTagline,
  OutlineLink,
  PrimaryLink,
  Mark,
  QcTag,
  Seal,
  TopoLines,
} from "~/components/brand";
import { RouteDemo, SearchDemo, TranslatorDemo } from "~/components/demos";
import { products } from "~/lib/catalog";
import { guides, reference } from "~/lib/library";

/*
 * The homepage. Each <section> below is one band of the page, top to bottom.
 * Words follow the brand voice: a steady neighbor, calm and plain, never doom.
 */

const navLinks = [
  { href: "#models", label: "Drives" },
  { href: "#compare", label: "Compare" },
  { href: "#power-kit", label: "Power Kits" },
  { href: "#see-it-work", label: "See It Work" },
  { href: "#library", label: "The Library" },
  { href: "#our-shop", label: "Our Shop" },
];

const uses = [
  {
    tag: "Preppers",
    title: "The knowledge half of your preps",
    body: "Food and water are stored. Now store the know-how: guides, manuals and references in one place.",
    pick: "Drive with your supplies",
  },
  {
    tag: "Hunters",
    title: "Elk camp and the back forty",
    body: "First aid, offline maps and signaling a day's hike past the last bar of signal. The full drive adds topo maps and field dressing.",
    pick: "Stick in your pack",
  },
  {
    tag: "Snowmobilers + backcountry skiers",
    title: "Deep snow, no bars",
    body: "Offline maps, cold-weather first aid and signaling for when a ride or a tour goes long.",
    pick: "Stick in your pack",
  },
  {
    tag: "Road trips + overlanding",
    title: "Dead zones on the highway",
    body: "Offline maps and directions when the car's navigation can't find a tower.",
    pick: "Stick in the glovebox",
  },
  {
    tag: "Boaters + anglers",
    title: "Out on the water",
    body: "Nautical charts and first aid when there's no cell service offshore.",
    pick: "Drive on board",
  },
  {
    tag: "Pilots",
    title: "After an off-airport landing",
    body: "Survival manuals, signaling and first aid for your survival kit. Not for flight navigation.",
    pick: "Stick in the survival kit",
  },
  {
    tag: "Cabins + homesteads",
    title: "Where the internet never reached",
    body: "Growing, preserving, repairs and an encyclopedia for places with no broadband.",
    pick: "Drive on the shelf",
  },
  {
    tag: "Mission trips + travel",
    title: "Far from home",
    body: "Translator, phrasebooks and medical reference when you don't speak the language.",
    pick: "Stick in your carry-on",
  },
  {
    tag: "Homeschool families",
    title: "A library that never logs off",
    body: "All of Wikipedia and 1,500 classic books, with no ads, feeds or screen-time traps.",
    pick: "Drive at home",
  },
  {
    tag: "Truckers + long hauls",
    title: "Miles of no service",
    body: "Maps, first aid and something good to read on the long, quiet stretches.",
    pick: "Stick in the cab",
  },
];

const comparison = [
  ["Search for what's happening", "Yes, in seconds", "Only with signal", "Index only"],
  ["Maps and directions", "Yes, all 50 states", "Only with signal", "Paper atlas"],
  ["Translate a language", "Yes, plus Morse code", "Only with signal", "Phrasebook"],
  ["Medical reference", "Yes, with pictures", "Only with signal", "One or two books"],
  ["Fits in a pocket", "Yes", "Yes", "No"],
  ["Protected from surges", "Faraday bag", "No", "Yes"],
];

/** Ready Stick vs Ready Drive vs Ready Power Kit, row by row. Keep in step with src/lib/library.ts. */
const compareRows: { label: string; stick: string; drive: string; kit: string }[] = [
  { label: "Price", stick: "$69", drive: "$349", kit: "From $649" },
  {
    label: "Grab and go",
    stick: "Plug into a device you already own",
    drive: "Plug into a device you already own",
    kit: "Everything you need in one bag. Nothing to do but grab it and go: no extra hardware, no outlet.",
  },
  {
    label: "Storage",
    stick: "128 GB keychain stick",
    drive: "1 TB rugged SSD, about 8 times the room, and much faster to open and search",
    kit: "1 TB rugged SSD, about 8 times the room, and much faster to open and search",
  },
  {
    label: "Beginner guides",
    stick: "10 core guides: water, food, first aid, power, protection and more",
    drive: "All 13, adding growing and preserving food, long-term water and medicine, and living off the land",
    kit: "All 13, adding growing and preserving food, long-term water and medicine, and living off the land",
  },
  {
    label: "Wikipedia",
    stick: "More than 7 million articles, text only",
    drive: "Every article with all its pictures, maps and diagrams",
    kit: "Every article with all its pictures, maps and diagrams",
  },
  {
    label: "Maps",
    stick: "Street maps of all 50 states",
    drive: "Street maps, plus USGS topo maps with rivers and springs, and NOAA nautical charts",
    kit: "Everything on the Drive, plus your state's maps already loaded on the tablet with turn-by-turn directions",
  },
  {
    label: "Books",
    stick: "About 1,500 classics",
    drive: "More than 70,000 public-domain books",
    kit: "More than 70,000 public-domain books",
  },
  {
    label: "Hunting, foraging and homestead",
    stick: "Not included",
    drive: "Living off the land library: hunting, fishing, trapping, butchering, root cellaring, wild edibles, plus the USDA farm and garden archive",
    kit: "Living off the land library: hunting, fishing, trapping, butchering, root cellaring, wild edibles, plus the USDA farm and garden archive",
  },
  {
    label: "Translator",
    stick: "English plus 5 languages",
    drive: "20+ languages, plus dictionaries",
    kit: "20+ languages, plus dictionaries",
  },
  {
    label: "Offline AI helper",
    stick: "A small helper for quick answers",
    drive: "A larger, smarter helper with fuller answers",
    kit: "The larger helper, on your own computer",
  },
  {
    label: "Screen to read it on",
    stick: "Use your own computer, tablet or phone",
    drive: "Use your own computer, tablet or phone",
    kit: "A tablet included, set up and tested before it ships. Nothing to install.",
  },
  {
    label: "Power when the grid is down",
    stick: "Not included",
    drive: "Not included",
    kit: "Its own power source: a power module for your choice of pro tool batteries (DeWalt 20V, Milwaukee M18 or Ryobi ONE+). Charges the tablet or a phone. Battery not included.",
  },
  {
    label: "Also on all three",
    stick: "Medical encyclopedia, Army and FEMA manuals, how-to archives, three Bibles",
    drive: "The same, all included",
    kit: "The same, all included",
  },
  {
    label: "Bag",
    stick: "Faraday key-fob pouch",
    drive: "Faraday bag sized for the drive",
    kit: "One larger Faraday bag that holds the drive, tablet and power module together",
  },
  {
    label: "Best for",
    stick: "Gifts, the glovebox, a backpack or a go-bag",
    drive: "Home base, the cabin, the whole family's plan",
    kit: "Anyone who wants it all in one bag: grab it and go, no laptop, no outlet, no extra hardware",
  },
];

const specs = [
  { label: "Capacity", value: "128 GB or 1 TB" },
  { label: "Connection", value: "USB-C" },
  { label: "Protection", value: "Faraday bag" },
  { label: "First 90 days", value: "Step-by-step" },
  { label: "Quality check", value: "By hand, in Idaho" },
];

const batteries = ["DeWalt 20V", "Milwaukee M18", "Ryobi ONE+ 18V"];

const kitContents = [
  {
    title: "The full 1 TB Ready Drive (RD-1000)",
    body: "The same drive we sell on its own: all 13 guides, Wikipedia with pictures, topo maps of all 50 states, the translator and the offline AI helper.",
  },
  {
    title: "A tablet, loaded and ready",
    body: "Maps, library and translator apps are installed, with maps for your state loaded, and tested before it ships. Turn it on and read.",
  },
  {
    title: "A power module for your tool batteries",
    body: "Clips onto a DeWalt 20V, Milwaukee M18 or Ryobi ONE+ battery and charges the tablet or a phone over USB. Battery not included.",
  },
  {
    title: "A larger Faraday bag",
    body: "One bag holds the drive, tablet and power module together, shielded from strong electrical surges.",
  },
];

const steps = [
  {
    n: "01",
    title: "Put it on the shelf",
    body: "Keep the drive closed up in its Faraday bag, in a safe, dry place with your other supplies. It needs no charging. Once a year, plug it in for 15 minutes to keep the drive healthy.",
  },
  {
    n: "02",
    title: "Plug it in when you need it",
    body: "Any computer, tablet or phone with a USB port opens it. No internet, no account, no subscription.",
  },
  {
    n: "03",
    title: "Open the Day One plan",
    body: "Start with water, then work through the 90-day plan one page at a time. Every guide ends with a simple checklist.",
  },
];

const faqs = [
  {
    q: "Do I need the internet to use it?",
    a: "No. Everything is stored on the drive. If the power and the cell towers are down, it still opens on a laptop or tablet.",
  },
  {
    q: "What does the Faraday bag do?",
    a: "It has a metal-fabric lining that blocks outside electrical fields. It helps protect the drive from a strong electrical surge, such as one from a solar storm or an EMP. Keep the drive closed inside it when you are not using it. The bag is not made to keep out water, so store it somewhere safe and dry, like any electronics.",
  },
  {
    q: "Do I need to do anything while it sits on the shelf?",
    a: "Yes, one small thing. Plug it in once a year for about 15 minutes and open a file or two. Like every SSD, the drive holds data best when it gets a little power now and then. Then close it back up in its Faraday bag. A yearly reminder date is on the Day One card.",
  },
  {
    q: "Will it work with my phone?",
    a: "Yes. Android phones and iPhone 15 or newer plug straight into the USB-C end. Older iPhones with a Lightning port need a Lightning-to-USB adapter, which you can add at checkout. For the best reading, use a laptop or tablet. The Power Kit includes a tablet that is ready to go.",
  },
  {
    q: "Is there anything to set up before an emergency?",
    a: "Yes, if you'll use a phone or tablet, and it takes about 10 minutes. Computers need nothing extra: everything runs straight from the drive. Phones can't load maps from a USB drive, so while you still have internet, install the free Organic Maps app and download your state's map inside it. On an iPhone or iPad, also install the free Kiwix app to open the library. Your Day One card walks you through it.",
  },
  {
    q: "Which should I buy as a gift?",
    a: "The Ready Stick. It holds the 10 core guides and a full reference library, fits on a keychain, and makes a thoughtful gift.",
  },
  {
    q: "Where is it made?",
    a: "The drives come from major flash-memory makers. We load, test and pack every one by hand in North Idaho, and the person who packed it signs the tag.",
  },
];

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ store?: string }>;
}) {
  const { store } = await searchParams;
  const storeSoon = store === "soon";

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:bg-accent focus:px-3 focus:py-2 focus:text-on-accent"
      >
        Skip to content
      </a>

      {/* ---------- Header ---------- */}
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
            href="#models"
            className="rounded-sm border-[1.5px] border-accent px-[18px] py-2.5 text-base font-bold hover:bg-accent hover:text-on-accent"
          >
            Shop
          </a>
        </div>
      </header>

      <main id="main">
        {/* ---------- Hero ---------- */}
        <section className="relative overflow-hidden">
          <TopoLines />
          <span className="spec-s pointer-events-none absolute right-4 bottom-3 text-ink-subtle md:right-10 lg:right-20">
            Topo · Upper Pack River, Idaho
          </span>
          <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-4 py-16 md:px-10 lg:grid-cols-[1fr_520px] lg:gap-14 lg:px-20 lg:py-[104px]">
            <div className="flex flex-col gap-7">
              <span className="spec text-accent">
                48.47°N 116.55°W · Est. 2026 · North Idaho
              </span>
              <h1 className="font-display text-5xl leading-none tracking-[-.01em] md:text-7xl xl:text-[84px]">
                Knowledge that outlasts the grid.
              </h1>
              <p className="max-w-[560px] text-xl leading-[1.55] text-ink-muted md:text-xl">
                Field-tested survival knowledge on a rugged drive, sealed in a Faraday bag. No
                internet, no cell towers, no subscription. Ready whenever, wherever you need it.
              </p>
              <div className="mt-1.5 flex flex-wrap gap-4">
                <PrimaryLink href="#models">Shop the RD-1000 · $349</PrimaryLink>
                <OutlineLink href="#compare">What&apos;s inside</OutlineLink>
              </div>
              <a href="#gift" className="group -mt-2 self-start text-[18px] text-ink-muted hover:text-ink">
                Or start with the <span className="font-bold text-ink">Ready Stick · $69</span>, the
                keychain version made for gifts{" "}
                <span aria-hidden="true" className="text-accent transition-transform group-hover:translate-x-0.5">
                  →
                </span>
              </a>
            </div>
            <DriveIllustration />
          </div>
        </section>

        {/* ---------- Spec bar ---------- */}
        <section aria-label="Specifications" className="border-y border-line bg-surface-band">
          <dl className="mx-auto grid max-w-[1440px] grid-cols-2 md:grid-cols-5">
            {specs.map((s, i) => (
              <div
                key={s.label}
                className={`flex flex-col gap-1.5 border-line px-4 py-6 md:px-8 md:py-7 ${
                  i < specs.length - 1 ? "md:border-r" : ""
                } ${i % 2 === 0 ? "border-r md:border-r" : ""} ${
                  i < 4 ? "border-b md:border-b-0" : ""
                } ${i === 4 ? "col-span-2 md:col-span-1" : ""}`}
              >
                <dt className="spec-s text-ink-subtle">{s.label}</dt>
                <dd className="text-xl font-extrabold md:text-[26px]">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ---------- Three models ---------- */}
        <section id="models" className="mx-auto max-w-[1440px] scroll-mt-4 px-4 py-16 md:px-10 lg:p-20">
          <h2 className="font-display text-[34px] leading-[1.1] md:text-5xl">
            Three models. One library.
          </h2>
          {storeSoon && (
            <p
              role="status"
              className="mt-6 rounded-sm border border-accent bg-surface-raised px-5 py-4 text-ink"
            >
              <span className="spec mr-3 text-accent">Store opens soon</span>
              Checkout isn&apos;t live yet. Thank you for your interest. Please check back shortly.
            </p>
          )}
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {products.map((p) => (
              <article
                key={p.model}
                className={`flex flex-col gap-3 rounded-md bg-surface-raised p-8 ${
                  p.recommended ? "border-[1.5px] border-accent" : "border border-line"
                }`}
              >
                <span className="spec inline-flex items-center gap-2 text-accent">
                  <Mark className="size-10" />
                  {p.model}
                  {p.recommended ? " · Recommended" : ""}
                </span>
                <h3 className="font-semiwide text-[28px] leading-tight font-extrabold">{p.name}</h3>
                <p className="text-[18px] leading-[1.55] text-ink-muted">{p.summary}</p>
                <span className="mt-2 text-xl font-bold">{p.price}</span>
                <div className="mt-auto pt-4">
                  <BuyButton
                    handle={p.shopifyHandle}
                    label={`Buy the ${p.model}`}
                    primary={p.recommended}
                  />
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Stick vs Drive ---------- */}
        <section id="compare" className="scroll-mt-4 border-t border-line">
          <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-10 lg:px-20 lg:py-[72px]">
            <span className="spec inline-flex items-center gap-3 text-accent"><Mark className="size-11" />RD-128 vs RD-1000 vs PK-1</span>
            <h2 className="mt-3 font-display text-[34px] leading-[1.1] md:text-5xl">
              Stick, Drive or Power Kit? Here&apos;s what you get.
            </h2>
            <p className="mt-5 max-w-[760px] text-xl leading-[1.6] text-ink-muted">
              The Ready Stick carries the essentials. The Ready Drive carries the whole library for
              the long haul: every picture, every map layer, more than 70,000 books and the skills to
              live off the land. The Ready Power Kit is everything you need in one bag: the full drive,
              a tablet to read it on and its own power source. Nothing to do but grab it and go.
            </p>
            {/* Phones: one block per row so all three products stay on screen */}
            <div className="mt-10 border-t border-line-strong lg:hidden">
              {compareRows.map((row) => (
                <dl key={row.label} className="border-b border-line py-4">
                  <dt className="spec-s text-ink-subtle">{row.label}</dt>
                  <dd className="mt-2 grid grid-cols-[64px_1fr] gap-x-3 gap-y-1.5 text-[18px] leading-[1.5]">
                    <span className="spec-s pt-0.5 text-ink-subtle">Stick</span>
                    <span className="text-ink-muted">{row.stick}</span>
                    <span className="spec-s pt-0.5 text-accent">Drive</span>
                    <span className="text-ink">{row.drive}</span>
                    <span className="spec-s pt-0.5 text-ink-subtle">Kit</span>
                    <span className="text-ink">{row.kit}</span>
                  </dd>
                </dl>
              ))}
              <div className="flex flex-col gap-3 pt-6">
                <BuyButton handle="ready-drive-rd-1000" label="Buy the Drive · $349" primary />
                <BuyButton handle="ready-stick-rd-128" label="Buy the Stick · $69" />
                <BuyButton handle="ready-power-kit-pk-1" label="Build your Power Kit · from $649" />
              </div>
            </div>
            <div className="mt-10 hidden lg:block">
              <table className="w-full border-collapse text-left text-[18px]">
                <thead>
                  <tr className="border-b border-line-strong">
                    <th scope="col" className="w-[16%] py-4 pr-4 align-bottom">
                      <span className="sr-only">Feature</span>
                    </th>
                    <th scope="col" className="w-[26%] py-4 pr-6 align-bottom">
                      <span className="spec-s block font-normal text-ink-subtle">RD-128</span>
                      <span className="inline-flex items-center gap-2 font-semiwide text-xl font-extrabold"><Mark className="size-10" />Ready Stick</span>
                    </th>
                    <th scope="col" className="w-[29%] py-4 pr-6 align-bottom">
                      <span className="spec-s block font-normal text-accent">RD-1000 · Recommended</span>
                      <span className="inline-flex items-center gap-2 font-semiwide text-xl font-extrabold"><Mark className="size-10" />Ready Drive</span>
                    </th>
                    <th scope="col" className="py-4 align-bottom">
                      <span className="spec-s block font-normal text-ink-subtle">PK-1 · Grab and go</span>
                      <span className="inline-flex items-center gap-2 font-semiwide text-xl font-extrabold"><Mark className="size-10" />Ready Power Kit</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row) => (
                    <tr key={row.label} className="border-b border-line align-top">
                      <th scope="row" className="spec-s py-4 pr-4 font-normal text-ink-subtle">
                        {row.label}
                      </th>
                      <td className="py-4 pr-6 text-ink-muted">{row.stick}</td>
                      <td className="py-4 pr-6 text-ink">{row.drive}</td>
                      <td className="py-4 text-ink">{row.kit}</td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr>
                    <td />
                    <td className="pt-6 pr-6">
                      <BuyButton handle="ready-stick-rd-128" label="Buy the Stick · $69" />
                    </td>
                    <td className="pt-6 pr-6">
                      <BuyButton handle="ready-drive-rd-1000" label="Buy the Drive · $349" primary />
                    </td>
                    <td className="pt-6">
                      <BuyButton handle="ready-power-kit-pk-1" label="Build your Kit · from $649" />
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
            <p className="mt-6 text-[18px] text-ink-muted">
              Want to see each item? Open{" "}
              <a href="#library" className="text-ink underline decoration-accent underline-offset-4 hover:text-accent">
                The Ready Drive Library
              </a>{" "}
              below.
            </p>
          </div>
        </section>

        {/* ---------- What's inside (Cloud: long reading) ---------- */}
        <section id="library" className="on-cloud scroll-mt-4 bg-cloud text-graphite">
          <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-10 lg:px-20 lg:py-[72px]">
            <div className="flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
              <h2 className="flex items-center gap-4 font-display text-[34px] leading-[1.1] md:text-5xl"><Mark tone="light" className="size-11 md:size-14" />The Ready Drive Library</h2>
              <p className="spec text-graphite-muted">What&apos;s on every drive</p>
            </div>
            <p className="mt-6 max-w-[720px] text-xl leading-[1.6] text-graphite-muted">
              Nobody can predict the next outage. You can decide what you&apos;ll know when it
              comes. Every drive starts with a 90-day plan in plain English, beginning with
              clean water on day one.
            </p>

            <div className="mt-12 grid gap-12 lg:grid-cols-2">
              <div>
                <p className="spec-s text-graphite-muted">
                  The 13 guides · Tap any guide to see what&apos;s inside
                </p>
                <ul className="mt-4 border-t border-cloud-line">
                  {guides.map((g) => (
                    <li key={g.n} className="border-b border-cloud-line">
                      <details className="group">
                        <summary className="flex cursor-pointer list-none items-baseline gap-4 py-3.5 hover:text-graphite-muted [&::-webkit-details-marker]:hidden">
                          <span className="spec text-accent-text-light">
                            {String(g.n).padStart(2, "0")}
                          </span>
                          <span className="flex-1 font-medium">{g.title}</span>
                          {g.fullOnly && (
                            <span className="spec-s rounded-sm bg-graphite px-1.5 py-0.5 text-[12px] text-cloud">
                              Full drive
                            </span>
                          )}
                          <span
                            aria-hidden="true"
                            className="spec text-graphite-muted transition-transform group-open:rotate-45"
                          >
                            +
                          </span>
                        </summary>
                        <div className="pb-5 pl-10 text-[18px] leading-[1.6]">
                          <p className="text-graphite-muted">{g.summary}</p>
                          <ul className="mt-3 list-disc space-y-1 pl-5">
                            {g.covers.map((c) => (
                              <li key={c}>{c}</li>
                            ))}
                          </ul>
                          <p className="spec-s mt-3 text-graphite-subtle">Built from: {g.sources}</p>
                        </div>
                      </details>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[18px] text-graphite-muted">
                  Guides 1 to 10 are on every Ready Stick and Ready Drive, ready to print. Guides 11 to 13 are on the full drive.
                </p>
              </div>
              <div>
                <p className="spec-s text-graphite-muted">
                  The reference shelf · Tap to open
                </p>
                <div className="mt-4 grid gap-px border border-cloud-line bg-cloud-line sm:grid-cols-2">
                  {reference.map((r) => (
                    <details key={r.title} className="group bg-cloud-raised p-5 sm:odd:last:col-span-2">
                      <summary className="cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                        <span className="flex items-baseline justify-between gap-3">
                          <span className="font-bold">{r.title}</span>
                          <span
                            aria-hidden="true"
                            className="spec text-graphite-muted transition-transform group-open:rotate-45"
                          >
                            +
                          </span>
                        </span>
                        <span className="mt-1 block text-[18px] leading-[1.55] text-graphite-muted">
                          {r.summary}
                        </span>
                      </summary>
                      <div className="mt-3 text-[18px] leading-[1.55]">
                        {r.both.length > 0 && (
                          <>
                            <p className="spec-s text-graphite-subtle">On every drive</p>
                            <ul className="mt-1.5 mb-3 list-disc space-y-1 pl-5">
                              {r.both.map((d) => (
                                <li key={d}>{d}</li>
                              ))}
                            </ul>
                          </>
                        )}
                        {r.fullAdds && (
                          <>
                            <p className="spec-s text-accent-text-light">
                              {r.both.length > 0 ? "Full drive adds" : "Full drive only"}
                            </p>
                            <ul className="mt-1.5 list-disc space-y-1 pl-5">
                              {r.fullAdds.map((d) => (
                                <li key={d}>{d}</li>
                              ))}
                            </ul>
                          </>
                        )}
                        {r.note && <p className="mt-3 text-graphite-muted">{r.note}</p>}
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- See it work (interactive previews) ---------- */}
        <section id="see-it-work" className="scroll-mt-4 border-b border-line">
          <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-10 lg:p-20">
            <div className="flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between">
              <h2 className="font-display text-[34px] leading-[1.1] md:text-5xl">
                See it work. No signal needed.
              </h2>
              <p className="spec text-ink-subtle">Preview · try it</p>
            </div>
            <p className="mt-5 max-w-[720px] text-xl leading-[1.6] text-ink-muted">
              Type what&apos;s happening and get plain steps, with the source to back them up.
              Find your way when the car&apos;s navigation has no service. Talk with a neighbor
              who speaks Spanish, or send a message in Morse code.
            </p>
            <div className="mt-10 grid gap-6 lg:grid-cols-3">
              <SearchDemo />
              <RouteDemo />
              <TranslatorDemo />
            </div>

            <h3 className="mt-16 font-semiwide text-2xl font-extrabold">Why a drive?</h3>
            <div className="mt-5 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left text-[18px]">
                <thead>
                  <tr className="border-b border-line-strong">
                    <th scope="col" className="spec-s py-3 pr-4 font-normal text-ink-subtle">
                      When the grid is down
                    </th>
                    <th scope="col" className="spec-s py-3 pr-4 font-normal text-accent">
                      Ready Drive
                    </th>
                    <th scope="col" className="spec-s py-3 pr-4 font-normal text-ink-subtle">
                      Phone + internet
                    </th>
                    <th scope="col" className="spec-s py-3 font-normal text-ink-subtle">
                      Printed books
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row[0]} className="border-b border-line">
                      <th scope="row" className="py-3 pr-4 font-bold">
                        {row[0]}
                      </th>
                      <td className="py-3 pr-4 text-ink">{row[1]}</td>
                      <td className="py-3 pr-4 text-ink-muted">{row[2]}</td>
                      <td className="py-3 text-ink-muted">{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* ---------- Beyond the grid: everyday uses ---------- */}
        <section id="uses" className="scroll-mt-4 border-b border-line bg-surface-band">
          <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-10 lg:p-20">
            <h2 className="font-display text-[34px] leading-[1.1] md:text-5xl">
              Made for anywhere without a signal.
            </h2>
            <p className="mt-5 max-w-[720px] text-xl leading-[1.6] text-ink-muted">
              You don&apos;t need a disaster to lose your signal. A lot of good country has none.
              Keep a Ready Stick wherever you go, and a Ready Drive wherever you live.
            </p>
            <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
              {uses.map((u) => (
                <article key={u.tag} className="flex flex-col gap-2 bg-surface-raised p-6">
                  <span className="spec-s text-accent">{u.tag}</span>
                  <h3 className="font-semiwide text-xl leading-tight font-extrabold">{u.title}</h3>
                  <p className="text-[18px] leading-[1.55] text-ink-muted">{u.body}</p>
                  <span className="spec-s mt-auto pt-3 text-ink-subtle">Best pick · {u.pick}</span>
                </article>
              ))}
            </div>
            <div className="mt-6 flex flex-col gap-3 rounded-md border border-accent bg-surface-raised p-6 md:flex-row md:items-center md:gap-8 md:p-8">
              <span className="spec shrink-0 text-accent">Backup for your GPS</span>
              <p className="text-[18px] leading-[1.6] text-ink-muted">
                Handheld GPS dead? Boat plotter or car screen gone dark? Your phone&apos;s own GPS
                still works with no cell signal. Download your state&apos;s map to your phone ahead of
                time and you can still find your way home.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- How it works ---------- */}
        <section className="mx-auto max-w-[1440px] px-4 py-16 md:px-10 lg:p-20">
          <h2 className="font-display text-[34px] leading-[1.1] md:text-5xl">
            Simple on purpose.
          </h2>
          <ol className="mt-10 grid border-t border-line md:grid-cols-3">
            {steps.map((s, i) => (
              <li
                key={s.n}
                className={`flex flex-col gap-3 border-b border-line py-8 md:border-b-0 md:py-10 ${
                  i > 0 ? "md:border-l md:pl-8" : ""
                } ${i < steps.length - 1 ? "md:pr-8" : ""}`}
              >
                <span className="spec text-accent">Step {s.n}</span>
                <h3 className="font-semiwide text-2xl font-extrabold">{s.title}</h3>
                <p className="leading-[1.6] text-ink-muted">{s.body}</p>
              </li>
            ))}
          </ol>
          <div className="mt-10 flex flex-col gap-4 rounded-md border border-line bg-surface-raised p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="flex flex-col gap-2">
              <span className="spec-s text-ink-subtle">Works with</span>
              <p className="font-semiwide text-xl font-extrabold md:text-xl">
                Windows · Mac · Android · iPhone 15 and newer · iPad
              </p>
              <p className="text-[18px] leading-[1.55] text-ink-muted">
                Fits USB-C and regular USB ports. Older iPhones need a Lightning adapter,
                available at checkout.
              </p>
            </div>
            <div className="flex flex-col gap-2 md:max-w-[380px]">
              <span className="spec-s text-accent">Before you need it</span>
              <p className="text-[18px] leading-[1.55] text-ink-muted">
                Computers run everything straight from the drive. Phones and tablets can&apos;t
                load maps from a USB drive, so while you still have internet, install the free
                Organic Maps app and download your state&apos;s map. iPhone and iPad: also
                install the free Kiwix app for the library.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- Power Kit ---------- */}
        <section id="power-kit" className="scroll-mt-4 border-y border-line bg-surface-band">
          <div className="mx-auto grid max-w-[1440px] gap-12 px-4 py-16 md:px-10 lg:grid-cols-2 lg:p-20">
            <div className="flex flex-col gap-6">
              <span className="spec inline-flex items-center gap-3 text-accent"><Mark className="size-11" />PK-1 · Power Kit</span>
              <h2 className="font-display text-[34px] leading-[1.1] md:text-5xl">
                Runs on the batteries already in your garage.
              </h2>
              <p className="max-w-[560px] text-xl leading-[1.6] text-ink-muted">
                Everything in the Ready Drive, plus a screen to read it on and a power module
                that runs on the tool batteries you already own. Pick your platform at checkout.
              </p>
              <div>
                <p className="spec-s text-ink-subtle">What&apos;s in the kit</p>
                <ul className="mt-3 grid border-t border-line">
                  {kitContents.map((item) => (
                    <li key={item.title} className="flex flex-col gap-1 border-b border-line py-4">
                      <span className="font-semiwide text-xl font-extrabold">{item.title}</span>
                      <span className="text-[18px] leading-[1.55] text-ink-muted">{item.body}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <BuyButton handle="ready-power-kit-pk-1" label="Build your Power Kit · from $649" primary />
              </div>
            </div>
            <div className="flex flex-col justify-center">
              <p className="spec-s text-ink-subtle">Choose your battery platform</p>
              <ul className="mt-4 grid border-t border-line">
                {batteries.map((b) => (
                  <li
                    key={b}
                    className="flex items-center justify-between border-b border-line py-5"
                  >
                    <span className="font-semiwide text-xl font-extrabold">{b}</span>
                    <span className="spec text-ink-subtle">Supported</span>
                  </li>
                ))}
                <li className="flex items-center justify-between border-b border-line py-5 text-ink-subtle">
                  <span className="font-semiwide text-xl font-extrabold">More platforms</span>
                  <span className="spec">Coming</span>
                </li>
              </ul>
              <p className="mt-4 text-base text-ink-subtle">
                Brand names belong to their owners. Ready Drive is not affiliated with any tool
                maker.
              </p>
            </div>
          </div>
        </section>

        {/* ---------- Gift (Ready Stick) ---------- */}
        <section id="gift" className="scroll-mt-4 mx-auto grid max-w-[1440px] items-center gap-12 px-4 py-16 md:px-10 lg:grid-cols-[1fr_1fr] lg:p-20">
          <div className="relative order-2 flex min-h-[280px] items-center justify-center rounded-md border border-line bg-surface-raised lg:order-1">
            {/* Placeholder drawing of the keychain stick until photos exist */}
            <div className="flex items-center gap-0">
              <div className="h-24 w-64 rounded-l-[18px] rounded-r-md border-[7px] border-gunmetal bg-[#1d2024] px-5 py-3.5 shadow-[0_20px_40px_rgba(0,0,0,.5)]">
                <p className="flex items-center gap-2 font-wide text-[17px] font-extrabold tracking-[.08em]"><Mark className="size-7" />READY DRIVE</p>
                <p className="spec-s mt-2.5 text-ink-subtle">RD-128 · 128 GB</p>
              </div>
              <div className="h-11 w-9 rounded-r-sm bg-[#8d969e]" />
            </div>
            <span className="spec-s absolute top-3 right-4 text-[12px] text-[#5d656c]">
              Illustration · replace with photo
            </span>
          </div>
          <div className="order-1 flex flex-col gap-6 lg:order-2">
            <span className="spec inline-flex items-center gap-3 text-accent"><Mark className="size-11" />RD-128 · Ready Stick · $69</span>
            <h2 className="font-display text-[34px] leading-[1.1] md:text-5xl">
              Peace of mind for the people you love.
            </h2>
            <p className="max-w-[560px] text-xl leading-[1.6] text-ink-muted">
              A whole offline library on a keychain drive: 10 core guides, all of Wikipedia, maps
              of all 50 states and a translator, in a Faraday pouch. A thoughtful gift for parents, grown
              kids or the sibling who lives three states away. Every Stick comes with a Day One
              card.
            </p>
            <div>
              <BuyButton handle="ready-stick-rd-128" label="Give a Ready Stick" />
            </div>
          </div>
        </section>

        {/* ---------- Our shop / origin ---------- */}
        <section id="our-shop" className="relative scroll-mt-4 overflow-hidden border-t border-line">
          <div className="relative mx-auto grid max-w-[1440px] gap-12 px-4 py-16 md:px-10 lg:grid-cols-[1fr_420px] lg:p-20">
            <div className="flex flex-col gap-6">
              <span className="spec inline-flex items-center gap-3 text-accent"><Mark className="size-11" />Our shop · North Idaho</span>
              <h2 className="font-display text-[34px] leading-[1.1] md:text-5xl">
                Loaded, tested and packed in North Idaho.
              </h2>
              <p className="max-w-[640px] text-xl leading-[1.6] text-ink-muted">
                We&apos;re a small, Idaho-owned shop. Every drive is loaded with the library,
                tested, closed in its Faraday bag and signed by the person who packed it.
                If something isn&apos;t right, you can reach a real person here.
              </p>
            </div>
            <div className="flex flex-col items-center gap-6 lg:items-end">
              <Seal className="h-44 w-auto" />
              <div className="flex max-w-full flex-col items-start gap-5 rounded-md bg-canvas p-6 sm:flex-row sm:items-center sm:p-8">
                <span className="spec border-[1.5px] border-cloud px-3.5 py-2.5 leading-[1.6] whitespace-nowrap text-cloud">
                  RD-1000
                  <br />
                  Lot 001 · QC pass
                  <br />
                  North Idaho
                </span>
                <QcTag />
              </div>
            </div>
          </div>
        </section>

        {/* ---------- FAQ (Cloud) ---------- */}
        <section className="on-cloud bg-cloud text-graphite">
          <div className="mx-auto max-w-[1440px] px-4 py-16 md:px-10 lg:px-20 lg:py-[72px]">
            <h2 className="font-display text-[34px] leading-[1.1] md:text-5xl">Good questions.</h2>
            <div className="mt-8 max-w-[880px] border-t border-cloud-line">
              {faqs.map((f) => (
                <details key={f.q} className="group border-b border-cloud-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-xl font-bold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span
                      aria-hidden="true"
                      className="spec text-graphite-muted transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-6 leading-[1.6] text-graphite-muted">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1440px] flex-col gap-10 px-4 py-14 md:px-10 lg:flex-row lg:justify-between lg:px-20">
          <div className="flex flex-col gap-4">
            <LogoWithTagline size="lg" />
            <p className="max-w-[360px] text-ink-muted">
              Knowledge that outlasts the grid. Offline survival libraries, loaded, tested and
              packed in North Idaho.
            </p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-16 gap-y-3 text-ink-muted">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-ink">
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="border-t border-line">
          <p className="spec-s mx-auto max-w-[1440px] px-4 py-6 text-ink-subtle md:px-10 lg:px-20">
            © 2026 Ready Drive · Idaho-owned small business
          </p>
        </div>
      </footer>
    </>
  );
}
