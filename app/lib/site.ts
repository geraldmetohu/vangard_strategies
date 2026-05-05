export const siteConfig = {
  name: "Vangard Strategies",
  legalName: "Vangard Strategies",
  description:
    "Vangard Strategies helps businesses with company setup, compliance, policies, certifications, procurement support, and public or private sector tenders across the UK.",
  domain: "https://www.vangardstrategies.com",
  email: "info@vangardstrategies.com",
  phoneDisplay: "+44 7777 277 507",
  phoneHref: "+447777277507",
  address: "Building 3, North London Business Park, London, N11 1GN, UK",
  linkedIn: "https://www.linkedin.com/company/vangard-strategies",
  heroImage: "/logo_v.png",
};

export function buildMailtoUrl({
  name,
  email,
  address,
  message,
}: {
  name: string;
  email: string;
  address?: string;
  message: string;
}) {
  const subject = `Website enquiry from ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    address ? `Address: ${address}` : undefined,
    "",
    "Message:",
    message,
  ]
    .filter(Boolean)
    .join("\n");

  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
