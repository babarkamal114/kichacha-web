import type { EventItem } from "@/lib/types/organizer";

type MySubmissionsTableProps = {
  events: EventItem[];
  loading?: boolean;
};

function StatusBadge({ status }: { status: EventItem["status"] }) {
  const map = {
    approved: "kichacha-badge-approved",
    rejected: "kichacha-badge-rejected",
    pending: "kichacha-badge-pending",
  } as const;
  const labels = { approved: "Approved", rejected: "Rejected", pending: "Pending" } as const;
  return (
    <span className={`kichacha-badge ${map[status] ?? map.pending}`}>
      {labels[status] ?? "Pending"}
    </span>
  );
}

export default function MySubmissionsTable({
  events,
  loading = false,
}: MySubmissionsTableProps) {
  return (
    <div className="kichacha-card overflow-hidden">
      <div className="border-b border-[var(--kichacha-border)] px-6 py-4">
        <h2 className="text-base font-semibold">Submission History</h2>
        <p className="mt-0.5 text-xs text-[var(--kichacha-text)]">
          Track the status of every event you&apos;ve submitted.
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--kichacha-border)] bg-[var(--kichacha-gradient-subtle)]">
              <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--kichacha-text)]">Event</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--kichacha-text)]">Category</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--kichacha-text)]">Date & Time</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--kichacha-text)]">Price</th>
              <th className="px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--kichacha-text)]">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--kichacha-border)]">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center">
                  <span className="inline-flex items-center gap-2 text-sm text-[var(--kichacha-text)]">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-[var(--kichacha-primary-light)] border-t-[var(--kichacha-primary)]" />
                    Loading submissions...
                  </span>
                </td>
              </tr>
            ) : events.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-6 py-10 text-center text-sm text-[var(--kichacha-text-secondary)]">
                  No submissions yet. Submit your first event above.
                </td>
              </tr>
            ) : (
              events.map((event) => (
                <tr key={event.id} className="transition-colors hover:bg-[var(--kichacha-gradient-subtle)]">
                  <td className="px-6 py-3.5">
                    <div className="flex items-center gap-3">
                      {event.imageUrl ? (
                        <img
                          src={event.imageUrl}
                          alt=""
                          className="h-10 w-14 shrink-0 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-10 w-14 shrink-0 items-center justify-center rounded-lg bg-[var(--kichacha-gradient-subtle)]">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--kichacha-text-secondary)" strokeWidth="1.5">
                            <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <polyline points="21 15 16 10 5 21" />
                          </svg>
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate font-medium">{event.title}</p>
                        <p className="truncate text-xs text-[var(--kichacha-text-secondary)]">{event.location}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3.5 capitalize text-[var(--kichacha-text)]">{event.category}</td>
                  <td className="px-6 py-3.5 text-[var(--kichacha-text)]">
                    {event.date} &middot; {event.time}
                  </td>
                  <td className="px-6 py-3.5 text-[var(--kichacha-text)]">{event.price}</td>
                  <td className="px-6 py-3.5">
                    <StatusBadge status={event.status} />
                    {event.status === "rejected" && event.rejectionReason ? (
                      <p className="mt-1 text-xs text-red-500">{event.rejectionReason}</p>
                    ) : null}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
