// Development content transcribed from the design. Clinic release approval is pending.
const weekdayHours = "8:30am - 5:00pm";
const fridayHours = "By appointment only";

export const clinic = {
  name: "Flint Hills Dental PA",
  address: {
    street: "104 S. Desmet Ln",
    locality: "Saint Marys, Kansas 66536",
    country: "United States",
  },
  phone: {
    label: "(785) 321-3455",
    vanity: "(785-321-FILL)",
    href: "tel:+17853213455",
  },
  fax: {
    label: "(785) 321-3466",
    href: "tel:+17853213466",
  },
  officeHours: {
    weekdaySummary: `Mon - Thur: ${weekdayHours.toUpperCase()}`,
    fridaySummary: `Fri: ${fridayHours}`,
    rows: [
      { day: "Monday", hours: weekdayHours },
      { day: "Tuesday", hours: weekdayHours },
      { day: "Wednesday", hours: weekdayHours },
      { day: "Thursday", hours: weekdayHours },
      { day: "Friday", hours: fridayHours },
      { day: "Sat - Sun", hours: "Closed" },
    ],
  },
  copyrightYear: 2026,
} as const;

export const shortAddress = `${clinic.address.street}, ${clinic.address.locality}`;

export const clinicMap = {
  // Google Maps → Share → Embed a map for the clinic listing.
  embedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3092.460806593623!2d-96.0523118!3d39.1869769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87be5f53ad4f0181%3A0xc1da18ab8a56bc6f!2sFlint%20Hills%20Dental%20P.A.!5e0!3m2!1sen!2sbg!4v1796496394604!5m2!1sen!2sbg",
  directionsUrl: `https://www.google.com/maps/dir/?${new URLSearchParams({
    api: "1",
    destination: `${clinic.name}, ${shortAddress}, ${clinic.address.country}`,
  })}`,
} as const;
