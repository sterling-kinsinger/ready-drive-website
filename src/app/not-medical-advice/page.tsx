import type { Metadata } from "next";

import { PolicyPage } from "~/components/policy-page";

export const metadata: Metadata = { title: "Not medical advice · Ready Drive" };

export default function NotMedicalAdvicePage() {
  return (
    <PolicyPage
      eyebrow="Please read"
      title="Not medical advice"
      updated="December 2026"
      intro={
        <p>
          <strong className="text-ink">In an emergency, call 911 first whenever you can.</strong> Ready
          Drive is a reference library for when help is far away or the phones are down. It does not
          replace a doctor, a nurse, a paramedic or first-aid training.
        </p>
      }
      sections={[
        {
          heading: "General information only",
          body: (
            <p>
              The guides, the medical encyclopedia and the other books on Ready Drive give general
              information. They can&apos;t know your situation, your health or your medicines. Use them
              with care and good judgment, and get professional help as soon as you can.
            </p>
          ),
        },
        {
          heading: "Get trained before you need it",
          body: (
            <p>
              Reading is not the same as practice. We recommend a hands-on first-aid and CPR class. Many
              local fire departments and the Red Cross offer them.
            </p>
          ),
        },
        {
          heading: "Other skills in the library",
          body: (
            <p>
              Some guides cover tasks that carry risk, such as water treatment, food storage, heating,
              tools and self-defense. Follow local laws and the safety steps in each guide. You are
              responsible for how you use the information.
            </p>
          ),
        },
        {
          heading: "Search answers",
          body: (
            <p>
              When the Start here app is ready, its search answers will come from the library and show
              where each answer came from. Search can still be wrong, so always check the source page.
            </p>
          ),
        },
      ]}
    />
  );
}
