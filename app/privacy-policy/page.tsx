import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | Kichacha",
  description: "Kichacha Privacy Policy — how we collect, use, and protect your personal data.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      <div className="mx-auto max-w-3xl px-4 py-12 sm:py-16">
        {/* Header */}
        <div className="mb-10">
          <Link href="/" className="text-sm font-medium text-[var(--kichacha-primary)] hover:underline">
            &larr; Back to Home
          </Link>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-[var(--foreground)] sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-[var(--kichacha-text)]">
            Last updated: 21 April 2026
          </p>
        </div>

        {/* Content */}
        <article className="prose-kichacha space-y-8 text-sm leading-relaxed text-[var(--kichacha-text)] [&_h2]:mb-3 [&_h2]:mt-0 [&_h2]:text-lg [&_h2]:font-semibold [&_h2]:text-[var(--foreground)] [&_h3]:mb-2 [&_h3]:mt-0 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-[var(--foreground)] [&_ul]:ml-5 [&_ul]:list-disc [&_ul]:space-y-1 [&_strong]:text-[var(--foreground)]">

          <section>
            <h2>1. Introduction</h2>
            <p>
              Kichacha (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) operates the Kichacha mobile application
              (available on iOS and Android) and the website at <strong>kichacha.com</strong> (together, the
              &quot;Service&quot;). Kichacha is a social discovery platform that connects people through shared dance
              interests. This Privacy Policy explains what personal data we collect, how we use it, who we share it
              with, and your rights regarding that data.
            </p>
            <p>
              By creating an account or using the Service, you agree to the collection and use of your information as
              described in this policy. If you do not agree, please do not use the Service.
            </p>
          </section>

          <section>
            <h2>2. Data We Collect</h2>

            <h3>2.1 Information You Provide</h3>
            <ul>
              <li><strong>Account registration:</strong> email address, mobile phone number, and password.</li>
              <li><strong>Profile information:</strong> first name, date of birth, gender, sexual orientation, bio (free-text description), profile photos, and optional profile introduction video.</li>
              <li><strong>Dance preferences:</strong> dance styles, experience level, preferred dance role (leader / follower / either), dance schedule, dance frequency, dance goals, and what you are looking for in a dance partner.</li>
              <li><strong>Discovery preferences:</strong> search radius (in kilometres), age range, gender preference, and other filters you configure.</li>
              <li><strong>Messages:</strong> text messages you send and receive through in-app conversations.</li>
              <li><strong>Event submissions:</strong> if you register as an Event Organizer, the event details you submit (title, date, time, location, description, price, ticket URL, category, and tags).</li>
              <li><strong>Support communications:</strong> any information you include when you contact us via email.</li>
            </ul>

            <h3>2.2 Information Collected Automatically</h3>
            <ul>
              <li><strong>Location data:</strong> with your permission, we collect your device&apos;s GPS coordinates (latitude and longitude) to show you nearby users and calculate distances. You can revoke location permission at any time through your device settings, though this will limit discovery features.</li>
              <li><strong>Device information:</strong> device type (iOS or Android), a randomly generated device identifier stored locally for push notification delivery, and operating system platform.</li>
              <li><strong>Push notification tokens:</strong> your Firebase Cloud Messaging (FCM) token on Android, or Apple Push Notification service (APNs) token on iOS, used solely to deliver push notifications you have opted in to.</li>
              <li><strong>Usage data:</strong> interaction data such as swipe actions (like, pass, superlike) and discovery impressions, used to personalise your experience and improve matching.</li>
            </ul>

            <h3>2.3 Information We Derive</h3>
            <ul>
              <li><strong>Match scores:</strong> we compute compatibility scores based on your profile attributes, dance preferences, location, and interaction history. These scores are recalculated periodically and cached for up to 24 hours.</li>
              <li><strong>Profile embeddings:</strong> we generate numerical vector representations of your bio text using OpenAI&apos;s text-embedding-3-small model to enable semantic similarity matching. Only the bio text is sent to OpenAI for this purpose; the resulting vector is stored on our servers.</li>
              <li><strong>Personalised preference weights:</strong> over time, we learn feature weights from your interactions (swipes, matches) to rank discovery profiles more relevantly for you.</li>
            </ul>
          </section>

          <section>
            <h2>3. How We Use Your Data</h2>
            <p>We use your personal data for the following purposes:</p>
            <ul>
              <li><strong>Provide the Service:</strong> create and maintain your account, display your profile to other users, enable discovery and matching, facilitate messaging, and deliver push notifications.</li>
              <li><strong>Personalisation:</strong> tailor discovery results based on your preferences, location, interaction history, and compatibility scoring.</li>
              <li><strong>Safety and moderation:</strong> review event submissions before publication (organizer approval workflow), enforce community standards, and investigate reported issues.</li>
              <li><strong>Communication:</strong> send password reset emails, push notifications about new matches, messages, and match invites.</li>
              <li><strong>Improvement:</strong> analyse aggregated, de-identified usage patterns to improve matching algorithms, app performance, and user experience.</li>
              <li><strong>Legal obligations:</strong> comply with applicable laws, regulations, or legal processes.</li>
            </ul>
          </section>

          <section>
            <h2>4. Legal Basis for Processing</h2>
            <p>We process your personal data on the following legal bases:</p>
            <ul>
              <li><strong>Consent:</strong> for location data collection, push notifications, and processing your bio through OpenAI embeddings. You may withdraw consent at any time.</li>
              <li><strong>Contract performance:</strong> processing necessary to provide the Service you have signed up for (account management, profile display, matching, messaging).</li>
              <li><strong>Legitimate interests:</strong> improving our algorithms, preventing fraud, and ensuring platform safety — balanced against your privacy rights.</li>
              <li><strong>Legal obligation:</strong> where we are required by law to process or retain certain data.</li>
            </ul>
          </section>

          <section>
            <h2>5. Data Sharing and Third Parties</h2>

            <h3>5.1 Other Users</h3>
            <p>
              Your profile information (first name, age, photos, video, bio, dance preferences, approximate distance)
              is visible to other Kichacha users through the discovery and matching features. Your exact GPS
              coordinates are <strong>never</strong> shared with other users; only an approximate distance is displayed.
            </p>

            <h3>5.2 Service Providers</h3>
            <p>We share data with the following third-party service providers who process data on our behalf:</p>
            <ul>
              <li><strong>Supabase</strong> (database hosting, authentication, file storage) — stores your account data, profile information, messages, and uploaded media. Hosted infrastructure.</li>
              <li><strong>OpenAI</strong> (AI processing) — receives your bio text solely to generate embedding vectors for semantic matching. OpenAI does not use this data to train their models under our API agreement.</li>
              <li><strong>Firebase Cloud Messaging (Google)</strong> — receives your device push token and notification content to deliver push notifications on Android devices.</li>
              <li><strong>Apple Push Notification service (Apple)</strong> — receives your device push token and notification content to deliver push notifications on iOS devices.</li>
              <li><strong>Railway</strong> (backend hosting) — hosts our application server infrastructure.</li>
              <li><strong>Google Maps Platform</strong> — provides map display within the app. Your interaction with maps is subject to Google&apos;s privacy policy.</li>
            </ul>

            <h3>5.3 Legal Disclosures</h3>
            <p>
              We may disclose your information if required to do so by law, or in good faith belief that such action
              is necessary to comply with a legal obligation, protect our rights or safety, or investigate potential
              violations of our Terms of Service.
            </p>

            <h3>5.4 No Sale of Data</h3>
            <p>
              We do <strong>not</strong> sell, rent, or trade your personal data to third parties for their marketing
              purposes.
            </p>
          </section>

          <section>
            <h2>6. Data Storage and Security</h2>
            <p>
              Your data is stored on servers managed by Supabase (PostgreSQL database with Row-Level Security) and
              Railway (application hosting). Uploaded media (photos and videos) are stored in Supabase Storage.
            </p>
            <p>
              We implement the following security measures:
            </p>
            <ul>
              <li>All data transmitted between the app and our servers is encrypted using TLS (HTTPS).</li>
              <li>Authentication tokens are securely managed using Supabase Auth with JWT-based sessions.</li>
              <li>Database access enforces Row-Level Security policies, ensuring users can only access their own data.</li>
              <li>WebSocket connections (real-time chat and notifications) require valid authentication tokens.</li>
              <li>Passwords are hashed by Supabase Auth and are never stored or transmitted in plain text.</li>
              <li>API input validation prevents injection attacks through strict schema enforcement.</li>
            </ul>
            <p>
              While we take reasonable precautions, no method of electronic transmission or storage is 100% secure.
              We cannot guarantee absolute security of your data.
            </p>
          </section>

          <section>
            <h2>7. Data Retention</h2>
            <ul>
              <li><strong>Active accounts:</strong> your data is retained for as long as your account remains active.</li>
              <li><strong>Match scores:</strong> cached for up to 24 hours and automatically refreshed.</li>
              <li><strong>Interaction data:</strong> swipe history and preference weights are retained to improve your experience. Older interactions receive progressively lower weight in our algorithms (90-day and 180-day decay periods).</li>
              <li><strong>Deleted accounts:</strong> upon account deletion, all personal data listed in Section 2 is immediately removed from active systems. Database backups containing your data are purged within <strong>30 days</strong> of deletion.</li>
              <li><strong>Anonymised data:</strong> aggregated, de-identified data that cannot identify you may be retained indefinitely for analytical purposes.</li>
            </ul>
          </section>

          <section>
            <h2>8. Your Rights</h2>
            <p>Depending on your jurisdiction, you may have the following rights:</p>
            <ul>
              <li><strong>Access:</strong> request a copy of the personal data we hold about you.</li>
              <li><strong>Rectification:</strong> correct inaccurate or incomplete data via your profile settings.</li>
              <li><strong>Deletion:</strong> request permanent deletion of your account and all associated data. You can do this through the <Link href="/account-deletion" className="font-medium text-[var(--kichacha-primary)] hover:underline">Account Deletion</Link> page or by contacting us.</li>
              <li><strong>Data portability:</strong> request your data in a machine-readable format.</li>
              <li><strong>Withdraw consent:</strong> revoke consent for location data, push notifications, or AI processing at any time.</li>
              <li><strong>Restriction:</strong> request that we limit processing of your data in certain circumstances.</li>
              <li><strong>Objection:</strong> object to processing based on legitimate interests.</li>
            </ul>
            <p>
              To exercise any of these rights, contact us at{" "}
              <a href="mailto:support@kichacha.com" className="font-medium text-[var(--kichacha-primary)] hover:underline">
                support@kichacha.com
              </a>. We will respond within 30 days.
            </p>
          </section>

          <section>
            <h2>9. Age Restriction</h2>
            <p>
              Kichacha is intended for users who are <strong>18 years of age or older</strong>. We do not knowingly
              collect personal data from anyone under 18. Age verification is enforced during account registration
              (date of birth validation). If we discover that a user is under 18, we will promptly delete their
              account and all associated data. If you believe a minor has created an account, please contact us
              immediately.
            </p>
          </section>

          <section>
            <h2>10. Cookies and Local Storage</h2>
            <p>
              The Kichacha mobile app uses device-local storage (AsyncStorage) to store your authentication tokens,
              discovery filter preferences, push notification device identifier, and onboarding status. This data
              remains on your device and is not transmitted to third parties.
            </p>
            <p>
              The Kichacha website (kichacha.com) uses browser localStorage for session management on the organizer
              and admin portals. No third-party tracking cookies are used.
            </p>
          </section>

          <section>
            <h2>11. International Data Transfers</h2>
            <p>
              Your data may be processed in countries outside your country of residence, including where our service
              providers (Supabase, OpenAI, Google, Apple, Railway) maintain infrastructure. We ensure appropriate
              safeguards are in place for any international transfers, including reliance on standard contractual
              clauses where applicable.
            </p>
          </section>

          <section>
            <h2>12. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. When we make material changes, we will notify you
              through the app or by email before the changes take effect. The &quot;Last updated&quot; date at the top
              of this page indicates when the policy was most recently revised. Continued use of the Service after
              changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2>13. Contact Us</h2>
            <p>
              If you have questions, concerns, or requests regarding this Privacy Policy or your personal data,
              contact us at:
            </p>
            <ul>
              <li><strong>Email:</strong>{" "}
                <a href="mailto:support@kichacha.com" className="font-medium text-[var(--kichacha-primary)] hover:underline">
                  support@kichacha.com
                </a>
              </li>
              <li><strong>App name:</strong> Kichacha</li>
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
            <Link href="/terms" className="hover:text-[var(--kichacha-primary)] hover:underline">Terms of Service</Link>
            <Link href="/child-safety-standards" className="hover:text-[var(--kichacha-primary)] hover:underline">Child Safety Standards</Link>
            <Link href="/account-deletion" className="hover:text-[var(--kichacha-primary)] hover:underline">Delete Account</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
