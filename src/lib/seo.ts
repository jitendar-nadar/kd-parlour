const customDomain = "https://kdparlour.nadartechsolutions.com";

function publicSiteUrl() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (
    configured &&
    !configured.includes("vercel.app") &&
    !configured.includes("localhost") &&
    !configured.includes("127.0.0.1")
  ) {
    return configured;
  }
  return customDomain;
}

export const siteUrl = publicSiteUrl();

export const seoTitle = "Kalaiarasi Parlour in Valliyur | KAVÉRA";

export const seoDescription =
  "Kalaiarasi's parlour in Valliyur is KAVÉRA, a ladies salon for bridal makeup, salon services, and imitation jewellery across Tirunelveli district.";

export const seoKeywords = [
  "Kalaiarasi parlour",
  "Kalaiarasi beauty parlour Valliyur",
  "ladies salon Valliyur",
  "bridal makeup Valliyur",
  "KAVÉRA",
];
