type PhoneMockupProps = {
  title: string;
  subtitle: string;
  align?: "left" | "center" | "right";
};

export default function PhoneMockup({
  title,
  subtitle,
  align = "center",
}: PhoneMockupProps) {
  const alignClass =
    align === "left" ? "items-start text-left" : align === "right" ? "items-end text-right" : "items-center text-center";

  return (
    <div className={`flex ${alignClass}`}>
      <div className="w-[220px] rounded-[32px] border border-[var(--kichacha-border)] bg-[var(--kichacha-surface)] p-3 shadow-[0_20px_40px_rgba(15,8,28,.14)]">
        <div className="rounded-[24px] border border-[var(--kichacha-border)] bg-gradient-to-b from-[var(--kichacha-primary-light)] via-transparent to-transparent p-4">
          <div className="mb-3 h-28 rounded-xl bg-gradient-to-br from-[var(--kichacha-primary)]/20 to-[var(--kichacha-secondary)]/20" />
          <p className="text-sm font-semibold text-[var(--foreground)]">{title}</p>
          <p className="mt-1 text-xs leading-5 text-[var(--kichacha-text)]">{subtitle}</p>
        </div>
      </div>
    </div>
  );
}
