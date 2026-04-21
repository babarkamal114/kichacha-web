"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import EventSubmissionForm from "@/components/organizer/EventSubmissionForm";
import MySubmissionsTable from "@/components/organizer/MySubmissionsTable";
import { createEvent, fetchMe, listMyOrganizerEvents } from "@/lib/api/client";
import { clearOrganizerSession, getOrganizerToken } from "@/lib/auth/organizer-session";
import type { AuthMeResponse, CreateEventPayload, EventItem } from "@/lib/types/organizer";

export default function OrganizerDashboardPage() {
  const router = useRouter();
  const [me, setMe] = useState<AuthMeResponse | null>(null);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<"submit" | "history">("submit");

  const displayName = useMemo(() => {
    if (!me) return "";
    const metaName = me.user_metadata?.display_name ?? me.user_metadata?.full_name;
    if (metaName) return metaName;
    const full = [me.firstName, me.lastName].filter(Boolean).join(" ").trim();
    return full || me.username || me.email || "";
  }, [me]);

  const stats = useMemo(() => {
    const pending = events.filter((e) => e.status === "pending").length;
    const approved = events.filter((e) => e.status === "approved").length;
    const rejected = events.filter((e) => e.status === "rejected").length;
    return { total: events.length, pending, approved, rejected };
  }, [events]);

  const loadData = useCallback(async () => {
    const token = getOrganizerToken();
    if (!token) { router.replace("/organizer/login"); return; }
    setLoading(true);
    setError(null);
    try {
      const [profile, allEvents] = await Promise.all([
        fetchMe(token),
        listMyOrganizerEvents(token),
      ]);
      setMe(profile);
      setEvents(allEvents);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load dashboard.");
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    const t = window.setTimeout(() => { void loadData(); }, 0);
    return () => window.clearTimeout(t);
  }, [loadData]);

  async function handleSubmitEvent(payload: CreateEventPayload) {
    const token = getOrganizerToken();
    if (!token) { router.replace("/organizer/login"); return; }
    await createEvent(payload, token);
    await loadData();
  }

  function handleLogout() {
    clearOrganizerSession();
    router.replace("/organizer/login");
  }

  const statCards: { label: string; value: number; color: string }[] = [
    { label: "Total", value: stats.total, color: "text-[var(--foreground)]" },
    { label: "Pending", value: stats.pending, color: "text-amber-600" },
    { label: "Approved", value: stats.approved, color: "text-green-600" },
    { label: "Rejected", value: stats.rejected, color: "text-red-500" },
  ];

  return (
    <div className="kichacha-animate-in space-y-6">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--kichacha-primary)]">
            Organizer Portal
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">Event Submissions</h1>
          {displayName ? (
            <p className="mt-1 text-sm text-[var(--kichacha-text)]">
              Welcome back, <span className="font-medium text-[var(--foreground)]">{displayName}</span>
            </p>
          ) : null}
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => void loadData()} className="kichacha-button-outline px-4 py-2 text-sm">
            Refresh
          </button>
          <button type="button" onClick={handleLogout} className="kichacha-button-ghost px-4 py-2 text-sm">
            Logout
          </button>
        </div>
      </header>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        {statCards.map((s) => (
          <div key={s.label} className="kichacha-stat">
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--kichacha-text)]">{s.label}</p>
            <p className={`mt-1.5 text-2xl font-bold ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </section>

      {error ? (
        <div className="rounded-[var(--kichacha-radius)] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {/* Tab bar */}
      <div className="flex gap-1 rounded-[var(--kichacha-radius)] border border-[var(--kichacha-border)] bg-[var(--kichacha-gradient-subtle)] p-1">
        {(["submit", "history"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`flex-1 rounded-[calc(var(--kichacha-radius)-4px)] px-4 py-2.5 text-sm font-medium transition-all ${
              tab === t
                ? "bg-[var(--kichacha-surface)] text-[var(--foreground)] shadow-sm"
                : "text-[var(--kichacha-text)] hover:text-[var(--foreground)]"
            }`}
          >
            {t === "submit" ? "Submit Event" : "My Submissions"}
          </button>
        ))}
      </div>

      {/* Content */}
      {tab === "submit" ? (
        <EventSubmissionForm onSubmit={handleSubmitEvent} />
      ) : (
        <MySubmissionsTable events={events} loading={loading} />
      )}
    </div>
  );
}
