import type { Metadata } from "next";

import { CONTACT_EMAIL, PolicyPage } from "~/components/policy-page";

export const metadata: Metadata = { title: "Terms · Ready Drive" };

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Terms"
      title="Terms of sale and use"
      updated="December 2026"
      intro={<p>The plain rules for buying and using Ready Drive. By ordering, you agree to them.</p>}
      sections={[
        {
          heading: "Orders and prices",
          body: (
            <p>
              Prices are in US dollars and shown at checkout before you pay. If we make a mistake on a
              price or can&apos;t fill an order, we&apos;ll tell you and refund you in full.
            </p>
          ),
        },
        {
          heading: "What's on the drive",
          body: (
            <>
              <p>
                Ready Drive holds two kinds of content. Most of the library is public-domain or openly
                licensed work, such as Wikipedia, government manuals and classic books. Those works keep
                their own licenses, which are listed on the drive, and you may use them as those licenses
                allow.
              </p>
              <p>
                Our own beginner guides, the Start here app and the way the library is put together are
                ours. Your purchase gives your household the right to use them. Please don&apos;t copy
                them to sell or give away.
              </p>
            </>
          ),
        },
        {
          heading: "Use with care",
          body: (
            <p>
              The library is general information, not professional advice. See{" "}
              <a href="/not-medical-advice">Not medical advice</a>. Use it at your own risk and follow
              local laws.
            </p>
          ),
        },
        {
          heading: "Our responsibility",
          body: (
            <p>
              If a product doesn&apos;t work, we&apos;ll replace it or refund it, as described in{" "}
              <a href="/shipping-returns">Shipping and returns</a>. As far as the law allows, we
              aren&apos;t responsible for more than the price you paid.
            </p>
          ),
        },
        {
          heading: "Contact and law",
          body: <p>These terms follow the laws of the State of Idaho. Questions: {CONTACT_EMAIL}.</p>,
        },
      ]}
    />
  );
}
