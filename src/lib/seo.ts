export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://kd-parlour.vercel.app");

export const seoTitle = "Bridal Makeup, Salon & Imitation Jewellery in Valliyur | Kaldhar";

export const seoDescription =
  "Kaldhar offers bridal makeup, salon services, and imitation jewellery sale and rental from Valliyur, across Tirunelveli district and surrounding areas.";
