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
    "name": "Wireless Studio Headphones",
    "category": "Audio",
    "price": 89000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.9,
    "reviewCount": 129,
    "description": "Over-ear headphones with a clean, minimal design for everyday listening.",
    "image": "assets/images/audio/audio-product-01.jpeg",
    "specs": [
      "Over-ear headphone design",
      "Padded ear cushions",
      "Adjustable headband",
      "Audio cable visible in product image"
    ]
  },
  {
    "id": 10,
    "name": "Compact Bluetooth Speaker",
    "category": "Audio",
    "price": 112000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.8,
    "reviewCount": 142,
    "description": "A compact teal audio device designed for a simple desktop or room setup.",
    "image": "assets/images/audio/audio-product-02.jpeg",
    "specs": [
      "Compact speaker design",
      "Desktop-friendly form",
      "Physical control area visible",
      "Teal finish"
    ]
  },
  {
    "id": 11,
    "name": "White Wireless Headphones",
    "category": "Audio",
    "price": 135000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.7,
    "reviewCount": 155,
    "description": "Minimal white over-ear headphones with a lightweight-looking frame.",
    "image": "assets/images/audio/audio-product-03.jpeg",
    "specs": [
      "Over-ear design",
      "White finish",
      "Padded ear cups",
      "Adjustable headband"
    ]
  },
  {
    "id": 12,
    "name": "Wired Over-Ear Headphones",
    "category": "Audio",
    "price": 158000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.6,
    "reviewCount": 168,
    "description": "Classic wired headphones with a simple over-ear design.",
    "image": "assets/images/audio/audio-product-04.jpeg",
    "specs": [
      "Over-ear design",
      "Wired connection",
      "Padded ear cups",
      "Adjustable headband"
    ]
  },
  {
    "id": 13,
    "name": "Pocket Wireless Earbuds",
    "category": "Audio",
    "price": 175000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.5,
    "reviewCount": 181,
    "description": "Small wireless earbuds shown with their charging case.",
    "image": "assets/images/audio/audio-product-05.jpeg",
    "specs": [
      "True wireless earbud format",
      "Compact charging case",
      "Portable design",
      "Individual earbuds"
    ]
  },
  {
    "id": 14,
    "name": "True Wireless Earbuds",
    "category": "Audio",
    "price": 99000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.4,
    "reviewCount": 194,
    "description": "A compact earbud set arranged with its charging case.",
    "image": "assets/images/audio/audio-product-06.jpeg",
    "specs": [
      "True wireless earbud format",
      "Charging case included",
      "Compact storage",
      "Portable design"
    ]
  },
  {
    "id": 15,
    "name": "Rose Gold Headphones",
    "category": "Audio",
    "price": 149000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.3,
    "reviewCount": 21,
    "description": "Rose-gold over-ear headphones with a distinctive soft colour finish.",
    "image": "assets/images/audio/audio-product-07.jpeg",
    "specs": [
      "Over-ear design",
      "Rose-gold finish",
      "Padded ear cups",
      "Adjustable headband"
    ]
  },
  {
    "id": 16,
    "name": "Everyday Touchscreen Smartphone",
    "category": "Phones",
    "price": 185000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.2,
    "reviewCount": 34,
    "description": "A smartphone shown in everyday use with a familiar app-focused home screen.",
    "image": "assets/images/smartphones/smartphone-01.jpeg",
    "specs": [
      "Touchscreen smartphone",
      "App-based home screen",
      "Handheld form factor",
      "Portable design"
    ]
  },
  {
    "id": 17,
    "name": "Colour Display Smartphone",
    "category": "Phones",
    "price": 225000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.9,
    "reviewCount": 47,
    "description": "A smartphone with a bright, colourful app display and a clean front design.",
    "image": "assets/images/smartphones/smartphone-02.jpeg",
    "specs": [
      "Touchscreen smartphone",
      "Full-front display",
      "App-based interface",
      "Slim handheld form"
    ]
  },
  {
    "id": 18,
    "name": "Minimal White Smartphone",
    "category": "Phones",
    "price": 275000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.8,
    "reviewCount": 60,
    "description": "A clean-looking smartphone photographed against a light marble background.",
    "image": "assets/images/smartphones/smartphone-03.jpeg",
    "specs": [
      "Touchscreen smartphone",
      "Minimal front design",
      "Light-colour presentation",
      "Handheld form factor"
    ]
  },
  {
    "id": 19,
    "name": "Everyday Camera Smartphone",
    "category": "Phones",
    "price": 315000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.7,
    "reviewCount": 73,
    "description": "A smartphone being used for photography in a real-world setting.",
    "image": "assets/images/smartphones/smartphone-04.jpeg",
    "specs": [
      "Touchscreen smartphone",
      "Handheld camera use",
      "Portable design",
      "Rear-camera area visible"
    ]
  },
  {
    "id": 20,
    "name": "Minimal Edition Smartphone",
    "category": "Phones",
    "price": 355000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.6,
    "reviewCount": 86,
    "description": "A smartphone presented on a neutral background with a simple, understated look.",
    "image": "assets/images/smartphones/smartphone-05.jpeg",
    "specs": [
      "Touchscreen smartphone",
      "Minimal design",
      "Slim form factor",
      "Portable construction"
    ]
  },
  {
    "id": 21,
    "name": "Modern Glass-Back Smartphone",
    "category": "Phones",
    "price": 395000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.5,
    "reviewCount": 99,
    "description": "An angled smartphone image highlighting its screen and rear finish.",
    "image": "assets/images/smartphones/smartphone-06.jpeg",
    "specs": [
      "Touchscreen smartphone",
      "Glass-style finish",
      "Slim profile",
      "Handheld form factor"
    ]
  },
  {
    "id": 22,
    "name": "App-Ready Smartphone",
    "category": "Phones",
    "price": 445000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.4,
    "reviewCount": 112,
    "description": "A dark-front smartphone showing a grid of colourful applications.",
    "image": "assets/images/smartphones/smartphone-07.jpeg",
    "specs": [
      "Touchscreen smartphone",
      "App-based interface",
      "Full-front display",
      "Portable design"
    ]
  },
  {
    "id": 23,
    "name": "Pro Display Smartphone",
    "category": "Phones",
    "price": 485000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.3,
    "reviewCount": 125,
    "description": "A smartphone with a dark display and a bold visual wallpaper.",
    "image": "assets/images/smartphones/smartphone-08.jpeg",
    "specs": [
      "Touchscreen smartphone",
      "Full-front display",
      "Dark display presentation",
      "Slim handheld form"
    ]
  },
  {
    "id": 24,
    "name": "Teal Finish Smartphone",
    "category": "Phones",
    "price": 525000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.2,
    "reviewCount": 138,
    "description": "A smartphone photographed with a distinctive teal finish.",
    "image": "assets/images/smartphones/smartphone-09.jpeg",
    "specs": [
      "Touchscreen smartphone",
      "Teal colour finish",
      "Slim profile",
      "Portable design"
    ]
  },
  {
    "id": 25,
    "name": "Smartphone Charging Kit",
    "category": "Phones",
    "price": 575000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.9,
    "reviewCount": 151,
    "description": "A smartphone shown alongside charging accessories.",
    "image": "assets/images/smartphones/smartphone-10.jpeg",
    "specs": [
      "Smartphone and accessory bundle",
      "Charging accessories pictured",
      "Portable device format",
      "Bundle image listing"
    ]
  },
  {
    "id": 26,
    "name": "Everyday Desk Laptop",
    "category": "Computers",
    "price": 525000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.8,
    "reviewCount": 164,
    "description": "A laptop presented in a calm home-office setting for everyday computing.",
    "image": "assets/images/laptops/laptop-product-01.jpeg",
    "specs": [
      "Laptop computer",
      "Built-in display and keyboard",
      "Desk-friendly design",
      "Everyday computing category"
    ]
  },
  {
    "id": 27,
    "name": "Creator Colour Laptop",
    "category": "Computers",
    "price": 625000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.7,
    "reviewCount": 177,
    "description": "A laptop with a vivid, colourful display and a modern slim profile.",
    "image": "assets/images/laptops/laptop-product-02.jpeg",
    "specs": [
      "Laptop computer",
      "Colourful display presentation",
      "Built-in keyboard",
      "Creator-style visual design"
    ]
  },
  {
    "id": 28,
    "name": "RGB Performance Laptop",
    "category": "Computers",
    "price": 725000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.6,
    "reviewCount": 190,
    "description": "A performance-style laptop shown with colourful lighting and a vivid screen.",
    "image": "assets/images/laptops/laptop-product-03.jpeg",
    "specs": [
      "Laptop computer",
      "RGB-style lighting",
      "Built-in keyboard",
      "Performance-focused design"
    ]
  },
  {
    "id": 29,
    "name": "Wood Desk Laptop",
    "category": "Computers",
    "price": 825000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.5,
    "reviewCount": 17,
    "description": "A laptop displayed on a wooden desk in a simple workspace.",
    "image": "assets/images/laptops/laptop-product-04.jpeg",
    "specs": [
      "Laptop computer",
      "Built-in display and keyboard",
      "Desk-friendly design",
      "Everyday computing category"
    ]
  },
  {
    "id": 30,
    "name": "Silver Everyday Laptop",
    "category": "Computers",
    "price": 925000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.4,
    "reviewCount": 30,
    "description": "A silver laptop with a clean, understated exterior.",
    "image": "assets/images/laptops/laptop-product-05.jpeg",
    "specs": [
      "Laptop computer",
      "Silver finish",
      "Built-in keyboard",
      "Slim notebook form"
    ]
  },
  {
    "id": 31,
    "name": "Professional Work Laptop",
    "category": "Computers",
    "price": 1050000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.3,
    "reviewCount": 43,
    "description": "A laptop displaying visual content in a professional workspace.",
    "image": "assets/images/laptops/laptop-product-06.jpeg",
    "specs": [
      "Laptop computer",
      "Built-in display and keyboard",
      "Workstation-style use",
      "Portable notebook form"
    ]
  },
  {
    "id": 32,
    "name": "RGB Keyboard Laptop",
    "category": "Computers",
    "price": 1150000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.2,
    "reviewCount": 56,
    "description": "A laptop featuring a colourful illuminated keyboard.",
    "image": "assets/images/laptops/laptop-product-07.jpeg",
    "specs": [
      "Laptop computer",
      "RGB-style keyboard lighting",
      "Built-in display",
      "Performance-style design"
    ]
  },
  {
    "id": 33,
    "name": "Premium Silver Laptop",
    "category": "Computers",
    "price": 1325000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.9,
    "reviewCount": 69,
    "description": "A slim silver laptop photographed from an angled view.",
    "image": "assets/images/laptops/laptop-product-08.jpeg",
    "specs": [
      "Laptop computer",
      "Silver finish",
      "Slim notebook form",
      "Built-in keyboard"
    ]
  },
  {
    "id": 34,
    "name": "Gaming Laptop Setup",
    "category": "Computers",
    "price": 1450000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.8,
    "reviewCount": 82,
    "description": "A laptop shown in a gaming setup with external gaming accessories.",
    "image": "assets/images/laptops/laptop-product-09.jpeg",
    "specs": [
      "Laptop computer",
      "Gaming setup presentation",
      "Built-in display and keyboard",
      "Performance-style category"
    ]
  },
  {
    "id": 35,
    "name": "Active Lifestyle Smartwatch",
    "category": "Wearables",
    "price": 65000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.7,
    "reviewCount": 95,
    "description": "A smartwatch worn on the wrist in an everyday outdoor setting.",
    "image": "assets/images/smartwatches/smartwatch-01.jpeg",
    "specs": [
      "Wrist-worn smartwatch",
      "Digital watch display",
      "Adjustable wrist strap",
      "Wearable design"
    ]
  },
  {
    "id": 36,
    "name": "Black Edition Smartwatch",
    "category": "Wearables",
    "price": 79000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.6,
    "reviewCount": 108,
    "description": "A black wrist-worn smartwatch with a clean digital display.",
    "image": "assets/images/smartwatches/smartwatch-02.jpeg",
    "specs": [
      "Wrist-worn smartwatch",
      "Black finish",
      "Digital watch display",
      "Adjustable strap"
    ]
  },
  {
    "id": 37,
    "name": "White Strap Smartwatch",
    "category": "Wearables",
    "price": 95000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.5,
    "reviewCount": 121,
    "description": "A smartwatch with a white strap and a minimal presentation.",
    "image": "assets/images/smartwatches/smartwatch-03.jpeg",
    "specs": [
      "Wrist-worn smartwatch",
      "White strap",
      "Digital watch display",
      "Adjustable strap"
    ]
  },
  {
    "id": 38,
    "name": "Classic Square Smartwatch",
    "category": "Wearables",
    "price": 115000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.4,
    "reviewCount": 134,
    "description": "A black square-faced smartwatch with a simple screen design.",
    "image": "assets/images/smartwatches/smartwatch-04.jpeg",
    "specs": [
      "Square watch face",
      "Black finish",
      "Digital display",
      "Wrist-worn design"
    ]
  },
  {
    "id": 39,
    "name": "Slim Fitness Tracker",
    "category": "Wearables",
    "price": 135000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.3,
    "reviewCount": 147,
    "description": "A slim black fitness band with a narrow digital display.",
    "image": "assets/images/smartwatches/smartwatch-05.jpeg",
    "specs": [
      "Fitness band design",
      "Slim wrist strap",
      "Digital display",
      "Lightweight wearable format"
    ]
  },
  {
    "id": 40,
    "name": "Active Fitness Band",
    "category": "Wearables",
    "price": 155000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.2,
    "reviewCount": 160,
    "description": "A black fitness tracker shown worn on the wrist.",
    "image": "assets/images/smartwatches/smartwatch-06.jpeg",
    "specs": [
      "Fitness tracker design",
      "Wrist-worn format",
      "Digital display",
      "Adjustable strap"
    ]
  },
  {
    "id": 41,
    "name": "Touchscreen Smartwatch",
    "category": "Wearables",
    "price": 175000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.9,
    "reviewCount": 173,
    "description": "A smartwatch displaying colourful app icons on its screen.",
    "image": "assets/images/smartwatches/smartwatch-07.jpeg",
    "specs": [
      "Touchscreen watch display",
      "App-style interface",
      "Wrist-worn design",
      "Adjustable strap"
    ]
  },
  {
    "id": 42,
    "name": "Classic Black Smartwatch",
    "category": "Wearables",
    "price": 195000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.8,
    "reviewCount": 186,
    "description": "A black smartwatch presented with its product box.",
    "image": "assets/images/smartwatches/smartwatch-08.jpeg",
    "specs": [
      "Black finish",
      "Digital watch display",
      "Wrist-worn design",
      "Retail presentation"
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
    "id": 46,
    "name": "Gaming and Tech Accessory Set",
    "category": "Accessories",
    "price": 85000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.4,
    "reviewCount": 52,
    "description": "A collection image featuring several small personal-tech accessories.",
    "image": "assets/images/accessories/accessory-04.jpeg",
    "specs": [
      "Accessory collection image",
      "Multiple device types pictured",
      "Desktop and personal-tech category",
      "Bundle-style presentation"
    ]
  },
  {
    "id": 47,
    "name": "Handheld Gaming Console",
    "category": "Gaming",
    "price": 125000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.3,
    "reviewCount": 65,
    "description": "A colourful handheld gaming device with detachable-style side controls.",
    "image": "assets/images/gaming/gaming-product-01.jpeg",
    "specs": [
      "Handheld gaming format",
      "Built-in display",
      "Side control pads",
      "Portable gaming design"
    ]
  },
  {
    "id": 48,
    "name": "Home Console Gaming Setup",
    "category": "Gaming",
    "price": 165000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.2,
    "reviewCount": 78,
    "description": "A living-room gaming setup with a large display and console.",
    "image": "assets/images/gaming/gaming-product-02.jpeg",
    "specs": [
      "Home gaming setup",
      "Large-screen play",
      "Console gaming category",
      "Entertainment setup"
    ]
  },
  {
    "id": 49,
    "name": "RGB Gaming Desktop",
    "category": "Gaming",
    "price": 215000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.9,
    "reviewCount": 91,
    "description": "A desktop gaming PC with visible RGB lighting inside the case.",
    "image": "assets/images/gaming/gaming-product-03.jpeg",
    "specs": [
      "Desktop gaming PC",
      "RGB-lit components",
      "Transparent-style case",
      "Gaming setup category"
    ]
  },
  {
    "id": 50,
    "name": "Wireless Game Controller",
    "category": "Gaming",
    "price": 265000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.8,
    "reviewCount": 104,
    "description": "A modern wireless-style game controller shown on a light background.",
    "image": "assets/images/gaming/gaming-product-04.jpeg",
    "specs": [
      "Game controller",
      "Dual-stick layout",
      "Handheld control design",
      "Gaming accessory"
    ]
  },
  {
    "id": 51,
    "name": "White Gaming Console",
    "category": "Gaming",
    "price": 315000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.7,
    "reviewCount": 117,
    "description": "A white vertical gaming console photographed from the side.",
    "image": "assets/images/gaming/gaming-product-05.jpeg",
    "specs": [
      "Home gaming console",
      "White exterior",
      "Vertical console design",
      "Console gaming category"
    ]
  },
  {
    "id": 52,
    "name": "Black Gaming Console",
    "category": "Gaming",
    "price": 385000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.6,
    "reviewCount": 130,
    "description": "A black console shown with its controller on a green background.",
    "image": "assets/images/gaming/gaming-product-06.jpeg",
    "specs": [
      "Home gaming console",
      "Black exterior",
      "Controller pictured",
      "Console gaming category"
    ]
  },
  {
    "id": 53,
    "name": "Virtual Reality Headset",
    "category": "Gaming",
    "price": 455000,
    "oldPrice": 0,
    "tag": "NEW IN",
    "rating": 4.5,
    "reviewCount": 143,
    "description": "A pastel-coloured virtual reality headset with a padded head strap.",
    "image": "assets/images/gaming/gaming-product-07.jpeg",
    "specs": [
      "VR headset design",
      "Head-mounted display format",
      "Padded head strap",
      "Immersive gaming category"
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
  },
  {
    id: 58,
    name: "Premium Sneaker Detail Edition",
    category: "Fashion",
    price: 82500,
    oldPrice: 0,
    tag: "FEATURED",
    rating: 4.7,
    reviewCount: 27,
    description: "A closer look at sneaker detailing, texture and finish.",
    image: "assets/images/fashion/sneaker-detail.jpg",
    specs: ["Detailed upper finish", "Casual sneaker profile", "Everyday styling", "Comfort-focused design"]
  },
  {
    id: 59,
    name: "Minimal Frame Sunglasses",
    category: "Fashion",
    price: 35000,
    oldPrice: 42000,
    tag: "LIMITED OFFER",
    rating: 4.5,
    reviewCount: 24,
    description: "A clean, easy-to-style pair of sunglasses for bright days.",
    image: "assets/images/fashion/sunglasses.jpg",
    specs: ["Minimal frame styling", "Lightweight look", "Everyday accessory", "Unisex-inspired design"]
  },
  {
    id: 60,
    name: "Classic Everyday Wallet",
    category: "Fashion",
    price: 28000,
    oldPrice: 0,
    tag: "NEW ARRIVAL",
    rating: 4.6,
    reviewCount: 19,
    description: "A compact wallet with a timeless look for daily essentials.",
    image: "assets/images/fashion/wallet.jpg",
    specs: ["Compact everyday carry", "Classic wallet design", "Organised essentials", "Easy to carry"]
  },
  {
    id: 61,
    name: "Modern Everyday Watch",
    category: "Fashion",
    price: 59000,
    oldPrice: 69000,
    tag: "FEATURED",
    rating: 4.7,
    reviewCount: 33,
    description: "A versatile wristwatch that completes both casual and smart-casual looks.",
    image: "assets/images/fashion/watch.jpg",
    specs: ["Classic wristwatch design", "Everyday styling", "Adjustable strap", "Versatile finish"]
  }
];

function findProduct(productId) {
  const productNumber = Number(productId);

  return products.find(function (product) {
    return product.id === productNumber;
  });
}
