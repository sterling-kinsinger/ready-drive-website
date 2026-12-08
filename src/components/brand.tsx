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
      <span className="spec-s text-[9px] tracking-[.2em] text-graphite-muted">
        Packed + tested by
      </span>
      <span className="font-signature text-lg italic">[Packer&apos;s signature]</span>
    </div>
  );
}

/**
 * Drawing of the RD-1000 and its roll-top Faraday dry bag, with shading and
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
        aria-label="The Ready Drive RD-1000 in front of its black roll-top Faraday dry bag"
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

          {/* Roll-top: three folds */}
          <rect x="62" y="96" width="290" height="30" rx="13" fill="url(#rd-roll)" />
          <rect x="60" y="72" width="294" height="30" rx="13" fill="url(#rd-roll)" />
          <rect x="64" y="50" width="286" height="28" rx="12" fill="url(#rd-roll)" />
          <path d="M76 101 H340 M74 77 H342" stroke="#000" strokeOpacity=".55" strokeWidth="2" />
          <path d="M80 54 H334" stroke="#fff" strokeOpacity=".12" strokeWidth="1.5" strokeLinecap="round" />

          {/* Side straps and buckles */}
          <g fill="#0a0b0c" stroke="#3a4046" strokeWidth="1">
            <rect x="52" y="60" width="16" height="70" rx="3" />
            <rect x="346" y="60" width="16" height="70" rx="3" />
          </g>
          <g fill="#1f2326" stroke="#4a5158" strokeWidth="1.2">
            <rect x="48" y="118" width="24" height="30" rx="4" />
            <rect x="342" y="118" width="24" height="30" rx="4" />
          </g>
          <path d="M53 128 H67 M53 136 H67 M347 128 H361 M347 136 H361" stroke="#5d656c" strokeWidth="1.5" />

          {/* Sewn canvas tag */}
          <g transform="translate(96 156) rotate(-1.5)">
            <rect width="132" height="34" rx="2" fill="#8c7550" />
            <rect x="4" y="4" width="124" height="26" rx="1" fill="none" stroke="#c9b48a" strokeDasharray="3 3" strokeOpacity=".7" />
            <text
              x="66"
              y="21.5"
              textAnchor="middle"
              fill="#1c1608"
              style={{ font: "600 9.5px var(--font-mono), monospace", letterSpacing: ".18em" }}
            >
              FARADAY DRY BAG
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
          <text
            x="214"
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
      <span className="spec-s absolute top-0 right-0 text-[10px] text-[#5d656c]">
        Illustration · replace with photo
      </span>
    </div>
  );
}

const buttonBase =
  "inline-flex items-center justify-center rounded-sm px-7 py-4 text-base leading-tight font-extrabold transition-colors";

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

/** A Buy button. It posts to the server, which opens Shopify checkout. */
export function BuyButton({
  handle,
  label,
  primary = false,
}: {
  handle: string;
  label: string;
  primary?: boolean;
}) {
  return (
    <form action={buyNow}>
      <input type="hidden" name="handle" value={handle} />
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
