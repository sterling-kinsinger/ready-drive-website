/**
 * Small brand pieces used across the site: the logo, the topo contour
 * background, the drawn product (until real photos exist) and buttons.
 */
import Image from "next/image";
import Link from "next/link";

import { buyNow } from "~/app/actions";

export function LogoReversed({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/brand/ready-drive-logo-reversed.svg"
      alt="Ready Drive"
      width={455}
      height={64}
      priority
      className={className}
    />
  );
}

/**
 * Logo without the tiny built-in tagline, with the tagline set as real text
 * beside it so it can be read. Header and footer use this.
 */
export function LogoWithTagline({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <span className="flex flex-col gap-1">
      <Image
        src="/brand/ready-drive-wordmark-reversed.svg"
        alt="Ready Drive"
        width={455}
        height={64}
        priority
        className={size === "lg" ? "h-14 w-auto md:h-16" : "h-10 w-auto md:h-12"}
      />
      <span
        className={`font-signature italic text-ink-muted ${size === "lg" ? "pl-[73px] text-xl md:pl-[83px] md:text-2xl" : "pl-[52px] text-[15px] md:pl-[62px] md:text-lg"}`}
      >
        Ready when the grid isn&apos;t.
      </span>
    </span>
  );
}

/** The hex-and-arrow mark. `tone="light"` draws it for light backgrounds. */
export function Mark({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  return (
    <svg viewBox="0 0 30 30" aria-hidden="true" className={`inline-block shrink-0 ${className}`}>
      <path
        d="M15 2 L28 9.5 L28 20.5 L15 28 L2 20.5 L2 9.5 Z"
        fill="none"
        stroke={tone === "light" ? "#111315" : "#E9ECEE"}
        strokeWidth="1.8"
      />
      <path d="M15 7 L20.5 18.5 L15 15.8 L9.5 18.5 Z" fill="#FFB000" />
    </svg>
  );
}

/** The Ready Drive seal, in the same hex shape as the mark. */
export function Seal({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 170" role="img" aria-label="Ready Drive seal, est. 2026, North Idaho" className={className}>
      <path d="M80 4 L154 46 L154 124 L80 166 L6 124 L6 46 Z" fill="none" stroke="#FFB000" strokeWidth="2.5" />
      <path d="M80 15 L144 52 L144 118 L80 155 L16 118 L16 52 Z" fill="none" stroke="#FFB000" strokeWidth="1" />
      <path d="M80 38 L98 78 L80 69 L62 78 Z" fill="#FFB000" />
      <text
        x="80"
        y="104"
        textAnchor="middle"
        fill="#FFB000"
        style={{ font: "800 11.5px var(--font-archivo), sans-serif", fontStretch: "125%", letterSpacing: ".05em" }}
      >
        READY DRIVE
      </text>
      <text
        x="80"
        y="120"
        textAnchor="middle"
        fill="#FFB000"
        style={{ font: "600 6.5px var(--font-jetbrains), monospace", letterSpacing: ".1em" }}
      >
        EST. 2026 · NORTH IDAHO
      </text>
    </svg>
  );
}

/** Faint topographic contour lines. One topo field per view (brand rule). */
export function TopoLines({ className = "" }: { className?: string }) {
  // Real contours of the Upper Pack River valley near our shop (USGS elevation data).
  // Loaded as a static background image so the page HTML stays light.
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 bg-[url(/brand/pack-river-topo.svg)] bg-cover bg-center opacity-[.16] ${className}`}
    />
  );
}

/** The packer's QC tag: lot number and a real signature. */
export function QcTag({ className = "" }: { className?: string }) {
  return (
    <div
      className={`inline-flex flex-col gap-0.5 rounded-sm bg-cloud px-4 py-2.5 text-graphite ${className}`}
    >
      <span className="spec-s text-[11px] tracking-[.2em] text-graphite-muted">
        Packed + tested by
      </span>
      <span className="font-handwriting pt-1 text-[22px] leading-[1.6] whitespace-nowrap">Sterling K.</span>
    </div>
  );
}

/**
 * Drawing of the RD-1000 and its Faraday bag, with shading and
 * fabric texture. Ours entirely (no third-party photos). Replace with real
 * product photos once they exist.
 */
export function DriveIllustration() {
  return (
    <div className="relative mx-auto aspect-[520/480] w-full max-w-[520px]">
      <svg
        viewBox="0 0 520 480"
        className="absolute inset-0 h-full w-full"
        role="img"
        aria-label="The Ready Drive RD-1000 in front of its black Faraday bag"
      >
        <defs>
          <filter id="rd-fabric" x="0" y="0" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="2.2" numOctaves="1" seed="7" result="n" />
            <feColorMatrix in="n" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .035 0" result="g" />
            <feComposite in="g" in2="SourceGraphic" operator="in" result="t" />
            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="t" />
            </feMerge>
          </filter>
          <filter id="rd-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="14" />
          </filter>
          <filter id="rd-shadow" x="-20%" y="-20%" width="140%" height="160%">
            <feDropShadow dx="0" dy="18" stdDeviation="16" floodColor="#000" floodOpacity=".6" />
          </filter>
          <linearGradient id="rd-bag" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#24282c" />
            <stop offset=".35" stopColor="#151719" />
            <stop offset=".8" stopColor="#0c0d0e" />
            <stop offset="1" stopColor="#060707" />
          </linearGradient>
          <linearGradient id="rd-roll" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#2e3338" />
            <stop offset=".5" stopColor="#1b1e21" />
            <stop offset="1" stopColor="#0d0f10" />
          </linearGradient>
          <linearGradient id="rd-bumper" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#4a5158" />
            <stop offset=".45" stopColor="#2c3136" />
            <stop offset="1" stopColor="#1a1d20" />
          </linearGradient>
          <linearGradient id="rd-face" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#2a2f34" />
            <stop offset=".55" stopColor="#1c1f23" />
            <stop offset="1" stopColor="#15171a" />
          </linearGradient>
          <linearGradient id="rd-sheen" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#fff" stopOpacity=".10" />
            <stop offset=".4" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Floor shadow */}
        <ellipse cx="250" cy="452" rx="210" ry="16" fill="#000" opacity=".55" filter="url(#rd-soft)" />

        {/* ---- Bag ---- */}
        <g filter="url(#rd-shadow)">
          {/* Body: slightly bulged, soft bottom corners */}
          <path
            d="M70 118 C66 200 62 300 66 410 Q68 440 98 442 L318 442 Q346 440 348 410 C352 300 350 200 344 118 Z"
            fill="url(#rd-bag)"
            filter="url(#rd-fabric)"
          />
          <path
            d="M110 126 C106 220 104 320 108 430"
            stroke="#fff"
            strokeOpacity=".06"
            strokeWidth="26"
            fill="none"
            strokeLinecap="round"
          />
          {/* Fabric creases */}
          <g fill="none" stroke="#fff" strokeLinecap="round">
            <path d="M96 150 C110 210 104 280 116 340" strokeOpacity=".05" strokeWidth="6" />
            <path d="M300 160 C292 230 306 300 296 380" strokeOpacity=".04" strokeWidth="5" />
            <path d="M140 400 C180 392 230 398 270 388" strokeOpacity=".05" strokeWidth="4" />
            <path d="M84 132 C90 170 88 210 94 240" strokeOpacity=".09" strokeWidth="2" />
          </g>
          {/* Welded side seams */}
          <path d="M74 126 C70 210 68 310 71 408" stroke="#000" strokeOpacity=".5" strokeWidth="3" fill="none" />
          <path d="M340 126 C344 210 346 310 343 408" stroke="#000" strokeOpacity=".5" strokeWidth="3" fill="none" />

          {/* Fold-over flap that closes the bag */}
          <path
            d="M66 108 Q66 96 80 96 L334 96 Q348 96 348 108 L348 168 Q348 180 334 180 L80 180 Q66 180 66 168 Z"
            fill="url(#rd-roll)"
            filter="url(#rd-fabric)"
          />
          <path d="M80 100 H334" stroke="#fff" strokeOpacity=".12" strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M76 108 V166 Q76 172 82 172 L332 172 Q338 172 338 166 V108"
            fill="none"
            stroke="#5d656c"
            strokeOpacity=".5"
            strokeDasharray="4 3"
          />
          <path d="M70 182 H344" stroke="#000" strokeOpacity=".6" strokeWidth="3" />
          <g transform="translate(186 118) scale(1.4)" opacity=".85">
            <path d="M15 2 L28 9.5 L28 20.5 L15 28 L2 20.5 L2 9.5 Z" fill="none" stroke="#8d969e" strokeWidth="1.6" />
            <path d="M15 7 L20.5 18.5 L15 15.8 L9.5 18.5 Z" fill="#ffb000" />
          </g>

          {/* Sewn canvas tag */}
          <g transform="translate(80 206) rotate(-1.5)">
            <rect width="92" height="34" rx="2" fill="#8c7550" />
            <rect x="4" y="4" width="84" height="26" rx="1" fill="none" stroke="#c9b48a" strokeDasharray="3 3" strokeOpacity=".7" />
            <text
              x="46"
              y="21.5"
              textAnchor="middle"
              fill="#1c1608"
              style={{ font: "600 9px var(--font-mono), monospace", letterSpacing: ".12em" }}
            >
              FARADAY BAG
            </text>
          </g>
        </g>

        {/* ---- Cable ---- */}
        <path
          d="M492 286 C508 296 506 350 474 366 C440 382 426 418 456 436"
          fill="none"
          stroke="#0b0c0d"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M492 286 C508 296 506 350 474 366 C440 382 426 418 456 436"
          fill="none"
          stroke="#fff"
          strokeOpacity=".08"
          strokeWidth="2"
          strokeLinecap="round"
        />

        {/* ---- Drive (RD-1000) ---- */}
        <g filter="url(#rd-shadow)">
          {/* Thickness edge */}
          <rect x="176" y="186" width="312" height="196" rx="30" fill="#111315" />
          {/* Rubber bumper */}
          <rect x="176" y="178" width="312" height="196" rx="30" fill="url(#rd-bumper)" />
          {/* Face plate */}
          <rect x="190" y="192" width="284" height="168" rx="20" fill="url(#rd-face)" />
          <rect x="190" y="192" width="284" height="168" rx="20" fill="url(#rd-sheen)" />
          <rect x="190.5" y="192.5" width="283" height="167" rx="19.5" fill="none" stroke="#000" strokeOpacity=".5" />
          {/* USB-C port on the right edge */}
          <rect x="484" y="268" width="8" height="18" rx="3" fill="#060707" />
          {/* Wordmark, LED, rule, model line */}
          <g transform="translate(212 211) scale(.9)">
            <path d="M15 2 L28 9.5 L28 20.5 L15 28 L2 20.5 L2 9.5 Z" fill="none" stroke="#e9ecee" strokeWidth="2" />
            <path d="M15 7 L20.5 18.5 L15 15.8 L9.5 18.5 Z" fill="#ffb000" />
          </g>
          <text
            x="248"
            y="232"
            fill="#e9ecee"
            style={{
              font: "800 17px var(--font-archivo), sans-serif",
              fontStretch: "125%",
              letterSpacing: ".08em",
            }}
          >
            READY DRIVE
          </text>
          <circle cx="450" cy="226" r="9" fill="#ffb000" opacity=".25" />
          <circle cx="450" cy="226" r="4" fill="#ffb000" />
          <path d="M214 300 H450" stroke="#3a4046" />
          <text x="214" y="330" fill="#8a949c" style={{ font: "500 11px var(--font-mono), monospace", letterSpacing: ".14em" }}>
            RD-1000 · 1 TB
          </text>
          <text
            x="450"
            y="330"
            textAnchor="end"
            fill="#8a949c"
            style={{ font: "500 11px var(--font-mono), monospace", letterSpacing: ".14em" }}
          >
            LOT 001
          </text>
          {/* Grip ribs on the bumper */}
          <path d="M184 246 V306" stroke="#000" strokeOpacity=".4" strokeWidth="2" strokeLinecap="round" />
        </g>
      </svg>
      <QcTag className="absolute bottom-[3%] left-[10%] -rotate-[4deg]" />
      <span className="spec-s absolute top-0 right-0 text-[12px] text-[#5d656c]">
        Illustration · replace with photo
      </span>
    </div>
  );
}

const buttonBase =
  "inline-flex items-center justify-center rounded-sm px-7 py-4 text-lg leading-tight font-extrabold transition-colors";

export function PrimaryLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={`${buttonBase} bg-accent text-on-accent hover:bg-[#ffc233]`}>
      {children}
    </Link>
  );
}

export function OutlineLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={`${buttonBase} border-[1.5px] border-line-strong font-bold text-ink hover:border-ink`}
    >
      {children}
    </Link>
  );
}

/** The battery platforms the Power Kit's power module comes in. */
export const BATTERY_PLATFORMS = ["DeWalt 20V", "Milwaukee M18", "Ryobi ONE+ 18V"];

/**
 * A Buy button. It posts to the server, which opens Shopify checkout.
 * `batteries` adds a battery-platform picker (Power Kit). `adapter` adds an
 * "add a Lightning adapter" tick box for older iPhones.
 */
export function BuyButton({
  handle,
  label,
  primary = false,
  batteries,
  adapter = false,
}: {
  handle: string;
  label: string;
  primary?: boolean;
  batteries?: string[];
  adapter?: boolean;
}) {
  const id = `${handle}-${label.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <form action={buyNow} className="flex flex-col gap-3">
      <input type="hidden" name="handle" value={handle} />
      {batteries && (
        <label htmlFor={`${id}-battery`} className="flex flex-col gap-1.5">
          <span className="spec-s text-ink-subtle">Your battery platform</span>
          <select
            id={`${id}-battery`}
            name="battery"
            required
            defaultValue=""
            className="w-full cursor-pointer rounded-sm border-[1.5px] border-line-strong bg-surface-raised px-4 py-3 text-[18px] text-ink hover:border-ink focus:border-accent focus:outline-none"
          >
            <option value="" disabled>
              Choose DeWalt, Milwaukee or Ryobi
            </option>
            {batteries.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
        </label>
      )}
      {adapter && (
        <label className="flex cursor-pointer items-start gap-3 text-[16px] leading-[1.5] text-ink-muted">
          <input type="checkbox" name="adapter" className="mt-1 size-5 shrink-0 accent-[#FFB000]" />
          <span>Add a Lightning adapter for iPhone 14 and older (price shown at checkout)</span>
        </label>
      )}
      <button
        type="submit"
        className={`${buttonBase} w-full cursor-pointer ${
          primary
            ? "bg-accent text-on-accent hover:bg-[#ffc233]"
            : "border-[1.5px] border-line-strong font-bold text-ink hover:border-ink"
        }`}
      >
        {label}
      </button>
    </form>
  );
}
