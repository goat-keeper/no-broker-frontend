export const CITIES = [
  {
    name: "Mumbai",
    image: "https://images.unsplash.com/photo-1573132223210-d65883b944aa?w=600&h=400&fit=crop&auto=format",
  },
  {
    name: "Pune",
    image: "https://images.unsplash.com/photo-1625019401404-421b2de1b0a8?w=600&h=400&fit=crop&auto=format",
  },
  {
    name: "Bangalore",
    image: "https://images.unsplash.com/photo-1687158266872-fd2773fa76c6?w=600&h=400&fit=crop&auto=format",
  },
  {
    name: "Delhi",
    image: "https://images.unsplash.com/photo-1666843527155-14ec5f016802?w=600&h=400&fit=crop&auto=format",
  },
  {
    name: "Hyderabad",
    image: "https://images.unsplash.com/photo-1596796679119-7cf1a9e5448b?w=600&h=400&fit=crop&auto=format",
  },
  {
    name: "Chennai",
    image: "https://images.unsplash.com/photo-1653299311171-31939b3b84b0?w=600&h=400&fit=crop&auto=format",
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
  Plot:
    "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=400&h=300&fit=crop&auto=format",
};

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
