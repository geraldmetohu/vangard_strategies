"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const COOKIE_KEY = "vangard-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const savedPreference = window.localStorage.getItem(COOKIE_KEY);
    setVisible(!savedPreference);
  }, []);

  const acceptCookies = () => {
    window.localStorage.setItem(COOKIE_KEY, "accepted");
    setVisible(false);
  };

  if (!visible) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[60] rounded-2xl border border-white/15 bg-[#020617]/95 p-4 text-white shadow-2xl backdrop-blur md:left-auto md:max-w-md">
      <p className="text-sm leading-relaxed text-slate-200">
        We use essential cookies to support secure site functionality and improve usability. Read our{" "}
        <Link href="/cookies" className="font-semibold text-[#cbed8f] underline">
          Cookie Policy
        </Link>{" "}
        for more details.
      </p>
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={acceptCookies}
          className="rounded-full bg-green-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-green-600"
        >
          Accept
        </button>
        <Link href="/privacy" className="text-sm text-slate-300 underline">
          Privacy Policy
        </Link>
      </div>
    </div>
  );
}
