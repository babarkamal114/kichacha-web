import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service | Kichacha",
  description: "Kichacha Terms of Service — rules and conditions for using the Kichacha platform.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        {/* Header */}
        <div className="mb-10">
          <Link href="/" className="text-sm font-medium text-[var(--kichacha-primary)] hover:underline">
            &larr; Back to Home
          </Link>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-[var(--kichacha-text)]">
            Last updated: 21 April 2026
          </p>
        </div>

        {/* Content */}
        <article className="space-y-8 text-sm leading-relaxed text-[var(--kichacha-text)] [&_h2]:mb-3 [&_h2]:mt-0 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-[var(--foreground)] [&_h3]:mb-2 [&_h3]:mt-0 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-[var(--foreground)] [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-1 [&_strong]:text-[var(--foreground)]">

          <section>
            <h2>1. Acceptance of Terms</h2>
            <p>
              These Terms of Service (&quot;Terms&quot;) constitute a legally binding agreement between you and
              Kichacha (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) governing your access to and use of the
              Kichacha mobile application (iOS and Android) and the website at <strong>kichacha.com</strong>
              (together, the &quot;Service&quot;).
            </p>
            <p>
              By creating an account, accessing, or using the Service, you confirm that you have read, understood,
              and agree to be bound by these Terms and our{" "}
              <Link href="/privacy-policy" className="font-medium text-[var(--kichacha-primary)] hover:underline">
                Privacy Policy
              </Link>. If you do not agree to these Terms, you must not use the Service.
            </p>
          </section>

          <section>
            <h2>2. Eligibility</h2>
            <ul>
              <li>You must be at least <strong>18 years of age</strong> to create an account and use the Service.</li>
              <li>By using the Service, you represent and warrant that you are at least 18 years old and have the legal capacity to enter into these Terms.</li>
              <li>You must not have been previously suspended or removed from the Service.</li>
              <li>You must comply with all applicable local, national, and international laws and regulations.</li>
            </ul>
          </section>

          <section>
            <h2>3. Account Registration and Security</h2>

            <h3>3.1 Account Creation</h3>
            <p>
              To access most features of the Service, you must create an account by providing a valid email address,
              mobile phone number, and password. You agree to provide accurate, current, and complete information
              during registration and to keep this information up to date.
            </p>

            <h3>3.2 Account Security</h3>
            <ul>
              <li>You are responsible for maintaining the confidentiality of your login credentials.</li>
              <li>You are responsible for all activity that occurs under your account.</li>
              <li>You must immediately notify us at{" "}
                <a href="mailto:support@kichacha.com" className="font-medium text-[var(--kichacha-primary)] hover:underline">
                  support@kichacha.com
                </a>{" "}
                if you suspect any unauthorised use of your account.</li>
              <li>We are not liable for any loss or damage arising from your failure to secure your account.</li>
            </ul>

            <h3>3.3 One Account Per Person</h3>
            <p>
              Each person may maintain only one active Kichacha account. Creating multiple accounts, or creating an
              account on behalf of another person without their authorisation, is prohibited.
            </p>
          </section>

          <section>
            <h2>4. Your Profile</h2>
            <ul>
              <li>Your profile information (name, photos, bio, dance preferences) will be visible to other Kichacha users.</li>
              <li>You must ensure that all information and media you upload is accurate, belongs to you, and does not infringe on any third party&apos;s rights.</li>
              <li>You must not impersonate any person or entity, or misrepresent your identity, age, or affiliation.</li>
              <li>Profile photos must clearly depict you. Photos of other people, celebrities, animals, objects, or AI-generated images presented as real photographs are not permitted.</li>
              <li>We reserve the right to remove any content that violates these Terms without prior notice.</li>
            </ul>
          </section>

          <section>
            <h2>5. Acceptable Use</h2>
            <p>You agree to use the Service only for lawful purposes and in accordance with these Terms. You must not:</p>
            <ul>
              <li>Harass, abuse, threaten, stalk, or intimidate any other user.</li>
              <li>Post or transmit content that is defamatory, obscene, pornographic, violent, hateful, discriminatory, or otherwise objectionable.</li>
              <li>Use the Service for any commercial purpose, advertising, or solicitation without our prior written consent.</li>
              <li>Spam, send unsolicited messages, or use the messaging system for bulk communication.</li>
              <li>Collect, harvest, or scrape user data or content from the Service.</li>
              <li>Use automated systems, bots, scripts, or crawlers to access or interact with the Service.</li>
              <li>Attempt to reverse-engineer, decompile, or disassemble any part of the Service.</li>
              <li>Circumvent, disable, or interfere with security features of the Service.</li>
              <li>Upload viruses, malware, or any code designed to disrupt, damage, or limit the functionality of the Service.</li>
              <li>Create accounts using false information or another person&apos;s identity.</li>
              <li>Use the Service while under the age of 18.</li>
            </ul>
          </section>

          <section>
            <h2>6. Interactions with Other Users</h2>

            <h3>6.1 Your Responsibility</h3>
            <p>
              You are solely responsible for your interactions with other users. We do not conduct background checks
              on users and do not verify the accuracy of user-provided information. Exercise caution and good
              judgement in all interactions, especially when meeting in person.
            </p>

            <h3>6.2 Safety Guidelines</h3>
            <ul>
              <li>Always meet in public places for initial in-person meetings.</li>
              <li>Inform a trusted person about your plans when meeting someone from the Service.</li>
              <li>Do not share personal financial information with other users.</li>
              <li>Report any suspicious, abusive, or inappropriate behaviour to us immediately.</li>
            </ul>

            <h3>6.3 No Guarantee</h3>
            <p>
              We do not guarantee the accuracy of user profiles, the behaviour of users, or any particular outcome
              from using the Service. Kichacha is not responsible for the conduct of any user, whether online or
              offline.
            </p>
          </section>

          <section>
            <h2>7. Event Organizer Terms</h2>
            <p>
              If you register as an Event Organizer and submit events through the Kichacha web portal:
            </p>
            <ul>
              <li>All event submissions are subject to review and approval by Kichacha administrators. We reserve the right to reject any event submission for any reason.</li>
              <li>You must ensure that all event information is accurate, complete, and not misleading.</li>
              <li>You are solely responsible for the events you organise, including compliance with local laws, permits, venue safety, and attendee welfare.</li>
              <li>Kichacha is not a co-organiser, sponsor, or participant in any events listed on the platform.</li>
              <li>We may remove approved events at any time if they are found to violate these Terms or applicable law.</li>
            </ul>
          </section>

          <section>
            <h2>8. Content Ownership and Licence</h2>

            <h3>8.1 Your Content</h3>
            <p>
              You retain ownership of all content you upload or create through the Service (photos, videos, bio text,
              messages). By uploading content, you grant Kichacha a worldwide, non-exclusive, royalty-free,
              transferable licence to use, reproduce, display, and distribute your content solely for the purpose of
              operating and improving the Service. This licence terminates when you delete your content or account,
              except for content that has been shared with other users (e.g., messages in conversations) which may
              persist in the other user&apos;s view.
            </p>

            <h3>8.2 Our Content</h3>
            <p>
              The Service, including its design, features, algorithms, code, graphics, logos, and branding, is owned
              by Kichacha and protected by intellectual property laws. You may not copy, modify, distribute, or
              create derivative works from any part of the Service without our prior written consent.
            </p>
          </section>

          <section>
            <h2>9. AI and Matching</h2>
            <p>
              Kichacha uses algorithmic and AI-assisted features to enhance your experience:
            </p>
            <ul>
              <li><strong>Match scoring:</strong> compatibility scores are calculated from your profile attributes, dance preferences, location, and interaction patterns.</li>
              <li><strong>Semantic matching:</strong> your bio text is processed by OpenAI&apos;s embedding model to identify similarity with other users&apos; bios.</li>
              <li><strong>Personalised ranking:</strong> discovery results are ranked based on learned preference weights derived from your swipe history.</li>
            </ul>
            <p>
              These features are designed to assist — not replace — your own judgement. We do not guarantee the
              quality, accuracy, or suitability of any match. AI-generated scores are provided as suggestions only.
            </p>
          </section>

          <section>
            <h2>10. Account Suspension and Termination</h2>

            <h3>10.1 By You</h3>
            <p>
              You may delete your account at any time through the{" "}
              <Link href="/account-deletion" className="font-medium text-[var(--kichacha-primary)] hover:underline">
                Account Deletion
              </Link>{" "}
              page or by contacting us. Upon deletion, your data will be removed as described in our Privacy Policy.
            </p>

            <h3>10.2 By Us</h3>
            <p>
              We may suspend or permanently terminate your account, without prior notice, if:
            </p>
            <ul>
              <li>You violate these Terms or any applicable law.</li>
              <li>Your conduct poses a risk to the safety or well-being of other users.</li>
              <li>We reasonably believe your account has been compromised.</li>
              <li>We are required to do so by law or a regulatory authority.</li>
              <li>We discontinue the Service or any part of it.</li>
            </ul>
          </section>

          <section>
            <h2>11. Disclaimers</h2>
            <ul>
              <li>The Service is provided <strong>&quot;as is&quot;</strong> and <strong>&quot;as available&quot;</strong> without warranties of any kind, whether express, implied, or statutory.</li>
              <li>We do not warrant that the Service will be uninterrupted, error-free, secure, or free of viruses or other harmful components.</li>
              <li>We disclaim all warranties of merchantability, fitness for a particular purpose, and non-infringement.</li>
              <li>We do not endorse, verify, or guarantee any user-generated content, profiles, or interactions.</li>
            </ul>
          </section>

          <section>
            <h2>12. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable law:
            </p>
            <ul>
              <li>Kichacha, its directors, employees, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from or related to your use of the Service.</li>
              <li>Our total aggregate liability for any claims arising under these Terms shall not exceed the amount you have paid to Kichacha (if any) in the 12 months preceding the claim.</li>
              <li>We are not liable for any loss or damage resulting from your interactions with other users, whether online or in person.</li>
            </ul>
          </section>

          <section>
            <h2>13. Indemnification</h2>
            <p>
              You agree to indemnify, defend, and hold harmless Kichacha and its officers, directors, employees, and
              agents from and against any claims, liabilities, damages, losses, costs, or expenses (including
              reasonable legal fees) arising out of or related to your use of the Service, your violation of these
              Terms, your content, or your interaction with other users.
            </p>
          </section>

          <section>
            <h2>14. Governing Law and Disputes</h2>
            <p>
              These Terms shall be governed by and construed in accordance with applicable law in the jurisdiction
              where Kichacha operates. Any disputes arising from or relating to these Terms or the Service shall be
              resolved through good-faith negotiation. If negotiation fails, disputes shall be submitted to the
              competent courts of the applicable jurisdiction.
            </p>
          </section>

          <section>
            <h2>15. Modifications to the Service</h2>
            <p>
              We reserve the right to modify, suspend, or discontinue any part of the Service at any time, with or
              without notice. We shall not be liable to you or any third party for any modification, suspension, or
              discontinuation of the Service.
            </p>
          </section>

          <section>
            <h2>16. Changes to These Terms</h2>
            <p>
              We may revise these Terms from time to time. When we make material changes, we will notify you through
              the app or by email at least 14 days before the changes take effect. Your continued use of the Service
              after the updated Terms become effective constitutes your acceptance of the revised Terms. If you do not
              agree to the revised Terms, you must stop using the Service and delete your account.
            </p>
          </section>

          <section>
            <h2>17. Severability</h2>
            <p>
              If any provision of these Terms is held to be invalid, illegal, or unenforceable, the remaining
              provisions shall continue in full force and effect. The invalid provision shall be modified to the
              minimum extent necessary to make it valid and enforceable while preserving its original intent.
            </p>
          </section>

          <section>
            <h2>18. Entire Agreement</h2>
            <p>
              These Terms, together with our{" "}
              <Link href="/privacy-policy" className="font-medium text-[var(--kichacha-primary)] hover:underline">
                Privacy Policy
              </Link>, constitute the entire agreement between you and Kichacha with respect to the Service and
              supersede all prior agreements, representations, and understandings.
            </p>
          </section>

          <section>
            <h2>19. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us:
            </p>
            <ul>
              <li><strong>Email:</strong>{" "}
                <a href="mailto:support@kichacha.com" className="font-medium text-[var(--kichacha-primary)] hover:underline">
                  support@kichacha.com
                </a>
              </li>
              <li><strong>Website:</strong>{" "}
                <a href="https://kichacha.com" className="font-medium text-[var(--kichacha-primary)] hover:underline">
                  kichacha.com
                </a>
              </li>
            </ul>
          </section>
        </article>

        {/* Footer */}
        <footer className="mt-12 border-t border-[var(--kichacha-border)] pt-6 text-center text-xs text-[var(--kichacha-text-secondary)]">
          <p>&copy; {new Date().getFullYear()} Kichacha. All rights reserved.</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-4">
            <Link href="/privacy-policy" className="hover:text-[var(--kichacha-primary)] hover:underline">Privacy Policy</Link>
            <Link href="/child-safety-standards" className="hover:text-[var(--kichacha-primary)] hover:underline">Child Safety Standards</Link>
            <Link href="/account-deletion" className="hover:text-[var(--kichacha-primary)] hover:underline">Delete Account</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
