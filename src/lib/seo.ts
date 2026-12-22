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

export const seoTitle = "Ladies Salon, Bridal Makeup & Imitation Jewellery in Valliyur | KAVÉRA";

export const seoDescription =
  "KAVÉRA is a ladies salon offering bridal makeup, salon services, and imitation jewellery sale and rental from Valliyur, across Tirunelveli district and surrounding areas.";
