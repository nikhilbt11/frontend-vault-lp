"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function PurchasePixel() {
  useEffect(() => {
    const key = "frontend-vault-purchase-tracked";
    if (window.sessionStorage.getItem(key)) return;
    window.fbq?.("track", "Purchase", { content_name: "1000+ Frontend & Full-Stack Interview Questions & Answers", value: 349, currency: "INR" });
    window.sessionStorage.setItem(key, "1");
  }, []);

  return null;
}
