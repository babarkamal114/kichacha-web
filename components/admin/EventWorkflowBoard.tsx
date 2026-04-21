import type { EventItem, EventStatus } from "@/lib/types/organizer";

type WorkflowStatus = "pending" | "approved" | "rejected";

type EventWorkflowBoardProps = {
  events: EventItem[];
  onSelectEvent: (event: EventItem) => void;
  view: "board" | "table";
  statusFilter: EventStatus | "all";
  searchQuery: string;
};

const LANE_CONFIG: Record<WorkflowStatus, { label: string; dot: string; bg: string }> = {
  pending: { label: "Pending Review", dot: "bg-amber-500", bg: "border-t-amber-500" },
  approved: { label: "Approved", dot: "bg-green-500", bg: "border-t-green-500" },
  rejected: { label: "Rejected", dot: "bg-red-500", bg: "border-t-red-500" },
};

function StatusBadge({ status }: { status: EventStatus }) {
  const map = { approved: "kichacha-badge-approved", rejected: "kichacha-badge-rejected", pending: "kichacha-badge-pending" } as const;
  const labels = { approved: "Approved", rejected: "Rejected", pending: "Pending" } as const;
  return <span className={`kichacha-badge ${map[status] ?? map.pending}`}>{labels[status] ?? "Pending"}</span>;
}

function filterEvents(events: EventItem[], status: EventStatus | "all", query: string): EventItem[] {
  let filtered = events;
  if (status !== "all") filtered = filtered.filter((e) => e.status === status);
  if (query.trim()) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.organizer.toLowerCase().includes(q) ||
        e.location.toLowerCase().includes(q) ||
        e.category.toLowerCase().includes(q),
    );
  }
  return filtered;
}

export default function EventWorkflowBoard({
  events,
  onSelectEvent,
  view,
  statusFilter,
  searchQuery,
}: EventWorkflowBoardProps) {
  const filtered = filterEvents(events, statusFilter, searchQuery);

  if (view === "table") {
    return <TableView events={filtered} onSelectEvent={onSelectEvent} />;
  }

  return <BoardView events={filtered} onSelectEvent={onSelectEvent} showAllLanes={statusFilter === "all"} statusFilter={statusFilter} />;
}

/* ── Board View (Kanban) ── */

function BoardView({
  events,
  onSelectEvent,
  showAllLanes,
  statusFilter,
}: {
  events: EventItem[];
  onSelectEvent: (e: EventItem) => void;
  showAllLanes: boolean;
  statusFilter: EventStatus | "all";
}) {
  const columns: Record<WorkflowStatus, EventItem[]> = { pending: [], approved: [], rejected: [] };
  for (const event of events) {
    const s = (event.status ?? "pending") as WorkflowStatus;
    (columns[s] ?? columns.pending).push(event);
  }

  const order: WorkflowStatus[] = showAllLanes
    ? ["pending", "approved", "rejected"]
    : [statusFilter as WorkflowStatus];

  return (
    <section className={`grid gap-4 ${order.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-1"}`}>
      {order.map((status) => {
        const lane = LANE_CONFIG[status];
        const items = columns[status];
        return (
          <div key={status} className={`kichacha-card overflow-hidden border-t-2 ${lane.bg}`}>
            <div className="flex items-center gap-3 border-b border-[var(--kichacha-border)] px-5 py-3">
              <span className={`h-2 w-2 rounded-full ${lane.dot}`} />
              <h3 className="text-sm font-semibold">{lane.label}</h3>
              <span className="ml-auto rounded-full bg-[var(--kichacha-primary-light)] px-2 py-0.5 text-xs font-bold text-[var(--kichacha-primary)]">
                {items.length}
              </span>
            </div>

            <div className="max-h-[calc(100vh-320px)] space-y-2.5 overflow-y-auto p-3">
              {items.length === 0 ? (
                <p className="py-8 text-center text-sm text-[var(--kichacha-text-secondary)]">No events</p>
              ) : (
                items.map((event) => (
                  <EventCard key={event.id} event={event} onClick={() => onSelectEvent(event)} />
                ))
              )}
            </div>
          </div>
        );
      })}
    </section>
  );
}

/* ── Event Card ── */

function EventCard({ event, onClick }: { event: EventItem; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group w-full overflow-hidden rounded-[var(--kichacha-radius)] border border-[var(--kichacha-border)] bg-[var(--kichacha-surface-raised)] text-left transition-all hover:border-[rgba(147,51,234,0.2)] hover:shadow-md"
    >
      {event.imageUrl ? (
        <img src={event.imageUrl} alt="" className="h-28 w-full object-cover" />
      ) : null}
      <div className="p-3.5">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-semibold leading-tight group-hover:text-[var(--kichacha-primary)]">{event.title}</p>
          {event.featured ? (
            <span className="shrink-0 rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-700">
              FEATURED
            </span>
          ) : null}
        </div>
        <div className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--kichacha-text)]">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /></svg>
          {event.date} &middot; {event.time}
        </div>
        <div className="mt-1 flex items-center gap-1.5 text-xs text-[var(--kichacha-text)]">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>
          <span className="truncate">{event.location}</span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="rounded bg-[var(--kichacha-gradient-subtle)] px-1.5 py-0.5 text-[10px] font-semibold capitalize text-[var(--kichacha-text)]">
              {event.category}
            </span>
            <span className="text-xs font-medium text-[var(--kichacha-primary)]">{event.price}</span>
          </div>
          <span className="text-[10px] text-[var(--kichacha-text-secondary)]">{event.organizer}</span>
        </div>
      </div>
    </button>
  );
}

/* ── Table View ── */

function TableView({ events, onSelectEvent }: { events: EventItem[]; onSelectEvent: (e: EventItem) => void }) {
  return (
    <div className="kichacha-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--kichacha-border)] bg-[var(--kichacha-gradient-subtle)]">
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--kichacha-text)]">Event</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--kichacha-text)]">Organizer</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--kichacha-text)]">Date</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--kichacha-text)]">Category</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--kichacha-text)]">Price</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--kichacha-text)]">Featured</th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[var(--kichacha-text)]">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--kichacha-border)]">
            {events.length === 0 ? (
              <tr>
                <td colSpan={7} className="px-4 py-10 text-center text-sm text-[var(--kichacha-text-secondary)]">
                  No events match your filters.
                </td>
              </tr>
            ) : (
              events.map((event) => (
                <tr
                  key={event.id}
                  onClick={() => onSelectEvent(event)}
                  className="cursor-pointer transition-colors hover:bg-[var(--kichacha-gradient-subtle)]"
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {event.imageUrl ? (
                        <img src={event.imageUrl} alt="" className="h-9 w-12 shrink-0 rounded-md object-cover" />
                      ) : (
                        <div className="flex h-9 w-12 shrink-0 items-center justify-center rounded-md bg-[var(--kichacha-gradient-subtle)]">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--kichacha-text-secondary)" strokeWidth="1.5">
                            <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
                          </svg>
                        </div>
                      )}
                      <span className="font-medium">{event.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[var(--kichacha-text)]">{event.organizer}</td>
                  <td className="px-4 py-3 text-[var(--kichacha-text)]">{event.date} &middot; {event.time}</td>
                  <td className="px-4 py-3 capitalize text-[var(--kichacha-text)]">{event.category}</td>
                  <td className="px-4 py-3 font-medium">{event.price}</td>
                  <td className="px-4 py-3">
                    {event.featured ? (
                      <span className="rounded bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-700">YES</span>
                    ) : (
                      <span className="text-xs text-[var(--kichacha-text-secondary)]">No</span>
                    )}
                  </td>
                  <td className="px-4 py-3"><StatusBadge status={event.status} /></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
