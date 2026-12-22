export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://kd-parlour.vercel.app");

export const seoTitle = "Ladies Salon, Bridal Makeup & Imitation Jewellery in Valliyur | KAVÉRA";

export const seoDescription =
  "KAVÉRA is a ladies salon offering bridal makeup, salon services, and imitation jewellery sale and rental from Valliyur, across Tirunelveli district and surrounding areas.";
