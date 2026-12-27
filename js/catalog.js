(function (global) {
  'use strict';

  var STORAGE_CATALOG_KEY = 'matthew_store_products_v1';
  var STORAGE_CART_KEY = 'matthew_store_cart_v1';
  var WA_NUMBER = '201003809019';

  /* Fallback catalog matches data/products.json so file:// and offline work seamlessly */
  var DEFAULT_PRODUCTS = [
    {
      id: 'tablecloth-cutlery-royal',
      category: 'tablecloth',
      trending: true,
      nameAr: 'طقم مفرش سفرة مطرز + كفر معالق وسكاكين',
      nameEn: 'Embroidered Dining Tablecloth & Cutlery Pouches Set',
      descAr: 'طقم سفرة فاخر من الكتان التركي المعالج ضد البقع مع تطريز كمبيوتر بارز وحواف مزخرفة، يأتيك مع طقم كفرات معالق وسكاكين مطرزة بنفس النقشة.',
      descEn: 'Stain-resistant Turkish linen dining tablecloth with computerized border embroidery, paired with matching embroidered fork and knife holder pouches.',
      materialAr: 'كتان تركي فاخر × خيوط حرير ومعدني',
      materialEn: 'Stain-resistant Linen × Silk & Metallic Thread',
      badgeAr: 'الأكثر طلباً',
      badgeEn: 'Best Seller',
      basePrice: 1450,
      image: './assets/prod-tablecloth-cutlery.jpg',
      colors: [
        { nameAr: 'أوف وايت × ذهبي وزمردي', nameEn: 'Ivory × Gold & Emerald', hex: '#E8DFCE', priceDelta: 0 },
        { nameAr: 'أبيض × زمردي', nameEn: 'White × Emerald', hex: '#1B5E48', priceDelta: 0 },
        { nameAr: 'بيج كافيه × برونز', nameEn: 'Latte Beige × Bronze', hex: '#C4AE92', priceDelta: 0 },
        { nameAr: 'فحمي × ذهبي', nameEn: 'Charcoal × Gold', hex: '#232826', priceDelta: 50 }
      ],
      sizes: [
        { labelAr: '6 كراسي (160×220 سم + 6 كفر معالق)', labelEn: '6 Chairs (160×220 cm + 6 Pouches)', priceDelta: 0 },
        { labelAr: '8 كراسي (160×260 سم + 8 كفر معالق)', labelEn: '8 Chairs (160×260 cm + 8 Pouches)', priceDelta: 350 },
        { labelAr: '12 كرسي عزومات (180×300 سم + 12 كفر)', labelEn: '12 Chairs Banquet (180×300 cm + 12 Pouches)', priceDelta: 750 }
      ],
      widths: [],
      lengths: []
    },
    {
      id: 'bed-runner-hotel',
      category: 'bed-runner',
      trending: true,
      nameAr: 'رانر سرير فندقي مطرز بالكمبيوتر',
      nameEn: 'Hotel-Style Embroidered Bed Runner',
      descAr: 'رانر سرير يمنح غرفة النوم لمسة فندقية راقية، مزود ببطانة تثبيت وتطريز هندسي ونباتي متقن يتحمل الغسيل المتكرر دون وبرة.',
      descEn: 'Hotel-grade embroidered bed scarf crafted with geometric and botanical stitch work, lined backing, and fade-resistant threads.',
      materialAr: 'كتان مبطن × خيوط بوليستر ثابتة اللون',
      materialEn: 'Lined Linen × Colorfast Polyester Thread',
      badgeAr: 'جودة فندقية',
      badgeEn: 'Hotel Grade',
      basePrice: 580,
      image: './assets/prod-bed-runner.jpg',
      colors: [
        { nameAr: 'كتان طبيعي × زمردي وذهبي', nameEn: 'Natural Linen × Emerald & Gold', hex: '#D9D0BE', priceDelta: 0 },
        { nameAr: 'أوف وايت × شامبين', nameEn: 'Ivory × Champagne', hex: '#F3EDE2', priceDelta: 0 },
        { nameAr: 'زمردي غامق × ذهبي', nameEn: 'Deep Emerald × Gold', hex: '#0F4C3A', priceDelta: 30 },
        { nameAr: 'كافيه × أوف وايت', nameEn: 'Mocha × Ivory', hex: '#9C856B', priceDelta: 0 }
      ],
      sizes: [
        { labelAr: 'مفرد / أطفال (50×180 سم)', labelEn: 'Single (50×180 cm)', priceDelta: 0 },
        { labelAr: 'كوين 160 سم (50×210 سم)', labelEn: 'Queen 160 cm (50×210 cm)', priceDelta: 120 },
        { labelAr: 'كينج 180–200 سم (55×240 سم)', labelEn: 'King 180–200 cm (55×240 cm)', priceDelta: 220 },
        { labelAr: 'طقم سوبر كينج + 2 كوشن (60×260 سم)', labelEn: 'Super King + 2 Cushions (60×260 cm)', priceDelta: 480 }
      ],
      widths: [],
      lengths: []
    },
    {
      id: 'table-runner-linen',
      category: 'table-runner',
      trending: true,
      nameAr: 'رانر سفرة كتان مطرز بشراشيب يدوية',
      nameEn: 'Embroidered Linen Dining Table Runner',
      descAr: 'رانر سفرة أنيق يبرز جمال الطاولة دون تغطيتها بالكامل، بتطريز حدود نباتي كثيف وشراشيب متناسقة على الأطراف.',
      descEn: 'Refined linen dining runner featuring dense botanical border embroidery and hand-knotted tassels along both ends.',
      materialAr: 'كتان طبيعي ثقيل × تطريز ساتان وتاتامي',
      materialEn: 'Heavy Natural Linen × Satin & Tatami Stitch',
      badgeAr: 'تصميم عصري',
      badgeEn: 'Atelier Pick',
      basePrice: 450,
      image: './assets/prod-table-runner.jpg',
      colors: [
        { nameAr: 'بيج كتان × ذهبي وزيتوني', nameEn: 'Beige Linen × Gold & Olive', hex: '#D8CEBC', priceDelta: 0 },
        { nameAr: 'أوف وايت × ذهبي', nameEn: 'Ivory × Gold', hex: '#F4EFE6', priceDelta: 0 },
        { nameAr: 'أسود × ذهبي معدني', nameEn: 'Obsidian × Metallic Gold', hex: '#1B201E', priceDelta: 40 },
        { nameAr: 'أبيض × زمردي', nameEn: 'White × Emerald', hex: '#FFFFFF', priceDelta: 0 }
      ],
      sizes: [
        { labelAr: 'ترابيزة 4 كراسي (40×160 سم)', labelEn: '4-Seater (40×160 cm)', priceDelta: 0 },
        { labelAr: 'ترابيزة 6 كراسي (40×200 سم)', labelEn: '6-Seater (40×200 cm)', priceDelta: 100 },
        { labelAr: 'ترابيزة 8 كراسي (45×240 سم)', labelEn: '8-Seater (45×240 cm)', priceDelta: 190 },
        { labelAr: 'جامبو 10–12 كرسي (45×280 سم)', labelEn: 'Banquet 10–12 (45×280 cm)', priceDelta: 280 }
      ],
      widths: [],
      lengths: []
    },
    {
      id: 'abaya-kinar-talli',
      category: 'kinar',
      trending: true,
      nameAr: 'كينار تطريز للعبايات والجلابيات (متعدد العرض والطول)',
      nameEn: 'Embroidered Abaya Kinar Trim (Custom Width & Length)',
      descAr: 'شريط كينار مطرز بدقة عالية لتركيب الأكمام وفتحة الصدر والظهر في العبايات والقفاطين، متاح بـ 4 مقاسات عرض وأطوال تبدأ من 3 متر حتى اللفة الكاملة للمصانع.',
      descEn: 'High-precision embroidered kinar ribbon for abaya sleeves, front plackets, and hems—available in 4 widths and lengths from 3m pieces to 25m wholesale rolls.',
      materialAr: 'تفتة وحرير × خيط قصب معدني لامع',
      materialEn: 'Taffeta & Silk Base × Metallic Zari Thread',
      badgeAr: 'متوفر جملة وقطاعي',
      badgeEn: 'Retail & Wholesale',
      basePrice: 210,
      image: './assets/prod-abaya-kinar.jpg',
      colors: [
        { nameAr: 'أسود × ذهبي معدني', nameEn: 'Black × Metallic Gold', hex: '#161918', priceDelta: 0 },
        { nameAr: 'زيتي زمردي × ذهبي', nameEn: 'Emerald × Gold', hex: '#1F4E3D', priceDelta: 0 },
        { nameAr: 'أوف وايت × شامبين', nameEn: 'Ivory × Champagne', hex: '#EAE3D2', priceDelta: 0 },
        { nameAr: 'أسود × فضي', nameEn: 'Black × Silver', hex: '#7E8487', priceDelta: 0 },
        { nameAr: 'نبيتي × ذهبي', nameEn: 'Burgundy × Gold', hex: '#5C1D24', priceDelta: 15 }
      ],
      sizes: [],
      widths: [
        { labelAr: 'عرض 3 سم (رفيع للأكمام)', labelEn: '3 cm Width (Sleeves)', priceDelta: 0 },
        { labelAr: 'عرض 5 سم (وسط للحواف)', labelEn: '5 cm Width (Placket)', priceDelta: 45 },
        { labelAr: 'عرض 8 سم (عريض فاخر)', labelEn: '8 cm Width (Wide Border)', priceDelta: 95 },
        { labelAr: 'عرض 12 سم (ملكي للظهر)', labelEn: '12 cm Width (Statement)', priceDelta: 160 }
      ],
      lengths: [
        { labelAr: '3 متر (يكفي عباية كاملة)', labelEn: '3 Meters (1 Abaya)', multiplier: 1 },
        { labelAr: '5 متر', labelEn: '5 Meters', multiplier: 1.6 },
        { labelAr: '10 متر', labelEn: '10 Meters', multiplier: 3.0 },
        { labelAr: '25 متر (لفة كاملة جملة)', labelEn: '25 Meters (Wholesale Roll)', multiplier: 6.8 }
      ]
    },
    {
      id: 'cutlery-pouches-set',
      category: 'tablecloth',
      trending: false,
      nameAr: 'طقم كفر معالق وشوك وسكاكين مطرز (منفصل)',
      nameEn: 'Embroidered Linen Cutlery Holder Set',
      descAr: 'حافظات معالق وشوك وسكاكين من الكتان المطرز لإضافة لمسة فخمة على السفرة، مناسبة للمنازل والفنادق والمطاعم الراقية.',
      descEn: 'Standalone embroidered linen cutlery pockets crafted for formal dining, hospitality, and catering presentations.',
      materialAr: 'كتان مبطن × حواف أوفرلوك نظيفة',
      materialEn: 'Lined Linen × Clean Overlock Trim',
      badgeAr: 'إكسسوار سفرة',
      badgeEn: 'Dining Accent',
      basePrice: 360,
      image: './assets/prod-tablecloth-cutlery.jpg',
      colors: [
        { nameAr: 'أوف وايت × ذهبي', nameEn: 'Ivory × Gold', hex: '#E8DFCE', priceDelta: 0 },
        { nameAr: 'أبيض × زمردي', nameEn: 'White × Emerald', hex: '#1B5E48', priceDelta: 0 },
        { nameAr: 'بيج × كافيه', nameEn: 'Beige × Mocha', hex: '#C4AE92', priceDelta: 0 }
      ],
      sizes: [
        { labelAr: 'طقم 6 كفرات (12×22 سم)', labelEn: 'Set of 6 (12×22 cm)', priceDelta: 0 },
        { labelAr: 'طقم 8 كفرات (12×22 سم)', labelEn: 'Set of 8 (12×22 cm)', priceDelta: 110 },
        { labelAr: 'طقم 12 كفر (12×22 سم)', labelEn: 'Set of 12 (12×22 cm)', priceDelta: 290 }
      ],
      widths: [],
      lengths: []
    }
  ];

  var CATEGORY_LABELS = {
    all: { ar: 'كل المنتجات', en: 'All Products' },
    tablecloth: { ar: 'مفرش سفرة وكفرات', en: 'Tablecloths & Cutlery' },
    'bed-runner': { ar: 'رانر سرير', en: 'Bed Runners' },
    'table-runner': { ar: 'رانر سفرة', en: 'Table Runners' },
    kinar: { ar: 'كينار عبايات', en: 'Abaya Kinar Trim' }
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function hasLocalOverride() {
    try {
      return localStorage.getItem(STORAGE_CATALOG_KEY) !== null;
    } catch (e) {
      return false;
    }
  }

  function getLocalCatalog() {
    try {
      var raw = localStorage.getItem(STORAGE_CATALOG_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {}
    return null;
  }

  function saveCatalogLocal(products) {
    try {
      localStorage.setItem(STORAGE_CATALOG_KEY, JSON.stringify(products));
      return true;
    } catch (e) {
      return false;
    }
  }

  function resetCatalogLocal() {
    try {
      localStorage.removeItem(STORAGE_CATALOG_KEY);
    } catch (e) {}
  }

  function fetchRemoteCatalog() {
    if (typeof fetch !== 'function' || global.location.protocol === 'file:') {
      return Promise.resolve(clone(DEFAULT_PRODUCTS));
    }
    return fetch('./data/products.json?v=' + Date.now(), { cache: 'no-store' })
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(function (data) {
        return Array.isArray(data) ? data : clone(DEFAULT_PRODUCTS);
      })
      .catch(function () {
        return clone(DEFAULT_PRODUCTS);
      });
  }

  function loadCatalog() {
    var local = getLocalCatalog();
    if (local) {
      return Promise.resolve(local);
    }
    return fetchRemoteCatalog();
  }

  function calcProductPrice(product, sel) {
    var base = Number(product.basePrice) || 0;
    var sizeDelta = 0;
    var widthDelta = 0;
    var colorDelta = 0;
    var multiplier = 1;
    var lengthDelta = 0;

    if (product.sizes && product.sizes.length && sel && typeof sel.sizeIdx === 'number') {
      var s = product.sizes[sel.sizeIdx];
      if (s) sizeDelta = Number(s.priceDelta) || 0;
    }
    if (product.widths && product.widths.length && sel && typeof sel.widthIdx === 'number') {
      var w = product.widths[sel.widthIdx];
      if (w) widthDelta = Number(w.priceDelta) || 0;
    }
    if (product.lengths && product.lengths.length && sel && typeof sel.lengthIdx === 'number') {
      var l = product.lengths[sel.lengthIdx];
      if (l) {
        multiplier = typeof l.multiplier === 'number' ? l.multiplier : 1;
        lengthDelta = Number(l.priceDelta) || 0;
      }
    }
    if (product.colors && product.colors.length && sel && typeof sel.colorIdx === 'number') {
      var c = product.colors[sel.colorIdx];
      if (c) colorDelta = Number(c.priceDelta) || 0;
    }

    var unit = Math.round((base + sizeDelta + widthDelta) * multiplier + lengthDelta + colorDelta);
    return Math.max(0, unit);
  }

  function formatVariantSummary(product, sel, lang) {
    var parts = [];
    var isEn = lang === 'en';
    if (product.sizes && product.sizes[sel.sizeIdx]) {
      var s = product.sizes[sel.sizeIdx];
      parts.push((isEn ? 'Size: ' : 'المقاس: ') + (isEn ? s.labelEn : s.labelAr));
    }
    if (product.widths && product.widths[sel.widthIdx]) {
      var w = product.widths[sel.widthIdx];
      parts.push((isEn ? 'Width: ' : 'العرض: ') + (isEn ? w.labelEn : w.labelAr));
    }
    if (product.lengths && product.lengths[sel.lengthIdx]) {
      var l = product.lengths[sel.lengthIdx];
      parts.push((isEn ? 'Length: ' : 'الطول: ') + (isEn ? l.labelEn : l.labelAr));
    }
    if (product.colors && product.colors[sel.colorIdx]) {
      var c = product.colors[sel.colorIdx];
      parts.push((isEn ? 'Color: ' : 'اللون: ') + (isEn ? c.nameEn : c.nameAr));
    }
    return parts.join(' • ');
  }

  function getCart() {
    try {
      var raw = localStorage.getItem(STORAGE_CART_KEY);
      var parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function saveCart(cart) {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cart));
    } catch (e) {}
  }

  function addToCart(item) {
    var cart = getCart();
    var existing = cart.find(function (c) { return c.key === item.key; });
    if (existing) {
      existing.qty += item.qty;
    } else {
      cart.push(item);
    }
    saveCart(cart);
    return cart;
  }

  function buildWhatsAppOrderUrl(cart, customer, lang) {
    var isEn = lang === 'en';
    var total = 0;
    var lines = [];

    if (isEn) {
      lines.push('Hello Matthew Embroidery Store, I would like to place an order:');
      lines.push('• Name: ' + (customer.name || 'New Customer'));
      if (customer.phone) lines.push('• Phone: ' + customer.phone);
      if (customer.city) lines.push('• Address / City: ' + customer.city);
      lines.push('');
      lines.push('Order Items:');
    } else {
      lines.push('مرحباً متجر مصنع ماثيو للتطريز، أرغب في تأكيد الطلب التالي:');
      lines.push('• الاسم: ' + (customer.name || 'عميل جديد'));
      if (customer.phone) lines.push('• الهاتف: ' + customer.phone);
      if (customer.city) lines.push('• المحافظة / العنوان: ' + customer.city);
      lines.push('');
      lines.push('المنتجات المطلوبة:');
    }

    cart.forEach(function (item, idx) {
      var lineTotal = item.unitPrice * item.qty;
      total += lineTotal;
      var title = isEn ? (item.nameEn || item.nameAr) : item.nameAr;
      var summary = isEn ? (item.variantEn || item.variantAr) : item.variantAr;
      var currency = isEn ? ' EGP' : ' ج.م';
      lines.push((idx + 1) + ') ' + title + ' × ' + item.qty + ' = ' + lineTotal + currency);
      if (summary) lines.push('   (' + summary + ')');
    });

    lines.push('');
    lines.push((isEn ? 'Estimated Total: ' : 'الإجمالي التقديري: ') + total + (isEn ? ' EGP' : ' ج.م'));
    if (customer.notes) {
      lines.push((isEn ? 'Notes: ' : 'ملاحظات: ') + customer.notes);
    }

    return 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));
  }

  function formatPrice(amount, lang) {
    var num = Number(amount) || 0;
    return num.toLocaleString(lang === 'en' ? 'en-US' : 'ar-EG') + (lang === 'en' ? ' EGP' : ' ج.م');
  }

  global.MatthewCatalog = {
    WA_NUMBER: WA_NUMBER,
    CATEGORY_LABELS: CATEGORY_LABELS,
    DEFAULT_PRODUCTS: DEFAULT_PRODUCTS,
    clone: clone,
    hasLocalOverride: hasLocalOverride,
    getLocalCatalog: getLocalCatalog,
    saveCatalogLocal: saveCatalogLocal,
    resetCatalogLocal: resetCatalogLocal,
    fetchRemoteCatalog: fetchRemoteCatalog,
    loadCatalog: loadCatalog,
    calcProductPrice: calcProductPrice,
    formatVariantSummary: formatVariantSummary,
    getCart: getCart,
    saveCart: saveCart,
    addToCart: addToCart,
    buildWhatsAppOrderUrl: buildWhatsAppOrderUrl,
    formatPrice: formatPrice
  };
})(window);
