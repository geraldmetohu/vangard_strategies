// app/(storefront)/contact/ContactForm.tsx
"use client";

import { useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";
import { siteConfig } from "@/app/lib/site";

export default function ContactForm() {
  const searchParams = useSearchParams();
  const sectorName = searchParams.get("msg") ?? "";

  const generateDetailedMessage = (sector: string) =>
    `Hi Vangard Strategies,

I am interested in ${sector} services. I would like to receive detailed information about available packages, pricing, and how your solutions can be tailored to meet my business needs.

Thank you,
[Your Name]`;

  const initialMessage = sectorName
    ? generateDetailedMessage(sectorName)
    : "Hi,\n\nI would like to inquire about your services.\n\nThank you,\n[Your Name]";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [message, setMessage] = useState(initialMessage);
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setMessage(initialMessage);
  }, [initialMessage]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: "idle", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ fullName, email, address, message }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        throw new Error(data.error ?? "Unable to send your enquiry.");
      }

      if (data.delivery === "mailto" && data.mailtoUrl) {
        setStatus({
          type: "success",
          message: `Your email app is opening so you can send this enquiry to ${siteConfig.email}.`,
        });
        window.location.href = data.mailtoUrl;
      } else {
        setStatus({
          type: "success",
          message: "Your enquiry has been sent successfully. We will get back to you soon.",
        });
        setFullName("");
        setEmail("");
        setAddress("");
        setMessage(initialMessage);
      }
    } catch (error) {
      setStatus({
        type: "error",
        message: error instanceof Error ? error.message : "Unable to send your enquiry.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#070F2B] to-[#1B1A55] text-white py-16 px-6">
      <div className="container mx-auto max-w-2xl">
        <h1 className="text-5xl font-bold text-center">
          {sectorName || "Contact Us"}
        </h1>
        {sectorName && (
          <p className="mt-4 text-xl text-center">
            Get more information about {sectorName}
          </p>
        )}
        <p className="mt-4 text-center text-sm text-slate-200">
          Email: <a href={`mailto:${siteConfig.email}`} className="underline">{siteConfig.email}</a> | Phone:{" "}
          <a href={`tel:${siteConfig.phoneHref}`} className="underline">
            {siteConfig.phoneDisplay}
          </a>
        </p>
        <form onSubmit={handleSubmit} className="mt-8 space-y-6">
          {/* Full Name */}
          <div>
            <label htmlFor="fullName" className="block text-lg font-medium">
              Full Name
            </label>
            <input
              id="fullName"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 w-full rounded border border-gray-300 bg-gray-700 text-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-lg font-medium">
              Email
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded border border-gray-300 bg-gray-700 text-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          {/* Address */}
          <div>
            <label htmlFor="address" className="block text-lg font-medium">
              Address (Optional)
            </label>
            <input
              id="address"
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 w-full rounded border border-gray-300 bg-gray-700 text-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          {/* Message */}
          <div>
            <label htmlFor="message" className="block text-lg font-medium">
              Message
            </label>
            <textarea
              id="message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="mt-1 w-full rounded border border-gray-300 bg-gray-700 text-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-green-500 hover:bg-green-600 transition text-white font-semibold py-3 rounded-full"
          >
            {isSubmitting ? "Sending..." : "Send"}
          </button>
          {status.type !== "idle" && (
            <p
              className={`text-sm ${status.type === "success" ? "text-green-300" : "text-red-300"}`}
            >
              {status.message}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
