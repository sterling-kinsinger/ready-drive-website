import type { Metadata } from "next";

import { CONTACT_EMAIL, PolicyPage } from "~/components/policy-page";

export const metadata: Metadata = { title: "Privacy · Ready Drive" };

export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Privacy"
      title="Privacy"
      updated="December 2026"
      intro={<p>We collect only what we need to sell you a Ready Drive and keep you posted. We never sell your information.</p>}
      sections={[
        {
          heading: "What we collect",
          body: (
            <ul>
              <li><strong className="text-ink">When you sign up for news:</strong> your email address.</li>
              <li><strong className="text-ink">When you order:</strong> your name, shipping address, email and phone. Payment is handled by Shopify. We never see your full card number.</li>
              <li><strong className="text-ink">When you visit the site:</strong> basic technical details, such as the page and the type of browser, so we can keep the site working and fix errors.</li>
            </ul>
          ),
        },
        {
          heading: "Who helps us",
          body: (
            <>
              <p>We use a few trusted companies to run the store, and they handle your information only to do that job:</p>
              <ul>
                <li>Shopify, for checkout, payments, orders and emails.</li>
                <li>Vercel, which hosts this website.</li>
                <li>Shipping carriers, to deliver your order.</li>
              </ul>
            </>
          ),
        },
        {
          heading: "What's on the drive",
          body: (
            <p>
              Ready Drive works with no internet. Nothing on the drive reports back to us, and we can&apos;t
              see what you read on it or what you store in its locked vault.
            </p>
          ),
        },
        {
          heading: "Your choices",
          body: (
            <p>
              Every email has a link to unsubscribe. To see, correct or delete what we have about you,
              email {CONTACT_EMAIL}.
            </p>
          ),
        },
      ]}
    />
  );
}
