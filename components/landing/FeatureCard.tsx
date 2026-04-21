type FeatureCardProps = {
  icon: string;
  title: string;
  description: string;
};

export default function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <article className="kichacha-card h-full p-7">
      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--kichacha-primary-light)] text-2xl">
        <span aria-hidden>{icon}</span>
      </div>
      <h3 className="text-xl font-semibold text-[var(--foreground)] md:text-2xl">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-[var(--kichacha-text)] md:text-base">{description}</p>
    </article>
  );
}
