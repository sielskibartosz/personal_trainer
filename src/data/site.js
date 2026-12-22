// Wspólne dane strony – zmieniaj tutaj, a zaktualizuje się cała strona (cennik, FAQ, kontakt, SEO).
export const SITE_URL = "https://sielskibartosz.pl";
export const PHONE = "+48692399930";
export const PHONE_DISPLAY = "692 399 930";
export const EMAIL = "barteksdepot@gmail.com";

export const CITY = "Wrocław";
export const AREAS = ["Nadodrze", "Ołbin", "Śródmieście"];

export const PRICES = {
  first: 0,
  one: 90,
  pair: 90,
  pack: 800,
  packSessions: 10,
};

export const CATEGORIES = ["stretching", "strength", "core", "cardio"];

// Zoptymalizowane obrazy generowane przez `npm run images`
export const img = (name, width) => `/images/${name}-${width}.webp`;
export const srcSet = (name, widths) => widths.map((w) => `${img(name, w)} ${w}w`).join(", ");

// Śledzenie kliknięć w kontakt (Google Ads / gtag)
export function trackContact(method) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", { method });
  }
}
