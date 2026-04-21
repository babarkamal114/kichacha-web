type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: SectionHeadingProps) {
  return (
    <div className={center ? "mx-auto text-center" : ""}>
      {eyebrow ? (
        <p className="mb-3 inline-flex rounded-full border border-[var(--kichacha-primary)]/20 bg-[var(--kichacha-primary)]/8 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--kichacha-primary)]">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-3xl font-semibold tracking-tight text-[var(--foreground)] md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 max-w-2xl text-base leading-7 text-[var(--kichacha-text)] md:text-lg ${center ? "mx-auto" : ""}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
