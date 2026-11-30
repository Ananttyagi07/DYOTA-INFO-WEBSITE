// One place for the company name, tagline and contact facts.
// Anything marked [PLACEHOLDER] must be replaced by the owner before launch.
export const BRAND = {
  name: "Dyota Infotech",
  legalName: "Dyota Infotech Pvt. Ltd.",
  short: "Dyota",
  tagline: "Your Trusted IT Partner",
  promise: "Practical technology consulting, implementation support and skills development, without unnecessary complexity.",
  domain: "dyotainfotech.com", // [PLACEHOLDER] confirm the live domain
  email: "info@dyotainfotech.com", // carried over from the previous site, confirm
  phone: "[PLACEHOLDER] +91 00000 00000",
  address: "[PLACEHOLDER] Office address, city, country",
  bookingUrl: "", // [PLACEHOLDER] Cal.com / Calendly link. Empty = the Contact page shows the form only.
  social: {
    linkedin: "", // [PLACEHOLDER]
    twitter: "", // [PLACEHOLDER]
    github: "https://github.com/Ananttyagi07",
  },
} as const;

/** Shown wherever a number or quote still needs the owner's confirmation. */
export const UNVERIFIED_NOTE =
  "[PLACEHOLDER] Carried over from the previous website. Confirm or replace before launch.";

/** Course prices are shown as "₹x" until the real price is decided. Set to false to show the amounts stored in the admin. */
export const PRICE_PLACEHOLDER = true;
export const PRICE_PLACEHOLDER_LABEL = "₹x";
