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
    model: "RD-128",
    name: "Ready Stick",
    summary:
      "10 core guides, all of Wikipedia, maps of all 50 states and a translator on a 128 GB keychain drive, with a Faraday pouch. Made to give.",
    price: "$69",
    shopifyHandle: "ready-stick-rd-128",
  },
  {
    model: "RD-1000",
    name: "Ready Drive",
    summary:
      "The full grid-down library on a 1 TB drive, in a waterproof Faraday dry bag.",
    price: "$349",
    shopifyHandle: "ready-drive-rd-1000",
    recommended: true,
  },
  {
    model: "PK-1",
    name: "Ready Power Kit",
    summary:
      "The full 1 TB Ready Drive, plus a loaded tablet and a power module that runs on your DeWalt, Milwaukee or Ryobi batteries. All in a 5 L waterproof Faraday dry bag.",
    price: "From $649",
    shopifyHandle: "ready-power-kit-pk-1",
  },
];
