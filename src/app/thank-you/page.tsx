import type { Metadata } from "next";
import { Suspense } from "react";
import { ThankYouGate } from "@/components/ThankYouGate";

export const metadata: Metadata = {
  title: "Your Frontend & Full-Stack eBook Is Ready",
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return <Suspense fallback={<main className="delivery-page"><section className="restricted-card"><span className="delivery-eyebrow">CHECKING ACCESS</span><h1>Preparing your download…</h1></section></main>}><ThankYouGate /></Suspense>;
}
