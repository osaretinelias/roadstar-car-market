// Business details shown across the site. Placeholder contact details until the owner supplies real ones.
export const business = {
  name: "Northgate Motors",
  tagline: "Electric and hybrid cars, ready to drive away.",
  phone: "+234 800 000 0000",
  email: "hello@northgatemotors.example",
  address: "12 Northgate Road, Lagos",
  hours: [
    { days: "Monday to Friday", time: "9:00 – 18:00" },
    { days: "Saturday", time: "10:00 – 16:00" },
    { days: "Sunday", time: "Closed" },
  ],
} as const;
