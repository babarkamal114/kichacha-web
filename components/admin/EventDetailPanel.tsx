"use client";

import { useCallback, useEffect, useState } from "react";
import type { EventItem, EventStatus } from "@/lib/types/organizer";

type EventDetailPanelProps = {
  event: EventItem | null;
  onClose: () => void;
  onReview: (eventId: number, status: "approved" | "rejected", reason?: string) => Promise<void>;
  onToggleFeatured: (eventId: number, featured: boolean) => Promise<void>;
  processing: boolean;
};

const STATUS_STYLE: Record<EventStatus, { label: string; cls: string }> = {
  pending: { label: "Pending Review", cls: "kichacha-badge-pending" },
  approved: { label: "Approved", cls: "kichacha-badge-approved" },
  rejected: { label: "Rejected", cls: "kichacha-badge-rejected" },
};

export default function EventDetailPanel({
  event,
  onClose,
  onReview,
  onToggleFeatured,
  processing,
}: EventDetailPanelProps) {
  const [rejectionReason, setRejectionReason] = useState("");
  const [showRejectForm, setShowRejectForm] = useState(false);

  useEffect(() => {
    setRejectionReason("");
    setShowRejectForm(false);
  }, [event?.id]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); },
    [onClose],
  );

  useEffect(() => {
    if (!event) return;
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [event, handleKeyDown]);

  if (!event) return null;

  const sc = STATUS_STYLE[event.status] ?? STATUS_STYLE.pending;

  return (
    <div className="fixed inset-0 z-50" style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[var(--kichacha-radius-lg)] bg-[var(--background)] shadow-2xl"
        style={{ margin: "auto", animation: "kichacha-modal-in 0.25s ease-out both" }}
      >

        {/* ── Header ── */}
        <div className="flex shrink-0 items-center justify-between border-b border-[var(--kichacha-border)] px-6 py-4">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold">Event Details</h2>
            <span className={`kichacha-badge ${sc.cls}`}>{sc.label}</span>
            {event.featured ? (
              <span className="rounded bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase text-amber-800">Featured</span>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 items-center justify-center rounded-[var(--kichacha-radius)] border border-[var(--kichacha-border)] transition hover:bg-[var(--kichacha-gradient-subtle)]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* ── Scrollable body ── */}
        <div className="flex-1 overflow-y-auto">

          {/* Cover image */}
          {event.imageUrl ? (
            <div className="relative">
              <img src={event.imageUrl} alt={event.title} className="h-52 w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-6 right-6">
                <h3 className="text-2xl font-bold text-white drop-shadow-lg">{event.title}</h3>
                <p className="mt-1 text-sm text-white/80">by {event.organizer}</p>
              </div>
            </div>
          ) : (
            <div className="border-b border-[var(--kichacha-border)] px-6 py-5">
              <h3 className="text-2xl font-bold">{event.title}</h3>
              <p className="mt-1 text-sm text-[var(--kichacha-text)]">by {event.organizer}</p>
            </div>
          )}

          {/* Content sections */}
          <div className="divide-y divide-[var(--kichacha-border)]">

            {/* Key Details */}
            <div className="px-6 py-5">
              <SectionTitle>Event Information</SectionTitle>
              <div className="mt-3 grid gap-4 sm:grid-cols-3">
                <DetailItem label="Date" value={event.date} />
                <DetailItem label="Time" value={event.time} />
                <DetailItem label="Price" value={event.price} />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <DetailItem label="Location" value={event.location} />
                <DetailItem label="Category" value={event.category} capitalize />
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <DetailItem label="Label" value={event.label} />
                <DetailItem label="Tag" value={event.tag || "—"} />
              </div>
            </div>

            {/* Description */}
            <div className="px-6 py-5">
              <SectionTitle>Description</SectionTitle>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[var(--foreground)]">
                {event.description}
              </p>
            </div>

            {/* Featured Control */}
            <div className="px-6 py-5">
              <SectionTitle>Spotlight Control</SectionTitle>
              <div className="mt-3 flex items-center justify-between rounded-[var(--kichacha-radius)] border border-[var(--kichacha-border)] bg-[var(--kichacha-gradient-subtle)] px-5 py-4">
                <div>
                  <p className="text-sm font-semibold">
                    {event.featured ? "Remove from spotlight" : "Add to spotlight"}
                  </p>
                  <p className="mt-0.5 text-xs text-[var(--kichacha-text-secondary)]">
                    Featured events appear in the app&apos;s highlight carousel.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={processing}
                  onClick={() => void onToggleFeatured(event.id, !event.featured)}
                  className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors disabled:opacity-50 ${
                    event.featured ? "bg-[var(--kichacha-primary)]" : "bg-gray-300"
                  }`}
                >
                  <span className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                    event.featured ? "translate-x-[1.375rem]" : "translate-x-0.5"
                  }`} />
                </button>
              </div>
            </div>

            {/* Rejection Reason */}
            {event.status === "rejected" && event.rejectionReason ? (
              <div className="px-6 py-5">
                <SectionTitle>Rejection Reason</SectionTitle>
                <div className="mt-3 rounded-[var(--kichacha-radius)] border border-red-200 bg-red-50 px-4 py-3">
                  <p className="text-sm text-red-700">{event.rejectionReason}</p>
                </div>
              </div>
            ) : null}

            {/* Audit Info */}
            <div className="px-6 py-5">
              <SectionTitle>Metadata</SectionTitle>
              <div className="mt-3 space-y-1.5 text-xs text-[var(--kichacha-text-secondary)]">
                <p>Event ID: <span className="font-mono font-medium text-[var(--foreground)]">{event.id}</span></p>
                {event.organizerUserId ? (
                  <p>Organizer ID: <span className="font-mono font-medium text-[var(--foreground)]">{event.organizerUserId}</span></p>
                ) : null}
                {event.reviewedAt ? (
                  <p>Reviewed: <span className="font-medium text-[var(--foreground)]">{new Date(event.reviewedAt).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</span></p>
                ) : null}
              </div>
            </div>
          </div>
        </div>

        {/* ── Footer Actions ── */}
        <div className="shrink-0 border-t border-[var(--kichacha-border)] bg-[var(--kichacha-surface)] px-6 py-4">
          {event.status === "pending" ? (
            showRejectForm ? (
              <div className="space-y-3">
                <textarea
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  className="kichacha-input min-h-[80px] resize-none text-sm"
                  placeholder="Provide a reason for rejection..."
                  autoFocus
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    disabled={processing || !rejectionReason.trim()}
                    onClick={() => void onReview(event.id, "rejected", rejectionReason.trim()).then(() => { setShowRejectForm(false); setRejectionReason(""); })}
                    className="flex flex-1 items-center justify-center gap-2 rounded-[var(--kichacha-radius)] bg-red-600 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                  >
                    {processing ? <Spinner /> : null}
                    Confirm Rejection
                  </button>
                  <button
                    type="button"
                    onClick={() => { setShowRejectForm(false); setRejectionReason(""); }}
                    className="kichacha-button-outline px-5 py-2.5 text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex gap-3">
                <button
                  type="button"
                  disabled={processing}
                  onClick={() => void onReview(event.id, "approved")}
                  className="flex flex-1 items-center justify-center gap-2 rounded-[var(--kichacha-radius)] bg-green-600 py-2.5 text-sm font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                >
                  {processing ? <Spinner /> : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12" /></svg>
                  )}
                  Approve Event
                </button>
                <button
                  type="button"
                  disabled={processing}
                  onClick={() => setShowRejectForm(true)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-[var(--kichacha-radius)] border border-red-200 bg-red-50 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                  Reject
                </button>
              </div>
            )
          ) : (
            <div className="flex justify-end">
              <button type="button" onClick={onClose} className="kichacha-button-outline px-8 py-2.5 text-sm">
                Close
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Spinner() {
  return <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />;
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return <p className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--kichacha-text)]">{children}</p>;
}

function DetailItem({ label, value, capitalize }: { label: string; value: string; capitalize?: boolean }) {
  return (
    <div>
      <p className="text-[11px] font-medium uppercase tracking-wider text-[var(--kichacha-text-secondary)]">{label}</p>
      <p className={`mt-0.5 text-sm font-medium text-[var(--foreground)] ${capitalize ? "capitalize" : ""}`}>{value}</p>
    </div>
  );
}
