import { BusinessDetails } from "@/components/business-details";
import { LegalLinks } from "@/components/legal-links";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { auth } from "@/lib/auth";

export const metadata = {
  title: "Terms of Service — GrantCashFlow AI",
  description: "Terms and conditions for using GrantCashFlow AI.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const session = await auth();

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-[#faf8f4]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl">
            <Sparkles className="h-6 w-6 text-primary" />
            GrantCashFlow
          </Link>
          <div className="flex items-center gap-3">
            {session ? (
              <Link href="/dashboard">
                <Button>Dashboard</Button>
              </Link>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost">Sign In</Button>
                </Link>
                <Link href="/register">
                  <Button>Start Free Trial</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="flex-1 mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight">Terms of Service</h1>
        <p className="mt-2 text-sm text-zinc-500">
          Last updated: September 15, 2026
        </p>

        <div className="mt-10 space-y-10 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">1. Acceptance of Terms</h2>
            <p className="mt-3">
              GrantCashFlow is operated by omar &amp; associates LLC. By accessing or using GrantCashFlow AI (&ldquo;GrantCashFlow,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;)
              available at www.grantcashflow.com (the &ldquo;Service&rdquo;), you agree to be bound
              by these Terms of Service (&ldquo;Terms&rdquo;). If you do not agree to these Terms, you may not
              access or use the Service.
            </p>
            <p className="mt-3">
              By using the Service, you represent that you are at least 18 years of age and have the legal
              capacity to enter into a binding contract. If you are using the Service on behalf of an
              organization, you represent that you have the authority to bind that organization to these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">2. Description of Service</h2>
            <p className="mt-3">
              GrantCashFlow is an AI-powered grant writing and management platform designed for nonprofit
              organizations. Our Service includes:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>AI-powered grant discovery and matching</li>
              <li>AI-assisted grant proposal generation based on user-provided information</li>
              <li>Grant deadline tracking and calendar management</li>
              <li>Document storage and management</li>
              <li>Proposal editing and export</li>
            </ul>
            <p className="mt-3">
              We reserve the right to modify, suspend, or discontinue any aspect of the Service at any time
              with reasonable notice.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">3. Account Registration</h2>
            <p className="mt-3">
              To access certain features, you must register for an account. You agree to:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>Provide accurate, current, and complete registration information.</li>
              <li>Maintain and promptly update your account information.</li>
              <li>Keep your password confidential and be responsible for all activity under your account.</li>
              <li>Notify us immediately of any unauthorized use of your account.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">4. Subscription and Payment</h2>
            <p className="mt-3">
              GrantCashFlow offers a 14-day free trial and paid subscription plans. A card-free trial does not automatically convert into a paid subscription. By selecting a paid plan, you agree to
              pay the fees associated with that plan. Fees are billed in advance on a monthly or annual basis
              in USD. Applicable taxes and your final total are disclosed before payment. Refunds are available under our <Link href="/refund" className="underline">Refund &amp; Cancellation Policy</Link> and applicable law.
            </p>
            <p className="mt-3">
              We may change our fees with 30 days&apos; notice. Continued use of the Service after a fee
              change constitutes acceptance of the new fees. Authorized subscriptions renew automatically at the disclosed monthly or annual interval until canceled. You may cancel through Account Settings → Manage Billing or by emailing contact@grantcashflow.com before your next renewal;
              cancellation takes effect at the end of the current billing period.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">5. AI-Generated Content</h2>
            <p className="mt-3">You purchase software access, not a grant award, donation, application submission, or financial advice. We are not a government agency or grant-making body and do not collect or distribute grant funds. See our <Link href="/delivery" className="underline">digital delivery policy</Link> for access timing and system requirements.</p>
            <p className="mt-3">
              GrantCashFlow uses artificial intelligence (AI) to generate grant proposal drafts based on
              information you provide. You acknowledge and agree that:
            </p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>AI-generated content is a starting point and requires human review before submission.</li>
              <li>We do not guarantee that AI-generated proposals will result in grant awards.</li>
              <li>You are solely responsible for reviewing, editing, and verifying the accuracy of all AI-generated content before submitting it to any grant-making organization.</li>
              <li>AI models may occasionally produce inaccurate, incomplete, or inappropriate content. You should independently verify all factual claims, budget figures, and compliance requirements.</li>
              <li>We are not liable for any consequences arising from the use of AI-generated content, including rejected applications, missed deadlines, or funding decisions.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">6. User Content and Data</h2>
            <p className="mt-3">
              You retain all ownership rights to the content and data you upload to or create within the
              Service (&ldquo;User Content&rdquo;). By using the Service, you grant us a limited license to use
              your User Content solely for the purpose of providing and improving the Service to you.
            </p>
            <p className="mt-3">
              You represent that you have all necessary rights to upload and use your User Content and that
              it does not violate any third-party rights or applicable laws.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">7. Acceptable Use</h2>
            <p className="mt-3">You agree not to:</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>Use the Service for any unlawful purpose or in violation of any applicable laws.</li>
              <li>Attempt to gain unauthorized access to any part of the Service or its related systems.</li>
              <li>Interfere with or disrupt the Service or servers connected to the Service.</li>
              <li>Use the Service to generate fraudulent, deceptive, or misleading content.</li>
              <li>Resell, sublicense, or commercially exploit the Service without our express permission.</li>
              <li>Use automated means (bots, scrapers) to access the Service without authorization.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">8. Intellectual Property</h2>
            <p className="mt-3">
              The Service and its original content (excluding User Content), features, and functionality are
              owned by GrantCashFlow and are protected by copyright, trademark, and other intellectual property
              laws. Our name, logo, and product names are trademarks of GrantCashFlow. You may not use them
              without our prior written permission.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">9. Third-Party Services</h2>
            <p className="mt-3">
              The Service may integrate with or link to third-party services. We do not control and are not
              responsible for these third-party services. Your use of third-party services is subject to
              their respective terms and policies.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">10. Limitation of Liability</h2>
            <p className="mt-3">
              To the fullest extent permitted by law, GrantCashFlow and its officers, directors, employees, and
              agents shall not be liable for any indirect, incidental, special, consequential, or punitive
              damages, including but not limited to lost profits, lost revenue, lost data, or costs of
              procurement of substitute services, arising out of or relating to these Terms or your use of
              the Service.
            </p>
            <p className="mt-3">
              Our total liability for any claim arising out of or relating to these Terms or the Service
              shall not exceed the amount paid by you to GrantCashFlow in the twelve (12) months preceding the
              claim.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">11. Disclaimer of Warranties</h2>
            <p className="mt-3">
              The Service is provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis without warranties
              of any kind, either express or implied. We do not warrant that the Service will be
              uninterrupted, error-free, secure, or free of viruses or other harmful components. We
              disclaim all warranties, including implied warranties of merchantability, fitness for a
              particular purpose, and non-infringement.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">12. Indemnification</h2>
            <p className="mt-3">
              You agree to indemnify, defend, and hold harmless GrantCashFlow and its officers, directors,
              employees, and agents from any claims, damages, losses, liabilities, and expenses (including
              reasonable attorneys&apos; fees) arising from your use of the Service, your User Content, or
              your violation of these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">13. Termination</h2>
            <p className="mt-3">
              We may terminate or suspend your account at any time, with or without cause, with reasonable
              notice. Upon termination, your right to use the Service will immediately cease. We will
              provide you the opportunity to export your data within 30 days of termination.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">14. Governing Law</h2>
            <p className="mt-3">
              These Terms shall be governed by and construed in accordance with the laws of the State of
              Wyoming, without regard to its conflict of law provisions. Any disputes arising under these
              Terms shall be resolved exclusively in the courts located in Wyoming, subject to mandatory consumer rights and jurisdiction rules that apply where you live. Nothing in these Terms excludes rights or remedies that cannot lawfully be excluded.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">15. Changes to Terms</h2>
            <p className="mt-3">
              We reserve the right to modify these Terms at any time. We will notify you of material
              changes by email or through the Service. Your continued use of the Service after such
              modifications constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">16. Contact</h2>
            <p className="mt-3">
              If you have questions about these Terms, please contact us at:
            </p>
            <p className="mt-2">
              Email:{" "}
              <a href="mailto:contact@grantcashflow.com" className="text-primary underline">
                contact@grantcashflow.com
              </a>
            </p>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t px-4 py-10"><LegalLinks /><div className="mx-auto mt-8 max-w-3xl"><BusinessDetails /></div></footer>
    </div>
  );
}
