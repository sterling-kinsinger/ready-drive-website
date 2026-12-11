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

/**
 * Find the buyable version (variant) of a product by its handle.
 * `choice` picks a variant by one of its option values, such as the
 * battery platform "DeWalt 20V". Without a match it falls back to the first.
 */
export async function getVariantId(handle: string, choice?: string): Promise<string | null> {
  const data = await storefront<{
    product: {
      variants: {
        nodes: { id: string; availableForSale: boolean; selectedOptions: { value: string }[] }[];
      };
    } | null;
  }>(
    `query ProductVariants($handle: String!) {
      product(handle: $handle) {
        variants(first: 20) { nodes { id availableForSale selectedOptions { value } } }
      }
    }`,
    { handle },
  );
  const variants = data.product?.variants.nodes ?? [];
  const wanted = choice?.trim().toLowerCase();
  const match = wanted
    ? variants.find((v) => v.selectedOptions.some((o) => o.value.trim().toLowerCase() === wanted))
    : undefined;
  return (match ?? variants[0])?.id ?? null;
}

/** Create a cart with these items and return Shopify's checkout link. */
export async function createCheckout(variantIds: string[]): Promise<string> {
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
    { lines: variantIds.map((merchandiseId) => ({ merchandiseId, quantity: 1 })) },
  );
  const { cart, userErrors } = data.cartCreate;
  if (!cart || userErrors.length) {
    throw new Error(userErrors.map((e) => e.message).join("; ") || "Could not create cart");
  }
  return cart.checkoutUrl;
}

/* ---------- Launch-news sign-up (Shopify Admin API) ---------- */

export function isSignupConfigured() {
  return Boolean(
    env.SHOPIFY_STORE_DOMAIN && env.SHOPIFY_ADMIN_CLIENT_ID && env.SHOPIFY_ADMIN_CLIENT_SECRET,
  );
}

/**
 * Shopify gives our own app a short-lived Admin API key (good for 24 hours)
 * in exchange for its Client ID and secret: the "client credentials" grant.
 * We keep the key in memory and ask for a new one an hour before it runs out.
 */
let adminToken: { value: string; expiresAt: number } | null = null;

async function getAdminToken(): Promise<string> {
  if (adminToken && Date.now() < adminToken.expiresAt) return adminToken.value;
  const res = await fetch(`https://${env.SHOPIFY_STORE_DOMAIN}/admin/oauth/access_token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      client_id: env.SHOPIFY_ADMIN_CLIENT_ID!,
      client_secret: env.SHOPIFY_ADMIN_CLIENT_SECRET!,
    }),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Shopify token request failed: ${res.status}`);
  const json = (await res.json()) as { access_token: string; expires_in: number };
  adminToken = {
    value: json.access_token,
    expiresAt: Date.now() + Math.max(json.expires_in - 3600, 60) * 1000,
  };
  return adminToken.value;
}

/**
 * Add an email to Shopify's customer list, marked as agreeing to email
 * news. Shopify Email can then send the launch announcement. An email that
 * is already on the list counts as success.
 */
export async function subscribeEmail(email: string): Promise<void> {
  const res = await fetch(
    `https://${env.SHOPIFY_STORE_DOMAIN}/admin/api/${API_VERSION}/graphql.json`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Shopify-Access-Token": await getAdminToken(),
      },
      body: JSON.stringify({
        query: `mutation Subscribe($input: CustomerInput!) {
          customerCreate(input: $input) { userErrors { field message } }
        }`,
        variables: {
          input: {
            email,
            tags: ["launch-list"],
            emailMarketingConsent: {
              marketingState: "SUBSCRIBED",
              marketingOptInLevel: "SINGLE_OPT_IN",
            },
          },
        },
      }),
      cache: "no-store",
    },
  );
  if (!res.ok) throw new Error(`Shopify answered ${res.status} ${res.statusText}`);
  const json = (await res.json()) as {
    data?: { customerCreate: { userErrors: { message: string }[] } };
    errors?: { message: string }[];
  };
  if (json.errors?.length) throw new Error(json.errors.map((e) => e.message).join("; "));
  const errors = json.data?.customerCreate.userErrors ?? [];
  const taken = errors.some((e) => /taken/i.test(e.message));
  if (errors.length && !taken) throw new Error(errors.map((e) => e.message).join("; "));
}
