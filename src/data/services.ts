export type Service = {
  id: number;
  slug: string;
  icon: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  treatments: string[];
};

export const services: Service[] = [
  {
    id: 1,
    slug: "general-checkup",
    icon: "🩺",
    title: "General Checkup",
    shortDescription:
      "Comprehensive health evaluations for adults and children to keep you in peak condition.",
    fullDescription:
      "Our General Checkup service provides a thorough assessment of your overall health. Our experienced physicians conduct detailed physical examinations, review your medical history, and order relevant diagnostic tests to give you a complete picture of your wellbeing.",
    treatments: [
      "Full body physical examination",
      "Blood pressure & heart rate monitoring",
      "Blood glucose and lipid profile tests",
      "BMI and nutritional assessment",
      "Personalised health report & lifestyle advice",
    ],
  },
  {
    id: 2,
    slug: "dental-care",
    icon: "🦷",
    title: "Dental Care",
    shortDescription:
      "Expert dental treatments from routine cleaning to advanced restorative procedures.",
    fullDescription:
      "Our Dental Care department combines clinical excellence with a patient-friendly approach. From your first consultation to the final treatment, we ensure you are comfortable and fully informed at every step.",
    treatments: [
      "Teeth cleaning and polishing",
      "Cavity detection and fillings",
      "Root canal treatment",
      "Tooth extraction and implants",
      "Teeth whitening and cosmetic dentistry",
    ],
  },
  {
    id: 3,
    slug: "skin-treatment",
    icon: "✨",
    title: "Skin Treatment",
    shortDescription:
      "Dermatological consultations and therapies for healthy, glowing skin.",
    fullDescription:
      "Our dermatology team diagnoses and treats a wide spectrum of skin conditions using proven medical techniques and the latest cosmetic procedures. Whether you are dealing with acne, eczema, or pigmentation, we have a solution tailored for you.",
    treatments: [
      "Acne and pimple treatment",
      "Eczema and psoriasis management",
      "Pigmentation and dark spot therapy",
      "Anti-ageing and skin rejuvenation",
      "Mole removal and skin biopsy",
    ],
  },
  {
    id: 4,
    slug: "physiotherapy",
    icon: "🏃",
    title: "Physiotherapy",
    shortDescription:
      "Specialised rehabilitation programmes to restore mobility and relieve pain.",
    fullDescription:
      "Our physiotherapy unit helps patients recover from injuries, surgeries, and chronic pain conditions. Each rehabilitation plan is individually designed to restore strength, flexibility, and function as efficiently as possible.",
    treatments: [
      "Post-surgical rehabilitation",
      "Sports injury recovery",
      "Neck and back pain management",
      "Ultrasound and electrotherapy",
      "Posture correction exercises",
    ],
  },
  {
    id: 5,
    slug: "child-healthcare",
    icon: "👶",
    title: "Child Healthcare",
    shortDescription:
      "Compassionate paediatric care with routine vaccinations and growth monitoring.",
    fullDescription:
      "Our Paediatrics department provides comprehensive care for children from newborns to adolescents. We focus on preventive healthcare, early disease detection, and supporting healthy development milestones in a child-friendly environment.",
    treatments: [
      "Newborn care and check-ups",
      "Vaccination and immunisation schedule",
      "Growth and developmental monitoring",
      "Nutritional guidance for children",
      "Treatment for common childhood illnesses",
    ],
  },
  {
    id: 6,
    slug: "diagnostics",
    icon: "🔬",
    title: "Diagnostics",
    shortDescription:
      "State-of-the-art lab tests and imaging for accurate, fast diagnoses.",
    fullDescription:
      "Our Diagnostics centre is equipped with modern laboratory and imaging technology to deliver precise results quickly. Timely and accurate diagnostics are the foundation of effective treatment.",
    treatments: [
      "Complete blood count (CBC)",
      "Urine and stool analysis",
      "X-ray and ultrasound imaging",
      "ECG and cardiac screening",
      "Thyroid, liver and kidney function tests",
    ],
  },
];
