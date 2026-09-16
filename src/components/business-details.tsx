import { BUSINESS } from "@/lib/business";

export function BusinessDetails() {
  return (
    <div className="space-y-2 text-sm leading-7">
      <p>GrantCashFlow is operated by <strong>{BUSINESS.name}</strong>.</p>
      <p><a className="underline" href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a></p>
      <p><a className="underline" href={`tel:${BUSINESS.phone}`}>{BUSINESS.displayPhone}</a></p>
      <p><strong>Registered-agent address:</strong><br />{BUSINESS.registeredAgentAddress}</p>
      <p><strong>Physical operating address:</strong><br />{BUSINESS.operatingAddress}</p>
      <p className="text-foreground/60">For product support, cancellation, or refunds, please use email. The registered-agent address is for legal correspondence.</p>
    </div>
  );
}
