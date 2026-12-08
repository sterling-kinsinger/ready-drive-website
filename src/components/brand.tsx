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
      src="/brand/survive-drive-logo-reversed.svg"
      alt="Survive Drive"
      width={508}
      height={64}
      priority
      className={className}
    />
  );
}

/** Faint topographic contour lines. One topo field per view (brand rule). */
export function TopoLines({ className = "" }: { className?: string }) {
  const offsets = [0, 55, 110, 165, 220, 275, 330, 385];
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 660"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 h-full w-full opacity-[.16] ${className}`}
    >
      <g fill="none" stroke="#8fa3b3" strokeWidth="1">
        {offsets.map((o, i) => (
          <path
            key={o}
            d={`M-20 ${560 - o} C${200 + i * 10} ${480 - o} ${340 + i * 10} ${600 - o} ${560 + i * 10} ${510 - o} S${900 + i * 10} ${420 - o} ${1100 + i * 10} ${490 - o} S${1380 + i * 10} ${560 - o} 1480 ${520 - o}`}
          />
        ))}
      </g>
    </svg>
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

/** Drawing of the SD-1000 and its Faraday dry bag. Replace with product photos. */
export function DriveIllustration() {
  return (
    <div className="relative mx-auto aspect-[520/480] w-full max-w-[520px]">
      {/* Black roll-top Faraday dry bag with a canvas brand tag */}
      <div className="absolute top-[8%] left-[8%] flex h-[83%] w-[63%] flex-col items-center justify-end rounded-xl border border-[#3a4046] bg-[#0b0c0d] pb-[7%] shadow-[0_30px_60px_rgba(0,0,0,.5)]">
        {/* Rolled top */}
        <div className="absolute inset-x-0 top-0 h-[16%] rounded-t-xl border-b-2 border-[#2c3136] bg-[#191b1d]" />
        <span className="absolute top-[22%] left-[10%] rounded-sm bg-canvas px-2.5 py-1 spec-s text-[9px] tracking-[.2em] text-canvas-ink">
          Faraday dry bag
        </span>
      </div>
      {/* The drive */}
      <div className="absolute top-[31%] right-[4%] flex h-[44%] w-[63%] flex-col justify-between rounded-[20px] border-[9px] border-gunmetal bg-[#1d2024] px-[5%] py-[4.5%] shadow-[0_40px_70px_rgba(0,0,0,.6)]">
        <div className="flex items-center justify-between">
          <span className="font-wide text-[clamp(11px,2.8vw,15px)] font-extrabold tracking-[.08em]">
            SURVIVE DRIVE
          </span>
          <span className="size-2 rounded-full bg-accent shadow-[0_0_12px_rgba(255,176,0,.7)]" />
        </div>
        <div className="h-px bg-[#3a4046]" />
        <div className="spec-s flex justify-between text-ink-subtle">
          <span>SD-1000 · 1 TB</span>
          <span>Lot 001</span>
        </div>
      </div>
      <QcTag className="absolute bottom-[5%] left-[13%] -rotate-[4deg]" />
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
