/**
 * What is on the drives. Taken from the guide outline doc
 * ("beginner guides: outline and water sample") and the source catalog.
 * Keep this in step with those docs when guides change.
 */
export type Guide = {
  n: number;
  title: string;
  summary: string;
  covers: string[];
  sources: string;
  fullOnly?: boolean;
};

export const guides: Guide[] = [
  {
    n: 1,
    title: "Start here: your first 72 hours",
    summary: "What to do in the first hour, the first day and the first three days.",
    covers: [
      "A calm checklist for the first hour after the power goes out",
      "Day one and day three priorities, in order",
      "A one-page family plan you fill in and print",
    ],
    sources: "Ready.gov Build a Kit and Make a Plan",
  },
  {
    n: 2,
    title: "Water in the first 90 days",
    summary: "Water runs out first, so this guide comes first.",
    covers: [
      "How much to store: 1 gallon per person per day, and 2 weeks to start",
      "Making water safe by boiling or with plain household bleach (with an amounts table)",
      "Boiling with propane when natural gas and power are off",
      "Hidden water already in your home, and outdoor sources to treat",
      "A 90-day water plan and checklist",
    ],
    sources: "CDC, EPA, Ready.gov",
  },
  {
    n: 3,
    title: "Food for 90 days",
    summary: "What to store, how to rotate it and how to cook without power.",
    covers: [
      "A simple 90-day pantry list for a family",
      "Rotating food so nothing goes to waste",
      "Cooking without power: propane stoves, grills and side burners",
      "What to keep and what to throw out after an outage",
    ],
    sources: "Ready.gov, USDA food safety",
  },
  {
    n: 4,
    title: "First aid and staying healthy",
    summary: "Care for common injuries and illness when help is slow to come.",
    covers: [
      "Bleeding, burns, sprains and broken bones",
      "Fever, stomach illness and dehydration",
      "Storing medicine and keeping track of what you have",
      "When help is not coming: what to watch for",
    ],
    sources: "US Army first aid manuals, CDC, WikiMed",
  },
  {
    n: 5,
    title: "Sanitation when the toilet will not flush",
    summary: "Keeping your family clean and healthy without running water.",
    covers: [
      "Building a two-bucket toilet",
      "Handwashing with very little water",
      "Trash and waste when pickup stops",
      "Keeping sickness from spreading in the house",
    ],
    sources: "CDC, US Army field sanitation manual",
  },
  {
    n: 6,
    title: "Power, light and heat",
    summary: "Staying warm, lit and powered, safely.",
    covers: [
      "Running a tablet, lights and a radio from tool batteries",
      "Safe generator use and carbon monoxide alarms",
      "Propane heaters, from 1 lb canisters to 20 lb tanks",
      "Lighters, matches and fire-starting basics",
    ],
    sources: "Ready.gov Power Outages, CDC",
  },
  {
    n: 7,
    title: "Staying informed and in touch",
    summary: "Getting news and reaching family when phones are down.",
    covers: [
      "Choosing family meeting points",
      "Weather radios and what the alerts mean",
      "Two-way radios for the neighborhood",
      "Getting started with ham radio",
    ],
    sources: "Ready.gov, FCC rules",
  },
  {
    n: 8,
    title: "Protecting yourself and your family",
    summary: "Avoiding trouble first, then the right tools, step by step.",
    covers: [
      "Avoiding trouble and making your home harder to break into",
      "Pepper spray, stun guns and Tasers",
      "Knives, and firearms for beginners",
      "Safe storage and following your state's laws",
    ],
    sources: "Ready.gov, state self-defense laws, US Army marksmanship manuals",
  },
  {
    n: 9,
    title: "Nuclear emergency",
    summary: "Clear steps that cut through the myths.",
    covers: [
      "Get inside, stay inside, stay tuned",
      "Fallout shelter basics in an ordinary home",
      "Common radiation myths, and the facts",
    ],
    sources: "Ready.gov, FEMA, CDC, Nuclear War Survival Skills (1979 text)",
  },
  {
    n: 10,
    title: "Money, documents and an economic crash",
    summary: "Protecting your household's paperwork and cash.",
    covers: [
      "How much cash to keep on hand",
      "Paper copies of the documents you would need",
      "A household budget for hard times",
    ],
    sources: "FEMA Emergency Financial First Aid Kit",
  },
  {
    n: 11,
    title: "Growing and preserving food",
    summary: "For the long haul: food you grow and keep.",
    covers: ["Your first garden", "Saving seed", "Canning", "Drying food"],
    sources: "USDA canning guide, USDA Farmers' Bulletins",
    fullOnly: true,
  },
  {
    n: 12,
    title: "Long-term water, medicine and repairs",
    summary: "When the outage lasts months, not days.",
    covers: [
      "Wells and rainwater collection",
      "Building a sand filter",
      "Medicine without a pharmacy",
      "Basic repairs around the home",
    ],
    sources: "EPA, Appropedia, The Ship's Medicine Chest",
    fullOnly: true,
  },
  {
    n: 13,
    title: "Living off the land",
    summary: "Real off-grid skills for feeding your family from the land around you.",
    covers: [
      "Hunting, fishing and trapping, region by region",
      "Field dressing and butchering game",
      "Preserving meat",
      "Root cellaring",
      "Wild edibles and foraging",
      "Bushcraft basics",
    ],
    sources: "Public-domain government and military manuals",
    fullOnly: true,
  },
];

/**
 * The reference shelf. `both` is on the Ready Stick and the Ready Drive;
 * `fullAdds` is extra on the 1 TB drive. Sizes are estimates until download.
 * Source: "Stick vs full drive: the final split" in the source catalog doc.
 */
export type Reference = {
  title: string;
  summary: string;
  both: string[];
  fullAdds?: string[];
  note?: string;
};

export const reference: Reference[] = [
  {
    title: "Offline encyclopedia",
    summary: "All of English Wikipedia, searchable with no signal.",
    both: ["More than 7 million articles, text only", "Search by keyword, just like online"],
    fullAdds: ["Every article with all its pictures"],
  },
  {
    title: "Medical encyclopedia",
    summary: "Plain-language health and first-aid references, with pictures.",
    both: [
      "A medical encyclopedia with pictures",
      "Public-domain US Army first aid manuals",
      "CDC guidance on illness and injuries",
    ],
  },
  {
    title: "Interactive maps",
    summary: "Street maps you can search, for all 50 states.",
    both: ["Offline street maps with search and directions, all 50 states"],
    fullAdds: ["USGS topographic maps with rivers and springs", "NOAA nautical charts"],
  },
  {
    title: "Offline translator",
    summary: "English to and from other languages, with no internet.",
    both: [
      "English to and from Spanish, French, German, Portuguese and Italian",
      "An English dictionary",
      "Travel phrasebooks for many languages",
    ],
    fullAdds: ["20+ languages, plus dictionaries"],
    note: "Full-sentence translation runs on a computer. On phones and tablets, use the phrasebooks and dictionaries.",
  },
  {
    title: "Field manuals and government guides",
    summary: "Public-domain manuals cleared for public release.",
    both: [
      "US Army survival, SERE, first aid and land navigation manuals",
      "FEMA, CDC, EPA and USDA guides",
      "Nuclear War Survival Skills (1979 text)",
    ],
  },
  {
    title: "Practical how-to",
    summary: "Answers and plans for fixing and building things.",
    both: [
      "Question-and-answer archives on DIY, electrical, cooking, gardening, outdoors and ham radio",
      "Low-tech build plans",
    ],
    fullAdds: ["The USDA farm and garden archive"],
  },
  {
    title: "Scripture",
    summary: "Three Bible translations with a concordance.",
    both: [
      "King James Version",
      "World English Bible",
      "Berean Standard Bible",
      "Strong's Concordance for word study",
    ],
  },
  {
    title: "Classic books",
    summary: "Classics for teaching, reading aloud and keeping spirits up.",
    both: ["About 1,500 classic books"],
    fullAdds: ["The full public-domain library: more than 70,000 books"],
  },
  {
    title: "Living off the land library",
    summary: "Extended off-grid skills, from game to garden.",
    both: [],
    fullAdds: [
      "Hunting, fishing and trapping by region",
      "Field dressing, butchering and preserving meat",
      "Root cellaring, wild edibles, foraging and bushcraft",
    ],
  },
  {
    title: "Offline AI helper",
    summary: "Ask questions in plain English and get answers from the library.",
    both: ["A small AI helper that runs on your own computer"],
    fullAdds: ["A larger, smarter AI helper"],
    note: "Needs a laptop or desktop with 8 to 16 GB of memory. Not for phones or tablets.",
  },
];
