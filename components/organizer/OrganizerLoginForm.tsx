"use client";

import { FormEvent, useState, useEffect, useCallback, useRef } from "react";

const MAX_ATTEMPTS = 5;
const LOCKOUT_SECONDS = 30;

type OrganizerLoginFormProps = {
  onSubmit: (username: string, password: string) => Promise<void>;
  error: string | null;
};

export default function OrganizerLoginForm({
  onSubmit,
  error,
}: OrganizerLoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [lockoutRemaining, setLockoutRemaining] = useState(0);

  const isLockedOut = lockoutRemaining > 0;

  useEffect(() => {
    if (lockoutRemaining <= 0) return;
    const timer = setInterval(() => {
      setLockoutRemaining((prev) => {
        if (prev <= 1) {
          setFailedAttempts(0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [lockoutRemaining]);

  const handleFailure = useCallback(() => {
    setFailedAttempts((prev) => {
      const next = prev + 1;
      if (next >= MAX_ATTEMPTS) {
        setLockoutRemaining(LOCKOUT_SECONDS);
      }
      return next;
    });
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isLockedOut || !username.trim() || !password.trim()) return;
    setSubmitting(true);
    try {
      await onSubmit(username.trim(), password);
    } finally {
      setSubmitting(false);
    }
  }

  const prevErrorRef = useRef(error);
  useEffect(() => {
    if (error && error !== prevErrorRef.current) handleFailure();
    prevErrorRef.current = error;
  }, [error, handleFailure]);

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="org-email" className="mb-1.5 block text-sm font-medium text-[var(--foreground)]">
          Email or Username
        </label>
        <input
          id="org-email"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="kichacha-input"
          placeholder="you@example.com"
          autoComplete="username"
          disabled={isLockedOut}
        />
      </div>

      <div>
        <label htmlFor="org-pass" className="mb-1.5 block text-sm font-medium text-[var(--foreground)]">
          Password
        </label>
        <input
          id="org-pass"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="kichacha-input"
          placeholder="Enter your password"
          autoComplete="current-password"
          disabled={isLockedOut}
        />
      </div>

      {isLockedOut ? (
        <div className="rounded-[var(--kichacha-radius)] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          Too many failed attempts. Try again in {lockoutRemaining}s.
        </div>
      ) : error ? (
        <div className="rounded-[var(--kichacha-radius)] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}

      <button
        type="submit"
        className="kichacha-button flex h-12 w-full items-center justify-center text-sm"
        disabled={submitting || isLockedOut}
      >
        {submitting ? (
          <span className="flex items-center gap-2">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
            Signing in...
          </span>
        ) : isLockedOut ? (
          `Locked (${lockoutRemaining}s)`
        ) : (
          "Sign In"
        )}
      </button>
    </form>
  );
}
