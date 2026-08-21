const hotelImages = {
  pune: [
    "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    "https://images.unsplash.com/photo-1564501049412-61c2a3083791",
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
  ],

  mumbai: [
    "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    "https://images.unsplash.com/photo-1445019980597-93fa8acb246c",
  ],

  goa: [
    "https://images.unsplash.com/photo-1584132967334-10e028bd69f7",
    "https://images.unsplash.com/photo-1540541338287-41700207dee6",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4",
  ],

  delhi: [
    "https://images.unsplash.com/photo-1561501900-3701fa6a0864",
    "https://images.unsplash.com/photo-1568084680786-a84f91d1153c",
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d",
  ],

  bangalore: [
    "https://images.unsplash.com/photo-1541971875076-8f970d573be6",
    "https://images.unsplash.com/photo-1578683010236-d716f9a3f461",
    "https://images.unsplash.com/photo-1601918774946-25832a4be0d6",
  ],

  jaipur: [
    "https://images.unsplash.com/photo-1548013146-72479768bada",
    "https://images.unsplash.com/photo-1584132967334-10e028bd69f7",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
  ],

  manali: [
    "https://images.unsplash.com/photo-1506905925346-21bda4d32df4",
    "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b",
    "https://images.unsplash.com/photo-1519681393784-d120267933ba",
  ],

  dubai: [
    "https://images.unsplash.com/photo-1512453979798-5ea266f8880c",
    "https://images.unsplash.com/photo-1546412414-e1885259563a",
    "https://images.unsplash.com/photo-1526495124232-a04e1849168c",
  ],
};

const createRooms = (basePrice) => [
  {
    id: 1,
    name: "Deluxe Room",
    price: basePrice,
    capacity: 2,
    beds: "1 King Bed",
    facilities: [
      "Free WiFi",
      "Air Conditioning",
      "Smart TV",
    ],
  },

  {
    id: 2,
    name: "Premium Suite",
    price: basePrice + 3500,
    capacity: 3,
    beds: "1 King Bed + Sofa Bed",
    facilities: [
      "Free WiFi",
      "Breakfast",
      "City View",
    ],
  },

  {
    id: 3,
    name: "Family Room",
    price: basePrice + 5000,
    capacity: 4,
    beds: "2 Queen Beds",
    facilities: [
      "Free WiFi",
      "Breakfast",
      "Extra Space",
    ],
  },

  {
    id: 4,
    name: "Executive Room",
    price: basePrice + 7000,
    capacity: 2,
    beds: "1 King Bed",
    facilities: [
      "Lounge Access",
      "Breakfast",
      "Airport Pickup",
    ],
  },
];

const hotels = [
  {
    id: 1,
    name: "Royal Orchid Pune",
    location: "Koregaon Park, Pune",
    city: "Pune",
    category: "Luxury",
    propertyType: "Hotel",
    images: hotelImages.pune,
    rating: 4.8,
    reviews: 1245,
    price: 8500,
    originalPrice: 12000,
    amenities: [
      "Free WiFi",
      "Swimming Pool",
      "Breakfast",
      "Parking",
      "Air Conditioning",
    ],
    description:
      "A luxurious stay experience located near the vibrant heart of Pune.",
    rooms: createRooms(8500),
  },

  {
    id: 2,
    name: "Urban Nest Residency",
    location: "Viman Nagar, Pune",
    city: "Pune",
    category: "Budget",
    propertyType: "Hotel",
    images: hotelImages.pune,
    rating: 4.2,
    reviews: 650,
    price: 3200,
    originalPrice: 4500,
    amenities: [
      "Free WiFi",
      "Parking",
      "Air Conditioning",
    ],
    description:
      "A comfortable and affordable stay for business and leisure travelers.",
    rooms: createRooms(3200),
  },

  {
    id: 3,
    name: "Mumbai Bay Palace",
    location: "Marine Drive, Mumbai",
    city: "Mumbai",
    category: "Luxury",
    propertyType: "Hotel",
    images: hotelImages.mumbai,
    rating: 4.9,
    reviews: 2100,
    price: 14500,
    originalPrice: 19000,
    amenities: [
      "Free WiFi",
      "Swimming Pool",
      "Breakfast",
      "Parking",
      "Air Conditioning",
    ],
    description:
      "Premium luxury hotel with breathtaking views and exceptional service.",
    rooms: createRooms(14500),
  },

  {
    id: 4,
    name: "Coastal Breeze Resort",
    location: "Baga Beach, Goa",
    city: "Goa",
    category: "Beach Hotels",
    propertyType: "Resort",
    images: hotelImages.goa,
    rating: 4.7,
    reviews: 1800,
    price: 9800,
    originalPrice: 14000,
    amenities: [
      "Free WiFi",
      "Swimming Pool",
      "Breakfast",
      "Parking",
    ],
    description:
      "Relax beside the beach with beautiful rooms and resort facilities.",
    rooms: createRooms(9800),
  },

  {
    id: 5,
    name: "Goa Sunset Villa",
    location: "Candolim, Goa",
    city: "Goa",
    category: "Villas",
    propertyType: "Villa",
    images: hotelImages.goa,
    rating: 4.8,
    reviews: 950,
    price: 12000,
    originalPrice: 17000,
    amenities: [
      "Free WiFi",
      "Swimming Pool",
      "Parking",
      "Air Conditioning",
    ],
    description:
      "A private villa designed for families and groups seeking a relaxing getaway.",
    rooms: createRooms(12000),
  },

  {
    id: 6,
    name: "Capital Grand Delhi",
    location: "Connaught Place, Delhi",
    city: "Delhi",
    category: "Business Hotels",
    propertyType: "Hotel",
    images: hotelImages.delhi,
    rating: 4.6,
    reviews: 1500,
    price: 7500,
    originalPrice: 10000,
    amenities: [
      "Free WiFi",
      "Breakfast",
      "Parking",
      "Air Conditioning",
    ],
    description:
      "Modern business hotel located close to Delhi's major commercial areas.",
    rooms: createRooms(7500),
  },

  {
    id: 7,
    name: "Tech Park Suites",
    location: "Whitefield, Bangalore",
    city: "Bangalore",
    category: "Business Hotels",
    propertyType: "Hotel",
    images: hotelImages.bangalore,
    rating: 4.5,
    reviews: 1120,
    price: 6200,
    originalPrice: 8500,
    amenities: [
      "Free WiFi",
      "Breakfast",
      "Parking",
    ],
    description:
      "A convenient and stylish hotel for professionals and travelers.",
    rooms: createRooms(6200),
  },

  {
    id: 8,
    name: "Pink City Heritage",
    location: "Amer Road, Jaipur",
    city: "Jaipur",
    category: "Luxury",
    propertyType: "Hotel",
    images: hotelImages.jaipur,
    rating: 4.8,
    reviews: 1350,
    price: 8800,
    originalPrice: 12500,
    amenities: [
      "Free WiFi",
      "Swimming Pool",
      "Breakfast",
    ],
    description:
      "Experience royal hospitality inspired by the culture and heritage of Jaipur.",
    rooms: createRooms(8800),
  },

  {
    id: 9,
    name: "Mountain View Retreat",
    location: "Old Manali, Manali",
    city: "Manali",
    category: "Resorts",
    propertyType: "Resort",
    images: hotelImages.manali,
    rating: 4.7,
    reviews: 1050,
    price: 6800,
    originalPrice: 9000,
    amenities: [
      "Free WiFi",
      "Breakfast",
      "Parking",
    ],
    description:
      "A peaceful mountain retreat surrounded by beautiful Himalayan views.",
    rooms: createRooms(6800),
  },

  {
    id: 10,
    name: "Dubai Skyline Hotel",
    location: "Downtown Dubai",
    city: "Dubai",
    category: "Luxury",
    propertyType: "Hotel",
    images: hotelImages.dubai,
    rating: 4.9,
    reviews: 3200,
    price: 18000,
    originalPrice: 24000,
    amenities: [
      "Free WiFi",
      "Swimming Pool",
      "Breakfast",
      "Parking",
      "Air Conditioning",
    ],
    description:
      "Luxury accommodation with a spectacular skyline and world-class facilities.",
    rooms: createRooms(18000),
  },

  {
    id: 11,
    name: "Pune Central Apartments",
    location: "Shivajinagar, Pune",
    city: "Pune",
    category: "Apartments",
    propertyType: "Apartment",
    images: hotelImages.pune,
    rating: 4.3,
    reviews: 430,
    price: 4000,
    originalPrice: 5500,
    amenities: [
      "Free WiFi",
      "Parking",
      "Air Conditioning",
    ],
    description:
      "Spacious serviced apartments perfect for longer stays.",
    rooms: createRooms(4000),
  },

  {
    id: 12,
    name: "Mumbai Comfort Inn",
    location: "Andheri, Mumbai",
    city: "Mumbai",
    category: "Budget",
    propertyType: "Hotel",
    images: hotelImages.mumbai,
    rating: 4.1,
    reviews: 780,
    price: 4500,
    originalPrice: 6000,
    amenities: [
      "Free WiFi",
      "Breakfast",
      "Air Conditioning",
    ],
    description:
      "A practical and comfortable hotel with excellent city connectivity.",
    rooms: createRooms(4500),
  },

  {
    id: 13,
    name: "Goa Palm Resort",
    location: "Calangute, Goa",
    city: "Goa",
    category: "Resorts",
    propertyType: "Resort",
    images: hotelImages.goa,
    rating: 4.6,
    reviews: 980,
    price: 7600,
    originalPrice: 10500,
    amenities: [
      "Free WiFi",
      "Swimming Pool",
      "Breakfast",
    ],
    description:
      "A tropical resort offering comfort, relaxation and memorable beach holidays.",
    rooms: createRooms(7600),
  },

  {
    id: 14,
    name: "Delhi Executive Suites",
    location: "Aerocity, Delhi",
    city: "Delhi",
    category: "Business Hotels",
    propertyType: "Hotel",
    images: hotelImages.delhi,
    rating: 4.5,
    reviews: 860,
    price: 9200,
    originalPrice: 12500,
    amenities: [
      "Free WiFi",
      "Breakfast",
      "Parking",
      "Air Conditioning",
    ],
    description:
      "Premium rooms designed for business travelers and short city stays.",
    rooms: createRooms(9200),
  },

  {
    id: 15,
    name: "Bangalore Garden Resort",
    location: "Electronic City, Bangalore",
    city: "Bangalore",
    category: "Resorts",
    propertyType: "Resort",
    images: hotelImages.bangalore,
    rating: 4.4,
    reviews: 720,
    price: 5800,
    originalPrice: 8000,
    amenities: [
      "Free WiFi",
      "Swimming Pool",
      "Breakfast",
      "Parking",
    ],
    description:
      "A relaxing green escape while staying connected to Bangalore's business areas.",
    rooms: createRooms(5800),
  },

  {
    id: 16,
    name: "Jaipur Royal Villa",
    location: "C-Scheme, Jaipur",
    city: "Jaipur",
    category: "Villas",
    propertyType: "Villa",
    images: hotelImages.jaipur,
    rating: 4.8,
    reviews: 640,
    price: 11500,
    originalPrice: 16000,
    amenities: [
      "Free WiFi",
      "Swimming Pool",
      "Parking",
    ],
    description:
      "An elegant private villa offering a luxurious Jaipur experience.",
    rooms: createRooms(11500),
  },

  {
    id: 17,
    name: "Snow Peak Hotel",
    location: "Mall Road, Manali",
    city: "Manali",
    category: "Budget",
    propertyType: "Hotel",
    images: hotelImages.manali,
    rating: 4.2,
    reviews: 510,
    price: 3500,
    originalPrice: 4800,
    amenities: [
      "Free WiFi",
      "Breakfast",
      "Parking",
    ],
    description:
      "A cozy and affordable hotel located close to popular attractions.",
    rooms: createRooms(3500),
  },

  {
    id: 18,
    name: "Dubai Marina Residence",
    location: "Dubai Marina",
    city: "Dubai",
    category: "Apartments",
    propertyType: "Apartment",
    images: hotelImages.dubai,
    rating: 4.7,
    reviews: 1240,
    price: 13500,
    originalPrice: 18000,
    amenities: [
      "Free WiFi",
      "Swimming Pool",
      "Parking",
      "Air Conditioning",
    ],
    description:
      "Modern serviced apartments in one of Dubai's most exciting districts.",
    rooms: createRooms(13500),
  },

  {
    id: 19,
    name: "Riverside Pune Resort",
    location: "Mulshi, Pune",
    city: "Pune",
    category: "Resorts",
    propertyType: "Resort",
    images: hotelImages.pune,
    rating: 4.6,
    reviews: 890,
    price: 7000,
    originalPrice: 9500,
    amenities: [
      "Free WiFi",
      "Swimming Pool",
      "Breakfast",
      "Parking",
    ],
    description:
      "A scenic resort surrounded by nature for a peaceful weekend escape.",
    rooms: createRooms(7000),
  },

  {
    id: 20,
    name: "Mumbai Airport Residency",
    location: "Santacruz, Mumbai",
    city: "Mumbai",
    category: "Business Hotels",
    propertyType: "Hotel",
    images: hotelImages.mumbai,
    rating: 4.4,
    reviews: 900,
    price: 6800,
    originalPrice: 9000,
    amenities: [
      "Free WiFi",
      "Breakfast",
      "Parking",
      "Air Conditioning",
    ],
    description:
      "Convenient accommodation near Mumbai airport with modern facilities.",
    rooms: createRooms(6800),
  },
];

const personalizedHotels = hotels.map((hotel, hotelIndex) => ({
  ...hotel,
  images: hotel.images.map((image, imageIndex) => `${image}?sig=${hotelIndex + 1}-${imageIndex + 1}`),
  video: "https://www.youtube.com/embed/Scxs7L0vhZ4",
  coordinates: hotel.city === "Dubai" ? "25.1972,55.2744" : "18.5204,73.8567",
}));

export { personalizedHotels as hotels };