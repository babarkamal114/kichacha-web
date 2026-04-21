"use client";

import Link from "next/link";
import { useState } from "react";
import OrganizerSignupForm from "@/components/organizer/OrganizerSignupForm";
import { signupOrganizerAccount } from "@/lib/api/client";
import type { OrganizerSignupPayload } from "@/lib/types/organizer";

export default function OrganizerSignupPage() {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function handleSignup(payload: OrganizerSignupPayload) {
    setError(null);
    setSuccess(null);
    try {
      await signupOrganizerAccount(payload);
      setSuccess("Account created successfully. You can sign in now.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Signup failed.");
    }
  }

  return (
    <div className="kichacha-auth-bg flex min-h-screen items-center justify-center px-4 py-12">
      <div className="kichacha-glow -left-20 -top-20 opacity-40" />
      <div className="kichacha-glow -bottom-20 -right-20 opacity-30" />

      <div className="kichacha-animate-in relative z-10 w-full max-w-[560px]">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--kichacha-gradient)]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="19" y1="8" x2="19" y2="14" />
              <line x1="22" y1="11" x2="16" y2="11" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Become an Event Organizer
          </h1>
          <p className="mt-2 text-sm text-[var(--kichacha-text)]">
            Create your account and start publishing dance events on Kichacha
          </p>
        </div>

        <div className="kichacha-card p-8">
          <OrganizerSignupForm onSubmit={handleSignup} error={error} success={success} />
        </div>

        <p className="mt-6 text-center text-sm text-[var(--kichacha-text)]">
          Already have an account?{" "}
          <Link className="font-semibold text-[var(--kichacha-primary)] hover:underline" href="/organizer/login">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
