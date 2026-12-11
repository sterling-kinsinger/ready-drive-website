"use server";

import { redirect } from "next/navigation";

import {
  createCheckout,
  getVariantId,
  isShopifyConfigured,
  isSignupConfigured,
  subscribeEmail,
} from "~/lib/shopify";

/** The Shopify handle of the Lightning-to-USB adapter add-on. */
const ADAPTER_HANDLE = "lightning-usb-adapter";

/**
 * Runs on the server when a customer presses a Buy button.
 * Sends them to Shopify's checkout, or back to the product list with a
 * "store opens soon" note while Shopify is not connected yet.
 *
 * The form can also carry a battery platform (Power Kit) and an
 * "add a Lightning adapter" tick box.
 */
export async function buyNow(formData: FormData) {
  const handle = String(formData.get("handle") ?? "");
  const battery = String(formData.get("battery") ?? "") || undefined;
  const wantsAdapter = formData.get("adapter") === "on";
  if (!isShopifyConfigured()) {
    redirect("/?store=soon#models");
  }
  const variantId = await getVariantId(handle, battery);
  if (!variantId) {
    redirect("/?store=soon#models");
  }
  const lines = [variantId];
  if (wantsAdapter) {
    const adapterId = await getVariantId(ADAPTER_HANDLE);
    if (adapterId) lines.push(adapterId);
  }
  const checkoutUrl = await createCheckout(lines);
  redirect(checkoutUrl);
}

export type SignupState = { status: "idle" | "done" | "soon" | "error"; message?: string };

/** Launch-news sign-up: adds the email to the store's customer list. */
export async function signUp(_prev: SignupState, formData: FormData): Promise<SignupState> {
  const email = String(formData.get("email") ?? "").trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "Please check that email address." };
  }
  if (!isSignupConfigured()) {
    return {
      status: "soon",
      message: "Sign-up opens soon. Please check back in a few days.",
    };
  }
  try {
    await subscribeEmail(email);
    return { status: "done", message: "Thank you. We'll email you when Ready Drive ships." };
  } catch (err) {
    console.error("Sign-up failed", err);
    return { status: "error", message: "Something went wrong. Please try again in a minute." };
  }
}
