"use client";

import { FormEvent, useState } from "react";
import type { OrganizerSignupPayload } from "@/lib/types/organizer";

type OrganizerSignupFormProps = {
  onSubmit: (payload: OrganizerSignupPayload) => Promise<void>;
  error: string | null;
  success: string | null;
};

export default function OrganizerSignupForm({
  onSubmit,
  error,
  success,
}: OrganizerSignupFormProps) {
  const [displayName, setDisplayName] = useState("");
  const [organizationName, setOrganizationName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLocalError(null);

    if (!displayName.trim()) {
      setLocalError("Full name is required.");
      return;
    }
    if (!email.trim() || !mobileNumber.trim() || !password.trim()) {
      setLocalError("All required fields must be filled.");
      return;
    }
    if (password !== confirmPassword) {
      setLocalError("Passwords do not match.");
      return;
    }
    if (password.length < 6) {
      setLocalError("Password must be at least 6 characters.");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        email: email.trim(),
        mobileNumber: mobileNumber.trim(),
        password,
        displayName: displayName.trim(),
        organizationName: organizationName.trim() || undefined,
      });
    } finally {
      setSubmitting(false);
    }
  }

  const displayError = localError ?? error;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="signup-name" className="mb-1.5 block text-sm font-medium text-[var(--foreground)]">
            Full Name <span className="text-red-400">*</span>
          </label>
          <input
            id="signup-name"
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            className="kichacha-input"
            placeholder="John Doe"
            autoComplete="name"
            required
          />
        </div>
        <div>
          <label htmlFor="signup-org" className="mb-1.5 block text-sm font-medium text-[var(--foreground)]">
            Organization <span className="text-[var(--kichacha-text-secondary)] font-normal">(optional)</span>
          </label>
          <input
            id="signup-org"
            type="text"
            value={organizationName}
            onChange={(e) => setOrganizationName(e.target.value)}
            className="kichacha-input"
            placeholder="Dance Events Ltd."
            autoComplete="organization"
          />
        </div>
      </div>

      <div>
        <label htmlFor="signup-email" className="mb-1.5 block text-sm font-medium text-[var(--foreground)]">
          Email Address <span className="text-red-400">*</span>
        </label>
        <input
          id="signup-email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="kichacha-input"
          placeholder="organizer@example.com"
          autoComplete="email"
          required
        />
      </div>

      <div>
        <label htmlFor="signup-phone" className="mb-1.5 block text-sm font-medium text-[var(--foreground)]">
          Mobile Number <span className="text-red-400">*</span>
        </label>
        <input
          id="signup-phone"
          type="tel"
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.target.value)}
          className="kichacha-input"
          placeholder="+2557..."
          autoComplete="tel"
          required
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="signup-pass" className="mb-1.5 block text-sm font-medium text-[var(--foreground)]">
            Password <span className="text-red-400">*</span>
          </label>
          <input
            id="signup-pass"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="kichacha-input"
            placeholder="Min. 6 characters"
            autoComplete="new-password"
            required
          />
        </div>
        <div>
          <label htmlFor="signup-confirm" className="mb-1.5 block text-sm font-medium text-[var(--foreground)]">
            Confirm Password <span className="text-red-400">*</span>
          </label>
          <input
            id="signup-confirm"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="kichacha-input"
            placeholder="Re-enter password"
            autoComplete="new-password"
            required
          />
        </div>
      </div>

      {displayError ? (
        <div className="rounded-[var(--kichacha-radius)] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {displayError}
        </div>
      ) : null}

      {success ? (
        <div className="rounded-[var(--kichacha-radius)] border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          {success}
        </div>
      ) : null}

      <button
        type="submit"
        className="kichacha-button flex h-12 w-full items-center justify-center text-sm"
        disabled={submitting}
      >
        {submitting ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Creating account...
          </span>
        ) : (
          "Create Organizer Account"
        )}
      </button>
    </form>
  );
}
