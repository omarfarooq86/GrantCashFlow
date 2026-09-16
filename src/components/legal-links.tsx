import Link from "next/link";

export function LegalLinks() {
  return (
    <nav aria-label="Business and policies" className="flex flex-wrap justify-center gap-x-5 gap-y-3 text-sm">
      <Link href="/about" className="hover:underline">About</Link>
      <Link href="/contact" className="hover:underline">Contact</Link>
      <Link href="/pricing" className="hover:underline">Pricing</Link>
      <Link href="/delivery" className="hover:underline">Delivery</Link>
      <Link href="/refund" className="hover:underline">Refunds & cancellation</Link>
      <Link href="/privacy" className="hover:underline">Privacy</Link>
      <Link href="/terms" className="hover:underline">Terms</Link>
    </nav>
  );
}
