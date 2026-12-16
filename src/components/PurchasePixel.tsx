"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function PurchasePixel() {
  const params = useSearchParams();

  useEffect(() => {
    const key = "frontend-vault-purchase-tracked";
    const paymentId = params.get("razorpay_payment_id") || params.get("payment_id") || undefined;
    if (window.localStorage.getItem(key)) return;
    window.fbq?.("track", "Purchase", { content_name: "1000+ Full-Stack Interview eBook + 505 DSA Handbook", value: 199, currency: "INR" }, paymentId ? { eventID: paymentId } : undefined);
    window.localStorage.setItem(key, "1");
  }, [params]);

  return null;
}
