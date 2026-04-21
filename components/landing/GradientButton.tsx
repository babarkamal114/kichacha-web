type GradientButtonProps = {
  label: string;
  href: string;
  secondary?: boolean;
};

export default function GradientButton({
  label,
  href,
  secondary = false,
}: GradientButtonProps) {
  if (secondary) {
    return (
      <a
        href={href}
        className="inline-flex h-12 items-center justify-center rounded-[var(--kichacha-radius)] border border-[var(--kichacha-border)] bg-white/70 px-6 text-sm font-semibold text-[var(--foreground)] backdrop-blur transition-colors hover:bg-[var(--kichacha-primary-light)]"
      >
        {label}
      </a>
    );
  }

  return (
    <a
      href={href}
      className="kichacha-button inline-flex h-12 items-center justify-center px-6 text-sm font-semibold md:h-13 md:px-7"
    >
      {label}
    </a>
  );
}
