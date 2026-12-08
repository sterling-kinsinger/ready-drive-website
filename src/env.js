import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

/**
 * Settings the site reads from the environment (the .env file locally, or the
 * hosting dashboard in production). Zod checks them when the site starts, so a
 * typo fails loudly instead of quietly breaking checkout.
 *
 * The two Shopify values are optional: without them the site shows
 * "Store opens soon" instead of working Buy buttons.
 */
export const env = createEnv({
  server: {
    NODE_ENV: z.enum(["development", "test", "production"]),
    // e.g. "survive-drive.myshopify.com" (no https://)
    SHOPIFY_STORE_DOMAIN: z.string().optional(),
    // Storefront API access token from the Shopify "Headless" sales channel.
    SHOPIFY_STOREFRONT_ACCESS_TOKEN: z.string().optional(),
  },
  client: {},
  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
    SHOPIFY_STORE_DOMAIN: process.env.SHOPIFY_STORE_DOMAIN,
    SHOPIFY_STOREFRONT_ACCESS_TOKEN: process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN,
  },
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
});
