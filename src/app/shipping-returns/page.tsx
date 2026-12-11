import type { Metadata } from "next";

import { CONTACT_EMAIL, PolicyPage } from "~/components/policy-page";

export const metadata: Metadata = { title: "Shipping and returns · Ready Drive" };

export default function ShippingReturnsPage() {
  return (
    <PolicyPage
      eyebrow="Shipping and returns"
      title="Shipping and returns"
      updated="December 2026"
      intro={<p>Every order is loaded, tested and packed by hand in North Idaho, then shipped to you.</p>}
      sections={[
        {
          heading: "Where we ship",
          body: <p>We ship to addresses in the United States. The shipping cost is shown at checkout before you pay.</p>,
        },
        {
          heading: "How long it takes",
          body: (
            <>
              <p>Ready Sticks and Ready Drives ship within 3 to 5 business days of your order. You get an email with a tracking number when your order ships.</p>
              <p>Power Kits are built to order with the battery platform you pick, so they can take longer. We&apos;ll email you a ship date after you order.</p>
            </>
          ),
        },
        {
          heading: "Returns",
          body: (
            <>
              <p>If you&apos;re not happy, you can return an unopened product within 30 days of delivery for a full refund of the product price.</p>
              <p>To start a return, email {CONTACT_EMAIL} with your order number. We&apos;ll reply with how to send it back.</p>
            </>
          ),
        },
        {
          heading: "If something doesn't work",
          body: (
            <p>
              If your drive, stick or kit arrives damaged or doesn&apos;t work, email us within 30 days of
              delivery. We&apos;ll replace it or refund you, at no cost to you, including shipping.
            </p>
          ),
        },
      ]}
    />
  );
}
