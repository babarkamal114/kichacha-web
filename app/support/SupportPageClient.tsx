"use client";

import { useState } from "react";
import Link from "next/link";
import { createSupportTicket, getSupportTicketStatus } from "@/lib/api/client";
import {
  SUPPORT_STATUS_LABELS,
  SUPPORT_TOPICS,
  type SupportTopicId,
} from "@/lib/types/support";

type Tab = "new" | "status";

const STATUS_COLORS: Record<string, string> = {
  open: "bg-blue-100 text-blue-800",
  in_progress: "bg-amber-100 text-amber-800",
  resolved: "bg-green-100 text-green-800",
  closed: "bg-gray-100 text-gray-700",
};

export default function SupportPageClient() {
  const [tab, setTab] = useState<Tab>("new");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<SupportTopicId>("profile");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submittedTicket, setSubmittedTicket] = useState<string | null>(null);

  const [lookupTicket, setLookupTicket] = useState("");
  const [lookupEmail, setLookupEmail] = useState("");
  const [ticketStatus, setTicketStatus] = useState<{
    ticketNumber: string;
    status: string;
    subject: string;
    createdAt: string;
    updatedAt: string;
  } | null>(null);

  async function handleSubmitTicket(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const result = await createSupportTicket({
        name: name.trim(),
        email: email.trim(),
        topic,
        subject: subject.trim(),
        message: message.trim(),
      });
      setSubmittedTicket(result.ticketNumber);
      setSubject("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit your request.");
    } finally {
      setLoading(false);
    }
  }

  async function handleLookupStatus(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setTicketStatus(null);
    setLoading(true);
    try {
      const result = await getSupportTicketStatus(lookupTicket, lookupEmail);
      setTicketStatus(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Ticket not found.");
    } finally {
      setLoading(false);
    }
  }

  function resetNewTicket() {
    setSubmittedTicket(null);
    setError(null);
  }

  return (
    <div className="kichacha-auth-bg relative min-h-screen overflow-hidden">
      <div className="kichacha-glow -left-40 -top-40 opacity-30" />
      <div className="kichacha-glow -bottom-40 -right-40 opacity-20" />

      <div className="relative z-10 mx-auto max-w-2xl px-4 py-12">
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--kichacha-gradient)]">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="white"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">
            Kichacha Support
          </h1>
          <p className="mt-2 text-sm text-[var(--kichacha-text)]">
            Open a support ticket or check the status of an existing request
          </p>
        </div>

        <div className="mb-6 flex rounded-[var(--kichacha-radius)] border border-[var(--kichacha-border)] bg-[var(--background)] p-1">
          <button
            type="button"
            onClick={() => {
              setTab("new");
              setError(null);
              setTicketStatus(null);
            }}
            className={`flex-1 rounded-[var(--kichacha-radius)] px-4 py-2.5 text-sm font-medium transition ${
              tab === "new"
                ? "bg-[var(--kichacha-gradient)] text-white"
                : "text-[var(--kichacha-text)] hover:text-[var(--foreground)]"
            }`}
          >
            New ticket
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("status");
              setError(null);
              setSubmittedTicket(null);
            }}
            className={`flex-1 rounded-[var(--kichacha-radius)] px-4 py-2.5 text-sm font-medium transition ${
              tab === "status"
                ? "bg-[var(--kichacha-gradient)] text-white"
                : "text-[var(--kichacha-text)] hover:text-[var(--foreground)]"
            }`}
          >
            Check status
          </button>
        </div>

        {tab === "new" && submittedTicket ? (
          <div className="kichacha-animate-in kichacha-card p-6 sm:p-8 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
              <svg
                className="h-7 w-7 text-green-600"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold">Ticket submitted</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--kichacha-text)]">
              We received your request and will reply to{" "}
              <strong className="text-[var(--foreground)]">{email}</strong> as soon as we can.
            </p>
            <div className="mt-6 rounded-[var(--kichacha-radius)] border border-[var(--kichacha-border)] bg-[var(--background)] px-4 py-3">
              <p className="text-xs uppercase tracking-wide text-[var(--kichacha-text-secondary)]">
                Your ticket number
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-[var(--foreground)]">
                {submittedTicket}
              </p>
            </div>
            <p className="mt-4 text-sm text-[var(--kichacha-text)]">
              Save this number to check your ticket status later.
            </p>
            <button
              type="button"
              onClick={resetNewTicket}
              className="kichacha-button-outline mt-6 inline-flex h-11 items-center justify-center px-8 text-sm"
            >
              Submit another request
            </button>
          </div>
        ) : null}

        {tab === "new" && !submittedTicket ? (
          <form onSubmit={handleSubmitTicket} className="kichacha-animate-in space-y-6">
            <div className="kichacha-card p-6 sm:p-8">
              <h2 className="text-lg font-semibold">How can we help?</h2>
              <p className="mt-2 text-sm text-[var(--kichacha-text)]">
                Tell us about your issue and we&apos;ll get back to you by email. For urgent safety
                concerns, contact local emergency services first.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="support-name" className="mb-1.5 block text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="support-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="kichacha-input"
                    placeholder="Your name"
                    required
                    maxLength={120}
                  />
                </div>

                <div>
                  <label htmlFor="support-email" className="mb-1.5 block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="support-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="kichacha-input"
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                  />
                </div>

                <div>
                  <label htmlFor="support-topic" className="mb-1.5 block text-sm font-medium">
                    Topic
                  </label>
                  <select
                    id="support-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as SupportTopicId)}
                    className="kichacha-input"
                  >
                    {SUPPORT_TOPICS.map((item) => (
                      <option key={item.id} value={item.id}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="support-subject" className="mb-1.5 block text-sm font-medium">
                    Subject
                  </label>
                  <input
                    id="support-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="kichacha-input"
                    placeholder="Brief summary of your issue"
                    required
                    maxLength={200}
                  />
                </div>

                <div>
                  <label htmlFor="support-message" className="mb-1.5 block text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="support-message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="kichacha-input min-h-[140px] resize-y"
                    placeholder="Please include as much detail as you can..."
                    required
                    minLength={10}
                    maxLength={5000}
                  />
                </div>
              </div>

              {error ? (
                <div className="mt-4 rounded-[var(--kichacha-radius)] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={loading}
                className="kichacha-button mt-6 flex h-12 w-full items-center justify-center text-sm"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Submitting...
                  </span>
                ) : (
                  "Submit ticket"
                )}
              </button>
            </div>
          </form>
        ) : null}

        {tab === "status" ? (
          <form onSubmit={handleLookupStatus} className="kichacha-animate-in space-y-6">
            <div className="kichacha-card p-6 sm:p-8">
              <h2 className="text-lg font-semibold">Check ticket status</h2>
              <p className="mt-2 text-sm text-[var(--kichacha-text)]">
                Enter your ticket number and the email address you used when submitting.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="lookup-ticket" className="mb-1.5 block text-sm font-medium">
                    Ticket number
                  </label>
                  <input
                    id="lookup-ticket"
                    type="text"
                    value={lookupTicket}
                    onChange={(e) => setLookupTicket(e.target.value.toUpperCase())}
                    className="kichacha-input font-mono"
                    placeholder="KC-20260805-A1B2"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="lookup-email" className="mb-1.5 block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="lookup-email"
                    type="email"
                    value={lookupEmail}
                    onChange={(e) => setLookupEmail(e.target.value)}
                    className="kichacha-input"
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                  />
                </div>
              </div>

              {error ? (
                <div className="mt-4 rounded-[var(--kichacha-radius)] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              ) : null}

              <button
                type="submit"
                disabled={loading}
                className="kichacha-button mt-6 flex h-12 w-full items-center justify-center text-sm"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                    Looking up...
                  </span>
                ) : (
                  "Check status"
                )}
              </button>
            </div>

            {ticketStatus ? (
              <div className="kichacha-card p-6 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-xs uppercase tracking-wide text-[var(--kichacha-text-secondary)]">
                      Ticket
                    </p>
                    <p className="font-mono text-lg font-semibold">{ticketStatus.ticketNumber}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      STATUS_COLORS[ticketStatus.status] ?? STATUS_COLORS.open
                    }`}
                  >
                    {SUPPORT_STATUS_LABELS[ticketStatus.status] ?? ticketStatus.status}
                  </span>
                </div>
                <div className="mt-6 space-y-3 text-sm">
                  <div>
                    <p className="text-[var(--kichacha-text-secondary)]">Subject</p>
                    <p className="font-medium text-[var(--foreground)]">{ticketStatus.subject}</p>
                  </div>
                  <div>
                    <p className="text-[var(--kichacha-text-secondary)]">Submitted</p>
                    <p className="text-[var(--kichacha-text)]">
                      {new Date(ticketStatus.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-[var(--kichacha-text-secondary)]">Last updated</p>
                    <p className="text-[var(--kichacha-text)]">
                      {new Date(ticketStatus.updatedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
          </form>
        ) : null}

        <div className="kichacha-card mt-6 p-6 text-sm text-[var(--kichacha-text)]">
          <p className="font-medium text-[var(--foreground)]">Need a faster response?</p>
          <p className="mt-2 leading-relaxed">
            You can also email us directly at{" "}
            <a
              href="mailto:support@kichacha.com"
              className="font-medium text-[var(--kichacha-primary)] hover:underline"
            >
              support@kichacha.com
            </a>
            . Include your ticket number if you have one.
          </p>
        </div>

        <footer className="mt-12 text-center text-xs text-[var(--kichacha-text-secondary)]">
          <Link href="/" className="text-[var(--kichacha-primary)] hover:underline">
            &larr; Back to Home
          </Link>
          <p className="mt-4">&copy; {new Date().getFullYear()} Kichacha. All rights reserved.</p>
        </footer>
      </div>
    </div>
  );
}
