export const CITIES = [
  {
    name: "Mumbai",
    image: "https://images.unsplash.com/photo-1573132223210-d65883b944aa?w=600&h=400&fit=crop&auto=format",
    count: 2840,
  },
  {
    name: "Pune",
    image: "https://images.unsplash.com/photo-1625019401404-421b2de1b0a8?w=600&h=400&fit=crop&auto=format",
    count: 1620,
  },
  {
    name: "Bangalore",
    image: "https://images.unsplash.com/photo-1687158266872-fd2773fa76c6?w=600&h=400&fit=crop&auto=format",
    count: 3150,
  },
  {
    name: "Delhi",
    image: "https://images.unsplash.com/photo-1666843527155-14ec5f016802?w=600&h=400&fit=crop&auto=format",
    count: 2200,
  },
  {
    name: "Hyderabad",
    image: "https://images.unsplash.com/photo-1596796679119-7cf1a9e5448b?w=600&h=400&fit=crop&auto=format",
    count: 1890,
  },
  {
    name: "Chennai",
    image: "https://images.unsplash.com/photo-1653299311171-31939b3b84b0?w=600&h=400&fit=crop&auto=format",
    count: 1340,
  },
];

export const PROPERTY_TYPE_IMAGES = {
  Apartment:
    "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=400&h=300&fit=crop&auto=format",

  "Independent House":
    "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=400&h=300&fit=crop&auto=format",

  Villa:
    "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=400&h=300&fit=crop&auto=format",

  Room:
    "https://images.unsplash.com/photo-1595526051245-4506e0005bd0?w=400&h=300&fit=crop&auto=format",

  PG:
    "https://images.unsplash.com/photo-1562438668-bcf0ca6578f0?w=400&h=300&fit=crop&auto=format",
};

export const MOCK_PROPERTIES = [
  {
    id: "1",
    listingType: "rent",
    title: "Modern 2 BHK Apartment with Sea View",
    propertyType: "Apartment",
    city: "Mumbai",
    locality: "Andheri West",
    address:
      "14, Sea Breeze Apartments, New Link Road, Andheri West",
    pincode: "400058",
    bedrooms: 2,
    bathrooms: 2,
    area: 950,
    furnishing: "Fully Furnished",
    description:
      "A beautifully designed 2 BHK apartment on the 12th floor with stunning sea views. The apartment features a fully equipped modular kitchen, premium wooden flooring, and tastefully chosen interiors. Perfect for working professionals and small families. The building offers 24/7 security, covered parking, and a well-maintained gym and swimming pool.",
    amenities: [
      "Parking",
      "Lift",
      "Security",
      "Power Backup",
      "Balcony",
      "Water Supply",
      "Gym",
      "Swimming Pool",
    ],
    images: [
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1595526051245-4506e0005bd0?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1562438668-bcf0ca6578f0?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1724582586529-62622e50c0b3?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=800&h=600&fit=crop&auto=format",
    price: 28000,
    securityDeposit: 100000,
    availableFrom: "2026-10-01",
    status: "available",
    ownerName: "Rajesh Mehta",
    ownerAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-09-01",
    enquiryCount: 14,
    lat: 19.1363,
    lng: 72.8296,
  },

  {
    id: "2",
    listingType: "sale",
    title: "Spacious 3 BHK Apartment in Prime Location",
    propertyType: "Apartment",
    city: "Mumbai",
    locality: "Powai",
    address: "7, Hiranandani Gardens, Powai",
    pincode: "400076",
    bedrooms: 3,
    bathrooms: 2,
    area: 1250,
    furnishing: "Semi Furnished",
    description:
      "A premium 3 BHK apartment in the heart of Hiranandani Gardens, Powai. Surrounded by lush greenery and the beautiful Powai lake, this home offers a serene lifestyle. The apartment has been recently renovated with premium finishes. The complex features world-class amenities including a clubhouse, swimming pool, jogging track, and 24/7 security.",
    amenities: [
      "Parking",
      "Lift",
      "Security",
      "Power Backup",
      "Balcony",
      "Water Supply",
      "Gym",
      "Swimming Pool",
    ],
    images: [
      "https://images.unsplash.com/photo-1724582586529-62622e50c0b3?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1642541070065-3912f347e7c6?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1696762932825-2737db830bbe?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1724582586529-62622e50c0b3?w=800&h=600&fit=crop&auto=format",
    price: 18500000,
    possessionStatus: "Ready to Move",
    status: "available",
    ownerName: "Priya Sharma",
    ownerPhone: "+91 90000 00002",
    ownerPhoneNote: "Sample phone number · Demo listing",
    ownerAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-08-20",
    enquiryCount: 8,
    lat: 19.1176,
    lng: 72.906,
  },

  {
    id: "3",
    listingType: "rent",
    title: "Cozy 1 BHK Apartment Near Metro",
    propertyType: "Apartment",
    city: "Bangalore",
    locality: "Koramangala",
    address: "45, 5th Block, Koramangala",
    pincode: "560095",
    bedrooms: 1,
    bathrooms: 1,
    area: 580,
    furnishing: "Semi Furnished",
    description:
      "Well-maintained 1 BHK apartment in one of Bangalore's most vibrant neighborhoods. Walking distance to Koramangala bus stop and close to all major tech parks. The apartment comes with a modular kitchen and wardrobe. Perfect for working professionals.",
    amenities: [
      "Parking",
      "Security",
      "Power Backup",
      "Water Supply",
    ],
    images: [
      "https://images.unsplash.com/photo-1696762932825-2737db830bbe?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1595526051245-4506e0005bd0?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1696762932825-2737db830bbe?w=800&h=600&fit=crop&auto=format",
    price: 18000,
    securityDeposit: 54000,
    availableFrom: "2026-10-15",
    status: "available",
    ownerName: "Anand Kumar",
    ownerAvatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-09-05",
    enquiryCount: 22,
    lat: 12.9352,
    lng: 77.6245,
  },

  {
    id: "4",
    listingType: "sale",
    title: "Elegant 4 BHK Independent Villa",
    propertyType: "Villa",
    city: "Hyderabad",
    locality: "Jubilee Hills",
    address: "22, Road No. 36, Jubilee Hills",
    pincode: "500033",
    bedrooms: 4,
    bathrooms: 4,
    area: 3200,
    furnishing: "Fully Furnished",
    description:
      "A magnificent 4 BHK villa in the prestigious Jubilee Hills locality. This property features a private garden, rooftop terrace, and private swimming pool. The interiors have been designed by a renowned architect using premium materials imported from Italy. A rare find in Hyderabad's most sought-after neighborhood.",
    amenities: [
      "Parking",
      "Security",
      "Power Backup",
      "Balcony",
      "Water Supply",
      "Gym",
      "Swimming Pool",
    ],
    images: [
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1706808849780-7a04fbac83ef?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=800&h=600&fit=crop&auto=format",
    price: 65000000,
    possessionStatus: "Ready to Move",
    status: "available",
    ownerName: "Suresh Reddy",
    ownerAvatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-08-15",
    enquiryCount: 5,
    lat: 17.4329,
    lng: 78.4072,
  },

  {
    id: "5",
    listingType: "rent",
    title: "Premium 3 BHK Penthouse with Terrace",
    propertyType: "Apartment",
    city: "Pune",
    locality: "Baner",
    address: "Sky Tower, Baner Road, Baner",
    pincode: "411045",
    bedrooms: 3,
    bathrooms: 3,
    area: 1800,
    furnishing: "Fully Furnished",
    description:
      "An extraordinary penthouse with a private terrace garden and panoramic views of the Pune hills. This top-floor apartment features floor-to-ceiling windows, a gourmet kitchen, and three elegantly appointed bedrooms. The building has a concierge service, valet parking, and rooftop infinity pool.",
    amenities: [
      "Parking",
      "Lift",
      "Security",
      "Power Backup",
      "Balcony",
      "Water Supply",
      "Gym",
      "Swimming Pool",
    ],
    images: [
      "https://images.unsplash.com/photo-1630699144035-c0f6311ec482?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1562438668-bcf0ca6578f0?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1630699144035-c0f6311ec482?w=800&h=600&fit=crop&auto=format",
    price: 65000,
    securityDeposit: 195000,
    availableFrom: "2026-11-01",
    status: "available",
    ownerName: "Deepika Joshi",
    ownerAvatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-09-03",
    enquiryCount: 31,
    lat: 18.5593,
    lng: 73.7868,
  },

  {
    id: "6",
    listingType: "sale",
    title: "Contemporary 2 BHK in Tech Hub",
    propertyType: "Apartment",
    city: "Bangalore",
    locality: "Whitefield",
    address: "Brigade Panorama, ITPL Road, Whitefield",
    pincode: "560066",
    bedrooms: 2,
    bathrooms: 2,
    area: 1050,
    furnishing: "Semi Furnished",
    description:
      "A contemporary 2 BHK apartment in Brigade Panorama, one of Whitefield's most coveted residential addresses. Located minutes from ITPL, the property is ideal for IT professionals. The apartment comes with a beautifully landscaped garden-facing view and premium internal finishes.",
    amenities: [
      "Parking",
      "Lift",
      "Security",
      "Power Backup",
      "Balcony",
      "Water Supply",
      "Gym",
    ],
    images: [
      "https://images.unsplash.com/photo-1738168246881-40f35f8aba0a?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1642541070065-3912f347e7c6?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1738168246881-40f35f8aba0a?w=800&h=600&fit=crop&auto=format",
    price: 9500000,
    possessionStatus: "Ready to Move",
    status: "available",
    ownerName: "Vikram Singh",
    ownerAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-09-07",
    enquiryCount: 17,
    lat: 12.9698,
    lng: 77.75,
  },

  {
    id: "7",
    listingType: "rent",
    title: "Charming Independent House with Garden",
    propertyType: "Independent House",
    city: "Delhi",
    locality: "Vasant Vihar",
    address: "B-44, Vasant Vihar, South Delhi",
    pincode: "110057",
    bedrooms: 4,
    bathrooms: 3,
    area: 2400,
    furnishing: "Semi Furnished",
    description:
      "A charming independent house with a lush private garden in one of Delhi's most prestigious colonies. This property features spacious rooms with high ceilings, a large drawing-dining area, and a beautiful garden perfect for entertaining. Close to excellent schools, hospitals, and shopping centers.",
    amenities: [
      "Parking",
      "Security",
      "Power Backup",
      "Balcony",
      "Water Supply",
    ],
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop&auto=format",
    price: 75000,
    securityDeposit: 225000,
    availableFrom: "2026-10-01",
    status: "available",
    ownerName: "Sunita Kapoor",
    ownerAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-08-28",
    enquiryCount: 9,
    lat: 28.5494,
    lng: 77.1631,
  },

  {
    id: "8",
    listingType: "rent",
    title: "Budget Friendly Room in Shared Apartment",
    propertyType: "Room",
    city: "Bangalore",
    locality: "HSR Layout",
    address: "12, 4th Sector, HSR Layout",
    pincode: "560102",
    bedrooms: 1,
    bathrooms: 1,
    area: 220,
    furnishing: "Fully Furnished",
    description:
      "A clean and comfortable private room in a 3-bedroom shared apartment. The room comes with an attached bathroom, built-in wardrobe, and study table. Common areas include a fully equipped kitchen and living room. Ideal for working professionals looking for a budget-friendly option in HSR Layout.",
    amenities: ["Security", "Power Backup", "Water Supply"],
    images: [
      "https://images.unsplash.com/photo-1595526051245-4506e0005bd0?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1642541070065-3912f347e7c6?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1595526051245-4506e0005bd0?w=800&h=600&fit=crop&auto=format",
    price: 9500,
    securityDeposit: 19000,
    availableFrom: "2026-10-01",
    status: "available",
    ownerName: "Ramesh Nair",
    ownerAvatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-09-08",
    enquiryCount: 45,
    lat: 12.9116,
    lng: 77.637,
  },

  {
    id: "9",
    listingType: "sale",
    title: "Luxurious 5 BHK Villa with Private Pool",
    propertyType: "Villa",
    city: "Pune",
    locality: "Kalyani Nagar",
    address: "Phoenix Estate, Kalyani Nagar",
    pincode: "411006",
    bedrooms: 5,
    bathrooms: 5,
    area: 5000,
    furnishing: "Fully Furnished",
    description:
      "An ultra-luxury 5 BHK villa set in the exclusive Phoenix Estate. This property redefines luxury living with a private swimming pool, home theater, smart home automation, and a 3-car garage. The villa features Italian marble flooring, chef's kitchen, and a stunning master suite with a private balcony.",
    amenities: [
      "Parking",
      "Security",
      "Power Backup",
      "Balcony",
      "Water Supply",
      "Gym",
      "Swimming Pool",
    ],
    images: [
      "https://images.unsplash.com/photo-1706808849780-7a04fbac83ef?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1706808849780-7a04fbac83ef?w=800&h=600&fit=crop&auto=format",
    price: 120000000,
    possessionStatus: "Ready to Move",
    status: "available",
    ownerName: "Aditya Patel",
    ownerAvatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-08-10",
    enquiryCount: 3,
    lat: 18.5461,
    lng: 73.907,
  },

  {
    id: "10",
    listingType: "rent",
    title: "Stylish Studio Apartment Near Airport",
    propertyType: "Apartment",
    city: "Chennai",
    locality: "Nungambakkam",
    address: "8, Haddows Road, Nungambakkam",
    pincode: "600006",
    bedrooms: 1,
    bathrooms: 1,
    area: 480,
    furnishing: "Fully Furnished",
    description:
      "A stylish studio apartment in the heart of Nungambakkam. Perfect for single professionals, this space features a well-designed open layout, fully equipped kitchen, and a private balcony. Walking distance to Nungambakkam metro station and close to major office hubs.",
    amenities: [
      "Lift",
      "Security",
      "Power Backup",
      "Balcony",
      "Water Supply",
    ],
    images: [
      "https://images.unsplash.com/photo-1724582586458-a51791349977?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1695992438073-bfeedc48c455?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1724582586458-a51791349977?w=800&h=600&fit=crop&auto=format",
    price: 22000,
    securityDeposit: 66000,
    availableFrom: "2026-10-01",
    status: "available",
    ownerName: "Kavitha Rajan",
    ownerAvatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-09-04",
    enquiryCount: 19,
    lat: 13.0605,
    lng: 80.2453,
  },

  {
    id: "11",
    listingType: "sale",
    title: "2 BHK Apartment with Lake View",
    propertyType: "Apartment",
    city: "Hyderabad",
    locality: "Gachibowli",
    address: "Prestige Towers, Financial District, Gachibowli",
    pincode: "500032",
    bedrooms: 2,
    bathrooms: 2,
    area: 1100,
    furnishing: "Unfurnished",
    description:
      "A beautiful 2 BHK apartment with stunning views of the Durgam Cheruvu lake. Located in the prestigious Prestige Towers, this property is perfectly positioned in Hyderabad's financial district. The apartment features large windows, high ceilings, and top-quality fittings.",
    amenities: [
      "Parking",
      "Lift",
      "Security",
      "Power Backup",
      "Balcony",
      "Water Supply",
      "Gym",
      "Swimming Pool",
    ],
    images: [
      "https://images.unsplash.com/photo-1688646953306-5ec93eab8c06?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1724582586529-62622e50c0b3?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1688646953306-5ec93eab8c06?w=800&h=600&fit=crop&auto=format",
    price: 8200000,
    possessionStatus: "Ready to Move",
    status: "available",
    ownerName: "Srinivas Rao",
    ownerAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-08-25",
    enquiryCount: 12,
    lat: 17.44,
    lng: 78.3489,
  },

  {
    id: "12",
    listingType: "rent",
    title: "3 BHK Builder Floor in South Delhi",
    propertyType: "Independent House",
    city: "Delhi",
    locality: "Greater Kailash",
    address: "K-25, Greater Kailash Part I, South Delhi",
    pincode: "110048",
    bedrooms: 3,
    bathrooms: 2,
    area: 1600,
    furnishing: "Semi Furnished",
    description:
      "A well-maintained builder floor in one of South Delhi's finest localities. The property features a separate entrance, spacious rooms, a modern kitchen, and a beautiful garden. Surrounded by excellent schools, hospitals, and all urban conveniences.",
    amenities: [
      "Parking",
      "Security",
      "Power Backup",
      "Water Supply",
    ],
    images: [
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop&auto=format",
    price: 55000,
    securityDeposit: 165000,
    availableFrom: "2026-09-20",
    status: "available",
    ownerName: "Meena Gupta",
    ownerAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-09-02",
    enquiryCount: 7,
    lat: 28.5355,
    lng: 77.2368,
  },

  {
    id: "13",
    listingType: "sale",
    title: "Bright 1 BHK Apartment in Kandivali",
    propertyType: "Apartment",
    city: "Mumbai",
    locality: "Kandivali East",
    address: "18, Green Meadows, Thakur Village, Kandivali East",
    pincode: "400101",
    bedrooms: 1,
    bathrooms: 1,
    area: 620,
    furnishing: "Semi Furnished",
    description:
      "A bright, ready-to-move apartment with a modular kitchen, built-in wardrobes, and a balcony overlooking landscaped gardens. Located close to neighbourhood shops, schools, and Western Express Highway connections. Includes a covered parking space.",
    amenities: ["Parking", "Lift", "Security", "Power Backup", "Balcony", "Water Supply"],
    images: [
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1595526051245-4506e0005bd0?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=800&h=600&fit=crop&auto=format",
    price: 7800000,
    possessionStatus: "Ready to Move",
    status: "available",
    ownerName: "Neha Desai",
    ownerAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-09-10",
    enquiryCount: 0,
    lat: 19.21,
    lng: 72.875,
  },
  {
    id: "14",
    listingType: "sale",
    title: "Garden-Facing 2 BHK in Wakad",
    propertyType: "Apartment",
    city: "Pune",
    locality: "Wakad",
    address: "B-504, Maple Residency, Wakad Road",
    pincode: "411057",
    bedrooms: 2,
    bathrooms: 2,
    area: 980,
    furnishing: "Unfurnished",
    description:
      "A thoughtfully planned two-bedroom home with a spacious living and dining area, separate utility space, and a garden-facing balcony. The gated community offers a gym and round-the-clock security, with convenient road access to Hinjewadi.",
    amenities: ["Parking", "Lift", "Security", "Power Backup", "Balcony", "Water Supply", "Gym"],
    images: [
      "https://images.unsplash.com/photo-1724582586529-62622e50c0b3?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1642541070065-3912f347e7c6?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1724582586529-62622e50c0b3?w=800&h=600&fit=crop&auto=format",
    price: 7200000,
    possessionStatus: "Ready to Move",
    status: "available",
    ownerName: "Rohan Kulkarni",
    ownerAvatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-09-10",
    enquiryCount: 0,
    lat: 18.5987,
    lng: 73.7657,
  },
  {
    id: "15",
    listingType: "sale",
    title: "Spacious 3 BHK Family Home in Sarjapur",
    propertyType: "Apartment",
    city: "Bangalore",
    locality: "Sarjapur Road",
    address: "C-802, Oakwood Heights, Sarjapur Road",
    pincode: "560035",
    bedrooms: 3,
    bathrooms: 3,
    area: 1620,
    furnishing: "Semi Furnished",
    description:
      "A generous corner apartment with three bedrooms, two balconies, a modular kitchen, and ample natural light. Set in a gated community with a swimming pool and gym, this home offers space for a growing family near the Sarjapur Road office corridor.",
    amenities: ["Parking", "Lift", "Security", "Power Backup", "Balcony", "Water Supply", "Gym", "Swimming Pool"],
    images: [
      "https://images.unsplash.com/photo-1630699144035-c0f6311ec482?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1562438668-bcf0ca6578f0?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1630699144035-c0f6311ec482?w=800&h=600&fit=crop&auto=format",
    price: 13500000,
    possessionStatus: "Ready to Move",
    status: "available",
    ownerName: "Meera Iyer",
    ownerAvatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-09-09",
    enquiryCount: 0,
    lat: 12.91,
    lng: 77.685,
  },
  {
    id: "16",
    listingType: "sale",
    title: "Independent 3 BHK House with Private Terrace",
    propertyType: "Independent House",
    city: "Delhi",
    locality: "Dwarka",
    address: "24, Residential Enclave, Sector 19, Dwarka",
    pincode: "110075",
    bedrooms: 3,
    bathrooms: 3,
    area: 1850,
    furnishing: "Semi Furnished",
    description:
      "An independent family home with a private entrance, covered parking, and a spacious rooftop terrace. Features include a separate dining room, fitted kitchen, and well-ventilated bedrooms. Neighbourhood parks and everyday shopping are close by.",
    amenities: ["Parking", "Security", "Power Backup", "Balcony", "Water Supply"],
    images: [
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop&auto=format",
    price: 17500000,
    possessionStatus: "Ready to Move",
    status: "available",
    ownerName: "Amit Malhotra",
    ownerAvatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-09-09",
    enquiryCount: 0,
    lat: 28.574,
    lng: 77.052,
  },
  {
    id: "17",
    listingType: "sale",
    title: "Modern 4 BHK Villa with Landscaped Garden",
    propertyType: "Villa",
    city: "Hyderabad",
    locality: "Kompally",
    address: "Villa 16, Palm Grove Enclave, Kompally",
    pincode: "500100",
    bedrooms: 4,
    bathrooms: 4,
    area: 2850,
    furnishing: "Fully Furnished",
    description:
      "A furnished duplex villa with a landscaped private garden, a family lounge, and a large terrace. The home includes fitted wardrobes, a fully equipped kitchen, and two covered parking spaces. Residents enjoy access to a shared gym and swimming pool.",
    amenities: ["Parking", "Security", "Power Backup", "Balcony", "Water Supply", "Gym", "Swimming Pool"],
    images: [
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1602343168117-bb8ffe3e2e9f?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1613977257592-4871e5fcd7c4?w=800&h=600&fit=crop&auto=format",
    price: 24000000,
    possessionStatus: "Ready to Move",
    status: "available",
    ownerName: "Divya Reddy",
    ownerAvatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-09-08",
    enquiryCount: 0,
    lat: 17.538,
    lng: 78.486,
  },
  {
    id: "18",
    listingType: "sale",
    title: "Affordable 2 BHK Apartment in Medavakkam",
    propertyType: "Apartment",
    city: "Chennai",
    locality: "Medavakkam",
    address: "A-203, Lotus Residency, Medavakkam Main Road",
    pincode: "600100",
    bedrooms: 2,
    bathrooms: 2,
    area: 890,
    furnishing: "Unfurnished",
    description:
      "An accessible first-home option with two comfortable bedrooms, a separate kitchen, and a utility balcony. This ready-to-move apartment includes covered parking and lift access, with schools, grocery shops, and local transport nearby.",
    amenities: ["Parking", "Lift", "Security", "Power Backup", "Balcony", "Water Supply"],
    images: [
      "https://images.unsplash.com/photo-1696762932825-2737db830bbe?w=1200&h=800&fit=crop&auto=format",
      "https://images.unsplash.com/photo-1595526051245-4506e0005bd0?w=1200&h=800&fit=crop&auto=format",
    ],
    coverImage:
      "https://images.unsplash.com/photo-1696762932825-2737db830bbe?w=800&h=600&fit=crop&auto=format",
    price: 4800000,
    possessionStatus: "Ready to Move",
    status: "available",
    ownerName: "Arun Krishnan",
    ownerAvatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&auto=format",
    listedDate: "2026-09-08",
    enquiryCount: 0,
    lat: 12.9171,
    lng: 80.1923,
  },
];

export function formatPrice(price, listingType) {
  if (listingType === "rent") {
    return `₹${(price / 1000).toFixed(0)}k/mo`;
  }

  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2)} Cr`;
  }

  if (price >= 100000) {
    return `₹${(price / 100000).toFixed(1)} L`;
  }

  return `₹${price.toLocaleString("en-IN")}`;
}

export function formatPriceFull(price, listingType) {
  if (listingType === "rent") {
    return `₹${price.toLocaleString("en-IN")} / month`;
  }

  if (price >= 10000000) {
    return `₹${(price / 10000000).toFixed(2)} Cr`;
  }

  if (price >= 100000) {
    return `₹${(price / 100000).toFixed(2)} Lakhs`;
  }

  return `₹${price.toLocaleString("en-IN")}`;
}

export const MOCK_ENQUIRIES = [
  {
    id: "e1",
    propertyId: "1",
    propertyTitle: "Modern 2 BHK Apartment with Sea View",
    propertyCity: "Mumbai",
    propertyLocality: "Andheri West",
    propertyImage:
      "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?w=120&h=80&fit=crop&auto=format",
    propertyType: "rent",
    propertyPrice: 28000,
    senderName: "Arvind Shah",
    senderPhone: "+91 98765 43210",
    message:
      "I'm interested in this property. Is it still available? I'm looking to move in next month.",
    date: "2026-09-08",
    status: "new",
    ownerName: "Rajesh Mehta",
  },

  {
    id: "e2",
    propertyId: "3",
    propertyTitle: "Cozy 1 BHK Apartment Near Metro",
    propertyCity: "Bangalore",
    propertyLocality: "Koramangala",
    propertyImage:
      "https://images.unsplash.com/photo-1696762932825-2737db830bbe?w=120&h=80&fit=crop&auto=format",
    propertyType: "rent",
    propertyPrice: 18000,
    senderName: "Preethi Nair",
    senderPhone: "+91 87654 32109",
    message:
      "Is the apartment available from October 1st? I'm a software engineer looking for a place near office.",
    date: "2026-09-06",
    status: "contacted",
    ownerName: "Anand Kumar",
  },
];