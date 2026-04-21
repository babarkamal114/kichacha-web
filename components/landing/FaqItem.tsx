type FaqItemProps = {
  question: string;
  answer: string;
};

export default function FaqItem({ question, answer }: FaqItemProps) {
  return (
    <details className="kichacha-card group p-5">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 pr-1 text-left text-base font-semibold text-[var(--foreground)]">
        <span>{question}</span>
        <span className="text-xl leading-none text-[var(--kichacha-primary)] transition-transform group-open:rotate-45">+</span>
      </summary>
      <p className="mt-3 text-sm leading-6 text-[var(--kichacha-text)]">{answer}</p>
    </details>
  );
}
