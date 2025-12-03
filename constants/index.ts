import { PropertyProps } from "@/interfaces/index";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Cozy Apartment",
    rating: 4,
    address: { city: "Addis Ababa", country: "Ethiopia" },
    image: "https://via.placeholder.com/600x400",
    description: "A cozy apartment in the heart of the city.",
    category: ["Wi-Fi", "Kitchen", "Parking", "Air Conditioning"],
    price: 50,
    reviews: [
      {
        name: "Sara",
        avatar: "https://via.placeholder.com/50",
        rating: 5,
        comment: "Loved the place, very clean and comfortable!",
      },
      {
        name: "John",
        avatar: "https://via.placeholder.com/50",
        rating: 4,
        comment: "Great location, but a bit noisy at night.",
      },
    ],
  },
];