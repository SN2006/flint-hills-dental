const contactPath = "/contact-us/";
export const aboutPath = "/about-us/";
export const servicesPath = "/services/";

export const navigation = [
  { href: "/", label: "Home" },
  { href: aboutPath, label: "About Us", desktopLabel: "About" },
  { href: servicesPath, label: "Services" },
  { href: "/patient-forms/", label: "Patient Forms" },
  { href: contactPath, label: "Contact Us" },
] as const;

export const appointmentPath = contactPath;
