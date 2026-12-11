const products = [
  {
    id: 1,
    name: "Studio Wireless Headphones",
    category: "Audio",
    price: 189000,
    oldPrice: 225000,
    tag: "BESTSELLER",
    rating: 4.8,
    description: "Immersive sound, all-day comfort and beautifully balanced audio.",
    image: "assets/images/audio/studio-headphones.avif",
    specs: [
      "Active noise cancellation",
      "Up to 30 hours battery",
      "Bluetooth 5.3",
      "USB-C fast charging"
    ]
  },
  {
    id: 2,
    name: "Nova Pro Smartphone",
    category: "Phones",
    price: 625000,
    oldPrice: 0,
    tag: "NEW ARRIVAL",
    rating: 4.9,
    description: "A vivid display and a camera system built for everyday creativity.",
    image: "assets/images/smartphones/nova-smartphone.avif",
    specs: [
      "6.7-inch OLED display",
      "256GB storage",
      "50MP dual camera",
      "All-day battery"
    ]
  },
  {
    id: 3,
    name: "AirLite Ultrabook 14",
    category: "Computers",
    price: 1249000,
    oldPrice: 1399000,
    tag: "EDITOR PICK",
    rating: 4.7,
    description: "Lightweight performance for focused work and ambitious ideas.",
    image: "assets/images/laptops/airlite-laptop.avif",
    specs: [
      "14-inch display",
      "16GB memory",
      "512GB SSD",
      "Up to 14 hours battery"
    ]
  },
  {
    id: 4,
    name: "Pulse Smart Watch",
    category: "Wearables",
    price: 215000,
    oldPrice: 0,
    tag: "JUST IN",
    rating: 4.6,
    description: "A clear view of your day, your movement and your priorities.",
    image: "assets/images/smartwatches/pulse-smartwatch.avif",
    specs: [
      "AMOLED touch display",
      "Heart-rate tracking",
      "Water resistant",
      "7-day battery"
    ]
  },
  {
    id: 6,
    name: "Creator Wireless Mouse",
    category: "Accessories",
    price: 78000,
    oldPrice: 0,
    tag: "",
    rating: 4.5,
    description: "Precision tracking and a comfortable shape for long sessions.",
    image: "assets/images/accessories/creator-mouse.avif",
    specs: [
      "Adjustable DPI",
      "Ergonomic design",
      "USB-C rechargeable",
      "Multi-device support"
    ]
  },
  {
    "id": 43,
    "name": "Wireless Optical Mouse",
    "category": "Accessories",
    "price": 35000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.7,
    "reviewCount": 13,
    "description": "A compact black mouse with a curved shape for everyday computer use.",
    "image": "assets/images/accessories/accessory-01.jpeg",
    "specs": [
      "Optical mouse design",
      "Curved body",
      "Scroll wheel visible",
      "Desktop accessory"
    ]
  },
  {
    "id": 44,
    "name": "USB Charger and Cable Set",
    "category": "Accessories",
    "price": 48000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.6,
    "reviewCount": 26,
    "description": "A white charging adapter shown with a connected cable.",
    "image": "assets/images/accessories/accessory-02.jpeg",
    "specs": [
      "Charging adapter",
      "Cable included in image",
      "White finish",
      "Power accessory"
    ]
  },
  {
    "id": 45,
    "name": "Compact Wireless Keyboard",
    "category": "Accessories",
    "price": 62000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.5,
    "reviewCount": 39,
    "description": "A slim white keyboard with a clean, compact layout.",
    "image": "assets/images/accessories/accessory-03.jpeg",
    "specs": [
      "Computer keyboard",
      "White finish",
      "Low-profile key design",
      "Desktop accessory"
    ]
  },
  {
    id: 54,
    name: "Everyday Canvas Backpack",
    category: "Fashion",
    price: 65000,
    oldPrice: 78000,
    tag: "NEW ARRIVAL",
    rating: 4.7,
    reviewCount: 42,
    description: "A practical everyday backpack with a clean, versatile look.",
    image: "assets/images/fashion/backpack.jpg",
    specs: ["Everyday carry design", "Spacious main compartment", "Adjustable shoulder straps", "Versatile casual style"]
  },
  {
    id: 55,
    name: "Essential Streetwear Hoodie",
    category: "Fashion",
    price: 48000,
    oldPrice: 0,
    tag: "NEW ARRIVAL",
    rating: 4.8,
    reviewCount: 36,
    description: "A comfortable hoodie built for relaxed days and easy streetwear styling.",
    image: "assets/images/fashion/hoodie.jpg",
    specs: ["Relaxed fit", "Soft casual fabric", "Long sleeves", "Everyday streetwear style"]
  },
  {
    id: 56,
    name: "Classic Everyday Sneakers",
    category: "Fashion",
    price: 72000,
    oldPrice: 85000,
    tag: "POPULAR",
    rating: 4.8,
    reviewCount: 58,
    description: "Versatile sneakers designed to work with casual everyday outfits.",
    image: "assets/images/fashion/sneakers-white.jpg",
    specs: ["Low-top silhouette", "Everyday casual styling", "Lace-up fastening", "Versatile colourway"]
  },
  {
    id: 57,
    name: "Colourway Street Sneakers",
    category: "Fashion",
    price: 79500,
    oldPrice: 0,
    tag: "NEW ARRIVAL",
    rating: 4.6,
    reviewCount: 31,
    description: "A bold sneaker option with a colour-forward look.",
    image: "assets/images/fashion/sneakers-colour.jpg",
    specs: ["Statement colour design", "Lace-up fastening", "Casual streetwear style", "Everyday footwear"]
  }
];

function findProduct(productId) {
  const productNumber = Number(productId);

  return products.find(function (product) {
    return product.id === productNumber;
  });
}
