import { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/app/lib/site";

export const metadata: Metadata = {
  title: `Cookie Policy | ${siteConfig.name}`,
  description: `Read how ${siteConfig.name} uses cookies, similar technologies, and browser settings on this website.`,
};

const sections = [
  {
    title: "What cookies are",
    body: "Cookies are small text files stored on your device when you visit a website. They help websites remember actions, preferences, and technical session information.",
  },
  {
    title: "How we use cookies",
    body: "We use essential cookies and similar technologies to support core site functions such as secure sign-in, session continuity, and basic website performance. We do not use cookies to sell personal data or to build advertising profiles.",
  },
  {
    title: "Analytics and third parties",
    body: "If analytics, embedded content, or third-party integrations are enabled in the future, those services may set their own cookies subject to their own privacy notices. We will update this page before materially changing our cookie usage.",
  },
  {
    title: "Managing cookies",
    body: "You can control or delete cookies in your browser settings. Disabling essential cookies may affect features such as secure areas, forms, or account access.",
  },
  {
    title: "Contact us",
    body: `If you have questions about cookies or data usage, contact us at ${siteConfig.email}.`,
  },
];

export default function CookiesPage() {
  return (
    <div className="w-full bg-[#070F2B] px-6 py-20 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 text-5xl font-bold text-[#cbed8f]">Cookie Policy</h1>
        <p className="mb-10 text-lg leading-relaxed">
          This Cookie Policy explains how {siteConfig.name} uses cookies and related technologies on{" "}
          <Link href={siteConfig.domain} className="underline text-blue-300">
            {siteConfig.domain.replace("https://", "")}
          </Link>
          .
        </p>

        <div className="space-y-8">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="mb-2 text-2xl font-semibold text-[#cbed8f]">{section.title}</h2>
              <p className="text-lg leading-relaxed">{section.body}</p>
            </section>
          ))}
        </div>

        <p className="mt-12 text-sm opacity-70">Last updated: 5 May 2026</p>
      </div>
    </div>
  );
}
