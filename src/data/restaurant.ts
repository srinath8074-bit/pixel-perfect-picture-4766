// Central, editable restaurant configuration.
// Values marked VERIFY must be confirmed with the owner before publishing.
export const restaurant = {
  nameEn: "Parivaar Restaurant Radhika",
  nameTe: "పరివార్ రెస్టారెంట్ రాధిక",
  category: "Biryani restaurant",
  rating: 3.8, // VERIFY — supplied Google listing data
  reviewCount: 7358, // VERIFY
  priceRange: "₹200–₹1,400 per person", // VERIFY
  phoneDisplay: "+91 40 2713 9999",
  phoneHref: "tel:+914027139999",
  address:
    "239, Dr. AS Rao Nagar Road, South Kamala Nagar, Kamalanagar, Anupuram Colony, AS Rao Nagar, Secunderabad, Telangana 500062, India",
  addressShort: "AS Rao Nagar, Secunderabad",
  plusCode: "FHG7+PC, Secunderabad",
  services: ["Dine-in", "Takeaway", "No-contact delivery"],
  // VERIFY: only "opens 10:00 AM Thursday" was supplied. Replace with the full schedule.
  hours: null as null | { day: string; time: string }[],
  hoursNote: "Listed as opening at 10:00 AM. Please call to confirm today's hours.",
  mapsQuery: "Parivaar Restaurant Radhika, 239 Dr AS Rao Nagar Road, Secunderabad 500062",
  ordering: {
    provider: null as string | null, // e.g. "Swiggy" once verified
    url: null as string | null, // verified ordering URL; null = call to order
    pickupNote: "Call ahead and collect your order at the counter.",
  },
};

export const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(restaurant.mapsQuery)}`;
export const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(restaurant.mapsQuery)}`;
export const mapEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(restaurant.mapsQuery)}&output=embed`;
export const orderHref = restaurant.ordering.url ?? restaurant.phoneHref;

export const story = {
  // Placeholder copy — replace with the owner's approved story.
  headline: "Good Food. Shared Moments. A Table for Everyone.",
  paragraphs: [
    "Some meals are eaten. Others are shared — passed across the table, argued over, and remembered. Parivaar means family, and that idea sits at the centre of every table here.",
    "Whether you come in for a quick plate of biryani, gather the whole family for a long dinner, or take a handi home, the table is set for you in AS Rao Nagar.",
  ],
};
