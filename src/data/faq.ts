export type FaqItem = {
  question: string;
  answer: string;
  category: string;
};

export const faqItems: FaqItem[] = [
  {
    category: "Duration",
    question: "How long does a car wash take?",
    answer:
      "A Basic Wash takes about 20 minutes, while our Premium Wash takes around 40 minutes. Full Detailing and Ceramic Coating are more involved services that take 2–4 hours, since we hand-clean every surface inside and out.",
  },
  {
    category: "Appointments",
    question: "Do I need an appointment?",
    answer:
      "Walk-ins are always welcome for Basic and Premium washes, but we recommend booking online for detailing, ceramic coating, or weekend slots so we can guarantee your preferred time.",
  },
  {
    category: "Ceramic Coating",
    question: "What is ceramic coating and how long does it last?",
    answer:
      "Ceramic coating is a liquid polymer applied by hand that bonds with your car's paint to create a hydrophobic, UV-resistant layer. With proper care, our professional-grade coating lasts 2–3 years.",
  },
  {
    category: "Payment",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major credit and debit cards, Apple Pay, Google Pay, and cash. Payment is collected after your service is complete and you're happy with the results.",
  },
  {
    category: "Cancellations",
    question: "What is your cancellation policy?",
    answer:
      "You can reschedule or cancel any booking free of charge up to 4 hours before your appointment. Late cancellations may be subject to a small fee to compensate our detailing team.",
  },
  {
    category: "Products",
    question: "Are your cleaning products safe for the environment?",
    answer:
      "Yes. We use biodegradable, eco-friendly soaps and a water reclamation system that filters and recycles water, reducing waste compared to washing at home.",
  },
  {
    category: "Vehicles",
    question: "Do you service SUVs, trucks, and luxury vehicles?",
    answer:
      "Absolutely — our pricing applies to sedans, SUVs, trucks, and luxury vehicles alike. Larger vehicles may incur a small size surcharge, which our team will always confirm with you first.",
  },
  {
    category: "Guarantee",
    question: "What happens if I'm not satisfied with my wash?",
    answer:
      "Your satisfaction is guaranteed. If any spot doesn't meet our standard, let our team know before you leave and we'll make it right at no extra cost.",
  },
];
