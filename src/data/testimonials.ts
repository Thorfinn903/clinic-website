export type Testimonial = {
  id: number;
  name: string;
  role: string;
  rating: number;
  review: string;
  initials: string;
  avatarColor: string;
};

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Priya Mehta",
    role: "Patient — General Checkup",
    rating: 5,
    review:
      "Absolutely wonderful experience. The doctor was thorough, patient, and genuinely caring. I left feeling confident about my health. Highly recommend this clinic to everyone in Surat.",
    initials: "PM",
    avatarColor: "bg-pink-500",
  },
  {
    id: 2,
    name: "Rajesh Patel",
    role: "Patient — Physiotherapy",
    rating: 5,
    review:
      "I had severe back pain for months. After just 6 sessions at this clinic, I feel like a new person. The physiotherapist was professional and the treatment plan was perfect.",
    initials: "RP",
    avatarColor: "bg-blue-500",
  },
  {
    id: 3,
    name: "Sunita Sharma",
    role: "Patient — Child Healthcare",
    rating: 5,
    review:
      "Brought my 3-year-old for a checkup and vaccinations. The doctor was so gentle and kind with my child. The staff made us feel completely at ease. Will definitely return.",
    initials: "SS",
    avatarColor: "bg-purple-500",
  },
  {
    id: 4,
    name: "Amit Joshi",
    role: "Patient — Dental Care",
    rating: 4,
    review:
      "Clean facility, modern equipment, and a dentist who takes the time to explain everything. My root canal treatment was surprisingly painless. Great experience overall.",
    initials: "AJ",
    avatarColor: "bg-green-500",
  },
  {
    id: 5,
    name: "Kavita Desai",
    role: "Patient — Skin Treatment",
    rating: 5,
    review:
      "I had been struggling with acne for years. The dermatologist here gave me a personalised treatment plan and within two months my skin has improved dramatically. Thank you!",
    initials: "KD",
    avatarColor: "bg-orange-500",
  },
  {
    id: 6,
    name: "Nikhil Rao",
    role: "Patient — Diagnostics",
    rating: 5,
    review:
      "Quick reports, accurate results, and very affordable pricing. The staff was friendly and efficient. I got my blood results within hours. Excellent diagnostic centre.",
    initials: "NR",
    avatarColor: "bg-teal-500",
  },
];
