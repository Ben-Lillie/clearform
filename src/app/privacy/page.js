import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata = {
  title: "Privacy Policy — ClearForm",
  description: "How ClearForm collects, uses, and protects your information.",
};

const LAST_UPDATED = "24 April 2026";
const CONTACT_EMAIL = "support@clearform.app";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-3xl mx-auto px-4 py-8">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to ClearForm
        </Link>

        <div className="inline-flex items-center gap-2 bg-primary-600 text-white px-3 py-1.5 rounded-lg mb-6">
          <FileText className="w-5 h-5" />
          <span className="font-bold">ClearForm</span>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: {LAST_UPDATED}</p>

        <div className="prose prose-sm max-w-none space-y-6 text-gray-700">
          <section>
            <p>
              This policy explains what information ClearForm collects when you use our service,
              how we use it, and the choices you have. It applies to the website at clearform.app
              and the ClearForm service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">What we collect</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Account information.</strong> If you sign in, we store your email address
                and a user identifier through our authentication provider.
              </li>
              <li>
                <strong>Uploaded forms.</strong> Images and PDF files you upload or photograph are
                sent to the Gemini AI service for analysis. We do not retain the uploaded file
                after the analysis completes.
              </li>
              <li>
                <strong>Analysis records.</strong> For each analysis we store a short record: the
                form name detected, the country, and the output language. This is used to show you
                your history and to improve the service. It does not include the original image.
              </li>
              <li>
                <strong>Billing information.</strong> If you subscribe, payment details are
                collected and processed by Stripe. We only receive a customer identifier and
                subscription status — we never see your card details.
              </li>
              <li>
                <strong>Technical data.</strong> Standard server logs (IP address, user agent,
                timestamps) used for security, abuse prevention, and debugging.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">How we use it</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>To provide the form analysis service you requested.</li>
              <li>To manage your account and subscription.</li>
              <li>To enforce rate limits and prevent abuse.</li>
              <li>To fix bugs, improve quality, and monitor reliability.</li>
              <li>To comply with legal obligations.</li>
            </ul>
            <p>We do not sell your data and we do not use it for advertising.</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Third-party processors</h2>
            <p>
              ClearForm uses the following services to operate. Each has its own privacy policy:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Google (Gemini API)</strong> — processes uploaded form images to generate
                the plain-language guide.
              </li>
              <li>
                <strong>Supabase</strong> — authentication and database storage for account and
                analysis records.
              </li>
              <li>
                <strong>Stripe</strong> — subscription billing and payment processing.
              </li>
              <li>
                <strong>Vercel</strong> — hosting and request serving.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">How long we keep it</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Uploaded files: not retained after analysis returns.</li>
              <li>Analysis records and account data: until you delete your account.</li>
              <li>Billing records: retained for the period required by tax and accounting law.</li>
              <li>Server logs: typically 30 days.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Your rights</h2>
            <p>
              Depending on where you live, you may have the right to access, correct, export, or
              delete your personal data, and to object to or restrict certain processing. To make
              a request, email us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary-600 hover:underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Children</h2>
            <p>
              ClearForm is not directed at children under 13 and we do not knowingly collect their
              personal information.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Changes</h2>
            <p>
              We may update this policy from time to time. Material changes will be communicated
              through the service. The &quot;Last updated&quot; date above reflects the most
              recent revision.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
            <p>
              Questions about this policy? Email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary-600 hover:underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 text-center text-xs text-gray-400 space-x-3">
          <Link href="/terms" className="hover:text-gray-600">Terms of Service</Link>
          <span>·</span>
          <Link href="/pricing" className="hover:text-gray-600">Pricing</Link>
          <span>·</span>
          <Link href="/" className="hover:text-gray-600">Home</Link>
        </div>
      </div>
    </div>
  );
}
