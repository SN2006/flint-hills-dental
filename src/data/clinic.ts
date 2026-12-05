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
