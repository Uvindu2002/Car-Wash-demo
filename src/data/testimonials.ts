export type Testimonial = {
  name: string;
  location: string;
  initials: string;
  rating: number;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Sarah Mitchell",
    location: "Austin, TX",
    initials: "SM",
    rating: 5,
    quote:
      "Crystal Shine turned my SUV around after a road trip disaster. The ceramic coating still beads water perfectly six months later.",
  },
  {
    name: "James Carter",
    location: "Round Rock, TX",
    initials: "JC",
    rating: 5,
    quote:
      "Booking online took two minutes and the team was ready the moment I arrived. My car hasn't looked this good since I bought it.",
  },
  {
    name: "Priya Nair",
    location: "Cedar Park, TX",
    initials: "PN",
    rating: 5,
    quote:
      "The interior detailing is next level — pet hair, coffee stains, all gone. Genuinely the best detail shop I've used.",
  },
  {
    name: "Marcus Bell",
    location: "Austin, TX",
    initials: "MB",
    rating: 4,
    quote:
      "Great attention to detail on the engine bay clean. Friendly staff and fair pricing for the quality you get.",
  },
  {
    name: "Elena Ruiz",
    location: "Pflugerville, TX",
    initials: "ER",
    rating: 5,
    quote:
      "Headlight restoration made my ten-year-old car look brand new. Quick, professional, and eco-friendly products too.",
  },
  {
    name: "David Kim",
    location: "Austin, TX",
    initials: "DK",
    rating: 5,
    quote:
      "I've tried every car wash in town — Crystal Shine is on a different level. The Ultimate Detail package is worth every cent.",
  },
];
