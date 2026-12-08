import "server-only";

import { env } from "~/env";

/**
 * A small client for the Shopify Storefront API.
 *
 * How checkout works: our site shows the products. When a customer presses
 * "Buy", we ask Shopify to create a cart with that product in it. Shopify
 * answers with a checkout link on its own secure pages, and we send the
 * customer there. Shopify then takes the payment and records the order.
 */
const API_VERSION = "2026-10";

export function isShopifyConfigured() {
  return Boolean(env.SHOPIFY_STORE_DOMAIN && env.SHOPIFY_STOREFRONT_ACCESS_TOKEN);
}

async function storefront<T>(
  query: string,
  variables: Record<string, unknown> = {},
): Promise<T> {
  if (!isShopifyConfigured()) {
    throw new Error("Shopify is not set up yet (see .env.example).");
  }
  const res = await fetch(
    `https://${env.SHOPIFY_STORE_DOMAIN}/api/${API_VERSION}/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Storefront-Access-Token": env.SHOPIFY_STOREFRONT_ACCESS_TOKEN!,
      },
      body: JSON.stringify({ query, variables }),
      cache: "no-store",
    },
  );
  if (!res.ok) {
    throw new Error(`Shopify answered ${res.status} ${res.statusText}`);
  }
  const json = (await res.json()) as { data?: T; errors?: { message: string }[] };
  if (json.errors?.length) {
    throw new Error(`Shopify error: ${json.errors.map((e) => e.message).join("; ")}`);
  }
  return json.data!;
}

/** Find the first variant (the buyable version) of a product by its handle. */
export async function getFirstVariantId(handle: string): Promise<string | null> {
  const data = await storefront<{
    product: { variants: { nodes: { id: string; availableForSale: boolean }[] } } | null;
  }>(
    `query ProductVariant($handle: String!) {
      product(handle: $handle) {
        variants(first: 1) { nodes { id availableForSale } }
      }
    }`,
    { handle },
  );
  return data.product?.variants.nodes[0]?.id ?? null;
}

/** Create a cart with one item and return Shopify's checkout link. */
export async function createCheckout(variantId: string, quantity = 1): Promise<string> {
  const data = await storefront<{
    cartCreate: {
      cart: { checkoutUrl: string } | null;
      userErrors: { message: string }[];
    };
  }>(
    `mutation CartCreate($lines: [CartLineInput!]!) {
      cartCreate(input: { lines: $lines }) {
        cart { checkoutUrl }
        userErrors { message }
      }
    }`,
    { lines: [{ merchandiseId: variantId, quantity }] },
  );
  const { cart, userErrors } = data.cartCreate;
  if (!cart || userErrors.length) {
    throw new Error(userErrors.map((e) => e.message).join("; ") || "Could not create cart");
  }
  return cart.checkoutUrl;
}
