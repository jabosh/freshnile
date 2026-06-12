// Freshline Shared State and Simulated Database Manager

const INITIAL_PRODUCTS = [
  {
    id: "prod-1",
    name: "Freshline Organik Zaytun Suyuq Sovuni",
    category: "soaps",
    categoryName: "Sovunlar",
    price: 24000,
    oldPrice: 32000,
    rating: 4.8,
    reviewsCount: 15,
    stock: 120,
    image: "assets/soap.png",
    description: "Tabiiy zaytun moyi asosida tayyorlangan yumshoq suyuq sovun. Terini quritmaydi, chuqur namlantiradi va yoqimli tabiiy ifor qoldiradi. Dermatologik sinovdan o'tgan, pH-balansi moslashtirilgan.",
    specs: {
      "Hajmi": "500 ml",
      "Tarkibi": "Tabiiy zaytun moyi, E vitamini, glitserin",
      "Ishlab chiqaruvchi": "Freshline LLC, O'zbekiston",
      "Yaroqlilik muddati": "24 oy"
    },
    views: 342,
    sales: 45
  },
  {
    id: "prod-2",
    name: "Herbal Mint Tabiiy Tish Pastasi",
    category: "dental",
    categoryName: "Tish parvarishi",
    price: 18000,
    oldPrice: 25000,
    rating: 4.9,
    reviewsCount: 28,
    stock: 85,
    image: "assets/toothpaste.png",
    description: "Yalpiz va shifobaxsh o'tlar ekstraktidan tayyorlangan tish pastasi. Milkni mustahkamlaydi, tish chirishining oldini oladi va og'iz bo'shlig'ini kun bo'yi toza va tetik saqlaydi.",
    specs: {
      "Og'irligi": "120 g",
      "Tarkibi": "Yalpiz ekstrakti, propolis, kalsiy faol moddasi",
      "Xususiyati": "Fluoridsiz, tabiiy oqartirish",
      "Yosh cheklovi": "6 yoshdan yuqori"
    },
    views: 520,
    sales: 78
  },
  {
    id: "prod-3",
    name: "Citrus Energy Tetiklashtiruvchi Dush Jeli",
    category: "shower",
    categoryName: "Dush jellar",
    price: 29000,
    oldPrice: 38000,
    rating: 4.7,
    reviewsCount: 19,
    stock: 150,
    image: "assets/shower_gel.png",
    description: "Apelsin va limon ekstraktlari bilan boyitilgan dush jeli. Tanani ajoyib tarzda tetiklashtiradi, vitaminlar bilan to'yintiradi va teringizga baxmaldek yumshoqlik beradi.",
    specs: {
      "Hajmi": "400 ml",
      "Tarkibi": "Sitrus mevalar ekstrakti, C vitamini, pantenol",
      "Hidi": "Tetir limon va apelsin",
      "Turi": "Barcha teri turlari uchun"
    },
    views: 289,
    sales: 32
  },
  {
    id: "prod-4",
    name: "Bamboo Eco Tabiiy Soch Shampuni",
    category: "hair",
    categoryName: "Soch parvarishi",
    price: 35000,
    oldPrice: 48000,
    rating: 4.6,
    reviewsCount: 12,
    stock: 60,
    image: "assets/shampoo.png",
    description: "Bambuk ekstrakti bilan boyitilgan ekologik toza soch shampuni. Soch ildizlarini mustahkamlaydi, tabiiy porlash va hajm beradi. Paraben va sulfatlardan xoli.",
    specs: {
      "Hajmi": "350 ml",
      "Tarkibi": "Bambuk sharbati, keratin, biotin",
      "Soch turi": "Zararlangan va zaif sochlar",
      "Xususiyati": "Sulfatsiz, 100% Vegan"
    },
    views: 412,
    sales: 22
  },
  {
    id: "prod-5",
    name: "Biorazlanadigan Bolalar Nam Salfetkasi",
    category: "wipes",
    categoryName: "Salfetkalar",
    price: 15000,
    oldPrice: 20000,
    rating: 5.0,
    reviewsCount: 34,
    stock: 200,
    image: "assets/wipes.png",
    description: "100% paxtadan tayyorlangan va tabiiy suv bilan namlangan bolalar salfetkasi. Allergiyaga qarshi sinovdan o'tgan, hidsiz va spirtsiz. Chaqaloqlar terisi uchun to'liq xavfsiz.",
    specs: {
      "Soni": "80 dona",
      "Tarkibi": "Toza suv, aloe vera ekstrakti, spirtsiz",
      "Material": "Biorazlanadigan organik paxta",
      "Qadoq turi": "Klapanli himoya qopqoq"
    },
    views: 610,
    sales: 104
  },
  {
    id: "prod-6",
    name: "pH 5.5 Intim Gigiena Uchun Suyuqlik",
    category: "intimate",
    categoryName: "Maxsus gigiena",
    price: 42000,
    oldPrice: 55000,
    rating: 4.9,
    reviewsCount: 22,
    stock: 50,
    image: "assets/intimate.png",
    description: "Sut kislotasi bilan boyitilgan, pH 5.5 darajali nozik intim gigiena vositasi. Tabiiy mikroflorani saqlaydi, noxush hidlar va diskomfortdan ishonchli himoya qiladi.",
    specs: {
      "Hajmi": "250 ml",
      "Tarkibi": "Sut kislotasi, moychechak ekstrakti",
      "Xususiyati": "Gipoallergen, ginekologik sinovdan o'tgan",
      "pH darajasi": "5.5 (neytral)"
    },
    views: 230,
    sales: 18
  }
];

const INITIAL_REVIEWS = {
  "prod-1": [
    { id: 1, author: "Dildora S.", rating: 5, date: "2026-06-10", text: "Sovun juda zo'r ekan! Hidi tabiiy yashil choy va zaytunga o'xshaydi. Terini umuman quritmayapti. Tavsiya qilaman." },
    { id: 2, author: "Jasur B.", rating: 4, date: "2026-06-08", text: "Yaxshi mahsulot, qadoqlanishi ham ajoyib. Faqat dispenser qopqog'i biroz qattiqroq ishlaydi." }
  ],
  "prod-2": [
    { id: 1, author: "Madina K.", rating: 5, date: "2026-06-11", text: "Tishlarim sezgirligi juda yuqori edi, shu pastani ishlatgandan keyin ancha kamaydi. Yalpiz hidi juda yoqimli va uzoq saqlanadi." },
    { id: 2, author: "Olimjon T.", rating: 5, date: "2026-06-05", text: "Doimiy ravishda xarid qilaman. Tabiiy tarkibi va narxi mosligi yoqadi." }
  ],
  "prod-3": [
    { id: 1, author: "Sardor M.", rating: 4, date: "2026-06-09", text: "Sitrus hidi ertalab uyqudan turishga juda yordam beradi! Ko'piklanishi ajoyib." }
  ],
  "prod-4": [
    { id: 1, author: "Nigora A.", rating: 5, date: "2026-06-12", text: "Sulfatsiz bo'lgani uchun oldim. Sochlarim yumshoq va ipakdek bo'lib qoldi. Hidi ham ajoyib." }
  ],
  "prod-5": [
    { id: 1, author: "Kamola U.", rating: 5, date: "2026-06-12", text: "Chaqalog'im uchun ishlataman. Terisida hech qanday toshma yoki allergiya keltirib chiqarmadi. Tarkibida spirt yo'qligi juda muhim edi." },
    { id: 2, author: "Malika R.", rating: 5, date: "2026-06-07", text: "Biorazlanadigan ekani juda yoqdi. Tabiatni asrashimiz kerak! Salfetka juda yumshoq va mayin." }
  ],
  "prod-6": [
    { id: 1, author: "Zilola H.", rating: 5, date: "2026-06-10", text: "Sifatli mahsulot. Ginekologim tavsiyasi bilan oldim, sifati juda yaxshi ekan." }
  ]
};

const INITIAL_ORDERS = [
  {
    id: "ORD-9481",
    date: "2026-06-11",
    customer: "Sherzod Karimov",
    phone: "+998 90 123 45 67",
    items: [
      { id: "prod-2", name: "Herbal Mint Tabiiy Tish Pastasi", price: 18000, quantity: 2 },
      { id: "prod-5", name: "Biorazlanadigan Bolalar Nam Salfetkasi", price: 15000, quantity: 3 }
    ],
    total: 81000,
    paymentMethod: "Uzcard",
    status: "Yetkazildi"
  },
  {
    id: "ORD-2049",
    date: "2026-06-12",
    customer: "Dina Rustamova",
    phone: "+998 93 987 65 43",
    items: [
      { id: "prod-1", name: "Freshline Organik Zaytun Suyuq Sovuni", price: 24000, quantity: 1 },
      { id: "prod-6", name: "pH 5.5 Intim Gigiena Uchun Suyuqlik", price: 42000, quantity: 1 }
    ],
    total: 66000,
    paymentMethod: "Visa",
    status: "Tayyorlanmoqda"
  }
];

// Database initialization
function initDatabase() {
  if (!localStorage.getItem("freshline_products")) {
    localStorage.setItem("freshline_products", JSON.stringify(INITIAL_PRODUCTS));
  }
  if (!localStorage.getItem("freshline_reviews")) {
    localStorage.setItem("freshline_reviews", JSON.stringify(INITIAL_REVIEWS));
  }
  if (!localStorage.getItem("freshline_orders")) {
    localStorage.setItem("freshline_orders", JSON.stringify(INITIAL_ORDERS));
  }
  if (!localStorage.getItem("freshline_cart")) {
    localStorage.setItem("freshline_cart", JSON.stringify([]));
  }
  if (!localStorage.getItem("freshline_wishlist")) {
    localStorage.setItem("freshline_wishlist", JSON.stringify([]));
  }
}

initDatabase();

// API Functions
const DB = {
  // Products
  getProducts() {
    return JSON.parse(localStorage.getItem("freshline_products")) || [];
  },
  
  saveProducts(products) {
    localStorage.setItem("freshline_products", JSON.stringify(products));
  },

  getProductById(id) {
    const products = this.getProducts();
    return products.find(p => p.id === id);
  },

  updateProduct(updatedProduct) {
    const products = this.getProducts();
    const index = products.findIndex(p => p.id === updatedProduct.id);
    if (index !== -1) {
      products[index] = updatedProduct;
      this.saveProducts(products);
      return true;
    }
    return false;
  },

  deleteProduct(id) {
    let products = this.getProducts();
    products = products.filter(p => p.id !== id);
    this.saveProducts(products);
  },

  addProduct(product) {
    const products = this.getProducts();
    products.push(product);
    this.saveProducts(products);
  },

  trackView(productId) {
    const products = this.getProducts();
    const product = products.find(p => p.id === productId);
    if (product) {
      product.views = (product.views || 0) + 1;
      this.saveProducts(products);
    }
  },

  // Cart
  getCart() {
    return JSON.parse(localStorage.getItem("freshline_cart")) || [];
  },

  saveCart(cart) {
    localStorage.setItem("freshline_cart", JSON.stringify(cart));
    // Dispatch custom event to notify other scripts/headers on same page
    window.dispatchEvent(new Event("cartUpdated"));
  },

  addToCart(productId, quantity = 1) {
    const cart = this.getCart();
    const product = this.getProductById(productId);
    if (!product) return false;

    const existingItem = cart.find(item => item.id === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        id: productId,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity
      });
    }
    this.saveCart(cart);
    return true;
  },

  updateCartQty(productId, qty) {
    let cart = this.getCart();
    const item = cart.find(item => item.id === productId);
    if (item) {
      item.quantity = parseInt(qty);
      if (item.quantity <= 0) {
        cart = cart.filter(item => item.id !== productId);
      }
      this.saveCart(cart);
    }
  },

  removeFromCart(productId) {
    let cart = this.getCart();
    cart = cart.filter(item => item.id !== productId);
    this.saveCart(cart);
  },

  clearCart() {
    this.saveCart([]);
  },

  // Wishlist
  getWishlist() {
    return JSON.parse(localStorage.getItem("freshline_wishlist")) || [];
  },

  toggleWishlist(productId) {
    let wishlist = this.getWishlist();
    const index = wishlist.indexOf(productId);
    let added = false;
    if (index !== -1) {
      wishlist.splice(index, 1);
    } else {
      wishlist.push(productId);
      added = true;
    }
    localStorage.setItem("freshline_wishlist", JSON.stringify(wishlist));
    window.dispatchEvent(new Event("wishlistUpdated"));
    return added;
  },

  isInWishlist(productId) {
    const wishlist = this.getWishlist();
    return wishlist.includes(productId);
  },

  // Reviews
  getReviews(productId) {
    const reviews = JSON.parse(localStorage.getItem("freshline_reviews")) || {};
    return reviews[productId] || [];
  },

  addReview(productId, reviewData) {
    const reviews = JSON.parse(localStorage.getItem("freshline_reviews")) || {};
    if (!reviews[productId]) {
      reviews[productId] = [];
    }
    
    const newReview = {
      id: Date.now(),
      author: reviewData.author || "Anonim",
      rating: parseInt(reviewData.rating) || 5,
      date: new Date().toISOString().split("T")[0],
      text: reviewData.text
    };

    reviews[productId].unshift(newReview);
    localStorage.setItem("freshline_reviews", JSON.stringify(reviews));

    // Update Product average rating and reviews count
    const products = this.getProducts();
    const product = products.find(p => p.id === productId);
    if (product) {
      const prodReviews = reviews[productId];
      const sum = prodReviews.reduce((acc, r) => acc + r.rating, 0);
      product.rating = parseFloat((sum / prodReviews.length).toFixed(1));
      product.reviewsCount = prodReviews.length;
      this.saveProducts(products);
    }
  },

  deleteReview(productId, reviewId) {
    const reviews = JSON.parse(localStorage.getItem("freshline_reviews")) || {};
    if (reviews[productId]) {
      reviews[productId] = reviews[productId].filter(r => r.id !== reviewId);
      localStorage.setItem("freshline_reviews", JSON.stringify(reviews));

      // Update average rating
      const products = this.getProducts();
      const product = products.find(p => p.id === productId);
      if (product) {
        const prodReviews = reviews[productId];
        if (prodReviews.length > 0) {
          const sum = prodReviews.reduce((acc, r) => acc + r.rating, 0);
          product.rating = parseFloat((sum / prodReviews.length).toFixed(1));
        } else {
          product.rating = 5.0;
        }
        product.reviewsCount = prodReviews.length;
        this.saveProducts(products);
      }
    }
  },

  // Orders
  getOrders() {
    return JSON.parse(localStorage.getItem("freshline_orders")) || [];
  },

  addOrder(orderData) {
    const orders = this.getOrders();
    const newOrder = {
      id: "ORD-" + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toISOString().split("T")[0],
      customer: orderData.customer,
      phone: orderData.phone,
      items: orderData.items,
      total: orderData.total,
      paymentMethod: orderData.paymentMethod,
      status: "Yangi"
    };

    orders.unshift(newOrder);
    localStorage.setItem("freshline_orders", JSON.stringify(orders));

    // Update product sales & stock
    const products = this.getProducts();
    newOrder.items.forEach(orderItem => {
      const prod = products.find(p => p.id === orderItem.id);
      if (prod) {
        prod.sales = (prod.sales || 0) + orderItem.quantity;
        prod.stock = Math.max(0, prod.stock - orderItem.quantity);
      }
    });
    this.saveProducts(products);

    return newOrder;
  },

  updateOrderStatus(orderId, newStatus) {
    const orders = this.getOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.status = newStatus;
      localStorage.setItem("freshline_orders", JSON.stringify(orders));
      return true;
    }
    return false;
  },

  // Dashboard Stats
  getStats() {
    const products = this.getProducts();
    const orders = this.getOrders();

    let totalRevenue = 0;
    let totalSales = 0;
    let totalViews = 0;

    products.forEach(p => {
      totalViews += (p.views || 0);
      totalSales += (p.sales || 0);
    });

    orders.forEach(o => {
      totalRevenue += o.total;
    });

    const averageCheck = orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0;

    return {
      totalRevenue,
      totalSales,
      totalViews,
      totalOrders: orders.length,
      averageCheck,
      topProducts: [...products].sort((a, b) => b.sales - a.sales).slice(0, 4),
      recentOrders: orders.slice(0, 5)
    };
  }
};
