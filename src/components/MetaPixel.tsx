"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const PIXEL_ID = "1730386855111293";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

export function trackInitiateCheckout() {
  window.fbq?.("track", "InitiateCheckout", {
    content_name: "1000+ Frontend & Full-Stack Interview Questions & Answers",
    currency: "INR",
    value: 349,
  });
}

export function MetaPixel() {
  const pathname = usePathname();

  useEffect(() => {
    window.fbq?.("track", "PageView");
  }, [pathname]);

  useEffect(() => {
    const handleCheckoutClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      const checkoutLink = target.closest<HTMLAnchorElement>('a[href="https://rzp.io/rzp/bFbXw2Yp"]');
      if (checkoutLink) trackInitiateCheckout();
    };
    document.addEventListener("click", handleCheckoutClick);
    return () => document.removeEventListener("click", handleCheckoutClick);
  }, []);

  return <Script id="meta-pixel" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: `
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
    n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
    n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window, document,'script',
    'https://connect.facebook.net/en_US/fbevents.js');
    fbq('init', '${PIXEL_ID}');
    fbq('track', 'PageView');
  ` }} />;
}
