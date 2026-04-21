"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminLoginForm from "@/components/admin/AdminLoginForm";
import { loginOrganizer } from "@/lib/api/client";
import { getRoleFromClaims, parseJwtPayload } from "@/lib/auth/organizer-session";
import { saveAdminSession } from "@/lib/auth/admin-session";

export default function AdminLoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  function resolveAdminRole(response: unknown): string | null {
    const r = response as {
      user?: {
        role?: string;
        app_metadata?: { role?: string };
        user_metadata?: { role?: string };
      };
      session?: {
        user?: {
          role?: string;
          app_metadata?: { role?: string };
          user_metadata?: { role?: string };
        };
      };
      accessToken?: string;
    };
    const fromToken = r.accessToken
      ? getRoleFromClaims(parseJwtPayload(r.accessToken))
      : null;
    const fromUser =
      r.user?.app_metadata?.role ?? r.user?.user_metadata?.role ?? r.user?.role ?? null;
    const fromSessionUser =
      r.session?.user?.app_metadata?.role ??
      r.session?.user?.user_metadata?.role ??
      r.session?.user?.role ??
      null;
    return fromToken ?? fromUser ?? fromSessionUser;
  }

  async function handleLogin(username: string, password: string) {
    setError(null);
    try {
      const response = await loginOrganizer(username, password);
      if (!response.accessToken) throw new Error("Missing access token.");
      const role = resolveAdminRole(response);
      if (role !== "admin") throw new Error("Access denied. Admin role required.");
      saveAdminSession(response.accessToken);
      router.replace("/admin");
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
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--foreground)]">
            Admin Portal
          </h1>
          <p className="mt-2 text-sm text-[var(--kichacha-text)]">
            Review and manage event publishing workflow
          </p>
        </div>

        <div className="kichacha-card p-8">
          <AdminLoginForm onSubmit={handleLogin} error={error} />
        </div>

        <p className="mt-6 text-center text-sm text-[var(--kichacha-text-secondary)]">
          Protected area. Only admin accounts have access.
        </p>
      </div>
    </div>
  );
}
