import { 
  db, 
  isFirebaseOnline, 
  collection, 
  doc, 
  getDocs, 
  getDoc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot, 
  query, 
  orderBy 
} from "./firebase-config.js";

// روابط صور فخمة عالية الدقة مخصصة لكل صنف
export const CATEGORY_IMAGES = {
  watches: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=600&auto=format&fit=crop",
  rings: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=600&auto=format&fit=crop",
  bracelets: "https://images.unsplash.com/photo-1611591475806-2580ecad82e8?q=80&w=600&auto=format&fit=crop",
  wallets: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=600&auto=format&fit=crop",
  sunglasses: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=600&auto=format&fit=crop",
  belts: "https://images.unsplash.com/photo-1624222247344-550fb60583dc?q=80&w=600&auto=format&fit=crop",
  cufflinks: "https://images.unsplash.com/photo-1590548784585-643d2b9f2925?q=80&w=600&auto=format&fit=crop"
};

// المنتجات الأولية للتهيئة
export const INITIAL_PRODUCTS = [
  {
    id: "prod-w402",
    code: "W-402",
    name: "ساعة كرونوغراف كلاسيك",
    category: "الساعات",
    categoryKey: "watches",
    cost: 780,
    price: 1250,
    stock: 12,
    description: "سوار ستانلس مطفي • ميناء فحمي وذهبي فاخر",
    image: CATEGORY_IMAGES.watches,
    featured: true,
    totalIncomingQty: 15,
    createdAt: new Date("2026-11-20T10:00:00Z").toISOString()
  },
  {
    id: "prod-r118",
    code: "R-118",
    name: "خاتم عقيق أسود ملكي",
    category: "الخواتم",
    categoryKey: "rings",
    cost: 210,
    price: 380,
    stock: 3,
    description: "فضة استرليني مؤكسدة • مقاسات ملكية 8-11",
    image: CATEGORY_IMAGES.rings,
    featured: true,
    totalIncomingQty: 10,
    createdAt: new Date("2026-11-21T11:00:00Z").toISOString()
  },
  {
    id: "prod-b209",
    code: "B-209",
    name: "سوار جلد إيطالي مضفر",
    category: "الأساور",
    categoryKey: "bracelets",
    cost: 115,
    price: 240,
    stock: 18,
    description: "قفل مغناطيسي ذهبي مطفي • جلد طبيعي أسود",
    image: CATEGORY_IMAGES.bracelets,
    featured: true,
    totalIncomingQty: 25,
    createdAt: new Date("2026-11-22T12:00:00Z").toISOString()
  },
  {
    id: "prod-l305",
    code: "L-305",
    name: "محفظة جلد طبيعي فاخرة",
    category: "المحافظ الجلدية",
    categoryKey: "wallets",
    cost: 165,
    price: 320,
    stock: 14,
    description: "حماية RFID متقدمة • 8 فتحات بطاقات أنيقة",
    image: CATEGORY_IMAGES.wallets,
    featured: true,
    totalIncomingQty: 20,
    createdAt: new Date("2026-11-23T13:00:00Z").toISOString()
  },
  {
    id: "prod-s511",
    code: "S-511",
    name: "نظارة شمسية مستقطبة",
    category: "النظارات الشمسية",
    categoryKey: "sunglasses",
    cost: 290,
    price: 540,
    stock: 2,
    description: "إطار تيتانيوم خفيف • عدسات حماية UV400",
    image: CATEGORY_IMAGES.sunglasses,
    featured: true,
    totalIncomingQty: 8,
    createdAt: new Date("2026-11-24T14:00:00Z").toISOString()
  },
  {
    id: "prod-t604",
    code: "T-604",
    name: "حزام جلد رسمي بإبزيم ذهبي",
    category: "الأحزمة",
    categoryKey: "belts",
    cost: 140,
    price: 290,
    stock: 9,
    description: "جلد بقري طبيعي مدبوغ نباتياً • قابل للعكس",
    image: CATEGORY_IMAGES.belts,
    featured: true,
    totalIncomingQty: 15,
    createdAt: new Date("2026-11-25T15:00:00Z").toISOString()
  },
  {
    id: "prod-c708",
    code: "C-708",
    name: "أزرار أكمام هندسية ذهبية",
    category: "أزرار الأكمام",
    categoryKey: "cufflinks",
    cost: 130,
    price: 275,
    stock: 16,
    description: "نحاس مطلي ذهب مطفي • مرصعة بحجر أوبسيديان",
    image: CATEGORY_IMAGES.cufflinks,
    featured: true,
    totalIncomingQty: 22,
    createdAt: new Date("2026-11-26T16:00:00Z").toISOString()
  }
];

// سجل المبيعات الأولي
export const INITIAL_SALES = [
  {
    id: "sale-9048",
    invoiceId: "#INV-9048",
    productId: "prod-w402",
    productName: "ساعة كرونوغراف كلاسيك",
    code: "W-402",
    category: "الساعات",
    qty: 1,
    costPrice: 780,
    sellingPrice: 1250,
    totalCost: 780,
    totalSale: 1250,
    netProfit: 470,
    dateString: "30 نوفمبر • 11:18 ص",
    timestamp: new Date("2026-11-30T11:18:00").getTime()
  },
  {
    id: "sale-9047",
    invoiceId: "#INV-9047",
    productId: "prod-s511",
    productName: "نظارة شمسية مستقطبة",
    code: "S-511",
    category: "النظارات الشمسية",
    qty: 2,
    costPrice: 290,
    sellingPrice: 540,
    totalCost: 580,
    totalSale: 1080,
    netProfit: 500,
    dateString: "30 نوفمبر • 10:42 ص",
    timestamp: new Date("2026-11-30T10:42:00").getTime()
  },
  {
    id: "sale-9046",
    invoiceId: "#INV-9046",
    productId: "prod-l305",
    productName: "محفظة جلد طبيعي فاخرة",
    code: "L-305",
    category: "المحافظ الجلدية",
    qty: 2,
    costPrice: 165,
    sellingPrice: 320,
    totalCost: 330,
    totalSale: 640,
    netProfit: 310,
    dateString: "30 نوفمبر • 09:55 ص",
    timestamp: new Date("2026-11-30T09:55:00").getTime()
  },
  {
    id: "sale-9045",
    invoiceId: "#INV-9045",
    productId: "prod-c708",
    productName: "أزرار أكمام هندسية ذهبية",
    code: "C-708",
    category: "أزرار الأكمام",
    qty: 3,
    costPrice: 130,
    sellingPrice: 275,
    totalCost: 390,
    totalSale: 825,
    netProfit: 435,
    dateString: "29 نوفمبر • 08:30 م",
    timestamp: new Date("2026-11-29T20:30:00").getTime()
  },
  {
    id: "sale-9044",
    invoiceId: "#INV-9044",
    productId: "prod-r118",
    productName: "خاتم عقيق أسود ملكي",
    code: "R-118",
    category: "الخواتم",
    qty: 1,
    costPrice: 210,
    sellingPrice: 380,
    totalCost: 210,
    totalSale: 380,
    netProfit: 170,
    dateString: "29 نوفمبر • 06:15 م",
    timestamp: new Date("2026-11-29T18:15:00").getTime()
  },
  {
    id: "sale-9043",
    invoiceId: "#INV-9043",
    productId: "prod-t604",
    productName: "حزام جلد رسمي بإبزيم ذهبي",
    code: "T-604",
    category: "الأحزمة",
    qty: 2,
    costPrice: 140,
    sellingPrice: 290,
    totalCost: 280,
    totalSale: 580,
    netProfit: 300,
    dateString: "29 نوفمبر • 04:10 م",
    timestamp: new Date("2026-11-29T16:10:00").getTime()
  }
];

class DataService {
  constructor() {
    this.useLocalStorage = !isFirebaseOnline;
    this.inventoryListeners = [];
    this.salesListeners = [];
    this.cachedInventory = [];
    this.cachedSales = [];
    this.initDone = false;
  }

  // تهيئة الخدمة والتأكد من وجود البيانات في فايربيز
  async init() {
    if (this.initDone) return;
    this.initDone = true;

    if (!this.useLocalStorage && db) {
      try {
        // فحص مجموعة المنتجات في فايربيز
        const invSnapshot = await getDocs(collection(db, "inventory"));
        if (invSnapshot.empty) {
          console.log("⚡ Seeding initial inventory to Firebase Firestore...");
          for (const item of INITIAL_PRODUCTS) {
            await setDoc(doc(db, "inventory", item.id), item);
          }
        }

        // فحص مجموعة المبيعات في فايربيز
        const salesSnapshot = await getDocs(collection(db, "sales"));
        if (salesSnapshot.empty) {
          console.log("⚡ Seeding initial sales to Firebase Firestore...");
          for (const sale of INITIAL_SALES) {
            await setDoc(doc(db, "sales", sale.id), sale);
          }
        }

        // إعداد المستمعين لقاعدة بيانات فايربيز
        onSnapshot(collection(db, "inventory"), (snapshot) => {
          this.cachedInventory = snapshot.docs.map(doc => {
            const data = doc.data();
            if (!data.image || data.image.includes("googleusercontent.com")) {
              const catKey = this.getCategoryKey(data.category);
              data.image = CATEGORY_IMAGES[catKey] || CATEGORY_IMAGES.watches;
            }
            return { id: doc.id, ...data };
          });
          this.notifyInventoryListeners();
        }, (error) => {
          console.warn("⚠️ Firestore inventory onSnapshot permission error:", error.message);
          this.fallbackToLocalStorage();
        });

        onSnapshot(collection(db, "sales"), (snapshot) => {
          this.cachedSales = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
          this.cachedSales.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
          this.notifySalesListeners();
        }, (error) => {
          console.warn("⚠️ Firestore sales onSnapshot permission error:", error.message);
          this.fallbackToLocalStorage();
        });

        console.log("🔥 Connected to Firebase Firestore with live real-time synchronization!");
      } catch (err) {
        console.warn("⚠️ Failed to communicate with Firestore, using LocalStorage fallback:", err);
        this.fallbackToLocalStorage();
      }
    } else {
      this.fallbackToLocalStorage();
    }
  }

  fallbackToLocalStorage() {
    this.useLocalStorage = true;
    const localInv = localStorage.getItem("khizanat_inventory");
    if (!localInv) {
      localStorage.setItem("khizanat_inventory", JSON.stringify(INITIAL_PRODUCTS));
      this.cachedInventory = [...INITIAL_PRODUCTS];
    } else {
      try {
        this.cachedInventory = JSON.parse(localInv);
        this.cachedInventory.forEach(item => {
          if (!item.image || item.image.includes("googleusercontent.com")) {
            const catKey = this.getCategoryKey(item.category);
            item.image = CATEGORY_IMAGES[catKey] || CATEGORY_IMAGES.watches;
          }
        });
      } catch (e) {
        this.cachedInventory = [...INITIAL_PRODUCTS];
      }
    }

    const localSales = localStorage.getItem("khizanat_sales");
    if (!localSales) {
      localStorage.setItem("khizanat_sales", JSON.stringify(INITIAL_SALES));
      this.cachedSales = [...INITIAL_SALES];
    } else {
      try {
        this.cachedSales = JSON.parse(localSales);
      } catch (e) {
        this.cachedSales = [...INITIAL_SALES];
      }
    }

    this.notifyInventoryListeners();
    this.notifySalesListeners();
  }

  notifyInventoryListeners() {
    this.inventoryListeners.forEach(fn => fn(this.cachedInventory));
  }

  notifySalesListeners() {
    this.salesListeners.forEach(fn => fn(this.cachedSales));
  }

  onInventoryUpdate(fn) {
    this.inventoryListeners.push(fn);
    if (this.cachedInventory.length > 0) {
      fn(this.cachedInventory);
    }
    return () => {
      this.inventoryListeners = this.inventoryListeners.filter(l => l !== fn);
    };
  }

  onSalesUpdate(fn) {
    this.salesListeners.push(fn);
    if (this.cachedSales.length > 0) {
      fn(this.cachedSales);
    }
    return () => {
      this.salesListeners = this.salesListeners.filter(l => l !== fn);
    };
  }

  getCategoryKey(categoryArabic) {
    const map = {
      "الساعات": "watches",
      "الخواتم": "rings",
      "الأساور": "bracelets",
      "المحافظ الجلدية": "wallets",
      "المحافظ": "wallets",
      "النظارات الشمسية": "sunglasses",
      "النظارات": "sunglasses",
      "الأحزمة": "belts",
      "أزرار الأكمام": "cufflinks"
    };
    return map[categoryArabic] || "accessories";
  }

  getDefaultImageForCategory(category) {
    const catKey = this.getCategoryKey(category);
    return CATEGORY_IMAGES[catKey] || CATEGORY_IMAGES.watches;
  }

  // إضافة بضاعة واردة جديدة أو زيادة كمية صنف حالي
  async addIncomingStock({ code, category, name, qty, cost, price, description, image }) {
    qty = Number(qty);
    cost = Number(cost);
    price = Number(price);

    const existingIndex = this.cachedInventory.findIndex(item => item.code.trim().toUpperCase() === code.trim().toUpperCase());
    
    let updatedItem;
    if (existingIndex >= 0) {
      const current = this.cachedInventory[existingIndex];
      updatedItem = {
        ...current,
        stock: current.stock + qty,
        cost: cost || current.cost,
        price: price || current.price,
        category: category || current.category,
        categoryKey: this.getCategoryKey(category || current.category),
        totalIncomingQty: (current.totalIncomingQty || current.stock) + qty,
        updatedAt: new Date().toISOString()
      };
      if (name) updatedItem.name = name;
      if (description) updatedItem.description = description;
      if (image) updatedItem.image = image;
    } else {
      const newId = "prod-" + Date.now();
      updatedItem = {
        id: newId,
        code: code.trim().toUpperCase(),
        name: name || `${category} موديل ${code}`,
        category: category,
        categoryKey: this.getCategoryKey(category),
        cost: cost,
        price: price,
        stock: qty,
        totalIncomingQty: qty,
        description: description || `تشكيلة فاخرة من ${category}`,
        image: image || this.getDefaultImageForCategory(category),
        createdAt: new Date().toISOString()
      };
    }

    if (!this.useLocalStorage && db) {
      try {
        await setDoc(doc(db, "inventory", updatedItem.id), updatedItem);
        await addDoc(collection(db, "incoming_logs"), {
          productId: updatedItem.id,
          code: updatedItem.code,
          category: updatedItem.category,
          qty,
          cost,
          price,
          timestamp: Date.now(),
          dateString: new Date().toLocaleString("ar-SA")
        });
      } catch (err) {
        console.warn("Failed to write incoming stock to Firestore, saving to local storage:", err);
        this.saveItemLocally(updatedItem);
      }
    } else {
      this.saveItemLocally(updatedItem);
    }

    return updatedItem;
  }

  saveItemLocally(item) {
    const idx = this.cachedInventory.findIndex(i => i.id === item.id);
    if (idx >= 0) {
      this.cachedInventory[idx] = item;
    } else {
      this.cachedInventory.push(item);
    }
    localStorage.setItem("khizanat_inventory", JSON.stringify(this.cachedInventory));
    this.notifyInventoryListeners();
  }

  // تسجيل عملية بيع فورية
  async recordSale({ productId, code, name, category, qty, sellingPrice, customCost }) {
    qty = Number(qty) || 1;
    const product = this.cachedInventory.find(p => p.id === productId || p.code === code);
    if (!product) throw new Error("المنتج غير موجود في المخزن");
    if (product.stock < qty) throw new Error(`الكمية المتاحة في المخزون (${product.stock}) غير كافية`);

    const costPrice = customCost !== undefined ? Number(customCost) : product.cost;
    const finalPrice = sellingPrice !== undefined ? Number(sellingPrice) : product.price;
    const totalCost = costPrice * qty;
    const totalSale = finalPrice * qty;
    const netProfit = totalSale - totalCost;

    const invoiceNum = Math.floor(9050 + Math.random() * 900);
    const now = new Date();
    const dateFormatted = now.toLocaleDateString("ar-EG", { month: "short", day: "numeric" }) + " • " + now.toLocaleTimeString("ar-EG", { hour: "2-digit", minute: "2-digit" });

    const newSale = {
      id: "sale-" + Date.now(),
      invoiceId: `#INV-${invoiceNum}`,
      productId: product.id,
      productName: name || product.name,
      code: product.code,
      category: category || product.category,
      qty: qty,
      costPrice: costPrice,
      sellingPrice: finalPrice,
      totalCost: totalCost,
      totalSale: totalSale,
      netProfit: netProfit,
      dateString: dateFormatted,
      timestamp: Date.now()
    };

    const updatedProduct = {
      ...product,
      stock: product.stock - qty,
      updatedAt: new Date().toISOString()
    };

    if (!this.useLocalStorage && db) {
      try {
        await updateDoc(doc(db, "inventory", product.id), {
          stock: updatedProduct.stock,
          updatedAt: updatedProduct.updatedAt
        });
        await setDoc(doc(db, "sales", newSale.id), newSale);
      } catch (err) {
        console.warn("Failed to write sale to Firestore, saving locally:", err);
        this.saveSaleLocally(newSale, updatedProduct);
      }
    } else {
      this.saveSaleLocally(newSale, updatedProduct);
    }

    return newSale;
  }

  saveSaleLocally(newSale, updatedProduct) {
    const pIdx = this.cachedInventory.findIndex(p => p.id === updatedProduct.id);
    if (pIdx >= 0) {
      this.cachedInventory[pIdx] = updatedProduct;
      localStorage.setItem("khizanat_inventory", JSON.stringify(this.cachedInventory));
      this.notifyInventoryListeners();
    }

    this.cachedSales.unshift(newSale);
    localStorage.setItem("khizanat_sales", JSON.stringify(this.cachedSales));
    this.notifySalesListeners();
  }

  async deleteSale(saleId, restoreStock = true) {
    const sale = this.cachedSales.find(s => s.id === saleId);
    if (!sale) return;

    if (restoreStock && sale.productId) {
      const product = this.cachedInventory.find(p => p.id === sale.productId);
      if (product) {
        const updatedProduct = {
          ...product,
          stock: product.stock + sale.qty,
          updatedAt: new Date().toISOString()
        };
        if (!this.useLocalStorage && db) {
          try {
            await updateDoc(doc(db, "inventory", product.id), {
              stock: updatedProduct.stock,
              updatedAt: updatedProduct.updatedAt
            });
          } catch (e) {
            this.saveItemLocally(updatedProduct);
          }
        } else {
          this.saveItemLocally(updatedProduct);
        }
      }
    }

    if (!this.useLocalStorage && db) {
      try {
        await deleteDoc(doc(db, "sales", saleId));
      } catch (e) {
        this.cachedSales = this.cachedSales.filter(s => s.id !== saleId);
        localStorage.setItem("khizanat_sales", JSON.stringify(this.cachedSales));
        this.notifySalesListeners();
      }
    } else {
      this.cachedSales = this.cachedSales.filter(s => s.id !== saleId);
      localStorage.setItem("khizanat_sales", JSON.stringify(this.cachedSales));
      this.notifySalesListeners();
    }
  }

  calculateStorefrontKPIs() {
    let totalIncomingValue = 0;
    let totalIncomingPieces = 0;
    let currentStockValue = 0;
    let currentStockPieces = 0;
    let totalStockCost = 0;

    for (const item of this.cachedInventory) {
      const incomingQty = item.totalIncomingQty || item.stock;
      totalIncomingValue += incomingQty * item.cost;
      totalIncomingPieces += incomingQty;

      currentStockValue += item.stock * item.price;
      currentStockPieces += item.stock;
      totalStockCost += item.stock * item.cost;
    }

    const expectedNetProfit = currentStockValue - totalStockCost;
    const profitMargin = currentStockValue > 0 ? ((expectedNetProfit / currentStockValue) * 100).toFixed(1) : "0.0";

    return {
      totalIncomingValue,
      totalIncomingPieces,
      currentStockValue,
      currentStockPieces,
      expectedNetProfit,
      profitMargin
    };
  }

  calculateSalesKPIs() {
    const now = new Date();
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();

    let todaySales = 0;
    let monthSales = 0;
    let totalCOGS = 0;
    let totalRealizedProfit = 0;
    let totalSalesValue = 0;

    for (const sale of this.cachedSales) {
      const ts = sale.timestamp || 0;
      const saleAmount = sale.totalSale || (sale.sellingPrice * sale.qty);
      const costAmount = sale.totalCost || (sale.costPrice * sale.qty);
      const profit = sale.netProfit !== undefined ? sale.netProfit : (saleAmount - costAmount);

      totalSalesValue += saleAmount;
      totalCOGS += costAmount;
      totalRealizedProfit += profit;

      if (ts >= startOfToday) {
        todaySales += saleAmount;
      }
      if (ts >= startOfMonth) {
        monthSales += saleAmount;
      }
    }

    const marginPct = totalSalesValue > 0 ? ((totalRealizedProfit / totalSalesValue) * 100).toFixed(1) : "0.0";

    return {
      todaySales,
      monthSales,
      totalCOGS,
      totalRealizedProfit,
      totalInvoicesCount: this.cachedSales.length,
      marginPct
    };
  }
}

export const dataService = new DataService();
dataService.init();
