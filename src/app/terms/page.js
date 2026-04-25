import Link from "next/link";
import { ArrowLeft, FileText } from "lucide-react";

export const metadata = {
  title: "Terms of Service — ClearForm",
  description: "The rules for using ClearForm.",
};

const LAST_UPDATED = "24 April 2026";
const CONTACT_EMAIL = "support@clearform.app";

export default function TermsPage() {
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

        <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
        <p className="text-sm text-gray-500 mb-8">Last updated: {LAST_UPDATED}</p>

        <div className="prose prose-sm max-w-none space-y-6 text-gray-700">
          <section>
            <p>
              These terms govern your use of ClearForm. By using the service you agree to them. If
              you do not agree, please do not use the service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">The service</h2>
            <p>
              ClearForm uses AI to produce plain-language guides from uploaded government and
              official forms. The guides are an aid to understanding, not legal, immigration, or
              tax advice. Always verify important details with the issuing agency.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Eligibility</h2>
            <p>
              You must be at least 13 years old to use ClearForm. If you use it on behalf of an
              organisation, you represent that you have authority to bind that organisation to
              these terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Accounts</h2>
            <p>
              You are responsible for the activity on your account and for keeping your login
              credentials secure. Notify us at{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary-600 hover:underline">
                {CONTACT_EMAIL}
              </a>{" "}
              if you suspect unauthorised use.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Subscriptions and billing</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Pro subscriptions are billed in advance on a recurring basis at the price shown on
                the pricing page. Subscriptions renew automatically until cancelled.
              </li>
              <li>
                You can cancel at any time from your account. Cancellation takes effect at the end
                of the current billing period. We do not offer pro-rated refunds for partial
                periods except where required by law.
              </li>
              <li>
                Payments are processed by Stripe. Taxes may apply based on your location.
              </li>
              <li>
                We may change pricing with reasonable notice before the change takes effect for
                your subscription.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Acceptable use</h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Use the service for anything unlawful or to attempt fraud.</li>
              <li>
                Upload content you do not have the right to upload, or that contains malware,
                offensive material, or another person&apos;s sensitive information without
                permission.
              </li>
              <li>
                Abuse, overload, reverse-engineer, or circumvent rate limits or access controls.
              </li>
              <li>Resell the service without our written permission.</li>
            </ul>
            <p>
              We may suspend or terminate accounts that violate these rules.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Your content</h2>
            <p>
              You keep all rights to forms and files you upload. You grant ClearForm a limited,
              revocable licence to process those files solely to provide the analysis you
              requested. See the{" "}
              <Link href="/privacy" className="text-primary-600 hover:underline">
                Privacy Policy
              </Link>{" "}
              for how uploads are handled.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">AI output disclaimer</h2>
            <p>
              Guides are generated by an AI model and may be incomplete, outdated, or incorrect.
              They are <strong>not</strong> a substitute for professional advice from a lawyer,
              accountant, immigration adviser, or the government agency that issued the form. Do
              not submit a government form based solely on the output of ClearForm without
              checking the form itself and the agency&apos;s official instructions.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Service availability</h2>
            <p>
              We work to keep the service running but we do not guarantee uninterrupted
              availability. The service is provided &quot;as is&quot; and &quot;as available&quot;
              without warranties of any kind.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Limitation of liability</h2>
            <p>
              To the maximum extent permitted by law, ClearForm will not be liable for indirect,
              incidental, special, or consequential damages, or for lost profits, revenue, or
              data. Our total liability for any claim is limited to the amount you paid for the
              service in the 12 months before the claim arose.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Termination</h2>
            <p>
              You can stop using the service and cancel your subscription at any time. We may
              suspend or terminate access if you breach these terms. Sections that by their nature
              should survive termination will do so.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Changes to these terms</h2>
            <p>
              We may update these terms from time to time. Material changes will be communicated
              through the service. Continued use after an update means you accept the revised
              terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-gray-900">Contact</h2>
            <p>
              Questions? Email{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary-600 hover:underline">
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 text-center text-xs text-gray-400 space-x-3">
          <Link href="/privacy" className="hover:text-gray-600">Privacy Policy</Link>
          <span>·</span>
          <Link href="/pricing" className="hover:text-gray-600">Pricing</Link>
          <span>·</span>
          <Link href="/" className="hover:text-gray-600">Home</Link>
        </div>
      </div>
    </div>
  );
}
