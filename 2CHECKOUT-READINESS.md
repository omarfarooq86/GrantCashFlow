# 2Checkout application readiness

Reviewed September 15, 2026. Website: https://www.grantcashflow.com.

> **Update — September 29, 2026:** payment processing has moved from Paddle to
> **Stripe**. Statements below describing Paddle as the live processor are
> historical and no longer accurate. The privacy and refund policies no longer
> reference 2Checkout. The 2Checkout analysis itself is retained as a record of
> the review performed on that date.

## Status

The repository has been updated for a clearer and more accurate website review. This is not an approval or certification. Published to the live domain on September 16, 2026 (commit 7f5017e, Vercel deployment dpl_UbbsmA95E9TUvNqrEQwVAduqpg1A). *(At the time of writing)* payment processing remained the existing Paddle integration; no active 2Checkout relationship is claimed. Paddle has since been replaced by Stripe — see the update note above. A working 2Checkout checkout, verified notifications, and subscription lifecycle require the merchant account and product configuration.

## Verified official guidance

- [Account activation](https://docs.2checkout.com/get-started/getting-started/activate-your-account): manual underwriting, business and ownership verification, actual business information, financial information, payout details, and product access for review. SaaS review requires working product access instructions, normally a username and password. The guide explicitly excludes virtual boxes and P.O. boxes for the registered business address. Confirm acceptable documentation for a Wyoming LLC operating from Pakistan with underwriting.
- [Acceptable Use Policy](https://www.2checkout.com/legal/acceptance/): misleading claims and endorsements are prohibited. Categories include financial services, government services, and charitable organizations/crowdfunding. Selling your own software to nonprofits is a different activity, but this distinction is an interpretation, not an eligibility decision. Describe your actual product and customer base; do not obscure its grant-related purpose. The list is non-exhaustive and 2Checkout retains discretion.
- [Refund policy guidance](https://docs.2checkout.com/product-catalog/product-catalog/sample-refund-policy): disclose refund handling on the product or checkout page. A blanket no-refund policy is discouraged; 2Checkout can issue refunds. The documentation does not establish a universal 30-day money-back guarantee requirement.
- [Delivery guidance](https://docs.2checkout.com/product-catalog/product-catalog/product-delivery-information-sample): explain delivery for the kind of product being sold. This site supplies account-based software access.
- [Privacy policy guidance](https://docs.2checkout.com/product-catalog/product-catalog/sample-privacy-policy): describe how personal information is used. A generic order-only template would not describe this product's AI processing accurately.
- [Product information](https://docs.2checkout.com/product-catalog/product-catalog/electronic-products-and-subscription-plans/mandatory-product-info): configure product, price, currency, billing interval, and tax treatment consistently with your site.
- [2Checkout shopper terms](https://www.2checkout.com/legal/terms/) and [refund policy](https://www.2checkout.com/legal/refund/): apply as appropriate to orders actually processed through 2Checkout. The site's policies preserve applicable provider and mandatory consumer rights.

## Seller information supplied by owner

- Legal seller: omar & associates LLC
- Product: GrantCashFlow
- Contact: contact@grantcashflow.com; +1 (307) 445-3714
- Registered-agent address: 30 N Gould St Ste R, Sheridan, WY 82801, United States
- Operating address: H#213 A, Street #01, Mohallah Salamatpura, Darogawala, Lahore, Pakistan

The website labels the addresses separately. Verify exact legal spelling against formation and tax records. The operating address was supplied for public use. Personal identity documents, bank details, and tax identifiers should be supplied through the official application, not published on the website.

## Findings and changes

| Finding | Repository change |
| --- | --- |
| No clear public seller identity/contact page | Added `/contact`, operator details, phone, email, and both accurately labeled addresses |
| Missing digital delivery/access explanation | Added `/delivery`, activation timing, browser requirements, non-delivery support, and PDF limitations |
| Refund and privacy pages named different processors | Removed contradictory exclusivity claims; privacy identifies actual Paddle integration and DeepSeek AI processing; future 2Checkout references are conditional |
| Legal/support addresses used .ai and .com inconsistently | Public policy contacts now use the supplied contact@grantcashflow.com |
| Terms said fees were non-refundable despite refund exceptions | Terms now incorporate the refund policy; policy retains existing 7-day accidental-renewal and outage exceptions, adds non-delivery, and preserves statutory rights |
| Currency, annual charge, renewal, and trial disclosures fragmented | Added shared purchase information to home pricing, pricing page, and checkout; annual price is USD 144 rather than an apparent USD 12 monthly charge |
| No-card marketing contradicted signup checkout | Registration now leads to the existing card-free organization trial; paid subscription is a separate choice |
| Google signup bypassed the visible terms checkbox | Both visible signup methods require the checkbox; email registration API also checks acceptance. This is not a complete server-side OAuth consent audit trail |
| Pricing could show an indefinite Paddle loading spinner | Public prices render on the server and do not depend on the payment SDK |
| Annual plan advertised 150 AI actions; backend uses 100 | Both paid plans now disclose 100 drafts and 100 scores per 30-day usage period |
| Features advertised without matching implementation | Removed or clarified invitations/comments, budget auto-calculation, automatic deadline emails, and PDF text analysis across key sales pages, documentation, support prompt, and machine-readable summary |
| Unsupported performance, funding, and testimonial claims | Softened funding/performance promises; preserved the local homepage's prior testimonial removal and removed the remaining nonprofit-page testimonial. The live homepage still had testimonials when inspected |
| Selecting a plan could enable paid access without payment | Removed client-side entitlement mutation and disabled the two public direct-upgrade endpoints; payment-provider confirmation is required |
| Cancellation instructions lacked a Settings control | Added Manage Billing and email fallback; corrected the Paddle portal endpoint and response field using its official docs |
| Portal fallback linked billing by an unverified account email | Portal now uses the existing organization-linked customer ID only; no email lookup that might expose another customer's billing |

## Before submitting the application

1. Deploy the changes and verify the actual public URLs `/`, `/about`, `/contact`, `/pricing`, `/delivery`, `/refund`, `/privacy`, `/terms`, `/register`, and `/demo` over HTTPS without reviewer login restrictions on public pages.
2. Confirm the support mailbox receives and sends mail, the phone is reachable, and the stated refund review/processing commitments can be honored. Verify the email service's sender domain separately.
3. Provide accurate LLC formation/ownership and tax documentation, signatory and qualifying owner identity documents, and current proof of address as requested. The activation guide calls out owners with 10% or more ownership/control and recent address evidence. Do not substitute the agent address for your actual operating/residential location.
4. Give underwriting a working reviewer account with synthetic sample data, access instructions, and an explanation of grant discovery, drafting, scoring, and export. A public demo alone may not meet the SaaS access requirement. Do not give access to real customer documents.
5. Explain the business accurately: sale of your own browser-based grant-preparation software; no donations, loan brokerage, grant awards, or application submission fees. Ask underwriting to confirm product eligibility if there is doubt.
6. Configure USD 18 monthly and USD 144 annual products, taxes, renewal disclosures, refund behavior, and the intended trial model consistently. Avoid stacking an additional processor trial accidentally after the separate application trial.
7. After approval/account configuration, integrate 2Checkout hosted checkout and authenticated order/subscription notifications. Test successful, pending, failed, duplicate, refunded, canceled, renewed, and expired orders. Verify that paid access is granted only to the correct account after a trusted event and that refunds/cancellation change access as intended.
8. Check updated policy language against your actual operating practices, including the existing 30-day deletion/export promises and applicable customer rights. Do not promise certifications or AI-provider training restrictions without evidence.

## Remaining technical limitations

- No 2Checkout merchant credentials, catalog, webhook, or checkout has been configured or tested. Paddle subscriptions are not automatically transferable to 2Checkout.
- Existing trial expiry and usage enforcement need further hardening: the usage helper bases allowances on plan tier, and several AI endpoints have their own behavior. The dashboard's expired-trial banner is not a complete server-side access-control system.
- Existing payment webhook attribution and event deduplication deserve a separate production hardening pass. A server-issued checkout reference and persistent event log are preferable to client-supplied organization IDs and in-memory deduplication.
- End-to-end account creation, AI generation, email delivery, payment, renewal, refund, cancellation, and data deletion were not performed against production accounts.
- Competitor pricing/features in editorial content have not been independently re-researched. Verify or remove unsupported comparative claims before publishing them as current facts.
- The local repository and live homepage differed at the start. The reviewed changes were deployed and explicitly promoted to production on September 16, 2026.

## Validation

- `node scripts/check-billing-safety.cjs`: 10 passing isolated handler checks, including authentication, refusal of unpaid upgrades, correct portal request/response, and provider failures. No real payments or database writes.
- `node node_modules/typescript/bin/tsc --noEmit`: passed.
- `git diff --check`: passed.
- ESLint was unavailable in the installed dependency tree; an attempted invocation could not resolve it from the offline npm cache.

- `npm run build -- --webpack`: passed, including TypeScript and generation of 49 pages. Default Turbopack build was blocked by external Google font downloads.
- Browser checks: contact, pricing, signup, delivery, refund, privacy, and terms loaded without public-page login restrictions. Contact and pricing were visually inspected; mobile contact text wrapped without document overflow. Both signup buttons were disabled before consent.
- The existing Next.js middleware-convention deprecation warning remains.

## Live deployment verification — September 16, 2026

Vercel build succeeded and deployment dpl_UbbsmA95E9TUvNqrEQwVAduqpg1A was promoted to production. Live homepage, contact, delivery, pricing, refund, privacy, and terms pages returned HTTP 200 at their intended URLs and contained the new business details. Contact page was also verified in the browser. Prior deployment: dpl_7HXpL2QS19d8TuJoqpxjQ1JKeuFW.
