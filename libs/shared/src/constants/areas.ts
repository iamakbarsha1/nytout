export const CHENNAI_AREAS = [
  "Triplicane",
  "Royapettah",
  "Anna Nagar",
  "T Nagar",
  "OMR",
  "ECR",
  "Nungambakkam",
  "Adyar",
  "Besant Nagar",
  "Velachery",
  "Mylapore",
  "Egmore",
  "Kilpauk",
  "Aminjikarai",
  "Porur",
  "Tambaram",
  "Sholinganallur",
  "Thiruvanmiyur",
  "Marina Beach",
  "Guindy",
] as const;

export type ChennaiArea = (typeof CHENNAI_AREAS)[number];
