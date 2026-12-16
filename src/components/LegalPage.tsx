import Link from "next/link";

export function LegalPage({ title, eyebrow, children }: { title: string; eyebrow: string; children: React.ReactNode }) {
  return <main className="legal-page"><article className="legal-card"><Link className="legal-back" href="/">← Back to SteelMind</Link><span className="delivery-eyebrow">{eyebrow}</span><h1>{title}</h1><p className="legal-updated">Last updated: December 2026</p>{children}<hr /><p>Questions? Contact <a href="mailto:support@steelmind.store">support@steelmind.store</a>.</p></article></main>;
}

export default LegalPage;
