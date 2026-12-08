/**
 * The product line, as the website describes it.
 *
 * Shopify is the source of truth for price and stock once the store is set up.
 * The `shopifyHandle` links each product here to the product in Shopify (the
 * handle is the last part of a product's URL in Shopify admin).
 * Prices below are working numbers from the pricing research: confirm before launch.
 */
export type Product = {
  model: string;
  name: string;
  summary: string;
  price: string;
  shopifyHandle: string;
  recommended?: boolean;
};

export const products: Product[] = [
  {
    model: "SD-128",
    name: "Survive Stick",
    summary:
      "10 core guides, all of Wikipedia, maps of all 50 states and a translator on a 128 GB keychain drive, with a Faraday pouch. Made to give.",
    price: "$79",
    shopifyHandle: "survive-stick-sd-128",
  },
  {
    model: "SD-1000",
    name: "Survive Drive",
    summary:
      "The full grid-down library on a 1 TB drive, in a waterproof Faraday dry bag.",
    price: "$349",
    shopifyHandle: "survive-drive-sd-1000",
    recommended: true,
  },
  {
    model: "PK-1",
    name: "Power Kit",
    summary:
      "Drive, tablet and power module that runs on your DeWalt, Milwaukee or Ryobi batteries, in a 5 L Faraday dry bag.",
    price: "From $649",
    shopifyHandle: "power-kit-pk-1",
  },
];
