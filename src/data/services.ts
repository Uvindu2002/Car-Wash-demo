export type Service = {
  slug: string;
  name: string;
  icon: "droplets" | "sparkles" | "armchair" | "gem" | "shield" | "wrench" | "lightbulb" | "spray";
  description: string;
  price: number;
  duration: string;
  featured?: boolean;
};

export const services: Service[] = [
  {
    slug: "basic-wash",
    name: "Basic Wash",
    icon: "droplets",
    description:
      "Exterior hand wash, wheel rinse, and a streak-free dry finish to keep your car looking fresh every week.",
    price: 15,
    duration: "20 min",
  },
  {
    slug: "premium-wash",
    name: "Premium Wash",
    icon: "sparkles",
    description:
      "Everything in Basic plus premium foam shampoo, tire shine, and a spot-free rinse for a showroom shine.",
    price: 35,
    duration: "40 min",
    featured: true,
  },
  {
    slug: "interior-cleaning",
    name: "Interior Cleaning",
    icon: "armchair",
    description:
      "Deep vacuum, dashboard and console wipe-down, door panel cleaning, and streak-free window cleaning.",
    price: 45,
    duration: "45 min",
  },
  {
    slug: "full-detailing",
    name: "Full Detailing",
    icon: "gem",
    description:
      "Complete interior and exterior detail combining hand wash, deep cleaning, wax, and tire dressing.",
    price: 99,
    duration: "2 hrs",
    featured: true,
  },
  {
    slug: "ceramic-coating",
    name: "Ceramic Coating",
    icon: "shield",
    description:
      "Long-lasting ceramic protection that shields your paint from UV rays, water spots, and light scratches.",
    price: 249,
    duration: "4 hrs",
  },
  {
    slug: "engine-bay-cleaning",
    name: "Engine Bay Cleaning",
    icon: "wrench",
    description:
      "Safe degreasing and detailing of your engine bay for a cleaner look and easier maintenance checks.",
    price: 39,
    duration: "30 min",
  },
  {
    slug: "headlight-restoration",
    name: "Headlight Restoration",
    icon: "lightbulb",
    description:
      "Removes oxidation and yellowing to restore clarity and brightness to foggy or faded headlights.",
    price: 29,
    duration: "25 min",
  },
  {
    slug: "wax-polish",
    name: "Wax & Polish",
    icon: "spray",
    description:
      "Hand-applied wax and machine polish that restores gloss and adds a protective layer against the elements.",
    price: 59,
    duration: "50 min",
  },
];
