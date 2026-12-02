"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CONSENT_KEY } from "@/lib/analytics";

const GA = process.env.NEXT_PUBLIC_GA4_ID;
const GTM = process.env.NEXT_PUBLIC_GTM_ID;
const PIXEL = process.env.NEXT_PUBLIC_META_PIXEL_ID;

function inject(id: string, src?: string, inline?: string) {
  if (document.getElementById(id)) return;
  const s = document.createElement("script");
  s.id = id;
  s.async = true;
  if (src) s.src = src;
  if (inline) s.text = inline;
  document.head.appendChild(s);
}

function loadAnalytics() {
  window.dataLayer = window.dataLayer || [];
  if (GTM) {
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    inject("gtm", `https://www.googletagmanager.com/gtm.js?id=${GTM}`);
  }
  if (GA) {
    inject("ga4", `https://www.googletagmanager.com/gtag/js?id=${GA}`);
    inject(
      "ga4-init",
      undefined,
      `window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config','${GA}',{anonymize_ip:true});`
    );
  }
  if (PIXEL) {
    inject(
      "meta-pixel",
      undefined,
      `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL}');fbq('track','PageView');`
    );
  }
}

/** Shown only when at least one analytics ID is configured. */
export function Consent() {
  const [show, setShow] = useState(false);
  const configured = Boolean(GA || GTM || PIXEL);

  useEffect(() => {
    if (!configured) return;
    let v: string | null = null;
    try {
      v = localStorage.getItem(CONSENT_KEY);
    } catch {}
    if (v === "granted") loadAnalytics();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from browser-only state (URL, storage, device) after hydration
    else if (v !== "denied") setShow(true);
  }, [configured]);

  if (!show) return null;
  const decide = (granted: boolean) => {
    try {
      localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
    } catch {}
    if (granted) loadAnalytics();
    setShow(false);
  };

  return (
    <div role="region" aria-label="Cookie consent" className="fixed inset-x-3 bottom-24 z-50 mx-auto max-w-xl rounded-2xl bg-paper p-5 text-graphite shadow-[0_20px_50px_-15px_rgb(0_0_0/0.5)] lg:bottom-6">
      <p className="text-[0.95rem] leading-relaxed">
        We use anonymous analytics to see which pages help students most. No names, numbers or form details are ever shared.{" "}
        <Link href="/privacy/" className="underline">Privacy</Link>
      </p>
      <div className="mt-4 flex gap-2">
        <button className="btn btn-primary !min-h-10 !py-2" onClick={() => decide(true)}>Allow analytics</button>
        <button className="btn btn-ghost-light !min-h-10 !py-2" onClick={() => decide(false)}>Decline</button>
      </div>
    </div>
  );
}
