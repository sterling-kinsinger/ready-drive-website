"use client";

import { useActionState } from "react";

import { signUp, type SignupState } from "~/app/actions";

/** "Email me when it ships" form. The server adds the email to Shopify. */
export function SignupForm({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const [state, action, pending] = useActionState<SignupState, FormData>(signUp, {
    status: "idle",
  });
  const muted = tone === "light" ? "text-graphite-muted" : "text-ink-muted";

  if (state.status === "done") {
    return (
      <p role="status" className="rounded-sm border border-accent px-5 py-4 text-[18px]">
        {state.message}
      </p>
    );
  }

  return (
    <form action={action} className="flex flex-col gap-3">
      <label htmlFor="signup-email" className="spec-s text-accent">
        Email me when it ships
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="signup-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="min-w-0 flex-1 rounded-sm border-[1.5px] border-line-strong bg-surface-raised px-4 py-3 text-[18px] text-ink placeholder:text-ink-subtle focus:border-accent focus:outline-none"
        />
        <button
          type="submit"
          disabled={pending}
          className="inline-flex cursor-pointer items-center justify-center rounded-sm bg-accent px-7 py-3 text-lg leading-tight font-extrabold text-on-accent transition-colors hover:bg-[#ffc233] disabled:opacity-60"
        >
          {pending ? "Sending…" : "Sign up"}
        </button>
      </div>
      <p role="status" aria-live="polite" className={`text-[16px] leading-[1.5] ${muted}`}>
        {state.message ?? "One email when we launch, then only real news. No spam, and you can leave any time."}
      </p>
    </form>
  );
}
