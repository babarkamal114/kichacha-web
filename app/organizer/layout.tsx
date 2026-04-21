"use client";

import { useEffect, useRef, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  getOrganizerToken,
  hasValidOrganizerRole,
  clearOrganizerSession,
} from "@/lib/auth/organizer-session";

const INACTIVITY_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

export default function OrganizerLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const router = useRouter();
  const pathname = usePathname();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isAuthPath =
    pathname.startsWith("/organizer/login") ||
    pathname.startsWith("/organizer/signup");

  const forceLogout = useCallback(() => {
    clearOrganizerSession();
    router.replace("/organizer/login");
  }, [router]);

  useEffect(() => {
    const token = getOrganizerToken();
    const validRole = hasValidOrganizerRole(token);

    if (!isAuthPath && !validRole) {
      router.replace("/organizer/login");
      return;
    }
    if (isAuthPath && validRole) {
      router.replace("/organizer");
    }
  }, [pathname, router, isAuthPath]);

  useEffect(() => {
    if (isAuthPath) return;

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
  }, [isAuthPath, forceLogout]);

  if (isAuthPath) {
    return <>{children}</>;
  }

  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="kichacha-container py-8">{children}</div>
    </div>
  );
}
