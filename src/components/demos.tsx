"use client";

/**
 * "See it work" demos on the homepage. They run in the visitor's browser.
 *
 * Honesty rule: the search and route demos show example answers written in
 * advance (the real AI and maps are on the drive). The Morse code converter
 * is real and works on any text.
 */
import { useMemo, useState } from "react";

/* ------------------------------------------------------------------ */
/* Offline AI search                                                   */
/* ------------------------------------------------------------------ */

type Answer = {
  keys: string[];
  query: string;
  title: string;
  steps: string[];
  sources: string[];
};

const answers: Answer[] = [
  {
    keys: ["burn", "scald", "burned"],
    query: "first aid for a burn",
    title: "Treating a minor burn",
    steps: [
      "Cool the burn under cool (not ice-cold) running water for 20 minutes.",
      "Take off rings, watches and tight clothing near the burn before it swells.",
      "Cover it loosely with clean plastic wrap or a non-stick dressing.",
      "Do not use ice, butter or ointments, and do not pop blisters.",
      "Get help for burns larger than your palm, or on the face, hands, feet or groin.",
    ],
    sources: [
      "Guide 4: First aid and staying healthy",
      "US Army first aid manual",
      "Medical encyclopedia: Burn",
    ],
  },
  {
    keys: ["leg", "broken", "fracture", "bone", "splint"],
    query: "broken leg, no ambulance",
    title: "Splinting a broken leg",
    steps: [
      "Do not try to straighten the leg. Splint it in the position you found it.",
      "Pad the splint, and reach past the joint above and the joint below the break.",
      "Tie it in at least two places above and two below the break, not over it.",
      "Check the toes for warmth and color. Loosen the ties if they turn pale or numb.",
      "Keep the person warm and lying down, and watch for signs of shock.",
    ],
    sources: [
      "Guide 4: First aid and staying healthy",
      "US Army first aid manual: splints",
      "Medical encyclopedia: Bone fracture",
    ],
  },
  {
    keys: ["water", "rain", "drink", "boil", "bleach"],
    query: "make rainwater safe to drink",
    title: "Making rainwater safe",
    steps: [
      "Let it settle, then pour it through a clean cloth or coffee filter.",
      "Bring it to a rolling boil for 1 minute (3 minutes above 5,000 feet).",
      "No fuel? Add 8 drops of plain unscented bleach per gallon and wait 30 minutes.",
      "Store it in clean, covered containers.",
    ],
    sources: ["Guide 2: Water in the first 90 days", "EPA emergency disinfection", "CDC"],
  },
];

function findAnswer(q: string) {
  const text = q.toLowerCase();
  return answers.find((a) => a.keys.some((k) => text.includes(k)));
}

export function SearchDemo() {
  const [input, setInput] = useState(answers[0]!.query);
  const [asked, setAsked] = useState(answers[0]!.query);
  const answer = useMemo(() => findAnswer(asked), [asked]);

  return (
    <div className="flex h-full flex-col rounded-md border border-line bg-surface-raised">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="spec-s text-ink-subtle">Offline AI search</span>
        <span className="spec-s flex items-center gap-2 text-ink-subtle">
          <span className="size-1.5 rounded-full bg-accent" /> No signal
        </span>
      </div>
      <form
        className="flex gap-2 p-5 pb-3"
        onSubmit={(e) => {
          e.preventDefault();
          setAsked(input);
        }}
      >
        <label htmlFor="demo-search" className="sr-only">
          Search the library
        </label>
        <input
          id="demo-search"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What's happening?"
          className="min-w-0 flex-1 rounded-sm border border-line-strong bg-surface px-3 py-2.5 text-ink placeholder:text-ink-subtle"
        />
        <button
          type="submit"
          className="cursor-pointer rounded-sm bg-accent px-4 font-extrabold text-on-accent"
        >
          Ask
        </button>
      </form>
      <div className="flex flex-wrap gap-2 px-5">
        {answers.map((a) => (
          <button
            key={a.query}
            type="button"
            onClick={() => {
              setInput(a.query);
              setAsked(a.query);
            }}
            className="cursor-pointer rounded-sm border border-line px-2.5 py-1 text-base text-ink-muted hover:border-ink-subtle hover:text-ink"
          >
            {a.query}
          </button>
        ))}
      </div>
      <div className="flex-1 p-5" aria-live="polite">
        {answer ? (
          <>
            <p className="font-semiwide text-xl font-extrabold">{answer.title}</p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 text-[18px] leading-[1.5] text-ink-muted">
              {answer.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            <p className="spec-s mt-4 text-ink-subtle">Sources on the drive</p>
            <ul className="mt-1.5 space-y-1 text-base text-accent">
              {answer.sources.map((s) => (
                <li key={s}>↳ {s}</li>
              ))}
            </ul>
          </>
        ) : (
          <p className="text-[18px] leading-[1.55] text-ink-muted">
            On the drive, the AI searches the whole library for that. In this preview, try one
            of the examples above.
          </p>
        )}
      </div>
      <p className="border-t border-line px-5 py-3 text-sm text-ink-subtle">
        Preview with example answers. AI search runs on Windows and Mac; phones and tablets get keyword search. Not medical advice: call 911 first when you can.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Offline map with turn-by-turn directions                            */
/* ------------------------------------------------------------------ */

const routeSteps = [
  { text: "Head south on US-95 S across the Long Bridge", dist: "2 mi" },
  { text: "Continue on US-95 S through Sagle, Careywood and Athol", dist: "38 mi" },
  { text: "Continue on US-95 S into Coeur d'Alene", dist: "6 mi" },
  { text: "Arrive at your rally point", dist: "" },
];

export function RouteDemo() {
  return (
    <div className="flex h-full flex-col rounded-md border border-line bg-surface-raised">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="spec-s text-ink-subtle">Offline map · turn-by-turn</span>
        <span className="spec-s flex items-center gap-2 text-ink-subtle">
          <span className="size-1.5 rounded-full bg-accent" /> No signal
        </span>
      </div>
      <svg
        viewBox="0 0 400 220"
        role="img"
        aria-label="Map drawing of a route from Sandpoint south to Coeur d'Alene"
        className="w-full bg-[#15181b]"
      >
        <g stroke="#2a2f34" strokeWidth="1">
          {Array.from({ length: 12 }, (_, i) => (
            <line key={`v${i}`} x1={i * 36} y1="0" x2={i * 36} y2="220" />
          ))}
          {Array.from({ length: 7 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 36} x2="400" y2={i * 36} />
          ))}
        </g>
        {/* Lake */}
        <path
          d="M150 20 C190 10 260 30 300 22 C320 40 290 60 250 58 C220 56 200 70 175 62 C160 55 140 38 150 20 Z"
          fill="#1d2a33"
        />
        {/* Other roads */}
        <g stroke="#3a4046" strokeWidth="3" fill="none">
          <path d="M20 60 L380 70" />
          <path d="M40 180 L380 170" />
          <path d="M300 0 L320 220" />
        </g>
        {/* Route */}
        <path
          d="M130 34 C138 60 128 80 140 104 C152 128 150 150 162 176 C168 188 172 196 178 204"
          stroke="#FFB000"
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
        <circle cx="130" cy="34" r="6" fill="#111315" stroke="#FFB000" strokeWidth="3" />
        <circle cx="178" cy="204" r="6" fill="#FFB000" />
        <text x="142" y="30" fill="#e9ecee" fontSize="11" fontFamily="Archivo, sans-serif">
          Sandpoint
        </text>
        <text x="190" y="206" fill="#e9ecee" fontSize="11" fontFamily="Archivo, sans-serif">
          Coeur d&apos;Alene
        </text>
        <text x="200" y="48" fill="#6b8394" fontSize="9" fontFamily="Archivo, sans-serif">
          Lake Pend Oreille
        </text>
      </svg>
      <div className="flex items-baseline justify-between px-5 pt-4">
        <span className="font-semiwide text-xl font-extrabold">About 46 mi · 55 min</span>
        <span className="spec-s text-ink-subtle">Printable</span>
      </div>
      <ol className="flex-1 px-5 py-3">
        {routeSteps.map((s, i) => (
          <li
            key={s.text}
            className="flex items-baseline gap-3 border-b border-line py-2 text-[18px] last:border-b-0"
          >
            <span className="spec text-accent">{String(i + 1).padStart(2, "0")}</span>
            <span className="flex-1 text-ink-muted">{s.text}</span>
            <span className="spec-s text-ink-subtle">{s.dist}</span>
          </li>
        ))}
      </ol>
      <p className="border-t border-line px-5 py-3 text-sm text-ink-subtle">
        Preview. On computers: plan and print a route from the maps on the drive. On phones and tablets: voice turn-by-turn using the phone&apos;s own GPS, no cell signal needed, in the free Organic Maps app. Phones can&apos;t load maps from the drive, so download your state&apos;s map in the app while you still have internet. Offline routes can&apos;t see live traffic or closures.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Translator with a real Morse code converter                          */
/* ------------------------------------------------------------------ */

const MORSE: Record<string, string> = {
  A: ".-", B: "-...", C: "-.-.", D: "-..", E: ".", F: "..-.", G: "--.", H: "....",
  I: "..", J: ".---", K: "-.-", L: ".-..", M: "--", N: "-.", O: "---", P: ".--.",
  Q: "--.-", R: ".-.", S: "...", T: "-", U: "..-", V: "...-", W: ".--", X: "-..-",
  Y: "-.--", Z: "--..", "0": "-----", "1": ".----", "2": "..---", "3": "...--",
  "4": "....-", "5": ".....", "6": "-....", "7": "--...", "8": "---..", "9": "----.",
  ".": ".-.-.-", ",": "--..--", "?": "..--..", "'": ".----.", "!": "-.-.--",
  "/": "-..-.", "(": "-.--.", ")": "-.--.-", "&": ".-...", ":": "---...",
  "=": "-...-", "+": ".-.-.", "-": "-....-", '"': ".-..-.", "@": ".--.-.",
};
const FROM_MORSE = Object.fromEntries(Object.entries(MORSE).map(([k, v]) => [v, k]));

export function toMorse(text: string) {
  return text
    .toUpperCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((word) =>
      [...word]
        .map((c) => MORSE[c])
        .filter(Boolean)
        .join(" "),
    )
    .join(" / ");
}

export function fromMorse(code: string) {
  return code
    .trim()
    .split(/\s*\/\s*|\s{3,}/)
    .map((word) =>
      word
        .trim()
        .split(/\s+/)
        .map((sym) => FROM_MORSE[sym] ?? (sym ? "?" : ""))
        .join(""),
    )
    .join(" ");
}

const phrases = [
  { en: "I need help", es: "Necesito ayuda" },
  { en: "Where is the hospital?", es: "¿Dónde está el hospital?" },
  { en: "We need clean water", es: "Necesitamos agua limpia" },
  { en: "Is anyone hurt?", es: "¿Hay alguien herido?" },
];

export function TranslatorDemo() {
  const [mode, setMode] = useState<"spanish" | "morse">("morse");
  const [phrase, setPhrase] = useState(phrases[0]!);
  const [text, setText] = useState("I need help");
  const [reverse, setReverse] = useState(false);

  const output = reverse ? fromMorse(text) : toMorse(text);

  return (
    <div className="flex h-full flex-col rounded-md border border-line bg-surface-raised">
      <div className="flex items-center justify-between border-b border-line px-5 py-3">
        <span className="spec-s text-ink-subtle">Offline translator</span>
        <span className="spec-s flex items-center gap-2 text-ink-subtle">
          <span className="size-1.5 rounded-full bg-accent" /> No signal
        </span>
      </div>
      <div className="flex gap-2 px-5 pt-5" role="tablist" aria-label="Translator mode">
        {(
          [
            ["morse", "Morse code"],
            ["spanish", "Spanish"],
          ] as const
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={mode === id}
            onClick={() => setMode(id)}
            className={`cursor-pointer rounded-sm px-3 py-1.5 text-base font-bold ${
              mode === id
                ? "bg-accent text-on-accent"
                : "border border-line text-ink-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {mode === "morse" ? (
        <div className="flex flex-1 flex-col gap-3 p-5">
          <div className="flex items-center justify-between">
            <label htmlFor="morse-in" className="spec-s text-ink-subtle">
              {reverse ? "Morse code" : "English"}
            </label>
            <button
              type="button"
              onClick={() => {
                setText(output);
                setReverse(!reverse);
              }}
              className="spec-s cursor-pointer text-accent hover:underline"
            >
              ⇄ Swap
            </button>
          </div>
          <textarea
            id="morse-in"
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={2}
            className="resize-none rounded-sm border border-line-strong bg-surface px-3 py-2.5 font-mono text-ink"
          />
          <span className="spec-s text-ink-subtle">{reverse ? "English" : "Morse code"}</span>
          <output
            htmlFor="morse-in"
            aria-live="polite"
            className="min-h-[3.5rem] rounded-sm bg-surface px-3 py-2.5 font-mono text-xl break-words text-accent"
          >
            {output || "…"}
          </output>
          <p className="text-base text-ink-muted">
            Type anything. This converter is real: tap it out with a flashlight, a whistle or a
            radio.
          </p>
        </div>
      ) : (
        <div className="flex flex-1 flex-col gap-3 p-5">
          <span className="spec-s text-ink-subtle">Pick a phrase</span>
          <div className="flex flex-wrap gap-2">
            {phrases.map((p) => (
              <button
                key={p.en}
                type="button"
                onClick={() => setPhrase(p)}
                className={`cursor-pointer rounded-sm border px-2.5 py-1 text-base ${
                  phrase.en === p.en
                    ? "border-accent text-ink"
                    : "border-line text-ink-muted hover:text-ink"
                }`}
              >
                {p.en}
              </button>
            ))}
          </div>
          <span className="spec-s mt-2 text-ink-subtle">Spanish</span>
          <output aria-live="polite" className="rounded-sm bg-surface px-3 py-2.5 text-xl text-accent">
            {phrase.es}
          </output>
          <p className="text-base text-ink-muted">
            On the drive: English to and from Spanish, French, German, Portuguese and Italian
            (20+ languages on the full drive).
          </p>
        </div>
      )}
    </div>
  );
}
