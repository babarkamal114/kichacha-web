import Link from "next/link";
import FaqItem from "@/components/landing/FaqItem";
import FeatureCard from "@/components/landing/FeatureCard";
import GradientButton from "@/components/landing/GradientButton";
import PhoneMockup from "@/components/landing/PhoneMockup";
import SectionHeading from "@/components/landing/SectionHeading";

const features = [
  {
    icon: "💜",
    title: "Intentional Matching",
    description:
      "Discover people based on what matters to you with richer preferences and context-first discovery.",
  },
  {
    icon: "🛡️",
    title: "Safer Conversations",
    description:
      "Built-in profile quality checks and reporting tools help keep conversations respectful and genuine.",
  },
  {
    icon: "💬",
    title: "Real-Time Chat",
    description:
      "Move from a match to meaningful conversation quickly with a smooth, mobile-first chat experience.",
  },
];

const steps = [
  {
    title: "Create your profile",
    description: "Set your vibe, interests, and what you are truly looking for in a connection.",
  },
  {
    title: "Explore and match",
    description: "Browse people nearby and discover matches aligned with your values and intent.",
  },
  {
    title: "Start the conversation",
    description: "Chat confidently with built-in controls designed for thoughtful communication.",
  },
];

const testimonials = [
  {
    quote: "Kichacha feels different. Matches are more aligned and chats are actually enjoyable.",
    name: "Amina K.",
    role: "Creative Entrepreneur",
  },
  {
    quote: "The onboarding is clean, and I found quality conversations much faster than other apps.",
    name: "David M.",
    role: "Product Designer",
  },
  {
    quote: "It balances fun and safety really well. The UI is simple and premium at the same time.",
    name: "Neema T.",
    role: "Marketing Lead",
  },
];

const faqs = [
  {
    question: "What is Kichacha?",
    answer:
      "Kichacha is a modern social discovery app focused on helping people build intentional and meaningful connections.",
  },
  {
    question: "Is Kichacha free to use?",
    answer:
      "Yes. Core discovery and matching are free, with optional premium enhancements planned for advanced experiences.",
  },
  {
    question: "How does Kichacha improve safety?",
    answer:
      "Kichacha uses profile checks, easy reporting, and conversation controls to support respectful community behavior.",
  },
  {
    question: "Can I use Kichacha outside my city?",
    answer:
      "Yes. Kichacha is designed to scale across cities and regions while still prioritizing local relevance.",
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-[var(--background)] text-[var(--foreground)]">
      <div className="kichacha-glow" />
      <header className="sticky top-0 z-30 border-b border-[var(--kichacha-border)] bg-[var(--background)]/80 backdrop-blur-xl">
        <div className="kichacha-container flex h-18 items-center justify-between">
          <a href="#" className="text-lg font-bold tracking-tight">
            Kichacha
          </a>
          <nav className="hidden items-center gap-8 text-sm text-[var(--kichacha-text)] md:flex">
            <a href="#features" className="hover:text-[var(--foreground)]">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-[var(--foreground)]">
              How it works
            </a>
            <a href="#testimonials" className="hover:text-[var(--foreground)]">
              Stories
            </a>
            <a href="#faq" className="hover:text-[var(--foreground)]">
              FAQ
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <GradientButton label="Organizer Portal" href="/organizer/login" />
            <GradientButton label="Get the app" href="#download" />
          </div>
        </div>
      </header>
      <main>
        <section className="relative py-18 md:py-24">
          <div className="kichacha-container grid gap-12 md:grid-cols-2 md:items-center">
            <div>
              <p className="mb-4 inline-flex rounded-full border border-[var(--kichacha-primary)]/25 bg-[var(--kichacha-primary)]/8 px-4 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--kichacha-primary)]">
                Meet Kichacha
              </p>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
                Modern dating, elegant design, authentic connection.
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-[var(--kichacha-text)] md:text-lg">
                Kichacha is a premium discovery platform where branding meets trust, helping people connect through
                better intent signals, cleaner UX, and meaningful conversations.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <GradientButton label="Start Matching" href="#download" />
                <GradientButton label="View Experience" href="#features" secondary />
              </div>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 md:justify-items-end">
              <PhoneMockup
                title="Explore Profiles"
                subtitle="Personalized discovery feed based on your intent."
                align="left"
              />
              <PhoneMockup
                title="Start Real Chats"
                subtitle="Simple and secure messaging with quality controls."
                align="right"
              />
            </div>
          </div>
        </section>

        <section id="features" className="py-18 md:py-24">
          <div className="kichacha-container">
            <SectionHeading
              center
              eyebrow="Features"
              title="Built for premium first impressions and quality matches"
              description="Every interaction is designed with a modern, elegant style inspired by Kichacha mobile branding."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {features.map((feature) => (
                <FeatureCard key={feature.title} {...feature} />
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="py-18 md:py-24">
          <div className="kichacha-container">
            <SectionHeading
              eyebrow="How It Works"
              title="From swipe culture to intentional connection"
              description="Kichacha simplifies the journey with a clear, thoughtful flow from onboarding to conversation."
            />
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {steps.map((step, index) => (
                <article key={step.title} className="kichacha-card p-6">
                  <p className="text-sm font-semibold text-[var(--kichacha-primary)]">Step {index + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--kichacha-text)]">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-18 md:py-24">
          <div className="kichacha-container">
            <SectionHeading
              center
              eyebrow="Screenshots"
              title="A signature visual identity across every screen"
              description="Rounded system components, balanced spacing, and rich purple accents create a premium brand feel."
            />
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <PhoneMockup title="Discovery Feed" subtitle="Swipe through curated profiles and interests." />
              <PhoneMockup title="Profile Detail" subtitle="View personality signals before you decide to connect." />
              <PhoneMockup title="Chat Flow" subtitle="Send messages in a calm, polished chat environment." />
            </div>
          </div>
        </section>

        <section id="testimonials" className="py-18 md:py-24">
          <div className="kichacha-container">
            <SectionHeading
              eyebrow="Testimonials"
              title="A brand people trust and enjoy"
              description="Early adopters consistently praise Kichacha for quality UX and authentic conversations."
            />
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {testimonials.map((item) => (
                <figure key={item.name} className="kichacha-card p-6">
                  <blockquote className="text-sm leading-7 text-[var(--kichacha-text)]">“{item.quote}”</blockquote>
                  <figcaption className="mt-4">
                    <p className="text-sm font-semibold text-[var(--foreground)]">{item.name}</p>
                    <p className="text-xs text-[var(--kichacha-text)]">{item.role}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="py-18 md:py-24">
          <div className="kichacha-container">
            <SectionHeading center eyebrow="FAQ" title="Frequently asked questions" />
            <div className="mx-auto mt-10 grid max-w-3xl gap-4">
              {faqs.map((faq) => (
                <FaqItem key={faq.question} {...faq} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer id="download" className="border-t border-[var(--kichacha-border)] py-14">
        <div className="kichacha-container">
          <div className="mb-10 rounded-[var(--kichacha-radius-md)] border border-[var(--kichacha-border)] bg-gradient-to-r from-[var(--kichacha-primary)]/14 via-[var(--kichacha-primary)]/8 to-transparent p-7 md:flex md:items-center md:justify-between">
            <div>
              <p className="text-2xl font-semibold">Ready to discover your people?</p>
              <p className="mt-2 text-sm text-[var(--kichacha-text)]">
                Join Kichacha and experience a modern, elegant community-first dating platform.
              </p>
            </div>
            <div className="mt-5 md:mt-0">
              <GradientButton label="Download Kichacha" href="#" />
            </div>
          </div>
          <div className="flex flex-col gap-8 border-t border-[var(--kichacha-border)] pt-10 md:flex-row md:justify-between">
            <div>
              <p className="text-lg font-semibold">Kichacha</p>
              <p className="mt-2 max-w-sm text-sm text-[var(--kichacha-text)]">
                Intentional connections for people who want more than endless swipes.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-8 text-sm md:grid-cols-3">
              <div>
                <p className="font-semibold">Product</p>
                <ul className="mt-3 space-y-2 text-[var(--kichacha-text)]">
                  <li>Features</li>
                  <li>Safety</li>
                  <li>Pricing</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold">Company</p>
                <ul className="mt-3 space-y-2 text-[var(--kichacha-text)]">
                  <li>
                    <Link href="/support" className="hover:text-[var(--foreground)]">
                      Support
                    </Link>
                  </li>
                  <li>
                    <a
                      href="mailto:support@kichacha.com"
                      className="hover:text-[var(--foreground)]"
                    >
                      Contact
                    </a>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-semibold">Legal</p>
                <ul className="mt-3 space-y-2 text-[var(--kichacha-text)]">
                  <li>
                    <Link href="/privacy-policy" className="hover:text-[var(--foreground)]">
                      Privacy
                    </Link>
                  </li>
                  <li>
                    <Link href="/terms" className="hover:text-[var(--foreground)]">
                      Terms
                    </Link>
                  </li>
                  <li>
                    <Link href="/child-safety-standards" className="hover:text-[var(--foreground)]">
                      Community Guidelines
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <p className="mt-10 border-t border-[var(--kichacha-border)] pt-6 text-center text-xs text-[var(--kichacha-text)]">
            © {new Date().getFullYear()} Kichacha. All rights reserved. Built by{" "}
            <a
              href="https://devbeam.co.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--foreground)] hover:underline"
            >
              Devbeam
            </a>
            .
          </p>
        </div>
      </footer>
    </div>
  );
}
