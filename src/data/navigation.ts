const contactPath = "/contact-us/";

export const navigation = [
  { href: "/", label: "Home" },
  { href: "/about-us/", label: "About Us", desktopLabel: "About" },
  { href: "/services/", label: "Services" },
  { href: "/patient-forms/", label: "Patient Forms" },
  { href: contactPath, label: "Contact Us" },
] as const;

// Provisional destinations until the appointment workflow and directions URL are approved.
export const appointmentPath = contactPath;
export const directionsPath = contactPath;
