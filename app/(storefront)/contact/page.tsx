// app/(storefront)/contact/page.tsx
import type { Metadata } from "next";
import { siteConfig } from "@/app/lib/site";
import ContactFormClient from "./ContactFormClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: `Contact ${siteConfig.name}`,
  description: `Speak with ${siteConfig.name} about procurement, compliance, policy drafting, business setup, or tender support.`,
};

export default function ContactPage() {
  return <ContactFormClient />;
}
