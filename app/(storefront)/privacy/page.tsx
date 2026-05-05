import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/app/lib/site";

export const metadata: Metadata = {
  title: `Privacy Policy | ${siteConfig.name}`,
  description: `Read the privacy policy for ${siteConfig.name}, including how enquiry data and website information are handled under UK GDPR principles.`,
};

export default function PrivacyPolicy() {
    return (
      <div className="w-full bg-[#070F2B] text-white px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-bold text-[#cbed8f] mb-10">Privacy Policy</h1>
          <p className="text-lg leading-relaxed mb-10">
            At <strong>{siteConfig.legalName}</strong>, we are committed to protecting the privacy of everyone who visits our website and interacts with our services. This Privacy Policy explains how we collect, use, store, and protect personal data in line with applicable UK data protection requirements, including the UK GDPR and Data Protection Act 2018.
          </p>
  
          <div className="space-y-10">
            <section>
              <h2 className="text-2xl font-semibold text-[#cbed8f] mb-2">1. Website Usage</h2>
              <p className="text-lg leading-relaxed">
                We may collect limited technical information when you browse our website, such as browser details, device type, pages visited, and approximate usage data. We only collect personal information when you voluntarily provide it, for example by contacting us, submitting an enquiry, or using account-related features.
              </p>
            </section>
  
            <section>
              <h2 className="text-2xl font-semibold text-[#cbed8f] mb-2">2. Server Log Data</h2>
              <p className="text-lg leading-relaxed">
                To support website security, diagnostics, and service continuity, our hosting and infrastructure providers may process server logs containing IP address, browser type, referring pages, timestamps, and request information. This data is used for system administration, fraud prevention, and performance monitoring.
              </p>
            </section>
  
            <section>
              <h2 className="text-2xl font-semibold text-[#cbed8f] mb-2">3. Enquiries and communication</h2>
              <p className="text-lg leading-relaxed">
                When you contact us by form, email, or phone, we may collect your name, email address, contact details, business details, and the content of your enquiry. We use this information to respond to your request, provide quotations or services, maintain business records, and follow up on legitimate service-related matters.
              </p>
            </section>
  
            <section>
              <h2 className="text-2xl font-semibold text-[#cbed8f] mb-2">4. Lawful basis for processing</h2>
              <p className="text-lg leading-relaxed">
                Depending on the interaction, we process personal data on one or more lawful bases: your consent, the performance of a contract, compliance with legal obligations, or our legitimate interests in operating and improving our services.
              </p>
            </section>
  
            <section>
              <h2 className="text-2xl font-semibold text-[#cbed8f] mb-2">5. Data sharing and retention</h2>
              <p className="text-lg leading-relaxed">
                We do not sell your personal data. We may share data with trusted service providers who help us operate the website, deliver communications, host infrastructure, or support our services, but only where reasonably necessary and subject to appropriate safeguards. We keep personal data only for as long as needed for the purpose collected, legal compliance, dispute resolution, or legitimate business record-keeping.
              </p>
            </section>
  
            <section>
              <h2 className="text-2xl font-semibold text-[#cbed8f] mb-2">6. Your rights</h2>
              <p className="text-lg leading-relaxed">
                Subject to applicable law, you may have rights to access, correct, erase, restrict, object to, or request transfer of your personal data. You may also have the right to withdraw consent where processing relies on consent. To exercise these rights, contact us using the details below.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#cbed8f] mb-2">7. Cookies and external links</h2>
              <p className="text-lg leading-relaxed">
                This website may use essential technical cookies or similar technologies needed for core functionality. You can read more in our{" "}
                <Link href="/cookies" className="underline text-blue-300">
                  Cookie Policy
                </Link>
                . If we link to external websites, their content and privacy practices are controlled by those third parties.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-[#cbed8f] mb-2">8. Policy updates</h2>
              <p className="text-lg leading-relaxed">
                We may update this Privacy Policy from time to time to reflect operational, legal, or regulatory changes. The latest version will always be published on this page with the most recent update date.
              </p>
            </section>
  
            <section className="pt-6 border-t border-white border-opacity-20">
              <p className="text-lg leading-relaxed">
                For any questions or concerns regarding this policy, please contact us at{" "}
                <a href={`mailto:${siteConfig.email}`} className="underline text-blue-300">
                  {siteConfig.email}
                </a>
                .
              </p>
              <p className="mt-2 text-lg leading-relaxed">Website: {siteConfig.domain.replace("https://", "")}</p>
              <p className="text-sm mt-2 opacity-70">Last updated: 5 May 2026</p>
            </section>
          </div>
        </div>
      </div>
    );
  }
  
