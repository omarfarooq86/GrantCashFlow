import { BusinessDetails } from "@/components/business-details";
import { LegalLinks } from "@/components/legal-links";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { auth } from "@/lib/auth";

export const metadata = {
  title: "Privacy Policy — GrantCashFlow AI",
  description: "How GrantCashFlow collects, uses, and protects your data.",
  alternates: { canonical: "/privacy" },
};

export default async function PrivacyPage() {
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
        <h1 className="text-3xl font-bold tracking-tight">Privacy Policy</h1>
        <p className="mt-2 text-sm text-zinc-500">
          Last updated: September 15, 2026
        </p>

        <div className="mt-10 space-y-10 text-sm leading-7 text-zinc-700 dark:text-zinc-300">
          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">1. Introduction</h2>
            <p className="mt-3">
              omar &amp; associates LLC operates GrantCashFlow AI (&ldquo;GrantCashFlow,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) respects your privacy and is committed
              to protecting it through our compliance with this policy. This policy describes the types of
              information we may collect from you or that you may provide when you use our grant writing
              and management platform (the &ldquo;Service&rdquo;) and our practices for collecting, using,
              maintaining, protecting, and disclosing that information.
            </p>
            <p className="mt-3">
              This policy applies to information we collect on the Service, in email and other electronic
              communications between you and GrantCashFlow, and when you use our public demo or support chat.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">2. Information We Collect</h2>
            <p className="mt-3 font-medium">Information You Provide to Us:</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>Account information: name, email address, and password when you register.</li>
              <li>Organization information: nonprofit name, EIN/tax ID, mission statement, annual budget, and service area.</li>
              <li>Document uploads: 501(c)(3) determination letters, IRS Form 990, past grant proposals, board lists, and financial documents.</li>
              <li>Grant application content: answers to questionnaires, AI-generated proposal drafts, budget data, and submission records.</li>
              <li>Communication data: information you provide when contacting support or providing feedback.</li>
            </ul>
            <p className="mt-3 font-medium">Information Collected Automatically:</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>Usage data: pages visited, features used, time spent, and actions taken within the Service.</li>
              <li>Device data: browser type, operating system, device type, and IP address.</li>
              <li>Cookie data: we use essential cookies for authentication and analytics to understand website use. The current site uses Vercel Web Analytics. You can block cookies in your browser, but blocking essential cookies can prevent sign-in.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">3. How We Use Your Information</h2>
            <p className="mt-3">We use the information we collect to:</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>Provide, maintain, and improve our Service, including AI-powered grant writing and matching.</li>
              <li>Generate personalized grant proposals using your organization&apos;s data and documents.</li>
              <li>Send administrative information, such as account updates, security alerts, and support messages.</li>
              <li>Send deadline reminders, grant match notifications, and other Service-related communications.</li>
              <li>Analyze usage patterns to improve our product and user experience.</li>
              <li>Comply with legal obligations and enforce our Terms of Service.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">4. How We Share Your Information</h2>
            <p className="mt-3">We do not sell your personal information. We may share your information:</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li><strong>With service providers:</strong> We use third-party services for hosting (Vercel), database storage (Supabase), email delivery (Resend), payment processing through the provider identified at checkout, and AI processing (DeepSeek for proposal generation, scoring, research, and support chat). These providers only receive the data necessary to perform their functions.</li>
              <li><strong>With AI providers:</strong> When you use our AI proposal generation, your organization information and questionnaire answers are sent to our AI provider to generate drafts. Text from supported documents and prompts may also be sent. Avoid including sensitive personal data that is not needed for your draft. Provider processing and retention are governed by the applicable service arrangements.</li>
              <li><strong>For legal reasons:</strong> We may disclose information if required by law, regulation, legal process, or governmental request.</li>
              <li><strong>With your consent:</strong> We may share information for any other purpose with your explicit consent.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">5. Data Security</h2>
            <p className="mt-3">
              We implement industry-standard security measures to protect your information, including
              password hashing and access checks. However, no method of electronic storage or transmission is 100% secure.
              We cannot guarantee absolute security of your data.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">6. Data Retention</h2>
            <p className="mt-3">
              We retain your account information, organization data, documents, and proposals for as long
              as your account is active. You may request deletion of your data at any time by contacting us.
              We will delete or anonymize your data within 30 days of account closure, except where we are
              required to retain it by law.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">7. Your Rights</h2>
            <p className="mt-3">Depending on your location, you may have the right to:</p>
            <ul className="mt-2 list-disc pl-6 space-y-1">
              <li>Access the personal data we hold about you.</li>
              <li>Correct inaccurate or incomplete data.</li>
              <li>Request deletion of your data.</li>
              <li>Object to or restrict certain processing activities.</li>
              <li>Export your data in a portable format.</li>
              <li>Withdraw consent where processing is based on consent.</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, please contact us at{" "}
              <a href="mailto:contact@grantcashflow.com" className="text-primary underline">
                contact@grantcashflow.com
              </a>.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">8. Children&apos;s Privacy</h2>
            <p className="mt-3">
              Our Service is not directed to individuals under the age of 18. We do not knowingly collect
              personal information from children. If you believe a child has provided us with personal
              information, please contact us and we will delete it.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">9. Changes to This Policy</h2>
            <p className="mt-3">
              We may update this Privacy Policy from time to time. We will notify you of material changes
              by email or through the Service. Your continued use of the Service after such modifications
              constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">10. Payment information and international processing</h2>
            <p className="mt-3">Payment details are entered into the payment provider&apos;s checkout. We receive account, order, subscription, and transaction references to deliver access and manage billing; our application does not store full card numbers or card security codes. Paddle currently powers the existing payment integration. Where an order uses 2Checkout (Verifone), its privacy notice applies to its processing of that order.</p>
            <p className="mt-3">Our business is registered in the United States and operates from Pakistan. Our service providers may process data in other countries. Where required, transfers must use applicable legal safeguards. Depending on your location, we process data to perform our service agreement, comply with legal obligations, support legitimate interests such as security, or act on consent where required. You may lodge a complaint with your local data protection authority.</p>
          </section>
          <section>
            <h2 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100">11. Contact Us</h2>
            <p className="mt-3">
              If you have questions about this Privacy Policy, please contact us at:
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
