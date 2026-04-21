"use client";

import { FormEvent, useCallback, useRef, useState } from "react";
import Image from "next/image";
import type { CreateEventPayload, EventCategory } from "@/lib/types/organizer";
import { uploadEventImage } from "@/lib/api/client";
import { getOrganizerToken } from "@/lib/auth/organizer-session";

const CATEGORIES: { value: EventCategory; label: string; desc: string }[] = [
  { value: "social", label: "Social", desc: "Social dance gatherings" },
  { value: "workshop", label: "Workshop", desc: "Skill-building sessions" },
  { value: "performance", label: "Performance", desc: "Stage shows & demos" },
  { value: "milonga", label: "Milonga", desc: "Tango milonga events" },
];

type EventSubmissionFormProps = {
  onSubmit: (payload: CreateEventPayload) => Promise<void>;
};

export default function EventSubmissionForm({ onSubmit }: EventSubmissionFormProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<CreateEventPayload>({
    title: "",
    date: "",
    time: "",
    location: "",
    description: "",
    price: "",
    category: "social",
    label: "New",
    tag: "",
    featured: false,
  });

  function update<K extends keyof CreateEventPayload>(key: K, value: CreateEventPayload[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  const handleImageSelect = useCallback((file: File | null) => {
    if (!file) return;
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    if (!allowed.includes(file.type)) {
      setError("Only JPEG, PNG, WebP, or GIF images are allowed.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be under 5 MB.");
      return;
    }
    setImageFile(file);
    setImagePreview(URL.createObjectURL(file));
    setError(null);
  }, []);

  function removeImage() {
    if (imagePreview) URL.revokeObjectURL(imagePreview);
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);

    if (!form.title || !form.date || !form.time || !form.location || !form.description || !form.price) {
      setError("Please fill in all required fields.");
      return;
    }

    setSubmitting(true);
    try {
      let imageUrl: string | undefined;

      if (imageFile) {
        const token = getOrganizerToken();
        if (!token) {
          setError("Session expired. Please log in again.");
          setSubmitting(false);
          return;
        }
        setUploading(true);
        try {
          const result = await uploadEventImage(imageFile, token);
          imageUrl = result.url;
        } catch (e) {
          setError(e instanceof Error ? e.message : "Image upload failed.");
          setSubmitting(false);
          setUploading(false);
          return;
        }
        setUploading(false);
      }

      await onSubmit({
        ...form,
        tag: form.tag?.trim() || undefined,
        imageUrl,
      });

      setMessage("Event submitted for review! You'll be notified once an admin reviews it.");
      setForm({
        title: "", date: "", time: "", location: "", description: "",
        price: "", category: "social", label: "New", tag: "", featured: false,
      });
      removeImage();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to submit event.");
    } finally {
      setSubmitting(false);
    }
  }

  const isProcessing = submitting || uploading;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* ── Section: Event Image ── */}
      <div className="kichacha-card overflow-hidden">
        <div className="border-b border-[var(--kichacha-border)] px-6 py-4">
          <h2 className="text-base font-semibold">Event Image</h2>
          <p className="mt-0.5 text-xs text-[var(--kichacha-text)]">
            Upload a cover image for your event. JPEG, PNG, WebP or GIF — max 5 MB.
          </p>
        </div>

        <div className="p-6">
          {imagePreview ? (
            <div className="relative overflow-hidden rounded-[var(--kichacha-radius)] border border-[var(--kichacha-border)]">
              <Image
                src={imagePreview}
                alt="Event preview"
                width={800}
                height={400}
                className="h-56 w-full object-cover"
                unoptimized
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              <div className="absolute bottom-3 left-3 flex items-center gap-2">
                <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-[var(--foreground)] backdrop-blur-sm">
                  {imageFile?.name}
                </span>
              </div>
              <button
                type="button"
                onClick={removeImage}
                className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors hover:bg-red-500"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
          ) : (
            <div
              role="button"
              tabIndex={0}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handleImageSelect(e.dataTransfer.files[0] ?? null); }}
              onClick={() => fileInputRef.current?.click()}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") fileInputRef.current?.click(); }}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-[var(--kichacha-radius)] border-2 border-dashed px-6 py-12 transition-colors ${
                dragOver
                  ? "border-[var(--kichacha-primary)] bg-[var(--kichacha-primary-light)]"
                  : "border-[var(--kichacha-border)] hover:border-[var(--kichacha-primary)] hover:bg-[var(--kichacha-gradient-subtle)]"
              }`}
            >
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--kichacha-gradient-subtle)]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--kichacha-primary)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <polyline points="21 15 16 10 5 21" />
                </svg>
              </div>
              <p className="text-sm font-medium text-[var(--foreground)]">
                Drop your event image here, or <span className="text-[var(--kichacha-primary)]">browse</span>
              </p>
              <p className="mt-1 text-xs text-[var(--kichacha-text-secondary)]">
                Recommended: 1200 x 600 px
              </p>
            </div>
          )}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={(e) => handleImageSelect(e.target.files?.[0] ?? null)}
            className="hidden"
          />
        </div>
      </div>

      {/* ── Section: Event Details ── */}
      <div className="kichacha-card overflow-hidden">
        <div className="border-b border-[var(--kichacha-border)] px-6 py-4">
          <h2 className="text-base font-semibold">Event Details</h2>
          <p className="mt-0.5 text-xs text-[var(--kichacha-text)]">
            Provide all the information attendees need to know about your event.
          </p>
        </div>

        <div className="space-y-5 p-6">
          {/* Title */}
          <div>
            <label htmlFor="ev-title" className="mb-1.5 block text-sm font-medium">
              Event Title <span className="text-red-400">*</span>
            </label>
            <input
              id="ev-title"
              type="text"
              value={form.title}
              onChange={(e) => update("title", e.target.value)}
              className="kichacha-input"
              placeholder="e.g. Saturday Night Milonga"
              required
            />
          </div>

          {/* Category selector */}
          <div>
            <label className="mb-2 block text-sm font-medium">
              Category <span className="text-red-400">*</span>
            </label>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {CATEGORIES.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  onClick={() => update("category", c.value)}
                  className={`flex flex-col rounded-[var(--kichacha-radius)] border p-3 text-left transition-all ${
                    form.category === c.value
                      ? "border-[var(--kichacha-primary)] bg-[var(--kichacha-primary-light)] shadow-sm"
                      : "border-[var(--kichacha-border)] hover:border-[var(--kichacha-primary)]"
                  }`}
                >
                  <span className={`text-sm font-semibold ${
                    form.category === c.value ? "text-[var(--kichacha-primary)]" : "text-[var(--foreground)]"
                  }`}>{c.label}</span>
                  <span className="mt-0.5 text-[10px] leading-tight text-[var(--kichacha-text-secondary)]">{c.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Date / Time */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ev-date" className="mb-1.5 block text-sm font-medium">
                Date <span className="text-red-400">*</span>
              </label>
              <input id="ev-date" type="date" value={form.date} onChange={(e) => update("date", e.target.value)} className="kichacha-input" required />
            </div>
            <div>
              <label htmlFor="ev-time" className="mb-1.5 block text-sm font-medium">
                Time <span className="text-red-400">*</span>
              </label>
              <input id="ev-time" type="time" value={form.time} onChange={(e) => update("time", e.target.value)} className="kichacha-input" required />
            </div>
          </div>

          {/* Location */}
          <div>
            <label htmlFor="ev-loc" className="mb-1.5 block text-sm font-medium">
              Location / Venue <span className="text-red-400">*</span>
            </label>
            <input
              id="ev-loc"
              type="text"
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              className="kichacha-input"
              placeholder="Venue name and address"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label htmlFor="ev-desc" className="mb-1.5 block text-sm font-medium">
              Description <span className="text-red-400">*</span>
            </label>
            <textarea
              id="ev-desc"
              value={form.description}
              onChange={(e) => update("description", e.target.value)}
              className="kichacha-input min-h-[140px] resize-y"
              placeholder="Tell attendees what to expect — music style, dress code, skill level, special guests..."
              required
            />
            <p className="mt-1 text-right text-xs text-[var(--kichacha-text-secondary)]">
              {form.description.length} characters
            </p>
          </div>
        </div>
      </div>

      {/* ── Section: Pricing ── */}
      <div className="kichacha-card overflow-hidden">
        <div className="border-b border-[var(--kichacha-border)] px-6 py-4">
          <h2 className="text-base font-semibold">Pricing</h2>
          <p className="mt-0.5 text-xs text-[var(--kichacha-text)]">
            Tickets will be available for purchase directly within the Kichacha app.
          </p>
        </div>

        <div className="p-6">
          <div>
            <label htmlFor="ev-price" className="mb-1.5 block text-sm font-medium">
              Ticket Price <span className="text-red-400">*</span>
            </label>
            <input
              id="ev-price"
              type="text"
              value={form.price}
              onChange={(e) => update("price", e.target.value)}
              className="kichacha-input"
              placeholder="e.g. Free / £15 / $20"
              required
            />
            <p className="mt-1 text-xs text-[var(--kichacha-text-secondary)]">
              Enter &quot;Free&quot; for free events, or the ticket price with currency.
            </p>
          </div>
        </div>
      </div>

      {/* ── Section: Display Options ── */}
      <div className="kichacha-card overflow-hidden">
        <div className="border-b border-[var(--kichacha-border)] px-6 py-4">
          <h2 className="text-base font-semibold">Display Options</h2>
          <p className="mt-0.5 text-xs text-[var(--kichacha-text)]">
            Control how your event appears in the app.
          </p>
        </div>

        <div className="space-y-5 p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="ev-label" className="mb-1.5 block text-sm font-medium">
                Label <span className="text-red-400">*</span>
              </label>
              <input
                id="ev-label"
                type="text"
                value={form.label}
                onChange={(e) => update("label", e.target.value)}
                className="kichacha-input"
                placeholder='e.g. "New", "Hot", "Limited"'
                required
              />
              <p className="mt-1 text-xs text-[var(--kichacha-text-secondary)]">Short pill text shown on the event card.</p>
            </div>
            <div>
              <label htmlFor="ev-tag" className="mb-1.5 block text-sm font-medium">
                Tag <span className="text-[var(--kichacha-text-secondary)] font-normal">(optional)</span>
              </label>
              <input
                id="ev-tag"
                type="text"
                value={form.tag ?? ""}
                onChange={(e) => update("tag", e.target.value)}
                className="kichacha-input"
                placeholder="e.g. beginner-friendly, live-band"
              />
              <p className="mt-1 text-xs text-[var(--kichacha-text-secondary)]">Shown on the featured spotlight card.</p>
            </div>
          </div>

          {/* Featured toggle */}
          <div className="flex items-center justify-between rounded-[var(--kichacha-radius)] border border-[var(--kichacha-border)] bg-[var(--kichacha-gradient-subtle)] px-5 py-4">
            <div>
              <p className="text-sm font-medium">Featured Event</p>
              <p className="mt-0.5 text-xs text-[var(--kichacha-text-secondary)]">
                Request to be featured in the app&apos;s spotlight section.
              </p>
            </div>
            <span
              role="switch"
              aria-checked={form.featured ?? false}
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); update("featured", !form.featured); } }}
              onClick={() => update("featured", !form.featured)}
              className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors ${
                form.featured ? "bg-[var(--kichacha-primary)]" : "bg-[var(--kichacha-border)]"
              }`}
            >
              <span
                className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                  form.featured ? "translate-x-[1.375rem]" : "translate-x-1"
                }`}
              />
            </span>
          </div>
        </div>
      </div>

      {/* ── Messages ── */}
      {error ? (
        <div className="rounded-[var(--kichacha-radius)] border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      ) : null}
      {message ? (
        <div className="rounded-[var(--kichacha-radius)] border border-green-200 bg-green-50 px-5 py-4 text-sm text-green-700">
          <div className="flex items-start gap-3">
            <svg className="mt-0.5 h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
            <span>{message}</span>
          </div>
        </div>
      ) : null}

      {/* ── Submit ── */}
      <div className="flex items-center justify-between">
        <p className="text-xs text-[var(--kichacha-text-secondary)]">
          Events are reviewed by our admin team before going live.
        </p>
        <button
          type="submit"
          className="kichacha-button inline-flex h-12 items-center justify-center px-10 text-sm"
          disabled={isProcessing}
        >
          {isProcessing ? (
            <span className="flex items-center gap-2">
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
              {uploading ? "Uploading image..." : "Submitting..."}
            </span>
          ) : (
            "Submit Event for Review"
          )}
        </button>
      </div>
    </form>
  );
}
