// --- 1. DATA (Simulates products.js) ---
export const initialProducts = [
  // Realistic Image URLs for Phone (Dark)
  {
    id: 101,
    name: "MackBook Air - M4 Black",
    price: 119990,
    image: "https://m.media-amazon.com/images/I/71CjP9jmqZL._SL1500_.jpg",
    description:
      "The ultimate smartphone experience with a 108MP camera and all-day battery life.",
    category: "Laptop",
  },
  // Realistic Image URLs for Laptop (Silver)
  {
    id: 102,
    name: "MackBook Air - M4 Golden",
    price: 119990,
    image: "https://m.media-amazon.com/images/I/71XIkqkx+KL._SL1500_.jpg",
    description:
      "Powerful and portable, featuring a 14-inch edge-to-edge display and latest CPU.",
    category: "Laptop",
  },
  // Realistic Image URLs for Tablet (with stylus)
  {
    id: 103,
    name: "iphone 17 pro max",
    price: 79990,
    image: "https://m.media-amazon.com/images/I/618vU2qKXQL._SL1500_.jpg",
    description:
      "Vibrant 10-inch display for media consumption and light productivity tasks.",
    category: "Phone",
  },
  // Realistic Image URLs for Camera (Mirrorless)
  {
    id: 401,
    name: "iphone 17 air Silver",
    price: 95490,
    image: "https://m.media-amazon.com/images/I/61SKi94cImL._SL1500_.jpg",
    description:
      "Capture stunning photos and 4K videos with professional-grade performance.",
    category: "Phone",
  },
  {
    "id": 18,
    "name": "MacBook Pro 2024",
    "price": 279990,
    "image": "https://m.media-amazon.com/images/I/613+7m34z2L._AC_UY218_.jpg",
    "description": "MacBook Pro 2024, ultimate performance for professionals",
    "category": "Laptop"
  },
  // Realistic Image URLs for Phone (Light/Older Model)
  {
    id: 501,
    name: "iphone 17 pro max Gold",
    price: 79990,
    image: "https://m.media-amazon.com/images/I/71JGCn1z1TL._SL1500_.jpg",
    description:
      "An affordable, feature-packed phone with a secure biometric sensor.",
    category: "Phone",
  },
  // Realistic Image URLs for Laptop (Chromebook)
  {
    id: 609,
    name: "HP Pavilion Plus, Intel Core i5-1335U-13th Gen Laptop, (16GB LPDDR5x,512GB SSD),IPS",
    price: 69990,
    image: "https://m.media-amazon.com/images/I/61s8J1vGi0L._SL1500_.jpg",
    description:
      "The ultimate smartphone experience with a 108MP camera and all-day battery life.",
    category: "Laptop",
  },
  {
    id: 601,
    name: "iphone 17 air White",
    price: 95490,
    image: "https://m.media-amazon.com/images/I/61Ce-6B6x+L._SL1500_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Phone",
  },
  {
    id: 609,
    name: "Sony Alpha ILCE-7RM3A Full-Frame 42.4MP Mirrorless",
    price: 120990,
    image: "https://m.media-amazon.com/images/I/71VnF6UiESL._SL1500_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Camera",
  },
  {
    id: 602,
    name: "ipad M4 white",
    price: 54990,
    image: "https://m.media-amazon.com/images/I/719uQ7BLfrL._SX679_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Tablet",
  },
  {
    id: 603,
    name: "ipad M4 gold",
    price: 54990,
    image: "https://m.media-amazon.com/images/I/719oEHipgqL._SL1500_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Tablet",
  },
  {
    "id": 9,
    "name": "Samsung Galaxy Tab A8",
    "price": 49999,
    "image": "https://m.media-amazon.com/images/I/51b9LjzmPCL._SL1080_.jpg",
    "description": "Samsung Galaxy Tab A8 26.69cm (10.5 inch) Display, RAM 4 GB, ROM 64 GB Expandable, Wi-Fi Tablet, Gray, (SM-X200NZAEINU)",
    "category": "Tablet"
  },
  {
    id: 604,
    name: "Lenovo Tab 9",
    price: 35990,
    image: "https://m.media-amazon.com/images/I/71PwporL-mL._SL1500_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Tablet",
  },
  {
    id: 610,
    name: "Sony Alpha ILCE-7M3K Full-Frame 24.2MP Mirrorless Digital SLR Camera",
    price: 120990,
    image: "https://m.media-amazon.com/images/I/71j3bPnm+UL._SL1500_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Camera",
  },
  {
    id: 605,
    name: "Apple ipad Go Lite",
    price: 35990,
    image:
      "https://m.media-amazon.com/images/I/61kV643xjIL._SL1500_.jpghttps://m.media-amazon.com/images/I/81LskAU5h1L._SX679_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Tablet",
  },
  {
    "id": 13,
    "name": "Samsung Galaxy S25 Ultra",
    "price": 129999,
    "image": "https://m.media-amazon.com/images/I/71uqj6BKnRL._AC_UY218_.jpg",
    "description": "Samsung Galaxy S25 Ultra 5G AI Smartphone (Titanium Black, 12GB RAM, 256GB Storage), 200MP Camera, S Pen Included, Long Battery Life",
    "category": "Phone"
  },
  {
    id: 606,
    name: "Canon E0S - 200",
    price: 60990,
    image: "https://m.media-amazon.com/images/I/81LskAU5h1L._SX679_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Camera",
  },
  {
    id: 607,
    name: "Nikon Mirroless",
    price: 90990,
    image: "https://m.media-amazon.com/images/I/51AbWisvJfL._SX679_.jpg",
    description:
      "Lightweight and fast, perfect for students and cloud-based work.",
    category: "Camera",
  },
  {
    id: 608,
    name: "HP Pavilion x360, 13th Gen Intel Core i5-1335U (16GB DDR4, 512GB SSD) Black",
    price: 69990,
    image: "https://m.media-amazon.com/images/I/618zAXbM4uL._SL1500_.jpg",
    description:
      "The ultimate smartphone experience with a 108MP camera and all-day battery life.",
    category: "Laptop",
  },
  {
    "id": 5,
    "name": "Xiaomi Notebookpro",
    "price": 49999,
    "image": "https://m.media-amazon.com/images/I/71TPda7cwUL._SL1500_.jpg",
    "description": "Xiaomi [Smartchoice] Notebookpro",
    "category": "Laptop"
  },


  {
    "id": 16,
    "name": "MacBook Air 15",
    "price": 167990,
    "image": "https://m.media-amazon.com/images/I/71duqJdFGOL._AC_UY218_.jpg",
    "description": "MacBook Air 15-inch, powerful and lightweight",
    "category": "Laptop"
  },
  {
    "id": 6,
    "name": "Lenovo Tab P12 Pro AMOLED",
    "price": 19999,
    "image": "https://m.media-amazon.com/images/I/51b9LjzmPCL._SL1080_.jpg",
    "description": "Lenovo Tab P12 Pro AMOLED (12.6 inch (32 cm), 8 GB, 256 GB, Wi-fi Only), Storm Grey with Precision Pen 3",
    "category": "Tablet"
  },

  {
    "id": 17,
    "name": "MacBook Air 2022",
    "price": 89990,
    "image": "https://m.media-amazon.com/images/I/71duqJdFGOL._AC_UY218_.jpg",
    "description": "MacBook Air 2022 edition, sleek and efficient",
    "category": "Laptop"
  },

  {
    "id": 2,
    "name": "Apple iPhone 11",
    "price": 79999,
    "image": "https://m.media-amazon.com/images/I/71xb2xkN5qL._SL1500_.jpg",
    "description": "Apple iPhone 11 (64GB) - White",
    "category": "Phone"
  },
  {
    "id": 3,
    "name": "Apple iPhone 13",
    "price": 69999,
    "image": "https://m.media-amazon.com/images/I/71xb2xkN5qL._SL1500_.jpg",
    "description": "Apple iPhone 13 (128GB) - Blue",
    "category": "Phone"
  },
  {
    "id": 10,
    "name": "iPhone 16",
    "price": 72900,
    "image": "https://m.media-amazon.com/images/I/713SsA7gftL._AC_UY218_.jpg",
    "description": "iPhone 16 128 GB: 5G Mobile Phone with Camera Control, A18 Chip and a Big Boost in Battery Life. Works with AirPods; Ultramarine",
    "category": "Phone"
  },
  {
    "id": 8,
    "name": "Apple MacBook Air Laptop",
    "price": 89999,
    "image": "https://m.media-amazon.com/images/I/71TPda7cwUL._SL1500_.jpg",
    "description": "Apple MacBook Air Laptop M1 chip, 13.3-inch/33.74 cm Retina Display",
    "category": "Laptop"
  },
  {
    "id": 15,
    "name": "MacBook Air M2",
    "price": 76990,
    "image": "https://m.media-amazon.com/images/I/71f5Eu5lJSL._AC_UY218_.jpg",
    "description": "MacBook Air with M2 chip",
    "category": "Laptop"
  },

  {
    "id": 14,
    "name": "Samsung Galaxy S23 Ultra",
    "price": 84000,
    "image": "https://m.media-amazon.com/images/I/71lD7eGdW-L._AC_UY218_.jpg",
    "description": "Samsung Galaxy S23 Ultra 5G AI Smartphone (Green, 12GB, 256GB Storage)",
    "category": "Phone"
  },
  {
    "id": 7,
    "name": "Xiaomi Pad 6",
    "price": 29999,
    "image": "https://m.media-amazon.com/images/I/51b9LjzmPCL._SL1080_.jpg",
    "description": "Xiaomi Pad 6 | Qualcomm Snapdragon 870",
    "category": "Tablet"
  },
  {
    "id": 4,
    "name": "Lenovo IdeaPad Slim 5",
    "price": 29999,
    "image": "https://m.media-amazon.com/images/I/71TPda7cwUL._SL1500_.jpg",
    "description": "Lenovo IdeaPad Slim 5 Intel Core i5 12450H 14\" (35.5cm)",
    "category": "Laptop"
  },







];