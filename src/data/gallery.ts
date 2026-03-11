export type GalleryImage = {
  src: string;
  alt: string;
  /** Category label shown on hover */
  label: string;
  /** Placeholder accent color used before real images are added */
  placeholderColor: string;
};

export const galleryImages: GalleryImage[] = [
  {
    src: "/images/clinic1.jpg",
    alt: "Modern reception area",
    label: "Reception",
    placeholderColor: "from-blue-400 to-blue-600",
  },
  {
    src: "/images/clinic2.jpg",
    alt: "Consultation room",
    label: "Consultation Room",
    placeholderColor: "from-cyan-400 to-cyan-600",
  },
  {
    src: "/images/clinic3.jpg",
    alt: "Laboratory & diagnostics",
    label: "Laboratory",
    placeholderColor: "from-violet-400 to-violet-600",
  },
  {
    src: "/images/clinic4.jpg",
    alt: "Dental treatment room",
    label: "Dental Suite",
    placeholderColor: "from-pink-400 to-pink-600",
  },
  {
    src: "/images/clinic5.jpg",
    alt: "Physiotherapy equipment",
    label: "Physiotherapy",
    placeholderColor: "from-green-400 to-green-600",
  },
  {
    src: "/images/clinic6.jpg",
    alt: "Waiting lounge",
    label: "Waiting Lounge",
    placeholderColor: "from-orange-400 to-orange-600",
  },
];
