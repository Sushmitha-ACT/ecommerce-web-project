const products = {
  "smart-watch": {
    id: "smart-watch",
    name: "Smart Watch",
    price: 299,
    oldPrice: 349,
    rating: 5,
    category: "Electronics",
    brand: "Apple",
    images: ["watch.jpg", "https://m.media-amazon.com/images/I/81MRKfgwP7L._SL1500_.jpg", "https://m.media-amazon.com/images/I/71rGjnLsmJL._SL1500_.jpg", "https://m.media-amazon.com/images/I/71tQWQvRzjL._SL1500_.jpg"],
    description: "Advanced fitness tracking with premium design and long battery life.",
    features: [
      "Advanced fitness tracking with premium design and long battery life.",
      "Apple quality",
      "Electronics essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "wireless-headphones": {
    id: "wireless-headphones",
    name: "Wireless Headphones",
    price: 1200,
    oldPrice: 1500,
    rating: 4,
    category: "Electronics",
    brand: "Sony",
    images: ["https://m.media-amazon.com/images/I/61fLNgXTxVL._SL1500_.jpg","https://m.media-amazon.com/images/I/61vNmDakqVL._SL1500_.jpg","https://m.media-amazon.com/images/I/71qURLuvpPL._SL1500_.jpg","https://m.media-amazon.com/images/I/6106o27h+pL._SL1500_.jpg"],
    description: "Noise cancelling audio with premium comfort and crisp detail.",
    features: [
      "Noise cancelling audio with premium comfort and crisp detail.",
      "Sony quality",
      "Electronics essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "laptop": {
    id: "laptop",
    name: "Laptop",
    price: 20000,
    oldPrice: 35000,
    rating: 4.5,
    category: "Electronics",
    brand: "Dell",
    images: ["https://m.media-amazon.com/images/I/718X9G8SM0L._SL1500_.jpg", "https://m.media-amazon.com/images/I/718X9G8SM0L._SL1500_.jpg", "https://m.media-amazon.com/images/I/612J3M8oHcL._SL1080_.jpg", "https://m.media-amazon.com/images/I/612J3M8oHcL._SL1080_.jpg"],
    description: "Powerful performance and sleek design for work and streaming.",
    features: [
      "Powerful performance and sleek design for work and streaming.",
      "Dell quality",
      "Electronics essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "smartphone": {
    id: "smartphone",
    name: "Smartphone",
    price: 15000,
    oldPrice: 20000,
    rating: 4,
    category: "Electronics",
    brand: "Samsung",
    images: ["mobile.jpg", "https://m.media-amazon.com/images/I/91SWrX1VreL._SX679_.jpg", "https://m.media-amazon.com/images/I/71buxhRwIcL._SX679_.jpg", "https://m.media-amazon.com/images/I/71f95x33t0L._SX679_.jpg"],
    description: "Modern display and fast camera performance in a lightweight design.",
    features: [
      "Modern display and fast camera performance in a lightweight design.",
      "Samsung quality",
      "Electronics essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "bluetooth-speaker": {
    id: "bluetooth-speaker",
    name: "Bluetooth Speaker",
    price: 799,
    oldPrice: 999,
    rating: 4.5,
    category: "Electronics",
    brand: "JBL",
    images: ["https://m.media-amazon.com/images/I/41akA9Ib0kL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/71RCNyqj+FL._SX522_.jpg", "https://m.media-amazon.com/images/I/611PQHkXLLL._SX522_.jpg", "https://m.media-amazon.com/images/I/71YXNMdJDxL._SX522_.jpg"],
    description: "Portable sound with rich bass and smart connectivity for any room.",
    features: [
      "Portable sound with rich bass and smart connectivity for any room.",
      "JBL quality",
      "Electronics essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "gaming-mouse": {
    id: "gaming-mouse",
    name: "Gaming Mouse",
    price: 499,
    oldPrice: 699,
    rating: 4,
    category: "Electronics",
    brand: "Logitech",
    images: ["https://m.media-amazon.com/images/I/510AcJjMcwL._SX679_.jpg", "https://m.media-amazon.com/images/I/61Layt7BV+L._SX679_.jpg", "https://m.media-amazon.com/images/I/517V+4e8h0L._SX679_.jpg", "https://m.media-amazon.com/images/I/517V+4e8h0L._SX679_.jpg"],
    description: "High precision tracking with ergonomic grip for intense play.",
    features: [
      "High precision tracking with ergonomic grip for intense play.",
      "Logitech quality",
      "Electronics essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "kurta-set": {
    id: "kurta-set",
    name: "Kurta Set",
    price: 1500,
    oldPrice: 2000,
    rating: 5,
    category: "Fashion",
    brand: "Zara",
    images: ["https://m.media-amazon.com/images/I/71I53evweVL._SY879_.jpg", "https://m.media-amazon.com/images/I/81EJskJGWzL._SX569_.jpg", "https://m.media-amazon.com/images/I/81x5GWuZdtL._SX569_.jpg", "https://m.media-amazon.com/images/I/81n7c9gvSNL._SX569_.jpg"],
    description: "Elegant kurta set with embroidery, crafted for festive style.",
    features: [
      "Elegant kurta set with embroidery, crafted for festive style.",
      "Zara quality",
      "Fashion essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "t-shirt": {
    id: "t-shirt",
    name: "T-Shirt",
    price: 299,
    oldPrice: 399,
    rating: 4,
    category: "Fashion",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/61kYmRqjzaL._SY879_.jpg", "https://m.media-amazon.com/images/I/619BFxCXW7L._SY741_.jpg", "https://m.media-amazon.com/images/I/610Wfi9oWmL._SY741_.jpg", "https://m.media-amazon.com/images/I/61MKm7WrXPL._SY741_.jpg"],
    description: "Soft cotton tee in a modern fit for everyday comfort.",
    features: [
      "Soft cotton tee in a modern fit for everyday comfort.",
      "H&M quality",
      "Fashion essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "jeans": {
    id: "jeans",
    name: "Jeans",
    price: 499,
    oldPrice: 799,
    rating: 4.5,
    category: "Fashion",
    brand: "Nike",
    images: ["https://m.media-amazon.com/images/I/81BHS0c83XL._SY879_.jpg", "https://m.media-amazon.com/images/I/81uldxyN1kL._SX569_.jpg", "https://m.media-amazon.com/images/I/81bzH9Gm2hL._SX569_.jpg", "https://m.media-amazon.com/images/I/91AckzdbdzL._SX569_.jpg"],
    description: "Regular fit jeans with durable stretch for everyday movement.",
    features: [
      "Regular fit jeans with durable stretch for everyday movement.",
      "Nike quality",
      "Fashion essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "hoodie": {
    id: "hoodie",
    name: "Hoodie",
    price: 599,
    oldPrice: 899,
    rating: 4,
    category: "Fashion",
    brand: "Adidas",
    images: ["https://m.media-amazon.com/images/I/41XXiwXboSL._SY741_.jpg", "https://m.media-amazon.com/images/I/51+m4+XvULL._SY741_.jpg", "https://m.media-amazon.com/images/I/51DApUwFp8L._SY741_.jpg", "https://m.media-amazon.com/images/I/51NUPvi9JfL._SY741_.jpg"],
    description: "Cozy hoodie with soft inner fleece and modern silhouette.",
    features: [
      "Cozy hoodie with soft inner fleece and modern silhouette.",
      "Adidas quality",
      "Fashion essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "jacket": {
    id: "jacket",
    name: "Jacket",
    price: 400,
    oldPrice: 550,
    rating: 4,
    category: "Fashion",
    brand: "Puma",
    images: ["https://m.media-amazon.com/images/I/61N03oj9kyL._SY741_.jpg", "https://m.media-amazon.com/images/I/71KGxvT0NEL._SY741_.jpg", "https://m.media-amazon.com/images/I/61m+6OBA4LL._SY741_.jpg", "https://m.media-amazon.com/images/I/51ohPziTynL._SY741_.jpg"],
    description: "Lightweight jacket with sporty details and weather-ready style.",
    features: [
      "Lightweight jacket with sporty details and weather-ready style.",
      "Puma quality",
      "Fashion essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "sunglasses": {
    id: "sunglasses",
    name: "Sunglasses",
    price: 250,
    oldPrice: 500,
    rating: 3.5,
    category: "Fashion",
    brand: "Puma",
    images: ["https://m.media-amazon.com/images/I/51c-Kl0FsAL._SX679_.jpg", "https://m.media-amazon.com/images/I/51kU+i2b5-L._SX679_.jpg", "https://m.media-amazon.com/images/I/61wmHAykC3L._SX679_.jpg", "https://m.media-amazon.com/images/I/61Pi0d6XYNL._SX569_.jpg"],
    description: "Polarized lenses and modern frames for sunny days.",
    features: [
      "Polarized lenses and modern frames for sunny days.",
      "Puma quality",
      "Fashion essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "wall-clock": {
    id: "wall-clock",
    name: "Wall Clock",
    price: 599,
    oldPrice: 1100,
    rating: 4.5,
    category: "Home & Living",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/71lr5oHPIoL._SL1500_.jpg", "https://m.media-amazon.com/images/I/719TCFiKy3L._SX679_.jpg", "https://m.media-amazon.com/images/I/71oAd4Z69BL._SL1500_.jpg", "https://m.media-amazon.com/images/I/51eFI68PWXL._SL1500_.jpg"],
    description: "Minimal wall clock with soft tones and modern styling.",
    features: [
      "Minimal wall clock with soft tones and modern styling.",
      "H&M quality",
      "Home & Living essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "sofa-cushion": {
    id: "sofa-cushion",
    name: "Sofa Cushion",
    price: 299,
    oldPrice: 499,
    rating: 4,
    category: "Home & Living",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/51mBwBQS-WL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/51mBwBQS-WL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/51mBwBQS-WL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/51mBwBQS-WL._SY300_SX300_QL70_FMwebp_.jpg"],
    description: "Soft cushion with a premium fabric finish for comfortable living rooms.",
    features: [
      "Soft cushion with a premium fabric finish for comfortable living rooms.",
      "H&M quality",
      "Home & Living essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "table-lamp": {
    id: "table-lamp",
    name: "Table Lamp",
    price: 1000,
    oldPrice: 1500,
    rating: 4,
    category: "Home & Living",
    brand: "Zara",
    images: ["https://m.media-amazon.com/images/I/41RYx3nU7+L._SX342_SY445_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/615bZfFgsLL._SX522_.jpg", "https://m.media-amazon.com/images/I/61p3oBMTtdL._SX522_.jpg", "https://m.media-amazon.com/images/I/718EzHTawgL._SX522_.jpg"],
    description: "Ambient tabletop lamp with warm glow for cozy corners.",
    features: [
      "Ambient tabletop lamp with warm glow for cozy corners.",
      "Zara quality",
      "Home & Living essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "plant-pot": {
    id: "plant-pot",
    name: "Plant Pot",
    price: 300,
    oldPrice: 500,
    rating: 4,
    category: "Home & Living",
    brand: "Zara",
    images: ["https://m.media-amazon.com/images/I/41nV+aan25L._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/812S0wqOqcL._SX679_.jpg", "https://m.media-amazon.com/images/I/711lkK8buML._SX679_.jpg", "https://m.media-amazon.com/images/I/61nGNH1bSvL._SX679_.jpg"],
    description: "Textured plant pot designed for green spaces and desktop decor.",
    features: [
      "Textured plant pot designed for green spaces and desktop decor.",
      "Zara quality",
      "Home & Living essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "bed-sheet": {
    id: "bed-sheet",
    name: "Bed Sheet",
    price: 200,
    oldPrice: 400,
    rating: 4,
    category: "Home & Living",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/51y0xHiBPeL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/81EP3ciUOOL._SY879_.jpg", "https://m.media-amazon.com/images/I/71RuCc8epYL._SL1024_.jpg", "https://m.media-amazon.com/images/I/815AX+shrPL._SL1500_.jpg"],
    description: "Soft bed sheet set with a calming print for restful sleep.",
    features: [
      "Soft bed sheet set with a calming print for restful sleep.",
      "H&M quality",
      "Home & Living essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "storage-basket": {
    id: "storage-basket",
    name: "Storage Basket",
    price: 699,
    oldPrice: 1000,
    rating: 3.5,
    category: "Home & Living",
    brand: "Zara",
    images: ["https://m.media-amazon.com/images/I/41IFBj0alBL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41IFBj0alBL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/81MvRvOqUzL._SX679_.jpg", "https://m.media-amazon.com/images/I/81MDmdjYvfL._SX679_.jpg"],
    description: "Stylish woven storage basket to keep living spaces neat and tidy.",
    features: [
      "Stylish woven storage basket to keep living spaces neat and tidy.",
      "Zara quality",
      "Home & Living essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "lipstick": {
    id: "lipstick",
    name: "Lipstick",
    price: 479,
    oldPrice: 500,
    rating: 4,
    category: "Beauty",
    brand: "Zara",
    images: ["https://m.media-amazon.com/images/I/415K-H0Xj9L._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/71A7sn5w8xL._SX522_.jpg", "https://m.media-amazon.com/images/I/71yhO3ditwL._SX522_.jpg", "https://m.media-amazon.com/images/I/81FaAlSO3+L._SX522_.jpg"],
    description: "Rich pigment lipstick for bold color and smooth application.",
    features: [
      "Rich pigment lipstick for bold color and smooth application.",
      "Zara quality",
      "Beauty essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "face-serum": {
    id: "face-serum",
    name: "Face Serum",
    price: 250,
    oldPrice: 397,
    rating: 4.5,
    category: "Beauty",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/41KVFaMF0PL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/61Ja26VaQ6L._SX522_.jpg", "https://m.media-amazon.com/images/I/61l4npk8+hL._SX522_.jpg", "https://m.media-amazon.com/images/I/61F6kgBUSLL._SX522_.jpg"],
    description: "Hydrating serum designed to brighten skin and reduce fine lines.",
    features: [
      "Hydrating serum designed to brighten skin and reduce fine lines.",
      "H&M quality",
      "Beauty essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "moisturizer": {
    id: "moisturizer",
    name: "Moisturizer",
    price: 400,
    oldPrice: 500,
    rating: 4,
    category: "Beauty",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/41pzy3oF-vL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41pzy3oF-vL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/71t81tLtG-L._SX522_.jpg", "https://m.media-amazon.com/images/I/61VSk9X34+L._SX522_.jpg"],
    description: "Light moisturizer for daily hydration and smooth skin texture.",
    features: [
      "Light moisturizer for daily hydration and smooth skin texture.",
      "H&M quality",
      "Beauty essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "perfume": {
    id: "perfume",
    name: "Perfume",
    price: 699,
    oldPrice: 799,
    rating: 4.5,
    category: "Beauty",
    brand: "Zara",
    images: ["https://m.media-amazon.com/images/I/41vKy+wRLLL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/71uBT8Xxn3L._SL1500_.jpg", "https://m.media-amazon.com/images/I/71N3JYvrf7L._SL1500_.jpg", "https://m.media-amazon.com/images/I/61V-yWlqJXL._SL1500_.jpg"],
    description: "Signature fragrance with floral and woody notes for every occasion.",
    features: [
      "Signature fragrance with floral and woody notes for every occasion.",
      "Zara quality",
      "Beauty essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "makeup-kit": {
    id: "makeup-kit",
    name: "Makeup Kit",
    price: 287,
    oldPrice: 450,
    rating: 4,
    category: "Beauty",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/51cm2AFArjL.jpg","https://m.media-amazon.com/images/I/41SVVlGPcKL.jpg","https://m.media-amazon.com/images/I/61zXH320WcL._SX522_.jpg","https://m.media-amazon.com/images/I/41QRFNyqO8L.jpg"],
    description: "Complete set for eyes, lips and complexion in one elegant box.",
    features: [
      "Complete set for eyes, lips and complexion in one elegant box.",
      "H&M quality",
      "Beauty essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "face-wash": {
    id: "face-wash",
    name: "Face Wash",
    price: 150,
    oldPrice: 245,
    rating: 3.5,
    category: "Beauty",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/619MxRl7SBL._SL1500_.jpg", "https://m.media-amazon.com/images/I/71+QHbvzHDL._SL1500_.jpg", "https://m.media-amazon.com/images/I/81jHe18WqwL._SL1500_.jpg", "https://m.media-amazon.com/images/I/71IMNVZSUpL._SL1500_.jpg"],
    description: "Refreshing cleanse with gentle foam for daily skincare.",
    features: [
      "Refreshing cleanse with gentle foam for daily skincare.",
      "H&M quality",
      "Beauty essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "running-shoes": {
    id: "running-shoes",
    name: "Running Shoes",
    price: 999,
    oldPrice: 1299,
    rating: 4.5,
    category: "Sports",
    brand: "Nike",
    images: ["https://m.media-amazon.com/images/I/61yZMzWP3AL._SY695_.jpg", "https://m.media-amazon.com/images/I/71A3nHJ6XpL._SY625_.jpg", "https://m.media-amazon.com/images/I/71oEN4vvM1L._SY625_.jpg", "https://m.media-amazon.com/images/I/61v8WJOr2rL._SY625_.jpg"],
    description: "Performance running shoes with cushioning and breathable build.",
    features: [
      "Performance running shoes with cushioning and breathable build.",
      "Nike quality",
      "Sports essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "dumbbells": {
    id: "dumbbells",
    name: "Dumbbells",
    price: 1500,
    oldPrice: 2500,
    rating: 4,
    category: "Sports",
    brand: "Adidas",
    images: ["https://m.media-amazon.com/images/I/31fxA4Y5F9L._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/61PLq8JxBzL._SX679_.jpg", "https://m.media-amazon.com/images/I/71XK9gQGqJL._SX679_.jpg", "https://m.media-amazon.com/images/I/71m9kLw9DcL._SX679_.jpg"],
    description: "Set of durable dumbbells for strength training at home.",
    features: [
      "Set of durable dumbbells for strength training at home.",
      "Adidas quality",
      "Sports essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "yoga-mat": {
    id: "yoga-mat",
    name: "Yoga Mat",
    price: 299,
    oldPrice: 399,
    rating: 4,
    category: "Sports",
    brand: "Puma",
    images: ["https://m.media-amazon.com/images/I/31-qhKTumFL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/71pwgeY1uOL._AC_SX679_.jpg"],
    description: "Slip-resistant yoga mat for precise balance and stretching.",
    features: [
      "Slip-resistant yoga mat for precise balance and stretching.",
      "Puma quality",
      "Sports essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "football": {
    id: "football",
    name: "Football",
    price: 599,
    oldPrice: 900,
    rating: 4,
    category: "Sports",
    brand: "Nike",
    images: ["https://m.media-amazon.com/images/I/81qC0yen5JL._AC_SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/A1hp09gh-0L._AC_SX679_.jpg", "https://m.media-amazon.com/images/I/91y62D+mxlL._AC_SX679_.jpg", "https://m.media-amazon.com/images/I/81qC0yen5JL._AC_SX679_.jpg"],
    description: "Durable outdoors football built for smooth handling and play.",
    features: [
      "Durable outdoors football built for smooth handling and play.",
      "Nike quality",
      "Sports essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "cricket-bat": {
    id: "cricket-bat",
    name: "Cricket Bat",
    price: 450,
    oldPrice: 990,
    rating: 4,
    category: "Sports",
    brand: "Adidas",
    images: ["https://m.media-amazon.com/images/I/418by3P4MyL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/31k+BwEEj+L.jpg", "https://m.media-amazon.com/images/I/21rxJBl-RdL.jpg", "https://m.media-amazon.com/images/I/21Mfyk+iABL.jpg"],
    description: "Lightweight cricket bat with excellent balance and power.",
    features: [
      "Lightweight cricket bat with excellent balance and power.",
      "Adidas quality",
      "Sports essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "water-bottle": {
    id: "water-bottle",
    name: "Water Bottle",
    price: 999,
    oldPrice: 2000,
    rating: 3.5,
    category: "Sports",
    brand: "Nike",
    images: ["https://m.media-amazon.com/images/I/61BCJZdtDnL._SX679_.jpg", "https://m.media-amazon.com/images/I/71UW19bj95L._SX679_.jpg", "https://m.media-amazon.com/images/I/61vJ1ajcMsL._SX679_.jpg", "https://m.media-amazon.com/images/I/71b-EtvURaL._SX679_.jpg"],
    description: "Leakproof water bottle for workouts and everyday hydration.",
    features: [
      "Leakproof water bottle for workouts and everyday hydration.",
      "Nike quality",
      "Sports essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "novel": {
    id: "novel",
    name: "Novel",
    price: 120,
    oldPrice: 180,
    rating: 4.5,
    category: "Books & More",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/41BczLImOAL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/61dM0IFEvYL._SY522_.jpg"],
    description: "Captivating novel with a compelling story and memorable characters.",
    features: [
      "Captivating novel with a compelling story and memorable characters.",
      "H&M quality",
      "Books & More essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "notebook": {
    id: "notebook",
    name: "Notebook",
    price: 576,
    oldPrice: 999,
    rating: 4,
    category: "Books & More",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/71jK7zcYXcL._SX522_.jpg", "https://m.media-amazon.com/images/I/71jK7zcYXcL._SX522_.jpg"],
    description: "Premium ruled notebook for notes, journals and daily planning.",
    features: [
      "Premium ruled notebook for notes, journals and daily planning.",
      "H&M quality",
      "Books & More essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "diary": {
    id: "diary",
    name: "Diary",
    price: 472,
    oldPrice: 600,
    rating: 4,
    category: "Books & More",
    brand: "Zara",
    images: ["https://m.media-amazon.com/images/I/41jDmPhV-9L._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/51oc3bU9YUS._SX522_.jpg", "https://m.media-amazon.com/images/I/61wLYKetOuL._SX522_.jpg", "https://m.media-amazon.com/images/I/61yOQzM9gJL._SX522_.jpg"],
    description: "Leather-inspired diary with premium pages for daily journaling.",
    features: [
      "Leather-inspired diary with premium pages for daily journaling.",
      "Zara quality",
      "Books & More essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "story-book": {
    id: "story-book",
    name: "Story Book",
    price: 11,
    oldPrice: 17,
    rating: 4,
    category: "Books & More",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/81ExT8sUebL._SY342_.jpg", "https://m.media-amazon.com/images/I/81ExT8sUebL._SY342_.jpg", "https://m.media-amazon.com/images/I/71syZhaw41L._SY342_.jpg", "https://m.media-amazon.com/images/I/81FOD-H44cL._SY342_.jpg"],
    description: "Family-friendly story book with vivid illustrations and easy reading.",
    features: [
      "Family-friendly story book with vivid illustrations and easy reading.",
      "H&M quality",
      "Books & More essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "pen-set": {
    id: "pen-set",
    name: "Pen Set",
    price: 100,
    oldPrice: 120,
    rating: 3.5,
    category: "Books & More",
    brand: "HP",
    images: ["https://m.media-amazon.com/images/I/41xueFOQ47L._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/314Am0KMJ3L._SX522_.jpg", "https://m.media-amazon.com/images/I/51+UTTElNmL._SX522_.jpg", "https://m.media-amazon.com/images/I/41tRuKPSRCL._SX522_.jpg"],
    description: "Smooth writing pen set with elegant finish for every desk.",
    features: [
      "Smooth writing pen set with elegant finish for every desk.",
      "HP quality",
      "Books & More essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "study-planner": {
    id: "study-planner",
    name: "Study Planner",
    price: 250,
    oldPrice: 320,
    rating: 4,
    category: "Books & More",
    brand: "Lenovo",
    images: ["https://m.media-amazon.com/images/I/31YXyJk9h7L._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/61Y4Ah-blcL._SX522_.jpg", "https://m.media-amazon.com/images/I/71FQynRm35L._SY741_.jpg", "https://m.media-amazon.com/images/I/51RvQKoO5qL._SX522_.jpg"],
    description: "Smart planner for tracking goals, assignments and daily schedules.",
    features: [
      "Smart planner for tracking goals, assignments and daily schedules.",
      "Lenovo quality",
      "Books & More essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "leather-belt": {
    id: "leather-belt",
    name: "Leather Belt",
    price: 299,
    oldPrice: 450,
    rating: 4,
    category: "Accessories",
    brand: "Zara",
    images: ["https://m.media-amazon.com/images/I/61aRAdQk9wL._SX679_.jpg", "https://m.media-amazon.com/images/I/61njpUGq61L._SX679_.jpg", "https://m.media-amazon.com/images/I/51ToB+XR8kL._SX679_.jpg", "https://m.media-amazon.com/images/I/61aYnNdfyYL._SX679_.jpg"],
    description: "Classic leather belt with premium buckle design.",
    features: [
      "Classic leather belt with premium buckle design.",
      "Zara quality",
      "Accessories essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "silk-scarf": {
    id: "silk-scarf",
    name: "Silk Scarf",
    price: 19,
    oldPrice: 29,
    rating: 4,
    category: "Accessories",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/81gB9C2pWzL._SY879_.jpg", "https://m.media-amazon.com/images/I/814Hi+LxVqL._SY741_.jpg", "https://m.media-amazon.com/images/I/81usIRNGiJL._SY741_.jpg", "https://m.media-amazon.com/images/I/51A6ecMEQKL._SY741_.jpg"],
    description: "Elegant silk scarf with vibrant patterns.",
    features: [
      "Elegant silk scarf with vibrant patterns.",
      "H&M quality",
      "Accessories essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "winter-hat": {
    id: "winter-hat",
    name: "Winter Hat",
    price: 240,
    oldPrice: 360,
    rating: 4.5,
    category: "Accessories",
    brand: "Zara",
    images: ["https://m.media-amazon.com/images/I/51iGQUagaQL._SX679_.jpg", "https://m.media-amazon.com/images/I/61AHOu+vVkL._SX679_.jpg", "https://m.media-amazon.com/images/I/61CsTbKRbqL._SX679_.jpg", "https://m.media-amazon.com/images/I/71MwM7zzYqL._SX679_.jpg"],
    description: "Cozy wool hat for winter style and warmth.",
    features: [
      "Cozy wool hat for winter style and warmth.",
      "Zara quality",
      "Accessories essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "wool-gloves": {
    id: "wool-gloves",
    name: "Wool Gloves",
    price: 150,
    oldPrice: 249,
    rating: 4,
    category: "Accessories",
    brand: "Puma",
    images: ["https://m.media-amazon.com/images/I/71hnP4MhW0L._SL1500_.jpg", "https://m.media-amazon.com/images/I/71A3nHJ6XpL._SX679_.jpg", "https://m.media-amazon.com/images/I/711ZM2dw0JL._SX679_.jpg", "https://m.media-amazon.com/images/I/71SxQmGIbqL._SX679_.jpg"],
    description: "Thermal wool gloves for extreme cold protection.",
    features: [
      "Thermal wool gloves for extreme cold protection.",
      "Puma quality",
      "Accessories essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "leather-wallet": {
    id: "leather-wallet",
    name: "Leather Wallet",
    price: 340,
    oldPrice: 599,
    rating: 4,
    category: "Accessories",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/71hnP4MhW0L._SL1500_.jpg", "https://m.media-amazon.com/images/I/91uAu1g4xhL._SX679_.jpg", "https://m.media-amazon.com/images/I/91ZfhSN47+L._SX679_.jpg", "https://m.media-amazon.com/images/I/81ncOptsqUL._SX679_.jpg"],
    description: "Genuine leather wallet with RFID protection.",
    features: [
      "Genuine leather wallet with RFID protection.",
      "H&M quality",
      "Accessories essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "casual-sneakers": {
    id: "casual-sneakers",
    name: "Casual Sneakers",
    price: 2000,
    oldPrice: 3500,
    rating: 4.5,
    category: "Footwear",
    brand: "Nike",
    images: ["https://m.media-amazon.com/images/I/71QBnIllQpL._SY625_.jpg", "https://m.media-amazon.com/images/I/71nSxnJHwrL._SX625_.jpg", "https://m.media-amazon.com/images/I/71kSd4wVwSL._SY695_.jpg"],
    description: "Comfortable everyday sneakers with soft cushioning.",
    features: [
      "Comfortable everyday sneakers with soft cushioning.",
      "Nike quality",
      "Footwear essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "beach-sandals": {
    id: "beach-sandals",
    name: "Beach Sandals",
    price: 690,
    oldPrice: 999,
    rating: 4,
    category: "Footwear",
    brand: "Adidas",
    images: ["https://m.media-amazon.com/images/I/51YfRi+DaNL._SY695_.jpg", "https://m.media-amazon.com/images/I/61LhqWUTlcL._SY625_.jpg", "https://m.media-amazon.com/images/I/613ZaDFTdbL._SY625_.jpg", "https://m.media-amazon.com/images/I/613ZaDFTdbL._SY625_.jpg"],
    description: "Lightweight sandals perfect for summer and beach days.",
    features: [
      "Lightweight sandals perfect for summer and beach days.",
      "Adidas quality",
      "Footwear essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "leather-boots": {
    id: "leather-boots",
    name: "Leather Boots",
    price: 2245,
    oldPrice: 3450,
    rating: 4.5,
    category: "Footwear",
    brand: "Puma",
    images: ["https://m.media-amazon.com/images/I/71RtS5KzraL._SY535_.jpg", "https://m.media-amazon.com/images/I/71RtS5KzraL._SY535_.jpg", "https://m.media-amazon.com/images/I/71tq0xKaAgL._SY625_.jpg", "https://m.media-amazon.com/images/I/71RL3SsHUYL._SY625_.jpg"],
    description: "Premium leather boots with ankle support.",
    features: [
      "Premium leather boots with ankle support.",
      "Puma quality",
      "Footwear essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "formal-shoes": {
    id: "formal-shoes",
    name: "Formal Shoes",
    price: 499,
    oldPrice: 1499,
    rating: 4,
    category: "Footwear",
    brand: "Nike",
    images: ["https://m.media-amazon.com/images/I/61w-Q38T2lL._SY695_.jpg", "https://m.media-amazon.com/images/I/81+RcHUG27L._SY625_.jpg", "https://m.media-amazon.com/images/I/61dkzBkT3ZL._SY625_.jpg", "https://m.media-amazon.com/images/I/61KHChA9jHL._SY625_.jpg"],
    description: "Elegant formal shoes suitable for office and events.",
    features: [
      "Elegant formal shoes suitable for office and events.",
      "Nike quality",
      "Footwear essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "flip-flops": {
    id: "flip-flops",
    name: "Flip Flops",
    price: 250,
    oldPrice: 350,
    rating: 4,
    category: "Footwear",
    brand: "Adidas",
    images: ["https://m.media-amazon.com/images/I/61LDnti1d4L._SY695_.jpg", "https://m.media-amazon.com/images/I/71-U7OpaB3L._SY695_.jpg", "https://m.media-amazon.com/images/I/61KIBOtrecL._SY625_.jpg", "https://m.media-amazon.com/images/I/5172D5yIS3L._SY625_.jpg"],
    description: "Comfortable flip flops for casual wear and relaxation.",
    features: [
      "Comfortable flip flops for casual wear and relaxation.",
      "Adidas quality",
      "Footwear essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "iphone-15-pro": {
    id: "iphone-15-pro",
    name: "iPhone 15 Pro",
    price: 64900,
    oldPrice: 65500,
    rating: 5,
    category: "Mobile Phones",
    brand: "Apple",
    images: ["https://m.media-amazon.com/images/I/61zVFiTawKL._SX679_.jpg", "https://m.media-amazon.com/images/I/61wKfWOvEjL._SX679_.jpg", "https://m.media-amazon.com/images/I/71G4xfJu7EL._SX679_.jpg", "https://m.media-amazon.com/images/I/81WsxjPCTzL._SX679_.jpg"],
    description: "Latest Apple flagship with advanced camera and A17 chip.",
    features: [
      "Latest Apple flagship with advanced camera and A17 chip.",
      "Apple quality",
      "Mobile Phones essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "galaxy-s24-ultra": {
    id: "galaxy-s24-ultra",
    name: "Galaxy S24 Ultra",
    price: 130999,
    oldPrice: 169999,
    rating: 4.5,
    category: "Mobile Phones",
    brand: "Samsung",
    images: ["https://m.media-amazon.com/images/I/41bebCedPML._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/51nns2KPkLL._SX679_.jpg", "https://m.media-amazon.com/images/I/510n-weQ3fL._SX679_.jpg", "https://m.media-amazon.com/images/I/513WQO2Rx9L._SX679_.jpg"],
    description: "Powerful Samsung flagship with exceptional display.",
    features: [
      "Powerful Samsung flagship with exceptional display.",
      "Samsung quality",
      "Mobile Phones essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "xperia-1-vi": {
    id: "iQOO Z10R 5G",
    name: "iQOO Z10R 5G",
    price: 24999,
    oldPrice: 34999,
    rating: 4,
    category: "Mobile Phones",
    brand: "Sony",
    images: ["https://m.media-amazon.com/images/I/41+ciN8P4FL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/61dFYG5mnzL._SX569_.jpg", "https://m.media-amazon.com/images/I/61tFbT9jPhL._SX569_.jpg", "https://m.media-amazon.com/images/I/613a47x716L._SX679_.jpg"],
    description: "Premium Sony phone with cinema-grade display.",
    features: [
      "Premium Sony phone with cinema-grade display.",
      "Sony quality",
      "Mobile Phones essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "galaxy-a55": {
    id: "galaxy-M17",
    name: "Galaxy M17",
    price: 14499,
    oldPrice: 54999,
    rating: 4,
    category: "Mobile Phones",
    brand: "Samsung",
    images: ["https://m.media-amazon.com/images/I/714QJQZszoL._AC_UY327_FMwebp_QL65_.jpg", "https://m.media-amazon.com/images/I/71uHWjTMQmL._SX679_.jpg", "https://m.media-amazon.com/images/I/81Ve3nA1CgL._SX679_.jpg", "https://m.media-amazon.com/images/I/81W3c9hjF4L._SX679_.jpg"],
    description: "Affordable Samsung with great performance.",
    features: [
      "Affordable Samsung with great performance.",
      "Samsung quality",
      "Mobile Phones essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "oneplus-12": {
    id: "oneplus-13s",
    name: "OnePlus 13s",
    price: 599,
    oldPrice: 749,
    rating: 4,
    category: "Mobile Phones",
    brand: "Dell",
    images: ["https://m.media-amazon.com/images/I/61S9OTdUFqL._SX679_.jpg", "https://m.media-amazon.com/images/I/516Zgu0A99L._SX679_.jpg"],
    description: "Fast and smooth OnePlus flagship experience.",
    features: [
      "Fast and smooth OnePlus flagship experience.",
      "Dell quality",
      "Mobile Phones essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "macbook-pro-16": {
    id: "macbook-pro-16",
    name: "MacBook Pro 16",
    price: 11299,
    oldPrice: 12599,
    rating: 5,
    category: "Laptops",
    brand: "Apple",
    images: ["https://m.media-amazon.com/images/I/21rNdT+z+iL._SX342_SY445_QL70_FMwebp_.jpg ", "https://m.media-amazon.com/images/I/61p7JDtcNgL._SX679_.jpg", "https://m.media-amazon.com/images/I/61zezDxPzIL._SX679_.jpg", "https://m.media-amazon.com/images/I/81REVAVG6WL._SL1500_.jpg"],
    description: "Powerful MacBook with M3 Pro chip and stunning display.",
    features: [
      "Powerful MacBook with M3 Pro chip and stunning display.",
      "Apple quality",
      "Laptops essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "dell-xps-15": {
    id: "dell-xps-15",
    name: "Dell XPS 15",
    price: 749,
    oldPrice: 949,
    rating: 4,
    category: "Laptops",
    brand: "Dell",
    images: ["https://m.media-amazon.com/images/I/41jR0yD3UpL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/71WFNcW7xPL._SX679_.jpg", "https://m.media-amazon.com/images/I/71JqwynP1HL._SX679_.jpg", "https://m.media-amazon.com/images/I/81yIzqcWrfL._SX679_.jpg"],
    description: "Premium ultrabook with InfinityEdge display.",
    features: [
      "Premium ultrabook with InfinityEdge display.",
      "Dell quality",
      "Laptops essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "thinkpad-x1-carbon": {
    id: "thinkpad-x1-carbon",
    name: "ThinkPad X1 Carbon",
    price: 87500,
    oldPrice: 89000,
    rating: 4,
    category: "Laptops",
    brand: "Lenovo",
    images: ["https://m.media-amazon.com/images/I/41r9Iz4j3LL.jpg", "https://m.media-amazon.com/images/I/31kHtgfKnZL.jpg", "https://m.media-amazon.com/images/I/21FhiHFs0bL.jpg"],
    description: "Business laptop with exceptional build quality.",
    features: [
      "Business laptop with exceptional build quality.",
      "Lenovo quality",
      "Laptops essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "hp-pavilion-14": {
    id: "hp-pavilion-14",
    name: "HP Pavilion 14",
    price: 78000,
    oldPrice: 79000,
    rating: 4,
    category: "Laptops",
    brand: "HP",
    images: ["https://m.media-amazon.com/images/I/413aCPTSS9L._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/81ddtl3LpDL._SX679_.jpg", "https://m.media-amazon.com/images/I/71pRgWd5W1L._SX679_.jpg", "https://m.media-amazon.com/images/I/81UXiA1z2VL._SX679_.jpg"],
    description: "Lightweight laptop perfect for work and entertainment.",
    features: [
      "Lightweight laptop perfect for work and entertainment.",
      "HP quality",
      "Laptops essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "apple-watch-ultra": {
    id: "apple-watch-ultra",
    name: "Apple Watch Ultra",
    price: 84000,
    oldPrice: 89000,
    rating: 5,
    category: "Watches",
    brand: "Apple",
    images: ["https://m.media-amazon.com/images/I/81STyydHGCL._SX679_.jpg", "https://m.media-amazon.com/images/I/71fnQbkvhtL._SX679_.jpg", "https://m.media-amazon.com/images/I/81XFURXLIXL._SX679_.jpg", "https://m.media-amazon.com/images/I/81F54vTZQWL._SX679_.jpg"],
    description: "Rugged smartwatch with advanced health features.",
    features: [
      "Rugged smartwatch with advanced health features.",
      "Apple quality",
      "Watches essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "galaxy-watch-6-classic": {
    id: "galaxy-watch-6-classic",
    name: "Galaxy Watch 6 Classic",
    price: 5999,
    oldPrice: 7000,
    rating: 4.5,
    category: "Watches",
    brand: "Samsung",
    images: ["https://m.media-amazon.com/images/I/71sRBqqrOpL._SX522_.jpg", "https://m.media-amazon.com/images/I/81aPrj6-LLL._SX522_.jpg", "https://m.media-amazon.com/images/I/811RIOYTm0L._SX522_.jpg", "https://m.media-amazon.com/images/I/71aoTVDQO5L._SX522_.jpg"],
    description: "Elegant smartwatch with rotating bezel.",
    features: [
      "Elegant smartwatch with rotating bezel.",
      "Samsung quality",
      "Watches essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "fossil-gen-6-smartwatch": {
    id: "fossil-gen-6-smartwatch",
    name: "Fossil Gen 6 Smartwatch",
    price: 19999,
    oldPrice: 20999,
    rating: 4,
    category: "Watches",
    brand: "Sony",
    images: ["https://m.media-amazon.com/images/I/81A3kJuliRL._SX679_.jpg", "https://m.media-amazon.com/images/I/81A3kJuliRL._SX679_.jpg", "https://m.media-amazon.com/images/I/515dDN7Mu5L._SX679_.jpg", "https://m.media-amazon.com/images/I/515dDN7Mu5L._SX679_.jpg"],
    description: "Stylish smartwatch with fitness tracking.",
    features: [
      "Stylish smartwatch with fitness tracking.",
      "Sony quality",
      "Watches essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "titan-smart-watch": {
    id: "titan-smart-watch",
    name: "Titan Smart Watch",
    price: 3999,
    oldPrice: 4999,
    rating: 4,
    category: "Watches",
    brand: "Boat",
    images: ["https://m.media-amazon.com/images/I/41bKzDPHAHL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/81YT6nsm1kL._SX522_.jpg", "https://m.media-amazon.com/images/I/81htfE10lNL._SX522_.jpg", "https://m.media-amazon.com/images/I/71ZMuxXYI8L._SX522_.jpg"],
    description: "Affordable smartwatch with sports tracking.",
    features: [
      "Affordable smartwatch with sports tracking.",
      "Boat quality",
      "Watches essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "travel-backpack": {
    id: "travel-backpack",
    name: "Travel Backpack",
    price: 999,
    oldPrice: 1500,
    rating: 4.5,
    category: "Bags",
    brand: "Zara",
    images: ["https://m.media-amazon.com/images/I/61EcNdNj9wL._SX679_.jpg", "https://m.media-amazon.com/images/I/61APUyTQhmL._SY741_.jpg", "https://m.media-amazon.com/images/I/61BcEInuADL.jpg", "https://m.media-amazon.com/images/I/61t525698eL.jpg"],
    description: "Spacious backpack with multiple compartments for travel.",
    features: [
      "Spacious backpack with multiple compartments for travel.",
      "Zara quality",
      "Bags essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "crossbody-bag": {
    id: "crossbody-bag",
    name: "Crossbody Bag",
    price: 399,
    oldPrice: 550,
    rating: 4,
    category: "Bags",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/51eLUcGDZJL._SY695_.jpg", "https://m.media-amazon.com/images/I/51eLUcGDZJL._SY625_.jpg", "https://m.media-amazon.com/images/I/51TXMuQjFUL.jpg", "https://m.media-amazon.com/images/I/51kGUlnVoTL.jpg"],
    description: "Stylish crossbody bag for daily commuting.",
    features: [
      "Stylish crossbody bag for daily commuting.",
      "H&M quality",
      "Bags essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "laptop-bag": {
    id: "laptop-bag",
    name: "Laptop Bag",
    price: 299,
    oldPrice: 450,
    rating: 4,
    category: "Bags",
    brand: "Zara",
    images: ["https://m.media-amazon.com/images/I/81rRMwFG0+L._SX522_.jpg", "https://m.media-amazon.com/images/I/81-SvI2xSNL._SX522_.jpg", "https://m.media-amazon.com/images/I/71ZhpFglBAL._SX522_.jpg", "https://m.media-amazon.com/images/I/71NmlIP9zSL._SX522_.jpg"],
    description: "Protective laptop bag with cushioning.",
    features: [
      "Protective laptop bag with cushioning.",
      "Zara quality",
      "Bags essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "sports-duffel-bag": {
    id: "sports-duffel-bag",
    name: "Sports Duffel Bag",
    price: 500,
    oldPrice: 1400,
    rating: 4,
    category: "Bags",
    brand: "Puma",
    images: ["https://m.media-amazon.com/images/I/71NCBNSS4oL._SL1500_.jpg", "https://m.media-amazon.com/images/I/81t76yy9kGL._SL1500_.jpg", "https://m.media-amazon.com/images/I/81VBEfY03IL._SL1500_.jpg"],
    description: "Durable gym and sports bag with shoulder strap.",
    features: [
      "Durable gym and sports bag with shoulder strap.",
      "Puma quality",
      "Bags essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "gold-necklace": {
    id: "gold-necklace",
    name: "Gold Necklace",
    price: 597,
    oldPrice: 699,
    rating: 4,
    category: "Jewellery",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/51Y+9RhLOoL._SY695_.jpg", "https://m.media-amazon.com/images/I/818Evl6RvNL._SX625_.jpg", "https://m.media-amazon.com/images/I/61dAbdp2ACL._SY695_.jpg", "https://m.media-amazon.com/images/I/61rJ5az4HcL._SY625_.jpg"],
    description: "Elegant 18K gold plated necklace with pendant.",
    features: [
      "Elegant 18K gold plated necklace with pendant.",
      "H&M quality",
      "Jewellery essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "diamond-ring": {
    id: "diamond-ring",
    name: "Diamond Ring",
    price: 29949,
    oldPrice: 34331,
    rating: 4,
    category: "Jewellery",
    brand: "Zara",
    images: ["https://m.media-amazon.com/images/I/51UdZMG3b6L._SY695_.jpg", "https://m.media-amazon.com/images/I/41QzDn9dhkL._SY625_.jpg", "https://m.media-amazon.com/images/I/51jmH70iUEL._SY625_.jpg", "https://m.media-amazon.com/images/I/51CFE6XPbKL._SY625_.jpg"],
    description: "Sparkling diamond ring with elegant design.",
    features: [
      "Sparkling diamond ring with elegant design.",
      "Zara quality",
      "Jewellery essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "silver-bracelet": {
    id: "silver-bracelet",
    name: "Silver Bracelet",
    price: 1500,
    oldPrice: 2000,
    rating: 4,
    category: "Jewellery",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/51aIvHyXPiL._SY625_.jpg", "https://m.media-amazon.com/images/I/61WB9pem0IL._SY625_.jpg", "https://m.media-amazon.com/images/I/51shglm54cL._SY625_.jpg"],
    description: "Beautiful silver bracelet with charm details.",
    features: [
      "Beautiful silver bracelet with charm details.",
      "H&M quality",
      "Jewellery essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "pearl-earrings": {
    id: "pearl-earrings",
    name: "Pearl Earrings",
    price: 299,
    oldPrice: 499,
    rating: 4,
    category: "Jewellery",
    brand: "Zara",
    images: ["https://m.media-amazon.com/images/I/81-UvQqrWrL._SY625_.jpg", "https://m.media-amazon.com/images/I/61hBMLkOFVL._SY625_.jpg", "https://m.media-amazon.com/images/I/7115q7IXvFL._SY625_.jpg", "https://m.media-amazon.com/images/I/71lzx3x8ieL._SY625_.jpg"],
    description: "Elegant pearl earrings for special occasions.",
    features: [
      "Elegant pearl earrings for special occasions.",
      "Zara quality",
      "Jewellery essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "playstation-5": {
    id: "playstation-5",
    name: "PlayStation 5",
    price: 6099,
    oldPrice: 7000,
    rating: 5,
    category: "Gaming",
    brand: "Sony",
    images: ["https://m.media-amazon.com/images/I/31nh0udpAKL._SX342_SY445_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/31nh0udpAKL._SX342_SY445_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/31nh0udpAKL._SX342_SY445_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/31nh0udpAKL._SX342_SY445_QL70_FMwebp_.jpg"],
    description: "Latest PlayStation console with 4K gaming.",
    features: [
      "Latest PlayStation console with 4K gaming.",
      "Sony quality",
      "Gaming essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "xbox-series-x": {
    id: "xbox-series-x",
    name: "Xbox Series X",
    price: 369,
    oldPrice: 499,
    rating: 4.5,
    category: "Gaming",
    brand: "Logitech",
    images: ["https://m.media-amazon.com/images/I/31UsfdkF1dL._SX679_.jpg","https://m.media-amazon.com/images/I/41CsYUfv4cL._SX679_.jpg","https://m.media-amazon.com/images/I/51Tb67rJbpL._SX679_.jpg","https://m.media-amazon.com/images/I/31UsfdkF1dL._SX679_.jpg"],
    description: "Powerful Microsoft gaming console for performance.",
    features: [
      "Powerful Microsoft gaming console for performance.",
      "Logitech quality",
      "Gaming essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "gaming-laptop-rtx-4090": {
    id: "gaming-laptop-rtx-4090",
    name: "Gaming Laptop RTX 4090",
    price: 40000,
    oldPrice: 42000,
    rating: 4.5,
    category: "Gaming",
    brand: "Dell",
    images: ["https://m.media-amazon.com/images/I/71hrfXUTzML._SX679_.jpg", "https://m.media-amazon.com/images/I/81MHtgJY8iL._SL1500_.jpg", "https://m.media-amazon.com/images/I/811L1isM24L._SX679_.jpg", "https://m.media-amazon.com/images/I/813Pd--TVML._SX679_.jpg"],
    description: "High-end gaming laptop with RTX 4090 GPU.",
    features: [
      "High-end gaming laptop with RTX 4090 GPU.",
      "Dell quality",
      "Gaming essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "gaming-headset-rgb": {
    id: "gaming-headset-rgb",
    name: "Gaming Headset RGB",
    price: 1200,
    oldPrice: 1400,
    rating: 4,
    category: "Gaming",
    brand: "Logitech",
    images: ["https://m.media-amazon.com/images/I/71ltsViEA8L._SX522_.jpg", "https://m.media-amazon.com/images/I/816OfbDV-tL._SX522_.jpg", "https://m.media-amazon.com/images/I/51Ah7A4464L._SS40_.jpg", "https://m.media-amazon.com/images/I/41M9u7LTB9L._SS40_.jpg"],
    description: "Immersive gaming headset with RGB lighting.",
    features: [
      "Immersive gaming headset with RGB lighting.",
      "Logitech quality",
      "Gaming essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "wooden-dining-table": {
    id: "wooden-dining-table",
    name: "Wooden Dining Table",
    price: 34999,
    oldPrice: 49999,
    rating: 4,
    category: "Furniture",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/91B3syozm9L._SX679_.jpg", "https://m.media-amazon.com/images/I/61oXD-JQo4L._SX679_.jpg", "https://m.media-amazon.com/images/I/51XPGcmAK0L._SL1500_.jpg", "https://m.media-amazon.com/images/I/71-IVP98h8L._SX679_.jpg"],
    description: "Solid wood dining table with seating for 6.",
    features: [
      "Solid wood dining table with seating for 6.",
      "H&M quality",
      "Furniture essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "ergonomic-office-chair": {
    id: "ergonomic-office-chair",
    name: "Ergonomic Office Chair",
    price: 7999,
    oldPrice: 8999,
    rating: 4,
    category: "Furniture",
    brand: "Zara",
    images: ["https://m.media-amazon.com/images/I/71ZFoD88-KL._SL1500_.jpg"],
    description: "Comfortable office chair with lumbar support.",
    features: [
      "Comfortable office chair with lumbar support.",
      "Zara quality",
      "Furniture essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "l-shaped-sofa": {
    id: "l-shaped-sofa",
    name: "L-Shaped Sofa",
    price: 35000,
    oldPrice: 79000,
    rating: 4.5,
    category: "Furniture",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/81N+G3NIl0L._SX679_.jpg", "https://m.media-amazon.com/images/I/51N0xEg8pZL._SX679_.jpg", "https://m.media-amazon.com/images/I/41dW0TkKXqL.jpg", "https://m.media-amazon.com/images/I/81rAEVL3nXL._SY879_.jpg"],
    description: "Modern L-shaped sofa with comfortable seating.",
    features: [
      "Modern L-shaped sofa with comfortable seating.",
      "H&M quality",
      "Furniture essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "microwave-oven": {
    id: "microwave-oven",
    name: "Microwave Oven",
    price: 16999,
    oldPrice: 17999,
    rating: 4,
    category: "Kitchen",
    brand: "Sony",
    images: ["https://m.media-amazon.com/images/I/41JFzwva1xL._SX342_SY445_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41JFzwva1xL._SX342_SY445_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41JFzwva1xL._SX342_SY445_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41JFzwva1xL._SX342_SY445_QL70_FMwebp_.jpg"],
    description: "Compact microwave with multiple power settings.",
    features: [
      "Compact microwave with multiple power settings.",
      "Sony quality",
      "Kitchen essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "coffee-maker": {
    id: "coffee-maker",
    name: "Coffee Maker",
    price: 16999,
    oldPrice: 17999,
    rating: 4,
    category: "Kitchen",
    brand: "Boat",
    images: ["https://m.media-amazon.com/images/I/41qqSDg9ydL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41qqSDg9ydL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41qqSDg9ydL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41qqSDg9ydL._SY300_SX300_QL70_FMwebp_.jpg"],
    description: "Automatic coffee maker for perfect brew every time.",
    features: [
      "Automatic coffee maker for perfect brew every time.",
      "Boat quality",
      "Kitchen essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "high-power-blender": {
    id: "high-power-blender",
    name: "High Power Blender",
    price: 5679,
    oldPrice: 6000,
    rating: 4,
    category: "Kitchen",
    brand: "Boat",
    images: ["https://m.media-amazon.com/images/I/41mA99wo2cL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41mA99wo2cL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41mA99wo2cL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41mA99wo2cL._SY300_SX300_QL70_FMwebp_.jpg"],
    description: "Powerful blender for smoothies and soups.",
    features: [
      "Powerful blender for smoothies and soups.",
      "Boat quality",
      "Kitchen essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "action-figures-set": {
    id: "action-figures-set",
    name: "Action Figures Set",
    price: 699,
    oldPrice: 900,
    rating: 4,
    category: "Toys",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/41mA99wo2cL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41mA99wo2cL._SY300_SX300_QL70_FMwebp_.jpg"],
    description: "Collectible action figures set with details.",
    features: [
      "Collectible action figures set with details.",
      "H&M quality",
      "Toys essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "3d-puzzle-set": {
    id: "3d-puzzle-set",
    name: "3D Puzzle Set",
    price: 799,
    oldPrice: 1000,
    rating: 4,
    category: "Toys",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/51TFg0-qhpL._SY300_SX300_QL70_FMwebp_.jpg"],
    description: "Complex 3D puzzles for brain development.",
    features: [
      "Complex 3D puzzles for brain development.",
      "H&M quality",
      "Toys essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "board-games-collection": {
    id: "board-games-collection",
    name: "Board Games Collection",
    price: 399,
    oldPrice: 599,
    rating: 4,
    category: "Toys",
    brand: "Puma",
    images: ["https://m.media-amazon.com/images/I/519KYS-FS-L._SX300_SY300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/519KYS-FS-L._SX300_SY300_QL70_FMwebp_.jpg"],
    description: "Fun collection of classic and modern board games.",
    features: [
      "Fun collection of classic and modern board games.",
      "Puma quality",
      "Toys essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "organic-milk-1l": {
    id: "organic-milk-1l",
    name: "Organic Milk 1L",
    price: 340,
    oldPrice: 350,
    rating: 4,
    category: "Groceries",
    brand: "Sony",
    images: ["https://m.media-amazon.com/images/I/41KDdmJ18CL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41KDdmJ18CL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41KDdmJ18CL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41KDdmJ18CL._SY300_SX300_QL70_FMwebp_.jpg"],
    description: "Fresh organic milk from local dairy farms.",
    features: [
      "Fresh organic milk from local dairy farms.",
      "Sony quality",
      "Groceries essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "whole-wheat-bread": {
    id: "whole-wheat-bread",
    name: "Whole Wheat Bread",
    price: 50,
    oldPrice: 80,
    rating: 4,
    category: "Groceries",
    brand: "H&M",
    images: ["https://m.media-amazon.com/images/I/41fpnNq+aEL._SY300_SX300_QL70_FMwebp_.jpg"],
    description: "Fresh whole wheat bread daily baked.",
    features: [
      "Fresh whole wheat bread daily baked.",
      "H&M quality",
      "Groceries essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "basmati-rice-2kg": {
    id: "basmati-rice-2kg",
    name: "Basmati Rice 2kg",
    price: 800,
    oldPrice: 1200,
    rating: 4,
    category: "Groceries",
    brand: "Boat",
    images: ["https://m.media-amazon.com/images/I/41k4f4K0nKL._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41k4f4K0nKL._SY300_SX300_QL70_FMwebp_.jpg", "", ""],
    description: "Premium long grain basmati rice.",
    features: [
      "Premium long grain basmati rice.",
      "Boat quality",
      "Groceries essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "adjustable-dumbbells-set": {
    id: "adjustable-dumbbells-set",
    name: "Adjustable Dumbbells Set",
    price: 2450,
    oldPrice: 6000,
    rating: 4.5,
    category: "Health & Fitness",
    brand: "Nike",
    images: ["https://m.media-amazon.com/images/I/418JwU0awwL._SY300_SX300_QL70_FMwebp_.jpg", "", "", ""],
    description: "Adjustable weight dumbbells from 5-25kg.",
    features: [
      "Adjustable weight dumbbells from 5-25kg.",
      "Nike quality",
      "Health & Fitness essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "resistance-bands-set": {
    id: "resistance-bands-set",
    name: "Resistance Bands Set",
    price: 899,
    oldPrice: 1290,
    rating: 4,
    category: "Health & Fitness",
    brand: "Adidas",
    images: ["https://m.media-amazon.com/images/I/41q8rFUPE8L._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41q8rFUPE8L._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41q8rFUPE8L._SY300_SX300_QL70_FMwebp_.jpg", "https://m.media-amazon.com/images/I/41q8rFUPE8L._SY300_SX300_QL70_FMwebp_.jpg"],
    description: "5 piece resistance band set for full body workout.",
    features: [
      "5 piece resistance band set for full body workout.",
      "Adidas quality",
      "Health & Fitness essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  },
  "whey-protein-powder": {
    id: "whey-protein-powder",
    name: "Whey Protein Powder",
    price: 399,
    oldPrice: 599,
    rating: 4,
    category: "Health & Fitness",
    brand: "Boat",
    images: ["https://m.media-amazon.com/images/I/41nUibL0RlL._SY300_SX300_QL70_FMwebp_.jpg", "", "", ""],
    description: "Premium whey protein for muscle building.",
    features: [
      "Premium whey protein for muscle building.",
      "Boat quality",
      "Health & Fitness essential",
      "Fast delivery available",
      "Trusted store support"
    ]
  }
  ,
  "home-smart-watch-series-8": {
    id: "home-smart-watch-series-8",
    name: "Smart Watch Series 8",
    price: 5000,
    oldPrice: 6500,
    rating: 4,
    category: "Electronics",
    brand: "Apple",
    images: ["watch.jpg", "https://m.media-amazon.com/images/I/81MRKfgwP7L._SL1500_.jpg", "https://m.media-amazon.com/images/I/71rGjnLsmJL._SL1500_.jpg", "https://m.media-amazon.com/images/I/71tQWQvRzjL._SL1500_.jpg"],
    description: "Apple Watch Series 8 [GPS, 41mm] - Midnight Aluminum Case with Midnight Sport Band, M/L (Renewed)",
    features: ["GPS Tracking", "Heart Rate Monitor", "Water Resistant", "Fitness Tracking", "1 Year Warranty"]
  },
  "home-wireless-headphones": {
    id: "home-wireless-headphones",
    name: "Wireless Headphones",
    price: 129.99,
    oldPrice: 1500,
    rating: 3,
    category: "Electronics",
    brand: "Sony",
    images: ["headphone.jpg", "headphone.jpg", "headphone.jpg", "headphone.jpg"],
    description: "Hybrid Active Noise Cancelling Bluetooth 6.0 Headphones 120H Long Playtime",
    features: ["Hybrid active noise cancelling", "Bluetooth 6.0", "120H long playtime", "Comfort fit", "Fast delivery available"]
  },
  "premium-backpack": {
    id: "premium-backpack",
    name: "Premium Backpack",
    price: 200.99,
    oldPrice: 300.99,
    rating: 4,
    category: "Bags",
    brand: "Zara",
    images: ["bag.jpg", "bag.jpg", "bag.jpg", "bag.jpg"],
    description: "High-quality backpack for everyday use and travel.",
    features: ["Everyday carry design", "Travel friendly", "Durable material", "Spacious storage", "Trusted store support"]
  },
  "white-sneakers": {
    id: "white-sneakers",
    name: "White Sneakers",
    price: 79.99,
    oldPrice: 99.99,
    rating: 4,
    category: "Footwear",
    brand: "Nike",
    images: ["shoes.webp", "shoes.webp", "shoes.webp", "shoes.webp"],
    description: "Best choice for everyday style and comfort.",
    features: ["Everyday comfort", "Modern style", "Lightweight fit", "Durable sole", "Fast delivery available"]
  },
  "sunflower-seed": {
    id: "sunflower-seed",
    name: "Sunflower Seed",
    price: 20.99,
    oldPrice: 25.99,
    rating: 3,
    category: "Groceries",
    brand: "ShopEase",
    images: ["sunflower seed.jpg", "sunflower seed.jpg", "sunflower seed.jpg", "sunflower seed.jpg"],
    description: "Fresh and nutritious sunflower seeds for a healthy snack.",
    features: ["Fresh snack", "Nutritious choice", "Everyday use", "Packed with care", "Trusted store support"]
  },
  "sunglass": {
    id: "sunglass",
    name: "Sunglass",
    price: 59.99,
    oldPrice: 79.99,
    rating: 3,
    category: "Fashion",
    brand: "Puma",
    images: ["sunglass.webp", "sunglass.webp", "sunglass.webp", "sunglass.webp"],
    description: "New Polarized Sunglasses for Men's Driving Fashion Trend UV Resistant Sunglasses",
    features: ["Polarized lenses", "UV resistant", "Driving friendly", "Fashion design", "Fast delivery available"]
  },
  "beautiful-kurta-set": {
    id: "beautiful-kurta-set",
    name: "Beautiful Kurta Set",
    price: 150.99,
    oldPrice: 200.99,
    rating: 4,
    category: "Fashion",
    brand: "Zara",
    images: ["kurta.jpg", "kurta.jpg", "kurta.jpg", "kurta.jpg"],
    description: "Best choice for everyday style and comfort.",
    features: ["Comfortable fit", "Elegant style", "Everyday wear", "Festive ready", "Trusted store support"]
  },
  "modern-clock": {
    id: "modern-clock",
    name: "Modern Clock",
    price: 200,
    oldPrice: 249,
    rating: 4,
    category: "Home & Living",
    brand: "H&M",
    images: ["clock.avif", "clock.avif", "clock.avif", "clock.avif"],
    description: "Best choice for everyday style and comfort.",
    features: ["Modern design", "Home decor essential", "Easy to place", "Reliable build", "Fast delivery available"]
  },
  "usb-plug": {
    id: "usb-plug",
    name: "USB Plug",
    price: 200,
    oldPrice: 249,
    rating: 2,
    category: "Electronics",
    brand: "ShopEase",
    images: ["usb.webp", "usb.webp", "usb.webp", "usb.webp"],
    description: "Best choice for everyday style and comfort.",
    features: ["USB charging support", "Compact design", "Everyday essential", "Easy to carry", "Trusted store support"]
  },
  "usb-plug-2": {
    id: "usb-plug-2",
    name: "USB Plug",
    price: 200,
    oldPrice: 249,
    rating: 2,
    category: "Electronics",
    brand: "ShopEase",
    images: ["usb.webp", "usb.webp", "usb.webp", "usb.webp"],
    description: "Best choice for everyday style and comfort.",
    features: ["USB charging support", "Compact design", "Everyday essential", "Easy to carry", "Trusted store support"]
  },
  "usb-plug-3": {
    id: "usb-plug-3",
    name: "USB Plug",
    price: 200,
    oldPrice: 249,
    rating: 2,
    category: "Electronics",
    brand: "ShopEase",
    images: ["usb.webp", "usb.webp", "usb.webp", "usb.webp"],
    description: "Best choice for everyday style and comfort.",
    features: ["USB charging support", "Compact design", "Everyday essential", "Easy to carry", "Trusted store support"]
  },
  "usb-plug-4": {
    id: "usb-plug-4",
    name: "USB Plug",
    price: 200,
    oldPrice: 249,
    rating: 2,
    category: "Electronics",
    brand: "ShopEase",
    images: ["usb.webp", "usb.webp", "usb.webp", "usb.webp"],
    description: "Best choice for everyday style and comfort.",
    features: ["USB charging support", "Compact design", "Everyday essential", "Easy to carry", "Trusted store support"]
  },
  "product-name": {
    id: "product-name",
    name: "Product Name",
    price: 200,
    oldPrice: 249,
    rating: 2,
    category: "General",
    brand: "ShopEase",
    images: ["placeholder.jpg", "placeholder.jpg", "placeholder.jpg", "placeholder.jpg"],
    description: "Best choice for everyday style and comfort.",
    features: ["Everyday style", "Comfort focused", "Store selected", "Fast delivery available", "Trusted store support"]
  }
};
