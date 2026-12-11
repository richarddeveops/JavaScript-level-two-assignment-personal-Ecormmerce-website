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
    id: 5,
    name: "Arc Portable Speaker",
    category: "Audio",
    price: 145000,
    oldPrice: 169000,
    tag: "LIMITED OFFER",
    rating: 4.7,
    description: "Room-filling sound in a compact, travel-ready form.",
    image: "assets/images/audio/arc-speaker.jpeg",
    specs: [
      "360° sound",
      "12 hours playtime",
      "IPX7 water resistant",
      "Bluetooth pairing"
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
    id: 7,
    name: "Vision 4K Monitor",
    category: "Computers",
    price: 795000,
    oldPrice: 0,
    tag: "PRO WORKFLOW",
    rating: 4.8,
    description: "More room for detail, colour and a better working rhythm.",
    image: "assets/images/laptops/vision-monitor.avif",
    specs: [
      "27-inch 4K panel",
      "IPS display",
      "USB-C connectivity",
      "Height adjustable"
    ]
  },
  {
    id: 8,
    name: "Everyday ANC Earbuds",
    category: "Audio",
    price: 119000,
    oldPrice: 139000,
    tag: "POPULAR",
    rating: 4.6,
    description: "Pocket-sized listening with focused noise control.",
    image: "assets/images/audio/anc-earbuds.avif",
    specs: [
      "Hybrid ANC",
      "24 hours total battery",
      "Wireless charging case",
      "Touch controls"
    ]
  },
  {
    "id": 9,
    "name": "Audio Device 01",
    "category": "Audio",
    "price": 89000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/audio/audio-product-01.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 10,
    "name": "Audio Device 02",
    "category": "Audio",
    "price": 112000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/audio/audio-product-02.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 11,
    "name": "Audio Device 03",
    "category": "Audio",
    "price": 135000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/audio/audio-product-03.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 12,
    "name": "Audio Device 04",
    "category": "Audio",
    "price": 158000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/audio/audio-product-04.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 13,
    "name": "Audio Device 05",
    "category": "Audio",
    "price": 175000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/audio/audio-product-05.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 14,
    "name": "Audio Device 06",
    "category": "Audio",
    "price": 99000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/audio/audio-product-06.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 15,
    "name": "Audio Device 07",
    "category": "Audio",
    "price": 149000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/audio/audio-product-07.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 16,
    "name": "Smartphone 01",
    "category": "Phones",
    "price": 185000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartphones/smartphone-01.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 17,
    "name": "Smartphone 02",
    "category": "Phones",
    "price": 225000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartphones/smartphone-02.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 18,
    "name": "Smartphone 03",
    "category": "Phones",
    "price": 275000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartphones/smartphone-03.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 19,
    "name": "Smartphone 04",
    "category": "Phones",
    "price": 315000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartphones/smartphone-04.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 20,
    "name": "Smartphone 05",
    "category": "Phones",
    "price": 355000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartphones/smartphone-05.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 21,
    "name": "Smartphone 06",
    "category": "Phones",
    "price": 395000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartphones/smartphone-06.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 22,
    "name": "Smartphone 07",
    "category": "Phones",
    "price": 445000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartphones/smartphone-07.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 23,
    "name": "Smartphone 08",
    "category": "Phones",
    "price": 485000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartphones/smartphone-08.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 24,
    "name": "Smartphone 09",
    "category": "Phones",
    "price": 525000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartphones/smartphone-09.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 25,
    "name": "Smartphone 10",
    "category": "Phones",
    "price": 575000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartphones/smartphone-10.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 26,
    "name": "Computer 01",
    "category": "Computers",
    "price": 525000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/laptops/laptop-product-01.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 27,
    "name": "Computer 02",
    "category": "Computers",
    "price": 625000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/laptops/laptop-product-02.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 28,
    "name": "Computer 03",
    "category": "Computers",
    "price": 725000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/laptops/laptop-product-03.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 29,
    "name": "Computer 04",
    "category": "Computers",
    "price": 825000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/laptops/laptop-product-04.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 30,
    "name": "Computer 05",
    "category": "Computers",
    "price": 925000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/laptops/laptop-product-05.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 31,
    "name": "Computer 06",
    "category": "Computers",
    "price": 1050000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/laptops/laptop-product-06.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 32,
    "name": "Computer 07",
    "category": "Computers",
    "price": 1150000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/laptops/laptop-product-07.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 33,
    "name": "Computer 08",
    "category": "Computers",
    "price": 1325000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/laptops/laptop-product-08.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 34,
    "name": "Computer 09",
    "category": "Computers",
    "price": 1450000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/laptops/laptop-product-09.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 35,
    "name": "Smartwatch 01",
    "category": "Wearables",
    "price": 65000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartwatches/smartwatch-01.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 36,
    "name": "Smartwatch 02",
    "category": "Wearables",
    "price": 79000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartwatches/smartwatch-02.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 37,
    "name": "Smartwatch 03",
    "category": "Wearables",
    "price": 95000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartwatches/smartwatch-03.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 38,
    "name": "Smartwatch 04",
    "category": "Wearables",
    "price": 115000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartwatches/smartwatch-04.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 39,
    "name": "Smartwatch 05",
    "category": "Wearables",
    "price": 135000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartwatches/smartwatch-05.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 40,
    "name": "Smartwatch 06",
    "category": "Wearables",
    "price": 155000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartwatches/smartwatch-06.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 41,
    "name": "Smartwatch 07",
    "category": "Wearables",
    "price": 175000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartwatches/smartwatch-07.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 42,
    "name": "Smartwatch 08",
    "category": "Wearables",
    "price": 195000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/smartwatches/smartwatch-08.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 43,
    "name": "Accessory 01",
    "category": "Accessories",
    "price": 35000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/accessories/accessory-01.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 44,
    "name": "Accessory 02",
    "category": "Accessories",
    "price": 48000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/accessories/accessory-02.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 45,
    "name": "Accessory 03",
    "category": "Accessories",
    "price": 62000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/accessories/accessory-03.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 46,
    "name": "Accessory 04",
    "category": "Accessories",
    "price": 85000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/accessories/accessory-04.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 47,
    "name": "Gaming Device 01",
    "category": "Gaming",
    "price": 125000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/gaming/gaming-product-01.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 48,
    "name": "Gaming Device 02",
    "category": "Gaming",
    "price": 165000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/gaming/gaming-product-02.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 49,
    "name": "Gaming Device 03",
    "category": "Gaming",
    "price": 215000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/gaming/gaming-product-03.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 50,
    "name": "Gaming Device 04",
    "category": "Gaming",
    "price": 265000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/gaming/gaming-product-04.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 51,
    "name": "Gaming Device 05",
    "category": "Gaming",
    "price": 315000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/gaming/gaming-product-05.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 52,
    "name": "Gaming Device 06",
    "category": "Gaming",
    "price": 385000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/gaming/gaming-product-06.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  },
  {
    "id": 53,
    "name": "Gaming Device 07",
    "category": "Gaming",
    "price": 455000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "description": "Illustrative catalogue listing. Confirm the exact model, specifications and final price before purchase.",
    "image": "assets/images/gaming/gaming-product-07.jpeg",
    "specs": [
      "Catalogue image listing",
      "Exact model and specifications to be confirmed"
    ]
  }
];


function findProduct(productId) {
  const productNumber = Number(productId);

  return products.find(function (product) {
    return product.id === productNumber;
  });
}
