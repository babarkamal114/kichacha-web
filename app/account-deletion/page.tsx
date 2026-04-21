"use client";

import { useState } from "react";
import Link from "next/link";
import { loginOrganizer, deleteAccount } from "@/lib/api/client";

type Step = "info" | "login" | "confirm" | "done";

export default function AccountDeletionPage() {
  const [step, setStep] = useState<Step>("info");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [confirmText, setConfirmText] = useState("");

  async function handleLogin() {
    if (!email.trim() || !password.trim()) return;
    setError(null);
    setLoading(true);
    try {
      const response = await loginOrganizer(email.trim(), password);
      if (!response.accessToken) throw new Error("Authentication failed.");
      setToken(response.accessToken);
      setStep("confirm");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Login failed. Check your credentials.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete() {
    if (!token || confirmText !== "DELETE") return;
    setError(null);
    setLoading(true);
    try {
      await deleteAccount(token);
      setStep("done");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Deletion failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="kichacha-auth-bg relative min-h-screen overflow-hidden">
      <div className="kichacha-glow -left-40 -top-40 opacity-30" />
      <div className="kichacha-glow -bottom-40 -right-40 opacity-20" />

      <div className="relative z-10 mx-auto max-w-2xl px-4 py-12">
        {/* Branding */}
        <div className="mb-10 text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--kichacha-gradient)]">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="17" y1="11" x2="22" y2="11" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)]">Kichacha Account Deletion</h1>
          <p className="mt-2 text-sm text-[var(--kichacha-text)]">
            Request permanent deletion of your Kichacha account and data
          </p>
        </div>

        {/* Step: Info */}
        {step === "info" && (
          <div className="kichacha-animate-in space-y-6">
            <div className="kichacha-card p-6 sm:p-8">
              <h2 className="text-lg font-semibold">How to Delete Your Account</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--kichacha-text)]">
                If you wish to delete your Kichacha account, follow these steps. This action is
                <strong className="text-[var(--foreground)]"> permanent and irreversible</strong>.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--kichacha-gradient)] text-xs font-bold text-white">1</span>
                  <div>
                    <p className="text-sm font-medium">Verify your identity</p>
                    <p className="text-sm text-[var(--kichacha-text)]">Sign in with the email and password associated with your Kichacha account.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--kichacha-gradient)] text-xs font-bold text-white">2</span>
                  <div>
                    <p className="text-sm font-medium">Confirm deletion</p>
                    <p className="text-sm text-[var(--kichacha-text)]">Type &quot;DELETE&quot; to confirm you understand this action cannot be undone.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--kichacha-gradient)] text-xs font-bold text-white">3</span>
                  <div>
                    <p className="text-sm font-medium">Account and data removed</p>
                    <p className="text-sm text-[var(--kichacha-text)]">Your account will be permanently deleted along with all associated data.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="kichacha-card p-6 sm:p-8">
              <h2 className="text-lg font-semibold">What Data Is Deleted</h2>
              <p className="mt-2 text-sm text-[var(--kichacha-text)]">
                The following data associated with your account will be <strong className="text-[var(--foreground)]">permanently deleted</strong>:
              </p>
              <ul className="mt-4 space-y-2 text-sm text-[var(--kichacha-text)]">
                {[
                  "Your profile information (name, bio, dance preferences, photos, videos)",
                  "Match history, likes, swipes, and discovery data",
                  "Conversations and all messages",
                  "Push notification tokens and notification history",
                  "Event submissions and attendance records (for organizers)",
                  "AI-generated matching data and preference models",
                  "Your login credentials and authentication session",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-red-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="kichacha-card p-6 sm:p-8">
              <h2 className="text-lg font-semibold">Data Retention</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--kichacha-text)]">
                Once you confirm deletion, all personal data listed above is removed immediately from our
                active systems. Anonymized, aggregated analytics data that cannot identify you may be retained.
                Backups are purged within <strong className="text-[var(--foreground)]">30 days</strong> of
                the deletion request.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setStep("login")}
              className="kichacha-button flex h-12 w-full items-center justify-center text-sm"
            >
              Proceed to Delete My Account
            </button>
          </div>
        )}

        {/* Step: Login */}
        {step === "login" && (
          <div className="kichacha-animate-in">
            <div className="kichacha-card p-6 sm:p-8">
              <h2 className="text-lg font-semibold">Verify Your Identity</h2>
              <p className="mt-2 text-sm text-[var(--kichacha-text)]">
                Sign in with your Kichacha credentials to proceed with account deletion.
              </p>

              <div className="mt-6 space-y-4">
                <div>
                  <label htmlFor="del-email" className="mb-1.5 block text-sm font-medium">Email</label>
                  <input
                    id="del-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="kichacha-input"
                    placeholder="your@email.com"
                    autoComplete="email"
                  />
                </div>
                <div>
                  <label htmlFor="del-pass" className="mb-1.5 block text-sm font-medium">Password</label>
                  <input
                    id="del-pass"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="kichacha-input"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                  />
                </div>
              </div>

              {error ? (
                <div className="mt-4 rounded-[var(--kichacha-radius)] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              ) : null}

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => { setStep("info"); setError(null); }}
                  className="kichacha-button-outline flex-1 px-4 py-3 text-sm"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={handleLogin}
                  disabled={loading || !email.trim() || !password.trim()}
                  className="kichacha-button flex flex-1 items-center justify-center px-4 py-3 text-sm"
                >
                  {loading ? (
                    <span className="flex items-center gap-2">
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                      Verifying...
                    </span>
                  ) : (
                    "Verify & Continue"
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step: Confirm */}
        {step === "confirm" && (
          <div className="kichacha-animate-in">
            <div className="kichacha-card overflow-hidden">
              <div className="border-b border-red-200 bg-red-50 px-6 py-4">
                <div className="flex items-center gap-2">
                  <svg className="h-5 w-5 text-red-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                  <p className="text-sm font-semibold text-red-800">This action is permanent</p>
                </div>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-sm leading-relaxed text-[var(--kichacha-text)]">
                  You are about to permanently delete the account for <strong className="text-[var(--foreground)]">{email}</strong>.
                  All your data including your profile, matches, conversations, and media will be erased and cannot be recovered.
                </p>

                <div className="mt-6">
                  <label htmlFor="del-confirm" className="mb-1.5 block text-sm font-medium">
                    Type <strong className="text-red-600">DELETE</strong> to confirm
                  </label>
                  <input
                    id="del-confirm"
                    type="text"
                    value={confirmText}
                    onChange={(e) => setConfirmText(e.target.value)}
                    className="kichacha-input"
                    placeholder="DELETE"
                    autoComplete="off"
                  />
                </div>

                {error ? (
                  <div className="mt-4 rounded-[var(--kichacha-radius)] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                    {error}
                  </div>
                ) : null}

                <div className="mt-6 flex gap-3">
                  <button
                    type="button"
                    onClick={() => { setStep("login"); setError(null); setConfirmText(""); }}
                    className="kichacha-button-outline flex-1 px-4 py-3 text-sm"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleDelete}
                    disabled={loading || confirmText !== "DELETE"}
                    className="flex flex-1 items-center justify-center rounded-[var(--kichacha-radius)] bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50 disabled:hover:bg-red-600"
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Deleting...
                      </span>
                    ) : (
                      "Delete My Account"
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step: Done */}
        {step === "done" && (
          <div className="kichacha-animate-in">
            <div className="kichacha-card p-6 sm:p-8 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
                <svg className="h-7 w-7 text-green-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              </div>
              <h2 className="text-xl font-semibold">Account Deleted</h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--kichacha-text)]">
                Your Kichacha account and all associated data have been permanently deleted.
                Any remaining backup data will be purged within 30 days.
              </p>
              <p className="mt-4 text-sm text-[var(--kichacha-text)]">
                If you have questions, contact us at{" "}
                <a href="mailto:support@kichacha.com" className="font-medium text-[var(--kichacha-primary)] hover:underline">
                  support@kichacha.com
                </a>
              </p>
              <Link
                href="/"
                className="kichacha-button-outline mt-6 inline-flex h-11 items-center justify-center px-8 text-sm"
              >
                Return to Home
              </Link>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-xs text-[var(--kichacha-text-secondary)]">
          <p>&copy; {new Date().getFullYear()} Kichacha. All rights reserved.</p>
          <p className="mt-1">
            For questions about data handling, contact{" "}
            <a href="mailto:support@kichacha.com" className="text-[var(--kichacha-primary)] hover:underline">
              support@kichacha.com
            </a>
          </p>
        </footer>
      </div>
    </div>
  );
}
