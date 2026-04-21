"use client";

import { useEffect, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  getAdminToken,
  hasValidAdminRole,
  clearAdminSession,
} from "@/lib/auth/admin-session";

const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const pathname = usePathname();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isLoginPath = pathname.startsWith("/admin/login");

  const forceLogout = useCallback(() => {
    clearAdminSession();
    router.replace("/admin/login");
  }, [router]);

  useEffect(() => {
    const token = getAdminToken();
    const validRole = hasValidAdminRole(token);

    if (!isLoginPath && !validRole) {
      router.replace("/admin/login");
      return;
    }
    if (isLoginPath && validRole) {
      router.replace("/admin");
    }
  }, [pathname, router, isLoginPath]);

  useEffect(() => {
    if (isLoginPath) return;

    function resetTimer() {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(forceLogout, INACTIVITY_TIMEOUT_MS);
    }

    const events = ["mousedown", "keydown", "mousemove", "touchstart", "scroll"];
    events.forEach((evt) => window.addEventListener(evt, resetTimer, { passive: true }));
    resetTimer();

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      events.forEach((evt) => window.removeEventListener(evt, resetTimer));
    };
  }, [isLoginPath, forceLogout]);

  if (isLoginPath) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="kichacha-container py-8">{children}</div>
    </div>
  );
}
