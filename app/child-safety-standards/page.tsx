import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Child Safety Standards | Kichacha",
  description:
    "Kichacha’s published standards against child sexual abuse and exploitation (CSAE), reporting, and compliance.",
};

export default function ChildSafetyStandardsPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        <div className="mb-10">
          <Link href="/" className="text-sm font-medium text-[var(--kichacha-primary)] hover:underline">
            &larr; Back to Home
          </Link>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Child Safety Standards
          </h1>
          <p className="mt-2 text-sm text-[var(--kichacha-text)]">
            Published standards against child sexual abuse and exploitation (CSAE)
          </p>
          <p className="mt-1 text-sm text-[var(--kichacha-text)]">Last updated: 21 April 2026</p>
        </div>

        <article className="prose-kichacha space-y-8 text-sm leading-relaxed text-[var(--kichacha-text)] [&_h2]:mb-3 [&_h2]:mt-0 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-[var(--foreground)] [&_h3]:mb-2 [&_h3]:mt-0 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-[var(--foreground)] [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-1 [&_strong]:text-[var(--foreground)]">
          <section>
            <h2>1. Purpose and scope</h2>
            <p>
              Kichacha (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates the Kichacha mobile application (iOS and
              Android) and related services at <strong>kichacha.com</strong> (together, the &quot;Service&quot;). This
              document sets out our <strong>published standards against child sexual abuse and exploitation (CSAE)</strong>,
              including child sexual abuse material (CSAM), grooming, sexual exploitation, and related harm.
            </p>
            <p>
              This page is maintained as a stable, publicly accessible reference for users, partners, and platforms. It
              should be read together with our{" "}
              <Link href="/terms" className="font-medium text-[var(--kichacha-primary)] hover:underline">
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link href="/privacy-policy" className="font-medium text-[var(--kichacha-primary)] hover:underline">
                Privacy Policy
              </Link>.
            </p>
          </section>

          <section>
            <h2>2. Adults only</h2>
            <p>
              The Service is intended solely for people who are <strong>at least 18 years old</strong>. We do not
              knowingly permit minors to use the Service. Account creation requires a date of birth that confirms
              adulthood. If we learn that a minor has created an account or is using the Service, we will take
              appropriate action, including account termination and removal of associated content, and we will cooperate
              with competent authorities where required by law.
            </p>
          </section>

          <section>
            <h2>3. Zero tolerance for CSAE and CSAM</h2>
            <p>We prohibit the following in connection with the Service, without exception:</p>
            <ul>
              <li>
                Any sexual depiction, solicitation, or endangerment of minors, including sharing, requesting, storing, or
                distributing <strong>child sexual abuse material (CSAM)</strong>.
              </li>
              <li>
                Grooming, predatory behaviour, or any attempt to obtain sexual contact or imagery from a person under
                18, or to misrepresent age to facilitate such contact.
              </li>
              <li>
                Sexualisation of minors, including sexual comments directed at minors or content that sexualises
                children.
              </li>
              <li>
                Facilitation or promotion of child trafficking, sexual exploitation, or any other form of child sexual
                abuse and exploitation (CSAE).
              </li>
            </ul>
            <p>
              Violations may result in immediate account termination, preservation of relevant records where legally
              permitted, and referral to law enforcement and/or designated hotlines as appropriate.
            </p>
          </section>

          <section>
            <h2>4. Related prohibited conduct</h2>
            <p>In addition to section 3, the following is prohibited on the Service:</p>
            <ul>
              <li>Harassment, threats, coercion, or non-consensual sexual content involving any user.</li>
              <li>Impersonation, fraud, or misrepresentation intended to harm or exploit others.</li>
              <li>Use of the Service to arrange illegal activity or to harm vulnerable people.</li>
            </ul>
            <p>Further rules appear in our Terms of Service.</p>
          </section>

          <section>
            <h2>5. Prevention and safety measures</h2>
            <p>We apply a combination of technical, operational, and policy measures designed to reduce CSAE risk, including:</p>
            <ul>
              <li>
                <strong>Age gating:</strong> requiring users to confirm they are 18+ at registration and enforcing
                removal of accounts that appear to belong to minors.
              </li>
              <li>
                <strong>Reporting and blocking:</strong> in-app tools to report profiles, messages, and behaviour that
                violate these standards or our Terms.
              </li>
              <li>
                <strong>Review and enforcement:</strong> human review of reports where appropriate, account and content
                action consistent with our policies, and escalation for severe or illegal content.
              </li>
              <li>
                <strong>Data handling:</strong> processing of safety-related reports in line with our Privacy Policy and
                applicable law.
              </li>
            </ul>
            <p>
              We continually assess and improve our safety practices as the Service evolves. No system is perfect; if
              you see something that concerns you, please report it immediately.
            </p>
          </section>

          <section>
            <h2>6. How to report child safety concerns</h2>
            <p>If you believe a user is under 18, or you encounter CSAM, grooming, or other CSAE risk:</p>
            <ul>
              <li>
                Use the <strong>in-app reporting</strong> and <strong>blocking</strong> tools as soon as possible.
              </li>
              <li>
                Email us at{" "}
                <a href="mailto:support@kichacha.com" className="font-medium text-[var(--kichacha-primary)] hover:underline">
                  support@kichacha.com
                </a>{" "}
                with the subject line &quot;Child safety report&quot; and include relevant details (username, approximate
                time, and a description of the concern). Do not attach or forward illegal imagery; if you have encountered
                CSAM online, follow local guidance (for example, in the UK, reports can be made to the appropriate
                national reporting centre).
              </li>
              <li>
                If anyone is in <strong>immediate danger</strong>, contact <strong>local emergency services</strong> first.
              </li>
            </ul>
          </section>

          <section>
            <h2>7. Law enforcement and regulatory cooperation</h2>
            <p>
              We comply with applicable laws relating to online safety and child protection. Where we have a lawful basis
              and it is technically feasible, we will respond to valid legal requests from law enforcement and
              regulators, preserve evidence as required, and report to competent authorities where the law obliges us to
              do so.
            </p>
          </section>

          <section>
            <h2>8. Designated contact for child safety practices</h2>
            <p>
              For questions about these standards, CSAM prevention practices, or compliance with platform child safety
              requirements, contact:
            </p>
            <ul>
              <li>
                <strong>Email:</strong>{" "}
                <a href="mailto:support@kichacha.com" className="font-medium text-[var(--kichacha-primary)] hover:underline">
                  support@kichacha.com
                </a>
              </li>
              <li>
                <strong>App:</strong> Kichacha
              </li>
              <li>
                <strong>Website:</strong>{" "}
                <a href="https://www.kichacha.com" className="font-medium text-[var(--kichacha-primary)] hover:underline">
                  www.kichacha.com
                </a>
              </li>
            </ul>
            <p>
              The developer account contact on Google Play may also be used where that address is designated for safety
              correspondence for the listing.
            </p>
          </section>

          <section>
            <h2>9. Changes</h2>
            <p>
              We may update this document to reflect legal, regulatory, or product changes. The &quot;Last updated&quot;
              date at the top will change when we publish a revision. Continued use of the Service after updates
              constitutes acceptance of the revised standards where permitted by law.
            </p>
          </section>
        </article>

        <footer className="mt-12 border-t border-[var(--kichacha-border)] pt-6 text-center text-xs text-[var(--kichacha-text-secondary)]">
          <p>&copy; {new Date().getFullYear()} Kichacha. All rights reserved.</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <Link href="/terms" className="hover:text-[var(--kichacha-primary)] hover:underline">
              Terms of Service
            </Link>
            <Link href="/privacy-policy" className="hover:text-[var(--kichacha-primary)] hover:underline">
              Privacy Policy
            </Link>
            <Link href="/account-deletion" className="hover:text-[var(--kichacha-primary)] hover:underline">
              Delete Account
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
