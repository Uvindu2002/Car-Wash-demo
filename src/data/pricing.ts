export type PricingPlan = {
  name: string;
  price: number;
  description: string;
  features: string[];
  popular?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Basic",
    price: 15,
    description: "A quick, reliable refresh for your everyday drive.",
    features: ["Exterior Wash", "Tire Cleaning", "Dry Finish"],
  },
  {
    name: "Premium",
    price: 35,
    description: "Our most popular plan for a consistently spotless car.",
    features: [
      "Everything in Basic",
      "Interior Vacuum",
      "Dashboard Cleaning",
      "Tire Shine",
    ],
    popular: true,
  },
  {
    name: "Ultimate Detail",
    price: 99,
    description: "The full luxury treatment, inside, outside, and under the hood.",
    features: [
      "Full Interior Detail",
      "Exterior Polish",
      "Wax",
      "Engine Cleaning",
      "Ceramic Protection",
    ],
  },
];
