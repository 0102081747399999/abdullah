import { dataService } from "./data-service.js";
import { isFirebaseOnline } from "./firebase-config.js";

// تهيئة عناصر واجهة المستخدم
document.addEventListener("DOMContentLoaded", () => {
  // مؤشرات الأداء
  const kpiIncoming = document.getElementById("kpi-incoming-value");
  const kpiIncomingSubtitle = document.getElementById("kpi-incoming-sub");
  const kpiStock = document.getElementById("kpi-stock-value");
  const kpiStockSubtitle = document.getElementById("kpi-stock-sub");
  const kpiProfit = document.getElementById("kpi-net-profit");
  const kpiMargin = document.getElementById("kpi-margin-pct");

  // المخزن الجانبي
  const sidebarList = document.getElementById("warehouse-inventory-list");
  const sidebarTotalBadge = document.getElementById("sidebar-total-items");

  // شبكة المنتجات
  const productGrid = document.getElementById("product-grid");
  const filterPillsContainer = document.getElementById("category-filters");
  const globalSearchInput = document.getElementById("global-search");

  // إشعار التنبيه (Toast)
  const toast = document.getElementById("action-toast");
  const toastText = document.getElementById("action-toast-text");

  // أدراج ونوافذ
  const incomingDrawer = document.getElementById("incoming-stock-drawer");
  const openIncomingBtn = document.getElementById("open-incoming-drawer-btn");
  const closeIncomingBtn = document.getElementById("close-incoming-drawer-btn");
  const cancelIncomingBtn = document.getElementById("cancel-incoming-btn");
  const incomingForm = document.getElementById("incoming-stock-form");

  // نافذة تسجيل البيع السريع
  const quickSaleModal = document.getElementById("quick-sale-modal");
  const closeSaleModalBtn = document.getElementById("close-sale-modal-btn");
  const cancelSaleModalBtn = document.getElementById("cancel-sale-modal-btn");
  const saleForm = document.getElementById("quick-sale-form");
  const saleProductImage = document.getElementById("modal-sale-image");
  const saleProductTitle = document.getElementById("modal-sale-title");
  const saleProductCode = document.getElementById("modal-sale-code");
  const saleProductStockBadge = document.getElementById("modal-sale-stock");
  const saleQtyInput = document.getElementById("modal-sale-qty");
  const salePriceInput = document.getElementById("modal-sale-price");
  const saleProfitPreview = document.getElementById("modal-sale-profit-preview");

  let activeSaleProduct = null;
  let currentCategoryFilter = "all";
  let currentSearchQuery = "";
  let currentInventory = [];

  // دالة تنسيق العملة
  function formatSAR(num) {
    if (isNaN(num)) num = 0;
    return Number(num).toLocaleString("en-US") + " ر.س";
  }

  // عرض الإشعار المنبثق
  function showToast(msg, isSuccess = true) {
    if (!toast || !toastText) return;
    toastText.textContent = msg;
    const icon = toast.querySelector(".toast-icon");
    if (icon) {
      icon.textContent = isSuccess ? "check_circle" : "info";
      icon.className = isSuccess ? "material-symbols-outlined text-title-md text-secondary toast-icon" : "material-symbols-outlined text-title-md text-primary toast-icon";
    }
    toast.classList.remove("hidden");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => {
      toast.classList.add("hidden");
    }, 3200);
  }

  // تحديث مؤشرات الأداء الحسابية (KPIs)
  function updateKPIs() {
    const kpis = dataService.calculateStorefrontKPIs();
    if (kpiIncoming) kpiIncoming.textContent = formatSAR(kpis.totalIncomingValue);
    if (kpiIncomingSubtitle) kpiIncomingSubtitle.textContent = `${kpis.totalIncomingPieces} قطعة بتكلفة الجملة`;
    if (kpiStock) kpiStock.textContent = formatSAR(kpis.currentStockValue);
    if (kpiStockSubtitle) kpiStockSubtitle.textContent = `${kpis.currentStockPieces} قطعة بسعر البيع`;
    if (kpiProfit) kpiProfit.textContent = `+${formatSAR(kpis.expectedNetProfit)}`;
    if (kpiMargin) kpiMargin.textContent = `${kpis.profitMargin}%`;
  }

  // تحديث قائمة مخازن المحل في الشريط الجانبي الأيمن
  function renderWarehouseSidebar(items) {
    if (!sidebarList) return;
    if (sidebarTotalBadge) sidebarTotalBadge.textContent = `${items.length} موديلات`;

    // تجميع المنتجات حسب الفئات
    const categoriesOrder = ["الساعات", "الخواتم", "الأساور", "المحافظ الجلدية", "النظارات الشمسية", "الأحزمة", "أزرار الأكمام"];
    const grouped = {};

    categoriesOrder.forEach(cat => grouped[cat] = []);
    items.forEach(item => {
      const cat = item.category || "أخرى";
      if (!grouped[cat]) grouped[cat] = [];
      grouped[cat].push(item);
    });

    let html = "";
    for (const [catName, catItems] of Object.entries(grouped)) {
      if (catItems.length === 0) continue;
      const totalCatPieces = catItems.reduce((sum, i) => sum + (Number(i.stock) || 0), 0);

      html += `
        <section class="flex flex-col gap-gutter-sm">
          <div class="flex items-center justify-between border-b border-outline pb-gutter-xs">
            <h3 class="font-label text-label-lg text-primary">${catName}</h3>
            <span class="font-label text-label-md text-on-surface-variant tabular-nums">${totalCatPieces} قطعة</span>
          </div>
          <div class="flex flex-col gap-gutter-xs">
      `;

      catItems.forEach(item => {
        const isLow = item.stock <= 3;
        const isZero = item.stock <= 0;
        const stockBadgeClass = isZero 
          ? "bg-surface-container-high text-on-surface-variant" 
          : isLow 
            ? "bg-error-container text-on-error-container" 
            : "bg-secondary-container text-on-secondary-container";
        const stockText = isZero ? "نفذ" : isLow ? `منخفض: ${item.stock}` : `متوفر: ${item.stock}`;

        html += `
          <div class="bg-surface-container border border-outline rounded-md p-gutter-sm flex items-center gap-gutter-sm hover:border-outline-variant transition-colors">
            <img src="${item.image}" alt="${item.name}" class="w-12 h-12 rounded-sm object-cover shrink-0 border border-outline bg-surface-container-low" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200'">
            <div class="flex-1 min-w-0 flex flex-col gap-gutter-xs">
              <div class="flex items-center justify-between gap-gutter-xs">
                <span class="font-mono text-mono-md text-on-surface tabular-nums font-semibold">${item.code}</span>
                <span class="inline-flex items-center px-gutter-sm py-gutter-xs rounded-full ${stockBadgeClass} font-label text-label-md tabular-nums">
                  ${stockText}
                </span>
              </div>
              <div class="flex items-center justify-between gap-gutter-xs text-label-md font-label tabular-nums">
                <span class="text-on-surface-variant">شراء: ${formatSAR(item.cost)}</span>
                <span class="text-primary font-medium">بيع: ${formatSAR(item.price)}</span>
              </div>
            </div>
          </div>
        `;
      });

      html += `
          </div>
        </section>
      `;
    }

    sidebarList.innerHTML = html;
  }

  // تحديث شبكة عرض الموديلات
  function renderProductGrid(items) {
    if (!productGrid) return;

    // تطبيق الفلتر والبحث
    const filtered = items.filter(item => {
      const matchCategory = currentCategoryFilter === "all" || item.categoryKey === currentCategoryFilter || item.category === currentCategoryFilter;
      const query = currentSearchQuery.toLowerCase().trim();
      const matchSearch = !query || 
        (item.name && item.name.toLowerCase().includes(query)) ||
        (item.code && item.code.toLowerCase().includes(query)) ||
        (item.category && item.category.toLowerCase().includes(query)) ||
        (item.description && item.description.toLowerCase().includes(query));
      return matchCategory && matchSearch;
    });

    if (filtered.length === 0) {
      productGrid.innerHTML = `
        <div class="col-span-full py-16 text-center flex flex-col items-center justify-center gap-gutter-md bg-surface-container border border-outline rounded-lg">
          <span class="material-symbols-outlined text-4xl text-on-surface-variant" aria-hidden="true">inventory_2</span>
          <p class="font-headline text-title-lg text-on-surface">لا توجد منتجات مطابقة للبحث أو التصفية</p>
          <p class="font-body text-body-md text-on-surface-variant">جرّب اختيار فئة أخرى أو مسح نص البحث</p>
        </div>
      `;
      return;
    }

    productGrid.innerHTML = filtered.map(item => {
      const isLow = item.stock <= 3;
      const isZero = item.stock <= 0;
      const stockBadgeClass = isZero 
        ? "bg-surface-container-high text-on-surface-variant border border-outline" 
        : isLow 
          ? "bg-error-container text-on-error-container" 
          : "bg-secondary-container text-on-secondary-container";
      const stockBadgeText = isZero ? "غير متوفر" : isLow ? `مخزون منخفض: ${item.stock}` : `متوفر: ${item.stock}`;

      return `
        <article data-id="${item.id}" data-category="${item.categoryKey}" class="luxury-card h-full bg-surface-container border border-outline rounded-lg overflow-hidden flex flex-col justify-between">
          <div>
            <div class="relative aspect-square bg-surface-container-low overflow-hidden">
              <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover transition-transform duration-300 hover:scale-105" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'">
              <span class="absolute top-3 left-3 inline-flex items-center px-gutter-sm py-gutter-xs rounded-full ${stockBadgeClass} font-label text-label-md tabular-nums shadow-sm">
                ${stockBadgeText}
              </span>
            </div>
            <div class="p-gutter-md flex flex-col gap-gutter-xs">
              <header class="flex items-start justify-between gap-gutter-sm">
                <h3 class="font-headline text-title-md text-on-surface">${item.name}</h3>
                <span class="font-mono text-mono-md text-on-surface-variant tabular-nums font-semibold">${item.code}</span>
              </header>
              <p class="font-body text-body-md text-on-surface-variant line-clamp-2">${item.description || item.category}</p>
            </div>
          </div>
          <footer class="p-gutter-md pt-0 flex items-center justify-between gap-gutter-sm">
            <span class="font-headline text-title-lg text-primary tabular-nums">${formatSAR(item.price)}</span>
            <button type="button" data-action="quick-sale" data-id="${item.id}" ${isZero ? "disabled" : ""} class="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded-md ${isZero ? 'bg-surface-container-high opacity-50 cursor-not-allowed text-on-surface-variant' : 'bg-surface-container-high border border-outline text-on-surface hover:border-primary hover:text-primary'} font-label text-label-md transition-colors">
              <span class="material-symbols-outlined text-title-md ${isZero ? 'text-on-surface-variant' : 'text-primary'}" aria-hidden="true">point_of_sale</span>
              <span>${isZero ? 'نفذ المخزون' : 'تسجيل بيع'}</span>
            </button>
          </footer>
        </article>
      `;
    }).join("");
  }

  // الاستماع لتحديثات المخزن في الوقت الفعلي
  dataService.onInventoryUpdate((items) => {
    currentInventory = items;
    renderWarehouseSidebar(items);
    renderProductGrid(items);
    updateKPIs();
  });

  // فلترة الفئات
  if (filterPillsContainer) {
    const buttons = filterPillsContainer.querySelectorAll(".filter-pill");
    buttons.forEach(btn => {
      btn.addEventListener("click", () => {
        buttons.forEach(b => {
          b.classList.remove("bg-primary", "text-on-primary");
          b.classList.add("bg-surface-container", "border", "border-outline", "text-on-surface-variant");
        });
        btn.classList.add("bg-primary", "text-on-primary");
        btn.classList.remove("bg-surface-container", "border", "border-outline", "text-on-surface-variant");
        currentCategoryFilter = btn.getAttribute("data-category") || "all";
        renderProductGrid(currentInventory);
      });
    });
  }

  // البحث المباشر
  if (globalSearchInput) {
    globalSearchInput.addEventListener("input", (e) => {
      currentSearchQuery = e.target.value;
      renderProductGrid(currentInventory);
    });
  }

  // التعامل مع فتح وإغلاق درج إضافة البضاعة الواردة
  if (openIncomingBtn && incomingDrawer) {
    openIncomingBtn.addEventListener("click", () => incomingDrawer.showModal());
  }
  if (closeIncomingBtn && incomingDrawer) {
    closeIncomingBtn.addEventListener("click", () => incomingDrawer.close());
  }
  if (cancelIncomingBtn && incomingDrawer) {
    cancelIncomingBtn.addEventListener("click", () => incomingDrawer.close());
  }

  // إرسال نموذج إضافة بضاعة واردة
  if (incomingForm) {
    incomingForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const code = document.getElementById("incoming-code").value.trim();
      const category = document.getElementById("incoming-category").value;
      const qty = parseInt(document.getElementById("incoming-qty").value, 10) || 1;
      const cost = parseInt(document.getElementById("incoming-cost").value, 10) || 0;
      const price = parseInt(document.getElementById("incoming-price").value, 10) || 0;
      const nameInput = document.getElementById("incoming-name");
      const name = nameInput ? nameInput.value.trim() : "";

      try {
        await dataService.addIncomingStock({
          code,
          category,
          name: name || undefined,
          qty,
          cost,
          price
        });
        incomingDrawer.close();
        incomingForm.reset();
        showToast(`تمت إضافة ${qty} قطعة من الموديل ${code} بنجاح إلى فايربيز وتحديث المخزون!`);
      } catch (err) {
        alert("حدث خطأ أثناء إضافة البضاعة: " + err.message);
      }
    });
  }

  // التعامل مع النقر على زر تسجيل البيع لفتح النافذة
  if (productGrid) {
    productGrid.addEventListener("click", (e) => {
      const saleBtn = e.target.closest('[data-action="quick-sale"]');
      if (!saleBtn) return;
      const prodId = saleBtn.getAttribute("data-id");
      const product = currentInventory.find(p => p.id === prodId);
      if (!product || product.stock <= 0) return;

      activeSaleProduct = product;
      if (quickSaleModal) {
        saleProductImage.src = product.image;
        saleProductTitle.textContent = product.name;
        saleProductCode.textContent = product.code;
        saleProductStockBadge.textContent = `المتاح بالمخزن: ${product.stock} قطعة`;
        saleQtyInput.value = 1;
        saleQtyInput.max = product.stock;
        salePriceInput.value = product.price;

        const updateProfitPreview = () => {
          const qty = parseInt(saleQtyInput.value, 10) || 1;
          const sellingPrice = parseInt(salePriceInput.value, 10) || product.price;
          const profit = (sellingPrice - product.cost) * qty;
          saleProfitPreview.textContent = `+${formatSAR(profit)} (التكلفة: ${formatSAR(product.cost * qty)})`;
        };

        saleQtyInput.oninput = updateProfitPreview;
        salePriceInput.oninput = updateProfitPreview;
        updateProfitPreview();

        quickSaleModal.showModal();
      }
    });
  }

  if (closeSaleModalBtn && quickSaleModal) {
    closeSaleModalBtn.addEventListener("click", (e) => {
      e.preventDefault();
      quickSaleModal.close();
    });
  }
  if (cancelSaleModalBtn && quickSaleModal) {
    cancelSaleModalBtn.addEventListener("click", (e) => {
      e.preventDefault();
      quickSaleModal.close();
    });
  }
  if (quickSaleModal) {
    quickSaleModal.addEventListener("click", (e) => {
      if (e.target === quickSaleModal) quickSaleModal.close();
    });
  }
  if (incomingDrawer) {
    incomingDrawer.addEventListener("click", (e) => {
      if (e.target === incomingDrawer) incomingDrawer.close();
    });
  }

  // إرسال نموذج تسجيل البيع السريع
  if (saleForm) {
    saleForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!activeSaleProduct) return;

      const qty = parseInt(saleQtyInput.value, 10) || 1;
      const sellingPrice = parseInt(salePriceInput.value, 10) || activeSaleProduct.price;

      try {
        const saleRecord = await dataService.recordSale({
          productId: activeSaleProduct.id,
          code: activeSaleProduct.code,
          name: activeSaleProduct.name,
          category: activeSaleProduct.category,
          qty: qty,
          sellingPrice: sellingPrice
        });

        quickSaleModal.close();
        showToast(`تم تسجيل فاتورة بيع ${saleRecord.invoiceId} بربح صافي +${formatSAR(saleRecord.netProfit)}`);
      } catch (err) {
        alert("حدث خطأ أثناء تسجيل عملية البيع: " + err.message);
      }
    });
  }
});
