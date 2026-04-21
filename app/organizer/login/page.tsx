"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import OrganizerLoginForm from "@/components/organizer/OrganizerLoginForm";
import { loginOrganizer } from "@/lib/api/client";
import {
  getRoleFromClaims,
  isOrganizerRole,
  parseJwtPayload,
  saveOrganizerSession,
} from "@/lib/auth/organizer-session";

export default function OrganizerLoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  async function handleLogin(username: string, password: string) {
    setError(null);
    try {
      const response = await loginOrganizer(username, password);
      if (!response.accessToken) {
        throw new Error("Missing access token in login response.");
      }
      const claims = parseJwtPayload(response.accessToken);
      const role = getRoleFromClaims(claims);
      if (!isOrganizerRole(role)) {
        throw new Error("Access denied. Organizer role required.");
      }
      saveOrganizerSession(response.accessToken);
      router.replace("/organizer");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Login failed.");
    }
  }

  return (
    <div className="kichacha-auth-bg flex min-h-screen items-center justify-center px-4 py-12">
      <div className="kichacha-glow -left-20 -top-20 opacity-40" />
      <div className="kichacha-glow -bottom-20 -right-20 opacity-30" />

      <div className="kichacha-animate-in relative z-10 w-full max-w-[440px]">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--kichacha-gradient)]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Organizer Portal
          </h1>
          <p className="mt-2 text-sm text-[var(--kichacha-text)]">
            Sign in to manage your event submissions
          </p>
        </div>

        <div className="kichacha-card p-8">
          <OrganizerLoginForm onSubmit={handleLogin} error={error} />
        </div>

        <p className="mt-6 text-center text-sm text-[var(--kichacha-text)]">
          Don&apos;t have an account?{" "}
          <Link className="font-semibold text-[var(--kichacha-primary)] hover:underline" href="/organizer/signup">
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
