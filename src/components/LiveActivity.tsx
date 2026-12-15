"use client";

import { useEffect, useState } from "react";
import { recentBuyers } from "@/data/recentBuyers";

export function LiveActivity() {
  const [visible, setVisible] = useState(false);
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => { const first = window.setTimeout(() => setVisible(true), 8000); const cycle = window.setInterval(() => { setIndex((value) => (value + 1) % recentBuyers.length); setVisible(true); }, 28000); return () => { window.clearTimeout(first); window.clearInterval(cycle); }; }, []);
  if (!visible || dismissed) return null;
  const buyer = recentBuyers[index];
  return <aside className="live-activity bottom-20 md:bottom-24 left-3 z-40" aria-live="polite"><button className="live-close" aria-label="Dismiss notification" onClick={() => setDismissed(true)}>×</button><div className="buyer-avatar">{buyer.initials}<span className="pulse-dot" /></div><div><div className="live-label"><span>LIVE</span><b>✓</b></div><strong>{buyer.city}</strong><p>{buyer.label}</p></div></aside>;
}
