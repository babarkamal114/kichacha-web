"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import EventWorkflowBoard from "@/components/admin/EventWorkflowBoard";
import EventDetailPanel from "@/components/admin/EventDetailPanel";
import { adminUpdateEvent, fetchMe, listEvents, reviewEventStatus } from "@/lib/api/client";
import { clearAdminSession, getAdminToken } from "@/lib/auth/admin-session";
import type { AuthMeResponse, EventItem, EventStatus } from "@/lib/types/organizer";

type ViewMode = "board" | "table";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [me, setMe] = useState<AuthMeResponse | null>(null);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [processing, setProcessing] = useState(false);

  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);
  const [view, setView] = useState<ViewMode>("board");
  const [statusFilter, setStatusFilter] = useState<EventStatus | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const adminName = useMemo(() => {
    const meta = me?.user_metadata;
    const metaName = meta?.display_name ?? meta?.full_name;
    if (metaName) return metaName;
    const full = [me?.firstName, me?.lastName].filter(Boolean).join(" ").trim();
    return full || me?.username || me?.email || "Admin";
  }, [me]);

  const stats = useMemo(() => {
    const pending = events.filter((e) => e.status === "pending").length;
    const approved = events.filter((e) => e.status === "approved").length;
    const rejected = events.filter((e) => e.status === "rejected").length;
    const featured = events.filter((e) => e.featured).length;
    return { total: events.length, pending, approved, rejected, featured };
  }, [events]);

  const loadData = useCallback(async () => {
    const token = getAdminToken();
    if (!token) { router.replace("/admin/login"); return; }
    setLoading(true);
    setError(null);
    try {
      const [profile, allEvents] = await Promise.all([fetchMe(token), listEvents(token)]);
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

  function handleLogout() {
    clearAdminSession();
    router.replace("/admin/login");
  }

  async function handleReview(eventId: number, status: "approved" | "rejected", reason?: string) {
    const token = getAdminToken();
    if (!token) return;
    setProcessing(true);
    setError(null);
    try {
      await reviewEventStatus(eventId, status, token, reason);
      await loadData();
      const updated = events.find((e) => e.id === eventId);
      if (selectedEvent?.id === eventId) {
        setSelectedEvent(updated ? { ...updated, status, rejectionReason: reason ?? null } : null);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update event status.");
    } finally {
      setProcessing(false);
    }
  }

  async function handleToggleFeatured(eventId: number, featured: boolean) {
    const token = getAdminToken();
    if (!token) return;
    setProcessing(true);
    setError(null);
    try {
      const updated = await adminUpdateEvent(eventId, { featured }, token);
      setEvents((prev) => prev.map((e) => (e.id === eventId ? updated : e)));
      if (selectedEvent?.id === eventId) setSelectedEvent(updated);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update featured status.");
    } finally {
      setProcessing(false);
    }
  }

  function handleSelectEvent(event: EventItem) {
    setSelectedEvent(event);
  }

  const statCards: { label: string; value: number; color: string; filter?: EventStatus | "all" }[] = [
    { label: "Total Events", value: stats.total, color: "text-[var(--foreground)]", filter: "all" },
    { label: "Pending Review", value: stats.pending, color: "text-amber-600", filter: "pending" },
    { label: "Approved", value: stats.approved, color: "text-green-600", filter: "approved" },
    { label: "Rejected", value: stats.rejected, color: "text-red-500", filter: "rejected" },
    { label: "Featured", value: stats.featured, color: "text-[var(--kichacha-primary)]" },
  ];

  return (
    <div className="kichacha-animate-in space-y-6">
      {/* Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--kichacha-primary)]">
            Admin Portal
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">Event Management</h1>
          <p className="mt-1 text-sm text-[var(--kichacha-text)]">
            Signed in as <span className="font-medium text-[var(--foreground)]">{adminName}</span>
          </p>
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

      {/* Stats — clickable to filter */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {statCards.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={s.filter !== undefined ? () => setStatusFilter(s.filter!) : undefined}
            className={`kichacha-stat text-left transition-all ${
              s.filter !== undefined ? "cursor-pointer hover:border-[var(--kichacha-primary)]" : ""
            } ${s.filter === statusFilter ? "border-[var(--kichacha-primary)] ring-1 ring-[var(--kichacha-primary-light)]" : ""}`}
          >
            <p className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--kichacha-text)]">{s.label}</p>
            <p className={`mt-1.5 text-2xl font-bold ${s.color}`}>{s.value}</p>
          </button>
        ))}
      </section>

      {error ? (
        <div className="rounded-[var(--kichacha-radius)] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      {/* Toolbar: Search + View Toggle + Filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative flex-1 sm:max-w-sm">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--kichacha-text-secondary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="kichacha-input pl-10"
            placeholder="Search events, organizers, locations..."
          />
        </div>

        <div className="flex items-center gap-2">
          {/* Status filter pills */}
          <div className="flex gap-1 rounded-[var(--kichacha-radius)] border border-[var(--kichacha-border)] bg-[var(--kichacha-gradient-subtle)] p-0.5">
            {(["all", "pending", "approved", "rejected"] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setStatusFilter(f)}
                className={`rounded-[calc(var(--kichacha-radius)-4px)] px-3 py-1.5 text-xs font-medium capitalize transition-all ${
                  statusFilter === f
                    ? "bg-[var(--kichacha-surface)] text-[var(--foreground)] shadow-sm"
                    : "text-[var(--kichacha-text)] hover:text-[var(--foreground)]"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* View toggle */}
          <div className="flex rounded-[var(--kichacha-radius)] border border-[var(--kichacha-border)] p-0.5">
            <button
              type="button"
              onClick={() => setView("board")}
              className={`rounded-[calc(var(--kichacha-radius)-4px)] p-2 transition-all ${
                view === "board" ? "bg-[var(--kichacha-surface)] shadow-sm" : "text-[var(--kichacha-text)] hover:text-[var(--foreground)]"
              }`}
              title="Board view"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><rect x="14" y="14" width="7" height="7" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setView("table")}
              className={`rounded-[calc(var(--kichacha-radius)-4px)] p-2 transition-all ${
                view === "table" ? "bg-[var(--kichacha-surface)] shadow-sm" : "text-[var(--kichacha-text)] hover:text-[var(--foreground)]"
              }`}
              title="Table view"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="8" y1="6" x2="21" y2="6" /><line x1="8" y1="12" x2="21" y2="12" /><line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" /><line x1="3" y1="12" x2="3.01" y2="12" /><line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Board / Table */}
      {loading ? (
        <div className="flex items-center justify-center py-16">
          <span className="h-6 w-6 animate-spin rounded-full border-2 border-[var(--kichacha-primary-light)] border-t-[var(--kichacha-primary)]" />
          <span className="ml-3 text-sm text-[var(--kichacha-text)]">Loading events...</span>
        </div>
      ) : (
        <EventWorkflowBoard
          events={events}
          onSelectEvent={handleSelectEvent}
          view={view}
          statusFilter={statusFilter}
          searchQuery={searchQuery}
        />
      )}

      {/* Detail Panel */}
      <EventDetailPanel
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onReview={async (id, status, reason) => {
          await handleReview(id, status, reason);
          await loadData();
          setSelectedEvent(null);
        }}
        onToggleFeatured={handleToggleFeatured}
        processing={processing}
      />
    </div>
  );
}
