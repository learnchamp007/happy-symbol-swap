/**
 * Business details shown across the site. Change values here; nothing else needs editing.
 * An empty string means "not provided yet" and the site shows a neutral note instead.
 */
export const siteConfig: {
  name: string;
  tagline: string;
  contactEmail: string;
  /** Digits only, with country code, e.g. "919812345678". */
  whatsappNumber: string;
  linkedinUrl: string;
  /** Where "Buy Now" sends people. Empty: it leads to the contact form instead. */
  handbookPurchaseUrl: string;
} = {
  name: "SuiteAxis",
  tagline: "NetSuite Consulting & Business Solutions",
  contactEmail: "learnworkearnmore@gmail.com",
  whatsappNumber: "",
  linkedinUrl: "https://www.linkedin.com/in/suite-axis-61a033456/",
  handbookPurchaseUrl: "",
};

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Our Expertise", href: "#expertise" },
  { label: "Handbook", href: "#handbook" },
  { label: "Contact Us", href: "#contact" },
] as const;
