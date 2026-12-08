"use server";

import { redirect } from "next/navigation";

import { createCheckout, getFirstVariantId, isShopifyConfigured } from "~/lib/shopify";

/**
 * Runs on the server when a customer presses a Buy button.
 * Sends them to Shopify's checkout, or back to the product list with a
 * "store opens soon" note while Shopify is not connected yet.
 */
export async function buyNow(formData: FormData) {
  const handle = String(formData.get("handle") ?? "");
  if (!isShopifyConfigured()) {
    redirect("/?store=soon#models");
  }
  const variantId = await getFirstVariantId(handle);
  if (!variantId) {
    redirect("/?store=soon#models");
  }
  const checkoutUrl = await createCheckout(variantId);
  redirect(checkoutUrl);
}
