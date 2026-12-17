/**
 * SLY SHOP – Storefront, Order System, Firebase Integration & Admin Dashboard
 * Zero-build ES Module compatible with GitHub Pages and AI Studio.
 */

// Firebase SDK modules (loaded via official CDN ESM in browser runtime)
let fb = {};

// ============================================================================
// CONSTANTS & PURE HELPER FUNCTIONS (Exported for Unit Testing)
// ============================================================================

export const AUTHORIZED_ADMIN_EMAILS = ['slyshopuk@gmail.com', 'gffsvgdc@gmail.com'];

// Salted SHA-256 digest of admin credentials (never store plaintext password in JS)
const ADMIN_CREDENTIAL_SALT = 'slyshop-salt-2026';
const ADMIN_CREDENTIAL_DIGEST =
  '3037d77cd310c67743d22e9f68cc9d1732416813e2c6106c38b0ddea36041076';

export const DEFAULT_BANNER = {
  id: 'default_banner',
  title: 'আভিজাত্য ও আধুনিক রুচির অনন্য সমন্বয়',
  subtitle: 'নতুন কালেকশন',
  imageUrl: './src/assets/images/slyshop_hero_banner_1797457461157.jpg',
  active: true,
  order: 0,
};

export const DEFAULT_SETTINGS = {
  storeName: 'SLY SHOP',
  whatsappNumber: '01343030051',
  insideDhakaCharge: 70,
  outsideDhakaCharge: 130,
  footerAbout:
    'SLY SHOP বাংলাদেশের অন্যতম বিশ্বস্ত ও প্রিমিয়াম ফ্যাশন ব্র্যান্ড। আধুনিক রুচি, আভিজাত্য এবং সর্বোচ্চ মানের কাপড়ের নিশ্চয়তায় আমরা অঙ্গীকারবদ্ধ।',
  footerAddress: 'সিলেট, মৌলভীবাজার, জুড়ী',
};

export const SAMPLE_COLLECTION = [
  {
    name: 'রয়েল আইভরি গোল্ড পাঞ্জাবি',
    category: 'ছেলেদের',
    price: 2850,
    discountPrice: 2450,
    imageUrl: './src/assets/images/product_panjabi_gold_1797457461341.jpg',
    images: [
      './src/assets/images/product_panjabi_gold_1797457461341.jpg',
      './src/assets/images/slyshop_hero_banner_1797457461157.jpg',
      './src/assets/images/product_kids_festive_1797457461255.jpg',
      './src/assets/images/product_kurti_beige_1797457460744.jpg',
    ],
    description:
      'উন্নত মানের অর্গানিক কটন-সিল্ক ফেব্রিকে তৈরি, কলার ও বুকের প্লেটে সূক্ষ্ম শ্যাম্পেন গোল্ড এমব্রয়ডারি কাজ। উৎসব ও বিশেষ যেকোনো আয়োজনের জন্য আরামদায়ক ও অভিজাত ফিটিং।',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['আইভরি গোল্ড', 'ক্রিম'],
    inStock: true,
  },
  {
    name: 'হ্যান্ডওভেন শ্যাম্পেন জামদানি শাড়ি',
    category: 'মেয়েদের',
    price: 6500,
    discountPrice: 5490,
    imageUrl: './src/assets/images/product_saree_champagne_1797457461411.jpg',
    images: [
      './src/assets/images/product_saree_champagne_1797457461411.jpg',
      './src/assets/images/slyshop_hero_banner_1797457461157.jpg',
      './src/assets/images/product_kurti_beige_1797457460744.jpg',
      './src/assets/images/product_panjabi_gold_1797457461341.jpg',
    ],
    description:
      'ঐতিহ্যবাহী হাতে বোনা শ্যাম্পেন গোল্ড জরি ও মসলিন সিল্ক মিশ্রিত প্রিমিয়াম জামদানি শাড়ি। হালকা ওজন ও নিখুঁত পাড়ের কাজ।',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['শ্যাম্পেন গোল্ড', 'আইভরি'],
    inStock: true,
  },
  {
    name: 'এলিগ্যান্ট গোল্ড এমব্রয়ডারি কুর্তি সেট',
    category: 'মেয়েদের',
    price: 3400,
    discountPrice: 2950,
    imageUrl: './src/assets/images/product_kurti_beige_1797457460744.jpg',
    images: [
      './src/assets/images/product_kurti_beige_1797457460744.jpg',
      './src/assets/images/product_saree_champagne_1797457461411.jpg',
      './src/assets/images/slyshop_hero_banner_1797457461157.jpg',
      './src/assets/images/product_kids_festive_1797457461255.jpg',
    ],
    description:
      'নরম সিল্ক-কটন কুর্তি, ম্যাচিং সালোয়ার এবং অর্গানজা দোপাট্টাসহ তিন পিস ডিজাইনার কালেকশন।',
    sizes: ['M', 'L', 'XL', 'XXL'],
    colors: ['ক্রিম বেইজ', 'হালকা গোল্ড'],
    inStock: true,
  },
  {
    name: 'জুনিয়র ফেস্টিভ পাঞ্জাবি ও কটি সেট',
    category: 'বাচ্চাদের',
    price: 1950,
    discountPrice: 1650,
    imageUrl: './src/assets/images/product_kids_festive_1797457461255.jpg',
    images: [
      './src/assets/images/product_kids_festive_1797457461255.jpg',
      './src/assets/images/product_panjabi_gold_1797457461341.jpg',
      './src/assets/images/slyshop_hero_banner_1797457461157.jpg',
      './src/assets/images/product_saree_champagne_1797457461411.jpg',
    ],
    description:
      'ছোট্ট সোনামণিদের জন্য আরামদায়ক আইভরি কটন পাঞ্জাবি ও শ্যাম্পেন গোল্ড জ্যাকার্ড কটির প্রিমিয়াম সেট।',
    sizes: ['M', 'L', 'XL'],
    colors: ['শ্যাম্পেন গোল্ড', 'আইভরি'],
    inStock: true,
  },
];

export const POLICY_CONTENT = {
  about: {
    title: 'About SLY SHOP',
    html: `
      <p><strong>SLY SHOP</strong> বাংলাদেশের অন্যতম বিশ্বস্ত ও প্রিমিয়াম ফ্যাশন ব্র্যান্ড। আধুনিক রুচি, আভিজাত্য এবং সর্বোচ্চ মানের কাপড়ের নিশ্চয়তায় আমরা অঙ্গীকারবদ্ধ।</p>
      <h3>আমাদের ঠিকানা</h3>
      <p>সিলেট, মৌলভীবাজার, জুড়ী — সারা বাংলাদেশে নির্ভরযোগ্য হোম ডেলিভারি সেবা।</p>
    `,
  },
  delivery: {
    title: 'Delivery Information',
    html: `
      <p>আমরা সারা বাংলাদেশের প্রতিটি জেলা ও উপজেলায় দ্রুত হোম ডেলিভারি প্রদান করি।</p>
      <h3>ডেলিভারি চার্জ ও সময়</h3>
      <p>ঢাকার ভিতরে: ৭০ টাকা (১–২ কর্মদিবস)<br/>ঢাকার বাইরে: ১৩০ টাকা (২–৪ কর্মদিবস)</p>
      <p>সম্পূর্ণ ক্যাশ অন ডেলিভারি (পণ্য হাতে পেয়ে মূল্য পরিশোধের সুবিধা)।</p>
    `,
  },
  return: {
    title: 'Return Policy',
    html: `
      <p>ডেলিভারিম্যানের সামনে পণ্য যাচাই করে নেওয়ার সুবিধা রয়েছে। সাইজ বা পণ্যে কোনো ত্রুটি থাকলে ডেলিভারির ৭ দিনের মধ্যে এক্সচেঞ্জ বা রিটার্ন করতে পারবেন।</p>
      <p>যোগাযোগ: <strong>01343030051</strong> (সকাল ১০টা – রাত ১০টা)।</p>
    `,
  },
  privacy: {
    title: 'Privacy Policy',
    html: `
      <p>ক্রেতাদের নাম, মোবাইল নাম্বার ও ডেলিভারি ঠিকানা শুধুমাত্র অর্ডার প্রক্রিয়াকরণ ও ডেলিভারির কাজে ব্যবহৃত হয়। আপনার কোনো ব্যক্তিগত তথ্য তৃতীয় পক্ষের সাথে শেয়ার করা হয় না।</p>
    `,
  },
  terms: {
    title: 'Terms & Conditions',
    html: `
      <p>SLY SHOP থেকে অর্ডার করার সময় সঠিক মোবাইল নাম্বার ও সম্পূর্ণ ঠিকানা প্রদান করুন। অর্ডার নিশ্চিত করার পর আমাদের প্রতিনিধি ফোন কলের মাধ্যমে কনফার্ম করে ডেলিভারি পাঠান।</p>
    `,
  },
};

export const OperationType = Object.freeze({
  CREATE: 'create',
  UPDATE: 'update',
  DELETE: 'delete',
  LIST: 'list',
  GET: 'get',
  WRITE: 'write',
});

export function computeScaledDimensions(width, height, maxWidth = 680, maxHeight = 680) {
  const w = Math.max(1, Number(width) || 1);
  const h = Math.max(1, Number(height) || 1);
  const ratio = Math.min(1, maxWidth / w, maxHeight / h);
  return {
    width: Math.max(1, Math.round(w * ratio)),
    height: Math.max(1, Math.round(h * ratio)),
  };
}

export function getProductImages(product) {
  const seen = new Set();
  const primary = String(product?.imageUrl || '').trim().slice(0, 150000);
  if (primary) seen.add(primary);
  if (Array.isArray(product?.images)) {
    for (const item of product.images) {
      const trimmed = String(item || '').trim().slice(0, 150000);
      if (trimmed) seen.add(trimmed);
    }
  }
  return Array.from(seen).slice(0, 8);
}

export function getEffectivePrice(product) {
  const price = Number(product?.price || 0);
  const discount = Number(product?.discountPrice || 0);
  if (discount > 0 && discount < price) {
    return discount;
  }
  return price;
}

export function calculateOrderTotals({
  unitPrice,
  quantity,
  deliveryZone,
  insideDhakaCharge = 70,
  outsideDhakaCharge = 130,
}) {
  const safePrice = Math.max(0, Number(unitPrice) || 0);
  const safeQty = Math.min(50, Math.max(1, Math.floor(Number(quantity) || 1)));
  const deliveryCharge =
    deliveryZone === 'inside_dhaka'
      ? Math.max(0, Number(insideDhakaCharge) || 0)
      : Math.max(0, Number(outsideDhakaCharge) || 0);
  const subtotal = safePrice * safeQty;
  const totalAmount = subtotal + deliveryCharge;
  return {
    unitPrice: safePrice,
    quantity: safeQty,
    deliveryCharge,
    subtotal,
    totalAmount,
  };
}

export function filterProducts(products, { category = 'সব', searchQuery = '' } = {}) {
  const q = String(searchQuery || '').trim().toLowerCase();
  return (products || []).filter((item) => {
    const matchesCategory = category === 'সব' || item.category === category;
    const matchesSearch =
      !q ||
      String(item.name || '').toLowerCase().includes(q) ||
      String(item.category || '').toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });
}

export function computeAdminStats(orders = [], products = []) {
  let pendingOrders = 0;
  let confirmedOrders = 0;
  let completedOrders = 0;
  let totalSales = 0;

  for (const order of orders) {
    if (order.status === 'নতুন অর্ডার') pendingOrders += 1;
    if (order.status === 'নিশ্চিত করা হয়েছে' || order.status === 'পাঠানো হয়েছে') {
      confirmedOrders += 1;
    }
    if (order.status === 'ডেলিভারি সম্পন্ন') completedOrders += 1;
    if (order.status !== 'বাতিল') {
      totalSales += Number(order.totalAmount || 0);
    }
  }

  return {
    totalProducts: products.length,
    totalOrders: orders.length,
    pendingOrders,
    confirmedOrders,
    completedOrders,
    totalSales,
  };
}

export function formatWhatsAppUrl(rawNumber) {
  const digits = String(rawNumber || '01343030051').replace(/[^\d]/g, '');
  if (!digits) return 'https://wa.me/8801343030051';
  if (digits.startsWith('880')) return `https://wa.me/${digits}`;
  if (digits.startsWith('0')) return `https://wa.me/88${digits}`;
  return `https://wa.me/${digits}`;
}

export function validateOrderPayload(payload) {
  const name = String(payload.customerName || '').trim();
  const phone = String(payload.phone || '').trim();
  const district = String(payload.district || '').trim();
  const thana = String(payload.thana || '').trim();
  const address = String(payload.address || '').trim();
  const size = String(payload.size || '').trim();
  const color = String(payload.color || '').trim();
  const qty = Math.floor(Number(payload.quantity) || 0);

  if (name.length < 2) return 'অনুগ্রহ করে আপনার সঠিক নাম লিখুন।';
  if (!/^[0-9+\-\s]{10,16}$/.test(phone)) {
    return 'অনুগ্রহ করে সঠিক ১১ সংখ্যার মোবাইল নাম্বার দিন (যেমন: 01XXXXXXXXX)।';
  }
  if (district.length < 2) return 'অনুগ্রহ করে আপনার জেলার নাম লিখুন।';
  if (thana.length < 2) return 'অনুগ্রহ করে আপনার থানা বা উপজেলার নাম লিখুন।';
  if (address.length < 5) return 'অনুগ্রহ করে সম্পূর্ণ ডেলিভারি ঠিকানা লিখুন।';
  if (!['M', 'L', 'XL', 'XXL'].includes(size)) return 'অনুগ্রহ করে সঠিক সাইজ নির্বাচন করুন।';
  if (!color) return 'অনুগ্রহ করে পছন্দের রং নির্বাচন করুন।';
  if (qty < 1 || qty > 50) return 'পরিমাণ ১ থেকে ৫০ এর মধ্যে হতে হবে।';

  return null;
}

export function generateUniqueId(prefix = 'id') {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}_${Date.now()}_${rand}`;
}

export function generateOrderCode() {
  const num = Math.floor(100000 + Math.random() * 900000);
  return `SLY-${num}`;
}

export async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export async function verifyAdminCredentialsHash(username, password) {
  const normalizedUser = String(username || '').trim();
  const normalizedPass = String(password || '');
  if (!normalizedUser || !normalizedPass) return false;
  const hash = await sha256Hex(`${ADMIN_CREDENTIAL_SALT}:${normalizedUser}:${normalizedPass}`);
  return hash === ADMIN_CREDENTIAL_DIGEST;
}

export function formatBDT(amount) {
  return `৳ ${Number(amount || 0).toLocaleString('en-US')}`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// ============================================================================
// BROWSER RUNTIME & FIREBASE APP
// ============================================================================

if (typeof document !== 'undefined') {
  initSlyShopApp();
}

async function initSlyShopApp() {
  const state = {
    firebaseConfig: null,
    app: null,
    auth: null,
    db: null,
    storage: null,
    googleProvider: null,
    authReady: false,
    firebaseUser: null,
    isPanelLoggedIn: sessionStorage.getItem('sly_admin_session') === '1',
    isAdminView: window.location.hash === '#admin',
    activeAdminTab: 'overview',
    products: [],
    productsLoaded: false,
    banners: [],
    orders: [],
    settings: { ...DEFAULT_SETTINGS },
    activeCategory: 'সব',
    searchQuery: '',
    bannerIndex: 0,
    bannerTimer: null,
    selectedProduct: null,
    cardImageIndex: {},
    detailImages: [],
    detailImageIndex: 0,
    adminProductImages: [],
    orderSize: 'M',
    orderColor: '',
    orderQty: 1,
    ordersUnsubscribe: null,
    isDemoPreview: new URLSearchParams(window.location.search).get('demo') === '1',
  };

  // --- DOM References ---
  const el = {
    toastContainer: document.getElementById('toast-container'),
    storefrontView: document.getElementById('storefront-view'),
    adminView: document.getElementById('admin-view'),
    headerStoreName: document.getElementById('header-store-name'),
    searchForm: document.getElementById('search-form'),
    searchInput: document.getElementById('product-search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    openAdminBtn: document.getElementById('open-admin-btn'),
    bannerSlides: document.getElementById('banner-slides'),
    bannerPrevBtn: document.getElementById('banner-prev-btn'),
    bannerNextBtn: document.getElementById('banner-next-btn'),
    bannerDots: document.getElementById('banner-dots'),
    categoryBtns: Array.from(document.querySelectorAll('.category-btn')),
    productsCountMeta: document.getElementById('products-count-meta'),
    resetFiltersBtn: document.getElementById('reset-filters-btn'),
    productsLoading: document.getElementById('products-loading'),
    productsEmpty: document.getElementById('products-empty'),
    emptyStateTitle: document.getElementById('empty-state-title'),
    emptyStateDesc: document.getElementById('empty-state-desc'),
    emptyResetBtn: document.getElementById('empty-reset-btn'),
    productsGrid: document.getElementById('products-grid'),
    footerStoreName: document.getElementById('footer-store-name'),
    footerAboutText: document.getElementById('footer-about-text'),
    footerAddressText: document.getElementById('footer-address-text'),
    footerInsideDhaka: document.getElementById('footer-inside-dhaka'),
    footerOutsideDhaka: document.getElementById('footer-outside-dhaka'),
    footerPhoneLink: document.getElementById('footer-phone-link'),
    footerWhatsappLink: document.getElementById('footer-whatsapp-link'),
    footerCopyBrand: document.getElementById('footer-copy-brand'),
    floatingWhatsappBtn: document.getElementById('floating-whatsapp-btn'),

    // Modals
    detailModal: document.getElementById('product-detail-modal'),
    closeDetailModal: document.getElementById('close-detail-modal'),
    detailImage: document.getElementById('detail-image'),
    detailImageFallback: document.getElementById('detail-image-fallback'),
    detailPrevImg: document.getElementById('detail-prev-img'),
    detailNextImg: document.getElementById('detail-next-img'),
    detailGalleryBar: document.getElementById('detail-gallery-bar'),
    detailImgCounter: document.getElementById('detail-img-counter'),
    detailThumbs: document.getElementById('detail-thumbs'),
    detailCategory: document.getElementById('detail-category'),
    detailTitle: document.getElementById('detail-modal-title'),
    detailPriceRow: document.getElementById('detail-price-row'),
    detailDescription: document.getElementById('detail-description'),
    detailSizes: document.getElementById('detail-sizes'),
    detailColors: document.getElementById('detail-colors'),
    detailOrderBtn: document.getElementById('detail-order-btn'),

    orderModal: document.getElementById('order-modal'),
    closeOrderModal: document.getElementById('close-order-modal'),
    orderFormContainer: document.getElementById('order-form-container'),
    orderConfirmationContainer: document.getElementById('order-confirmation-container'),
    orderProductImg: document.getElementById('order-product-img'),
    orderProductName: document.getElementById('order-product-name'),
    orderProductPrice: document.getElementById('order-product-price'),
    checkoutForm: document.getElementById('checkout-form'),
    orderName: document.getElementById('order-name'),
    orderPhone: document.getElementById('order-phone'),
    orderDistrict: document.getElementById('order-district'),
    orderThana: document.getElementById('order-thana'),
    orderAddress: document.getElementById('order-address'),
    orderSizeOptions: document.getElementById('order-size-options'),
    orderColorOptions: document.getElementById('order-color-options'),
    orderQtyInput: document.getElementById('order-quantity'),
    qtyMinusBtn: document.getElementById('qty-minus-btn'),
    qtyPlusBtn: document.getElementById('qty-plus-btn'),
    zoneInside: document.getElementById('zone-inside'),
    zoneOutside: document.getElementById('zone-outside'),
    formInsideCharge: document.getElementById('form-inside-charge'),
    formOutsideCharge: document.getElementById('form-outside-charge'),
    summaryQty: document.getElementById('summary-qty'),
    summarySubtotal: document.getElementById('summary-subtotal'),
    summaryDelivery: document.getElementById('summary-delivery'),
    summaryTotal: document.getElementById('summary-total'),
    orderFormError: document.getElementById('order-form-error'),
    submitOrderBtn: document.getElementById('submit-order-btn'),
    confirmOrderId: document.getElementById('confirm-order-id'),
    confirmProductName: document.getElementById('confirm-product-name'),
    confirmVariant: document.getElementById('confirm-variant'),
    confirmQty: document.getElementById('confirm-qty'),
    confirmAddress: document.getElementById('confirm-address'),
    confirmTotal: document.getElementById('confirm-total'),
    confirmationDoneBtn: document.getElementById('confirmation-done-btn'),

    policyModal: document.getElementById('policy-modal'),
    closePolicyModal: document.getElementById('close-policy-modal'),
    policyModalTitle: document.getElementById('policy-modal-title'),
    policyModalBody: document.getElementById('policy-modal-body'),

    // Admin DOM
    adminLoginSection: document.getElementById('admin-login-section'),
    adminDashboardSection: document.getElementById('admin-dashboard-section'),
    adminLoginForm: document.getElementById('admin-login-form'),
    adminUsername: document.getElementById('admin-username'),
    adminPassword: document.getElementById('admin-password'),
    adminLoginError: document.getElementById('admin-login-error'),
    googleAdminSigninBtn: document.getElementById('google-admin-signin-btn'),
    backToStoreFromLogin: document.getElementById('back-to-store-from-login'),
    adminNavBtns: Array.from(document.querySelectorAll('.admin-nav-btn')),
    adminTabPanels: Array.from(document.querySelectorAll('.admin-tab-panel')),
    adminAuthStatusText: document.getElementById('admin-auth-status-text'),
    adminViewStoreBtn: document.getElementById('admin-view-store-btn'),
    adminLogoutBtn: document.getElementById('admin-logout-btn'),
    adminGoogleLinkBanner: document.getElementById('admin-google-link-banner'),
    linkGoogleAdminBtn: document.getElementById('link-google-admin-btn'),
    seedSampleProductsBtn: document.getElementById('seed-sample-products-btn'),
    kpiTotalProducts: document.getElementById('kpi-total-products'),
    kpiTotalOrders: document.getElementById('kpi-total-orders'),
    kpiPendingOrders: document.getElementById('kpi-pending-orders'),
    kpiConfirmedOrders: document.getElementById('kpi-confirmed-orders'),
    kpiCompletedOrders: document.getElementById('kpi-completed-orders'),
    kpiTotalSales: document.getElementById('kpi-total-sales'),
    overviewRecentOrders: document.getElementById('overview-recent-orders'),

    adminProductForm: document.getElementById('admin-product-form'),
    productFormHeading: document.getElementById('product-form-heading'),
    cancelEditProductBtn: document.getElementById('cancel-edit-product-btn'),
    prodEditId: document.getElementById('prod-edit-id'),
    prodName: document.getElementById('prod-name'),
    prodCategory: document.getElementById('prod-category'),
    prodPrice: document.getElementById('prod-price'),
    prodDiscount: document.getElementById('prod-discount'),
    prodImageFile: document.getElementById('prod-image-file'),
    prodUploadStatus: document.getElementById('prod-upload-status'),
    prodImageUrl: document.getElementById('prod-image-url'),
    prodAddUrlBtn: document.getElementById('prod-add-url-btn'),
    prodGalleryCount: document.getElementById('prod-gallery-count'),
    prodGalleryPreview: document.getElementById('prod-gallery-preview'),
    prodColors: document.getElementById('prod-colors'),
    prodDesc: document.getElementById('prod-desc'),
    prodInstock: document.getElementById('prod-instock'),
    saveProductBtn: document.getElementById('save-product-btn'),
    adminProductsList: document.getElementById('admin-products-list'),

    adminBannerForm: document.getElementById('admin-banner-form'),
    bannerFormHeading: document.getElementById('banner-form-heading'),
    cancelEditBannerBtn: document.getElementById('cancel-edit-banner-btn'),
    bannerEditId: document.getElementById('banner-edit-id'),
    bannerTitleInput: document.getElementById('banner-title-input'),
    bannerSubtitleInput: document.getElementById('banner-subtitle-input'),
    bannerImageFile: document.getElementById('banner-image-file'),
    bannerUploadStatus: document.getElementById('banner-upload-status'),
    bannerImageUrl: document.getElementById('banner-image-url'),
    bannerActiveInput: document.getElementById('banner-active-input'),
    saveBannerBtn: document.getElementById('save-banner-btn'),
    adminBannersList: document.getElementById('admin-banners-list'),

    orderStatusFilter: document.getElementById('order-status-filter'),
    adminOrdersList: document.getElementById('admin-orders-list'),

    adminSettingsForm: document.getElementById('admin-settings-form'),
    setStoreName: document.getElementById('set-store-name'),
    setWhatsapp: document.getElementById('set-whatsapp'),
    setInsideDhaka: document.getElementById('set-inside-dhaka'),
    setOutsideDhaka: document.getElementById('set-outside-dhaka'),
    setFooterAbout: document.getElementById('set-footer-about'),
    setFooterAddress: document.getElementById('set-footer-address'),
    saveSettingsBtn: document.getElementById('save-settings-btn'),
    fbInfoProject: document.getElementById('fb-info-project'),
    fbInfoDb: document.getElementById('fb-info-db'),
    fbInfoBucket: document.getElementById('fb-info-bucket'),
  };

  function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast ${type === 'error' ? 'toast-error' : type === 'success' ? 'toast-success' : ''}`;
    toast.textContent = message;
    el.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.remove();
    }, 4200);
  }

  function isAuthorizedGoogleUser(user) {
    return Boolean(
      user &&
        user.emailVerified &&
        AUTHORIZED_ADMIN_EMAILS.includes(String(user.email || '').toLowerCase()),
    );
  }

  function handleFirestoreError(error, operationType, path) {
    const user = state.auth?.currentUser;
    const errInfo = {
      error: error instanceof Error ? error.message : String(error),
      authInfo: {
        userId: user?.uid ?? null,
        email: user?.email ?? null,
        emailVerified: user?.emailVerified ?? null,
        isAnonymous: user?.isAnonymous ?? null,
        tenantId: user?.tenantId ?? null,
        providerInfo:
          user?.providerData?.map((p) => ({
            providerId: p.providerId,
            email: p.email,
          })) || [],
      },
      operationType,
      path,
    };
    console.error('Firestore Error:', JSON.stringify(errInfo));
    throw new Error(JSON.stringify(errInfo));
  }

  // --- Firebase Initialization ---
  async function initFirebase() {
    try {
      const [appMod, authMod, fsMod, stMod] = await Promise.all([
        import(/* @vite-ignore */ 'https://www.gstatic.com/firebasejs/11.4.0/firebase-app.js'),
        import(/* @vite-ignore */ 'https://www.gstatic.com/firebasejs/11.4.0/firebase-auth.js'),
        import(/* @vite-ignore */ 'https://www.gstatic.com/firebasejs/11.4.0/firebase-firestore.js'),
        import(/* @vite-ignore */ 'https://www.gstatic.com/firebasejs/11.4.0/firebase-storage.js'),
      ]);
      fb = {
        ...appMod,
        ...authMod,
        ...fsMod,
        storageRef: stMod.ref,
        uploadBytes: stMod.uploadBytes,
        getDownloadURL: stMod.getDownloadURL,
        getStorage: stMod.getStorage,
      };

      let cfg = window.SLY_FIREBASE_CONFIG || null;
      if (!cfg) {
        const res = await fetch('./firebase-applet-config.json');
        if (res.ok) {
          cfg = await res.json();
        }
      }
      if (!cfg || !cfg.apiKey) {
        throw new Error('Firebase config missing');
      }
      state.firebaseConfig = cfg;
      state.app = fb.getApps().length ? fb.getApp() : fb.initializeApp(cfg);
      state.auth = fb.getAuth(state.app);
      state.db = fb.getFirestore(state.app, cfg.firestoreDatabaseId);
      state.storage = fb.getStorage(state.app);
      if (state.storage) {
        state.storage.maxUploadRetryTime = 3500;
      }
      state.googleProvider = new fb.GoogleAuthProvider();

      if (el.fbInfoProject) el.fbInfoProject.textContent = cfg.projectId || '—';
      if (el.fbInfoDb) el.fbInfoDb.textContent = cfg.firestoreDatabaseId || '(default)';
      if (el.fbInfoBucket) el.fbInfoBucket.textContent = cfg.storageBucket || '—';

      // Startup connection test
      testConnection();

      // Subscribe to Auth State
      fb.onAuthStateChanged(state.auth, async (user) => {
        state.authReady = true;
        if (user && !isAuthorizedGoogleUser(user)) {
          await fb.signOut(state.auth);
          state.firebaseUser = null;
          showToast(
            'অনুমোদিত Google অ্যাডমিন অ্যাকাউন্ট (slyshopuk@gmail.com) ছাড়া প্রবেশ অনুমোদিত নয়।',
            'error',
          );
          updateAdminAuthUI();
          return;
        }
        state.firebaseUser = user;
        updateAdminAuthUI();
        syncOrdersSubscription();
      });

      // Attach public storefront listeners
      attachStorefrontListeners();
    } catch (err) {
      console.error('Firebase initialization warning:', err);
      state.productsLoaded = true;
      if (state.isDemoPreview) {
        state.products = SAMPLE_COLLECTION.map((item, idx) => ({ id: `demo_${idx + 1}`, ...item }));
      }
      renderStorefront();
    }
  }

  async function testConnection() {
    if (!state.db) return;
    try {
      await fb.getDocFromServer(fb.doc(state.db, 'test', 'connection'));
    } catch (error) {
      if (error instanceof Error && error.message.includes('the client is offline')) {
        console.error('Please check your Firebase configuration.');
      }
    }
  }

  function attachStorefrontListeners() {
    if (!state.db) return;

    // 1. Products (real-time, bounded)
    const productsQuery = fb.query(
      fb.collection(state.db, 'products'),
      fb.orderBy('createdAt', 'desc'),
      fb.limit(50),
    );
    fb.onSnapshot(
      productsQuery,
      (snapshot) => {
        const docs = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        if (state.isDemoPreview) {
          const demoDocs = SAMPLE_COLLECTION.map((item, idx) => ({
            id: `demo_${idx + 1}`,
            ...item,
          }));
          state.products = [...docs, ...demoDocs];
        } else {
          state.products = docs;
        }
        state.productsLoaded = true;
        renderProducts();
        renderAdminProducts();
        renderAdminOverview();
      },
      (error) => {
        state.productsLoaded = true;
        renderProducts();
        try {
          handleFirestoreError(error, OperationType.LIST, 'products');
        } catch {
          // Logged with structured FirestoreErrorInfo
        }
      },
    );

    // 2. Banners (real-time, bounded)
    const bannersQuery = fb.query(
      fb.collection(state.db, 'banners'),
      fb.orderBy('order', 'asc'),
      fb.limit(20),
    );
    fb.onSnapshot(
      bannersQuery,
      (snapshot) => {
        state.banners = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        renderBanners();
        renderAdminBanners();
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'banners');
        } catch {
          // Logged
        }
      },
    );

    // 3. Store Settings (real-time single doc)
    fb.onSnapshot(
      fb.doc(state.db, 'settings', 'storeConfig'),
      (snap) => {
        if (snap.exists()) {
          state.settings = { ...DEFAULT_SETTINGS, ...snap.data() };
          applySettingsToUI();
        }
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.GET, 'settings/storeConfig');
        } catch {
          // Logged
        }
      },
    );
  }

  function syncOrdersSubscription() {
    if (state.ordersUnsubscribe) {
      state.ordersUnsubscribe();
      state.ordersUnsubscribe = null;
    }

    if (!state.db || !isAuthorizedGoogleUser(state.firebaseUser)) {
      state.orders = [];
      renderAdminOverview();
      renderAdminOrders();
      return;
    }

    const ordersQuery = fb.query(
      fb.collection(state.db, 'orders'),
      fb.orderBy('createdAt', 'desc'),
      fb.limit(100),
    );

    state.ordersUnsubscribe = fb.onSnapshot(
      ordersQuery,
      (snapshot) => {
        state.orders = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
        renderAdminOverview();
        renderAdminOrders();
      },
      (error) => {
        try {
          handleFirestoreError(error, OperationType.LIST, 'orders');
        } catch {
          // Logged
        }
      },
    );
  }

  // ============================================================================
  // RENDERING: STOREFRONT
  // ============================================================================

  function applySettingsToUI() {
    const s = state.settings;
    if (el.headerStoreName) el.headerStoreName.textContent = s.storeName;
    if (el.footerStoreName) el.footerStoreName.textContent = s.storeName;
    if (el.footerCopyBrand) el.footerCopyBrand.textContent = s.storeName;
    if (el.footerAboutText) el.footerAboutText.textContent = s.footerAbout;
    if (el.footerAddressText) el.footerAddressText.textContent = s.footerAddress;
    if (el.footerInsideDhaka) el.footerInsideDhaka.textContent = String(s.insideDhakaCharge);
    if (el.footerOutsideDhaka) el.footerOutsideDhaka.textContent = String(s.outsideDhakaCharge);
    if (el.formInsideCharge) el.formInsideCharge.textContent = String(s.insideDhakaCharge);
    if (el.formOutsideCharge) el.formOutsideCharge.textContent = String(s.outsideDhakaCharge);

    const waUrl = formatWhatsAppUrl(s.whatsappNumber);
    if (el.footerPhoneLink) {
      el.footerPhoneLink.textContent = s.whatsappNumber;
      el.footerPhoneLink.href = `tel:${s.whatsappNumber}`;
    }
    if (el.footerWhatsappLink) el.footerWhatsappLink.href = waUrl;
    if (el.floatingWhatsappBtn) el.floatingWhatsappBtn.href = waUrl;

    // Sync Settings form inputs
    if (el.setStoreName) el.setStoreName.value = s.storeName;
    if (el.setWhatsapp) el.setWhatsapp.value = s.whatsappNumber;
    if (el.setInsideDhaka) el.setInsideDhaka.value = String(s.insideDhakaCharge);
    if (el.setOutsideDhaka) el.setOutsideDhaka.value = String(s.outsideDhakaCharge);
    if (el.setFooterAbout) el.setFooterAbout.value = s.footerAbout;
    if (el.setFooterAddress) el.setFooterAddress.value = s.footerAddress;
  }

  function renderBanners() {
    const activeBanners = state.banners.filter((b) => b.active !== false);
    const list = activeBanners.length > 0 ? activeBanners : [DEFAULT_BANNER];
    if (state.bannerIndex >= list.length) state.bannerIndex = 0;

    el.bannerSlides.innerHTML = list
      .map(
        (b, idx) => `
      <article class="banner-slide ${idx === state.bannerIndex ? 'is-active' : ''}">
        <img
          src="${escapeHtml(b.imageUrl)}"
          alt="${escapeHtml(b.title || 'SLY SHOP প্রিমিয়াম ব্যানার')}"
          class="banner-image"
          referrerpolicy="no-referrer"
        />
        <div class="banner-scrim"></div>
        <div class="banner-caption">
          ${b.subtitle ? `<p class="banner-kicker">${escapeHtml(b.subtitle)}</p>` : ''}
          ${b.title ? `<h1 class="banner-title">${escapeHtml(b.title)}</h1>` : ''}
          <a href="#products-section" class="btn-champagne banner-cta">সংগ্রহ দেখুন</a>
        </div>
      </article>
    `,
      )
      .join('');

    const hasMultiple = list.length > 1;
    el.bannerPrevBtn.classList.toggle('hidden', !hasMultiple);
    el.bannerNextBtn.classList.toggle('hidden', !hasMultiple);
    el.bannerDots.classList.toggle('hidden', !hasMultiple);

    if (hasMultiple) {
      el.bannerDots.innerHTML = list
        .map(
          (_, idx) =>
            `<button type="button" class="banner-dot ${idx === state.bannerIndex ? 'is-active' : ''}" data-banner-dot="${idx}" aria-label="ব্যানার ${idx + 1}"></button>`,
        )
        .join('');
    } else {
      el.bannerDots.innerHTML = '';
    }

    if (state.bannerTimer) clearInterval(state.bannerTimer);
    if (hasMultiple) {
      state.bannerTimer = setInterval(() => {
        state.bannerIndex = (state.bannerIndex + 1) % list.length;
        renderBanners();
      }, 6000);
    }
  }

  function renderProducts() {
    if (!state.productsLoaded) {
      el.productsLoading.classList.remove('hidden');
      el.productsGrid.classList.add('hidden');
      el.productsEmpty.classList.add('hidden');
      return;
    }

    el.productsLoading.classList.add('hidden');
    const filtered = filterProducts(state.products, {
      category: state.activeCategory,
      searchQuery: state.searchQuery,
    });

    const isFiltered = state.activeCategory !== 'সব' || state.searchQuery.trim().length > 0;
    el.resetFiltersBtn.classList.toggle('hidden', !isFiltered);
    el.productsCountMeta.textContent =
      filtered.length > 0 ? `মোট ${filtered.length}টি প্রিমিয়াম পোশাক` : 'কোনো পোশাক প্রদর্শিত হচ্ছে না';

    if (filtered.length === 0) {
      el.productsGrid.classList.add('hidden');
      el.productsEmpty.classList.remove('hidden');

      if (state.products.length === 0) {
        el.emptyStateTitle.textContent = 'এখনো কোনো পণ্য যোগ করা হয়নি';
        el.emptyStateDesc.textContent =
          'শীঘ্রই আমাদের নতুন প্রিমিয়াম ফ্যাশন কালেকশন যুক্ত করা হবে।';
        el.emptyResetBtn.classList.add('hidden');
      } else {
        el.emptyStateTitle.textContent = 'এই অনুসন্ধানে কোনো পণ্য পাওয়া যায়নি';
        el.emptyStateDesc.textContent =
          'অন্য ক্যাটাগরি নির্বাচন করুন অথবা অনুসন্ধান শব্দ পরিবর্তন করে চেষ্টা করুন।';
        el.emptyResetBtn.classList.remove('hidden');
      }
      return;
    }

    el.productsEmpty.classList.add('hidden');
    el.productsGrid.classList.remove('hidden');

    el.productsGrid.innerHTML = filtered
      .map((p) => {
        const hasDiscount = Number(p.discountPrice) > 0 && Number(p.discountPrice) < Number(p.price);
        const effectivePrice = getEffectivePrice(p);
        const images = getProductImages(p);
        const activeIdx = Math.min(state.cardImageIndex[p.id] || 0, Math.max(0, images.length - 1));
        const activeSrc = images[activeIdx] || p.imageUrl;
        const hasMultiple = images.length > 1;
        return `
        <article class="product-card" data-product-id="${escapeHtml(p.id)}">
          <div class="product-media">
            <img
              src="${escapeHtml(activeSrc)}"
              alt="${escapeHtml(p.name)}"
              class="product-img"
              data-product-id="${escapeHtml(p.id)}"
              loading="lazy"
              referrerpolicy="no-referrer"
              onerror="this.classList.add('hidden'); this.nextElementSibling.classList.remove('hidden');"
            />
            <div class="image-fallback hidden">${escapeHtml(p.name)}</div>
            ${
              hasMultiple
                ? `
              <button
                type="button"
                class="card-img-nav-btn card-img-prev btn-card-img-prev"
                data-product-id="${escapeHtml(p.id)}"
                aria-label="${escapeHtml(p.name)} আগের ছবি"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>
              <button
                type="button"
                class="card-img-nav-btn card-img-next btn-card-img-next"
                data-product-id="${escapeHtml(p.id)}"
                aria-label="${escapeHtml(p.name)} পরের ছবি"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
              <div class="card-img-dots" aria-label="ছবি সংখ্যা">
                ${images
                  .map(
                    (_, idx) => `
                  <button
                    type="button"
                    class="card-img-dot ${idx === activeIdx ? 'is-active' : ''}"
                    data-product-id="${escapeHtml(p.id)}"
                    data-img-idx="${idx}"
                    aria-label="${escapeHtml(p.name)} ছবি ${idx + 1}"
                  ></button>
                `,
                  )
                  .join('')}
              </div>
            `
                : ''
            }
          </div>
          <div class="product-body">
            <p class="product-category-kicker">${escapeHtml(p.category)}</p>
            <h3 class="product-title">${escapeHtml(p.name)}</h3>
            <div class="product-price-wrap">
              <span class="price-current tabular-nums">${formatBDT(effectivePrice)}</span>
              ${
                hasDiscount
                  ? `<span class="price-original tabular-nums">${formatBDT(p.price)}</span>`
                  : ''
              }
            </div>
            <div class="product-actions">
              <button
                type="button"
                class="btn-outline-gold btn-detail"
                data-product-id="${escapeHtml(p.id)}"
                aria-label="${escapeHtml(p.name)} বিস্তারিত দেখুন"
              >
                বিস্তারিত দেখুন
              </button>
              <button
                type="button"
                class="btn-primary-gold btn-order"
                data-product-id="${escapeHtml(p.id)}"
                aria-label="${escapeHtml(p.name)} অর্ডার করুন"
              >
                অর্ডার করুন
              </button>
            </div>
          </div>
        </article>
      `;
      })
      .join('');
  }

  function renderStorefront() {
    applySettingsToUI();
    renderBanners();
    renderProducts();
  }

  // ============================================================================
  // MODALS: PRODUCT DETAILS, ORDER FORM & POLICY INFO
  // ============================================================================

  function renderDetailGallery() {
    const product = state.selectedProduct;
    if (!product) return;
    const images = state.detailImages.length ? state.detailImages : getProductImages(product);
    if (state.detailImageIndex >= images.length) state.detailImageIndex = 0;
    if (state.detailImageIndex < 0) state.detailImageIndex = Math.max(0, images.length - 1);

    const activeSrc = images[state.detailImageIndex] || product.imageUrl;
    el.detailImageFallback.classList.add('hidden');
    el.detailImage.classList.remove('hidden');
    el.detailImage.src = activeSrc;
    el.detailImage.alt = `${product.name} - ছবি ${state.detailImageIndex + 1}`;
    el.detailImage.onerror = () => {
      el.detailImage.classList.add('hidden');
      el.detailImageFallback.textContent = product.name;
      el.detailImageFallback.classList.remove('hidden');
    };

    const hasMultiple = images.length > 1;
    el.detailPrevImg.classList.toggle('hidden', !hasMultiple);
    el.detailNextImg.classList.toggle('hidden', !hasMultiple);
    el.detailGalleryBar.classList.toggle('hidden', !hasMultiple);
    el.detailThumbs.classList.toggle('hidden', !hasMultiple);

    if (hasMultiple) {
      el.detailImgCounter.textContent = `${state.detailImageIndex + 1} / ${images.length}`;
      el.detailThumbs.innerHTML = images
        .map(
          (url, idx) => `
        <button
          type="button"
          class="detail-thumb-btn ${idx === state.detailImageIndex ? 'is-active' : ''}"
          data-detail-img-idx="${idx}"
          aria-label="${escapeHtml(product.name)} ছবি ${idx + 1} দেখুন"
        >
          <img src="${escapeHtml(url)}" alt="${escapeHtml(product.name)} থাম্বনেইল ${idx + 1}" referrerpolicy="no-referrer" />
        </button>
      `,
        )
        .join('');
    } else {
      el.detailThumbs.innerHTML = '';
    }
  }

  function openDetailModal(productId, initialIndex = null) {
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;
    state.selectedProduct = product;
    state.detailImages = getProductImages(product);
    const startIdx =
      typeof initialIndex === 'number' ? initialIndex : state.cardImageIndex[productId] || 0;
    state.detailImageIndex = Math.max(0, Math.min(startIdx, Math.max(0, state.detailImages.length - 1)));
    renderDetailGallery();

    el.detailCategory.textContent = `${product.category} কালেকশন`;
    el.detailTitle.textContent = product.name;
    el.detailDescription.textContent =
      product.description || 'SLY SHOP-এর প্রিমিয়াম মানের কাপড় এবং নিখুঁত ডিজাইন।';

    const hasDiscount =
      Number(product.discountPrice) > 0 && Number(product.discountPrice) < Number(product.price);
    const effective = getEffectivePrice(product);
    el.detailPriceRow.innerHTML = `
      <span class="price-current tabular-nums" style="font-size:1.35rem;">${formatBDT(effective)}</span>
      ${
        hasDiscount
          ? `<span class="price-original tabular-nums" style="font-size:1rem;">${formatBDT(product.price)}</span>`
          : ''
      }
    `;

    const sizes = Array.isArray(product.sizes) && product.sizes.length ? product.sizes : ['M', 'L', 'XL', 'XXL'];
    const colors = Array.isArray(product.colors) && product.colors.length ? product.colors : ['আইভরি গোল্ড'];

    el.detailSizes.innerHTML = sizes
      .map((s) => `<span class="spec-chip">${escapeHtml(s)}</span>`)
      .join('');
    el.detailColors.innerHTML = colors
      .map((c) => `<span class="spec-chip">${escapeHtml(c)}</span>`)
      .join('');

    el.detailModal.classList.remove('hidden');
    el.closeDetailModal.focus();
  }

  function closeDetailModal() {
    el.detailModal.classList.add('hidden');
  }

  function openOrderModal(productId) {
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;
    state.selectedProduct = product;
    closeDetailModal();

    const effective = getEffectivePrice(product);
    el.orderProductImg.src = product.imageUrl;
    el.orderProductImg.alt = product.name;
    el.orderProductName.textContent = product.name;
    el.orderProductPrice.textContent = `একক মূল্য: ${formatBDT(effective)}`;

    // Reset form & confirmation state
    el.checkoutForm.reset();
    el.orderFormError.classList.add('hidden');
    el.orderFormContainer.classList.remove('hidden');
    el.orderConfirmationContainer.classList.add('hidden');

    // Sizes (M, L, XL, XXL)
    const availSizes = Array.isArray(product.sizes) && product.sizes.length ? product.sizes : ['M', 'L', 'XL', 'XXL'];
    state.orderSize = availSizes.includes('M') ? 'M' : availSizes[0];
    Array.from(el.orderSizeOptions.querySelectorAll('.option-btn')).forEach((btn) => {
      const sz = btn.getAttribute('data-size');
      const isAvail = availSizes.includes(sz);
      btn.disabled = !isAvail;
      btn.classList.toggle('is-selected', sz === state.orderSize);
    });

    // Colors
    const colors = Array.isArray(product.colors) && product.colors.length ? product.colors : ['আইভরি গোল্ড'];
    state.orderColor = colors[0];
    el.orderColorOptions.innerHTML = colors
      .map(
        (c, i) => `
      <button type="button" class="option-btn ${i === 0 ? 'is-selected' : ''}" data-color="${escapeHtml(c)}">
        ${escapeHtml(c)}
      </button>
    `,
      )
      .join('');

    state.orderQty = 1;
    el.orderQtyInput.value = '1';
    el.zoneOutside.checked = true;
    updateOrderSummaryUI();

    el.orderModal.classList.remove('hidden');
    el.orderName.focus();
  }

  function closeOrderModal() {
    el.orderModal.classList.add('hidden');
  }

  function updateOrderSummaryUI() {
    if (!state.selectedProduct) return;
    const unitPrice = getEffectivePrice(state.selectedProduct);
    const deliveryZone = el.zoneInside.checked ? 'inside_dhaka' : 'outside_dhaka';
    const totals = calculateOrderTotals({
      unitPrice,
      quantity: state.orderQty,
      deliveryZone,
      insideDhakaCharge: state.settings.insideDhakaCharge,
      outsideDhakaCharge: state.settings.outsideDhakaCharge,
    });

    el.summaryQty.textContent = String(totals.quantity);
    el.summarySubtotal.textContent = formatBDT(totals.subtotal);
    el.summaryDelivery.textContent = formatBDT(totals.deliveryCharge);
    el.summaryTotal.textContent = formatBDT(totals.totalAmount);
  }

  async function handleOrderSubmit(event) {
    event.preventDefault();
    if (!state.selectedProduct) return;

    el.orderFormError.classList.add('hidden');
    const deliveryZone = el.zoneInside.checked ? 'inside_dhaka' : 'outside_dhaka';
    const unitPrice = getEffectivePrice(state.selectedProduct);
    const totals = calculateOrderTotals({
      unitPrice,
      quantity: state.orderQty,
      deliveryZone,
      insideDhakaCharge: state.settings.insideDhakaCharge,
      outsideDhakaCharge: state.settings.outsideDhakaCharge,
    });

    const payload = {
      orderCode: generateOrderCode(),
      customerName: el.orderName.value.trim().slice(0, 100),
      phone: el.orderPhone.value.trim().slice(0, 16),
      district: el.orderDistrict.value.trim().slice(0, 80),
      thana: el.orderThana.value.trim().slice(0, 80),
      address: el.orderAddress.value.trim().slice(0, 400),
      productId: state.selectedProduct.id,
      productName: String(state.selectedProduct.name || '').slice(0, 140),
      productImage: String(state.selectedProduct.imageUrl || '').slice(0, 150000),
      size: state.orderSize,
      color: state.orderColor,
      quantity: totals.quantity,
      unitPrice: totals.unitPrice,
      deliveryZone,
      deliveryCharge: totals.deliveryCharge,
      totalAmount: totals.totalAmount,
      paymentMethod: 'ক্যাশ অন ডেলিভারি',
      status: 'নতুন অর্ডার',
    };

    const validationError = validateOrderPayload(payload);
    if (validationError) {
      el.orderFormError.textContent = validationError;
      el.orderFormError.classList.remove('hidden');
      return;
    }

    el.submitOrderBtn.disabled = true;
    el.submitOrderBtn.textContent = 'অর্ডার জমা হচ্ছে...';

    try {
      const orderId = generateUniqueId('ord');
      if (state.db && !String(payload.productId).startsWith('demo_')) {
        try {
          await fb.setDoc(fb.doc(state.db, 'orders', orderId), {
            ...payload,
            createdAt: fb.serverTimestamp(),
            updatedAt: fb.serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `orders/${orderId}`);
        }
      }

      // Show Bengali Confirmation Receipt
      el.confirmOrderId.textContent = payload.orderCode;
      el.confirmProductName.textContent = payload.productName;
      el.confirmVariant.textContent = `${payload.size} / ${payload.color}`;
      el.confirmQty.textContent = `${payload.quantity} টি`;
      el.confirmAddress.textContent = `${payload.address}, ${payload.thana}, ${payload.district}`;
      el.confirmTotal.textContent = formatBDT(payload.totalAmount);

      el.orderFormContainer.classList.add('hidden');
      el.orderConfirmationContainer.classList.remove('hidden');
      showToast('অর্ডার সফলভাবে সম্পন্ন হয়েছে!', 'success');
    } catch {
      el.orderFormError.textContent =
        'দুঃখিত, অর্ডার সংরক্ষণ করতে সমস্যা হয়েছে। অনুগ্রহ করে কিছুক্ষণ পর আবার চেষ্টা করুন।';
      el.orderFormError.classList.remove('hidden');
    } finally {
      el.submitOrderBtn.disabled = false;
      el.submitOrderBtn.textContent = 'অর্ডার নিশ্চিত করুন';
    }
  }

  function openPolicyModal(key) {
    const info = POLICY_CONTENT[key];
    if (!info) return;
    el.policyModalTitle.textContent = info.title;
    el.policyModalBody.innerHTML = info.html;
    el.policyModal.classList.remove('hidden');
    el.closePolicyModal.focus();
  }

  function closePolicyModal() {
    el.policyModal.classList.add('hidden');
  }

  // ============================================================================
  // ADMIN PANEL LOGIC
  // ============================================================================

  function setViewMode(isAdmin) {
    state.isAdminView = isAdmin;
    el.storefrontView.classList.toggle('hidden', isAdmin);
    el.adminView.classList.toggle('hidden', !isAdmin);
    if (isAdmin) {
      if (window.location.hash !== '#admin') {
        history.replaceState(null, '', '#admin');
      }
      updateAdminAuthUI();
    } else if (window.location.hash === '#admin') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  function updateAdminAuthUI() {
    const googleAdmin = isAuthorizedGoogleUser(state.firebaseUser);
    const hasAccess = state.isPanelLoggedIn || googleAdmin;

    el.adminLoginSection.classList.toggle('hidden', hasAccess);
    el.adminDashboardSection.classList.toggle('hidden', !hasAccess);

    if (hasAccess) {
      el.adminGoogleLinkBanner.classList.toggle('hidden', googleAdmin);
      el.adminAuthStatusText.textContent = googleAdmin
        ? `Google Admin: ${state.firebaseUser.email}`
        : 'লোকাল সেশন (admin)';

      el.seedSampleProductsBtn.classList.toggle(
        'hidden',
        !(googleAdmin && state.products.length === 0),
      );

      renderAdminOverview();
      renderAdminProducts();
      renderAdminBanners();
      renderAdminOrders();
    }
  }

  function switchAdminTab(tabName) {
    state.activeAdminTab = tabName;
    el.adminNavBtns.forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-admin-tab') === tabName);
    });
    el.adminTabPanels.forEach((panel) => {
      panel.classList.toggle('hidden', panel.id !== `admin-tab-${tabName}`);
    });
  }

  async function handleGoogleAdminSignIn() {
    if (!state.auth || !state.googleProvider) {
      showToast('Firebase Authentication এখনো প্রস্তুত নয়।', 'error');
      return;
    }
    try {
      const result = await fb.signInWithPopup(state.auth, state.googleProvider);
      if (!isAuthorizedGoogleUser(result.user)) {
        await fb.signOut(state.auth);
        showToast(
          'অনুমোদিত Google অ্যাডমিন অ্যাকাউন্ট (slyshopuk@gmail.com) দিয়ে লগইন করুন।',
          'error',
        );
        return;
      }
      state.isPanelLoggedIn = true;
      sessionStorage.setItem('sly_admin_session', '1');
      showToast('Google Admin হিসেবে সফলভাবে লগইন হয়েছে।', 'success');
      updateAdminAuthUI();
    } catch (err) {
      console.error('Google sign-in error:', err);
      showToast('Google সাইন-ইন সম্পন্ন হয়নি। অনুগ্রহ করে আবার চেষ্টা করুন।', 'error');
    }
  }

  function requireGoogleAdminWrite() {
    if (!isAuthorizedGoogleUser(state.firebaseUser)) {
      showToast(
        'Firestore ডাটাবেসে পরিবর্তনের জন্য অনুমোদিত Google অ্যাডমিন (slyshopuk@gmail.com) সংযুক্ত করুন।',
        'error',
      );
      return false;
    }
    return true;
  }

  async function compressImageToDataUrl(
    file,
    { maxWidth = 680, maxHeight = 680, maxChars = 75000 } = {},
  ) {
    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise((resolve, reject) => {
        const elImg = new Image();
        elImg.onload = () => resolve(elImg);
        elImg.onerror = () => reject(new Error('Image decode failed'));
        elImg.src = objectUrl;
      });

      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      let curMaxW = maxWidth;
      let curMaxH = maxHeight;
      for (let pass = 0; pass < 5; pass += 1) {
        const dims = computeScaledDimensions(
          img.naturalWidth || img.width,
          img.naturalHeight || img.height,
          curMaxW,
          curMaxH,
        );
        canvas.width = dims.width;
        canvas.height = dims.height;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, dims.width, dims.height);
        ctx.drawImage(img, 0, 0, dims.width, dims.height);

        for (const quality of [0.78, 0.64, 0.5, 0.38]) {
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          if (dataUrl.length <= maxChars) {
            return dataUrl;
          }
        }
        curMaxW = Math.max(180, Math.round(curMaxW * 0.7));
        curMaxH = Math.max(180, Math.round(curMaxH * 0.7));
      }

      return canvas.toDataURL('image/jpeg', 0.32);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  async function uploadImageToStorage(file, folder, statusEl, compressOpts = {}) {
    statusEl.textContent = 'ছবি প্রসেস ও আপলোড হচ্ছে...';
    if (state.storage && isAuthorizedGoogleUser(state.firebaseUser)) {
      try {
        const cleanName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
        const fileRef = fb.storageRef(state.storage, `${folder}/${Date.now()}_${cleanName}`);
        const uploadTask = fb.uploadBytes(fileRef, file).then(() => fb.getDownloadURL(fileRef));
        const timeout = new Promise((_, reject) =>
          setTimeout(() => reject(new Error('Storage upload timeout')), 4500),
        );
        const url = await Promise.race([uploadTask, timeout]);
        statusEl.textContent = 'ছবি সফলভাবে আপলোড হয়েছে!';
        return url;
      } catch (storageErr) {
        console.warn('Firebase Storage unavailable, compressing image directly:', storageErr);
      }
    }

    const optimizedDataUrl = await compressImageToDataUrl(file, compressOpts);
    statusEl.textContent = 'ছবি সফলভাবে প্রস্তুত ও যুক্ত হয়েছে!';
    return optimizedDataUrl;
  }

  function renderAdminOverview() {
    const stats = computeAdminStats(state.orders, state.products);
    el.kpiTotalProducts.textContent = String(stats.totalProducts);
    el.kpiTotalOrders.textContent = String(stats.totalOrders);
    el.kpiPendingOrders.textContent = String(stats.pendingOrders);
    el.kpiConfirmedOrders.textContent = String(stats.confirmedOrders);
    el.kpiCompletedOrders.textContent = String(stats.completedOrders);
    el.kpiTotalSales.textContent = formatBDT(stats.totalSales);

    el.seedSampleProductsBtn.classList.toggle(
      'hidden',
      !(isAuthorizedGoogleUser(state.firebaseUser) && state.products.length === 0),
    );

    if (state.orders.length === 0) {
      el.overviewRecentOrders.innerHTML =
        '<p class="setup-note">এখনো কোনো অর্ডার আসেনি। নতুন অর্ডার আসলে এখানে দেখা যাবে।</p>';
      return;
    }

    const recent = state.orders.slice(0, 6);
    el.overviewRecentOrders.innerHTML = `
      <table class="admin-table">
        <thead>
          <tr>
            <th>অর্ডার আইডি</th>
            <th>ক্রেতা</th>
            <th>পণ্য</th>
            <th>পরিমাণ</th>
            <th>মোট</th>
            <th>স্ট্যাটাস</th>
          </tr>
        </thead>
        <tbody>
          ${recent
            .map(
              (o) => `
            <tr>
              <td class="tabular-nums"><strong>${escapeHtml(o.orderCode)}</strong></td>
              <td>${escapeHtml(o.customerName)}<br/><small class="tabular-nums">${escapeHtml(o.phone)}</small></td>
              <td>${escapeHtml(o.productName)} (${escapeHtml(o.size)})</td>
              <td class="tabular-nums">${Number(o.quantity)}</td>
              <td class="tabular-nums"><strong>${formatBDT(o.totalAmount)}</strong></td>
              <td><span class="status-label-text">${escapeHtml(o.status)}</span></td>
            </tr>
          `,
            )
            .join('')}
        </tbody>
      </table>
    `;
  }

  function renderAdminProducts() {
    if (state.products.length === 0) {
      el.adminProductsList.innerHTML =
        '<p class="setup-note">এখনো কোনো পণ্য যোগ করা হয়নি। উপরের ফর্ম থেকে নতুন পণ্য যোগ করুন।</p>';
      return;
    }

    el.adminProductsList.innerHTML = state.products
      .map((p) => {
        const effective = getEffectivePrice(p);
        const imgCount = getProductImages(p).length;
        return `
        <div class="admin-item-card">
          <img src="${escapeHtml(p.imageUrl)}" alt="${escapeHtml(p.name)}" class="admin-item-thumb" referrerpolicy="no-referrer" />
          <div class="admin-item-info">
            <h3 class="admin-item-title">${escapeHtml(p.name)}</h3>
            <p class="admin-item-sub tabular-nums">
              ${escapeHtml(p.category)} · ${formatBDT(effective)}
              ${Number(p.discountPrice) > 0 && Number(p.discountPrice) < Number(p.price) ? `(আসল: ${formatBDT(p.price)})` : ''} · ${imgCount}টি ছবি
            </p>
            <div class="admin-item-actions">
              <button type="button" class="btn-outline-gold btn-sm admin-edit-product-btn" data-id="${escapeHtml(p.id)}">সম্পাদনা</button>
              <button type="button" class="btn-danger-outline btn-sm admin-delete-product-btn" data-id="${escapeHtml(p.id)}">মুছুন</button>
            </div>
          </div>
        </div>
      `;
      })
      .join('');
  }

  function renderAdminBanners() {
    if (state.banners.length === 0) {
      el.adminBannersList.innerHTML =
        '<p class="setup-note">কোনো কাস্টম ব্যানার যোগ করা হয়নি। বর্তমানে ডিফল্ট স্টুডিও ব্যানার প্রদর্শিত হচ্ছে।</p>';
      return;
    }

    el.adminBannersList.innerHTML = state.banners
      .map(
        (b) => `
      <div class="admin-banner-card">
        <img src="${escapeHtml(b.imageUrl)}" alt="${escapeHtml(b.title || 'Banner')}" class="admin-banner-preview" referrerpolicy="no-referrer" />
        <div class="admin-banner-body">
          <strong>${escapeHtml(b.title || 'শিরোনামহীন ব্যানার')}</strong>
          <span class="admin-item-sub">${b.active !== false ? 'সক্রিয়' : 'নিষ্ক্রিয়'}</span>
          <div class="admin-item-actions">
            <button type="button" class="btn-outline-gold btn-sm admin-edit-banner-btn" data-id="${escapeHtml(b.id)}">পরিবর্তন করুন</button>
            <button type="button" class="btn-danger-outline btn-sm admin-delete-banner-btn" data-id="${escapeHtml(b.id)}">মুছুন</button>
          </div>
        </div>
      </div>
    `,
      )
      .join('');
  }

  function renderAdminOrders() {
    const filterVal = el.orderStatusFilter?.value || 'সব';
    const list =
      filterVal === 'সব'
        ? state.orders
        : state.orders.filter((o) => o.status === filterVal);

    if (list.length === 0) {
      el.adminOrdersList.innerHTML = '<p class="setup-note">এই ক্যাটাগরিতে কোনো অর্ডার নেই।</p>';
      return;
    }

    const statuses = [
      'নতুন অর্ডার',
      'নিশ্চিত করা হয়েছে',
      'পাঠানো হয়েছে',
      'ডেলিভারি সম্পন্ন',
      'বাতিল',
    ];

    el.adminOrdersList.innerHTML = `
      <table class="admin-table">
        <thead>
          <tr>
            <th>অর্ডার আইডি</th>
            <th>ক্রেতার তথ্য</th>
            <th>সম্পূর্ণ ঠিকানা</th>
            <th>পণ্য ও বিবরণ</th>
            <th>মূল্য ও ডেলিভারি</th>
            <th>অর্ডার স্ট্যাটাস</th>
            <th>মুছুন</th>
          </tr>
        </thead>
        <tbody>
          ${list
            .map(
              (o) => `
            <tr>
              <td class="tabular-nums"><strong>${escapeHtml(o.orderCode)}</strong></td>
              <td>
                <strong>${escapeHtml(o.customerName)}</strong><br/>
                <span class="tabular-nums">${escapeHtml(o.phone)}</span><br/>
                <small>${escapeHtml(o.paymentMethod)}</small>
              </td>
              <td>
                ${escapeHtml(o.address)}<br/>
                <small>${escapeHtml(o.thana)}, ${escapeHtml(o.district)}</small>
              </td>
              <td>
                <strong>${escapeHtml(o.productName)}</strong><br/>
                <small>সাইজ: ${escapeHtml(o.size)} · রং: ${escapeHtml(o.color)} · পরিমাণ: ${Number(o.quantity)}</small>
              </td>
              <td class="tabular-nums">
                ডেলিভারি: ${formatBDT(o.deliveryCharge)}<br/>
                <strong>মোট: ${formatBDT(o.totalAmount)}</strong>
              </td>
              <td>
                <select class="order-status-select" data-order-id="${escapeHtml(o.id)}" aria-label="${escapeHtml(o.orderCode)} স্ট্যাটাস">
                  ${statuses
                    .map(
                      (st) =>
                        `<option value="${st}" ${o.status === st ? 'selected' : ''}>${st}</option>`,
                    )
                    .join('')}
                </select>
              </td>
              <td>
                <button type="button" class="btn-danger-outline btn-sm admin-delete-order-btn" data-id="${escapeHtml(o.id)}" aria-label="${escapeHtml(o.orderCode)} মুছুন">মুছুন</button>
              </td>
            </tr>
          `,
            )
            .join('')}
        </tbody>
      </table>
    `;
  }

  // ============================================================================
  // EVENT LISTENERS
  // ============================================================================

  // Search Bar
  el.searchForm.addEventListener('submit', (e) => e.preventDefault());
  el.searchInput.addEventListener('input', () => {
    state.searchQuery = el.searchInput.value;
    el.clearSearchBtn.classList.toggle('hidden', state.searchQuery.length === 0);
    renderProducts();
  });
  el.clearSearchBtn.addEventListener('click', () => {
    state.searchQuery = '';
    el.searchInput.value = '';
    el.clearSearchBtn.classList.add('hidden');
    renderProducts();
  });

  // Categories
  el.categoryBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeCategory = btn.getAttribute('data-category') || 'সব';
      el.categoryBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      renderProducts();
    });
  });

  const resetAllFilters = () => {
    state.activeCategory = 'সব';
    state.searchQuery = '';
    el.searchInput.value = '';
    el.clearSearchBtn.classList.add('hidden');
    el.categoryBtns.forEach((b) => {
      const active = b.getAttribute('data-category') === 'সব';
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
    });
    renderProducts();
  };
  el.resetFiltersBtn.addEventListener('click', resetAllFilters);
  el.emptyResetBtn.addEventListener('click', resetAllFilters);

  // Banner Navigation
  el.bannerPrevBtn.addEventListener('click', () => {
    const activeBanners = state.banners.filter((b) => b.active !== false);
    const len = activeBanners.length || 1;
    state.bannerIndex = (state.bannerIndex - 1 + len) % len;
    renderBanners();
  });
  el.bannerNextBtn.addEventListener('click', () => {
    const activeBanners = state.banners.filter((b) => b.active !== false);
    const len = activeBanners.length || 1;
    state.bannerIndex = (state.bannerIndex + 1) % len;
    renderBanners();
  });
  el.bannerDots.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-banner-dot]');
    if (!btn) return;
    state.bannerIndex = Number(btn.getAttribute('data-banner-dot') || 0);
    renderBanners();
  });

  function setCardSlide(productId, nextIndex) {
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;
    const images = getProductImages(product);
    if (images.length <= 1) return;
    const normalized = ((nextIndex % images.length) + images.length) % images.length;
    state.cardImageIndex[productId] = normalized;

    const card = el.productsGrid.querySelector(`.product-card[data-product-id="${CSS.escape(productId)}"]`);
    if (!card) return;
    const imgEl = card.querySelector('.product-img');
    const fallbackEl = card.querySelector('.image-fallback');
    if (imgEl) {
      imgEl.classList.remove('hidden');
      if (fallbackEl) fallbackEl.classList.add('hidden');
      imgEl.src = images[normalized];
    }
    card.querySelectorAll('.card-img-dot').forEach((dot, idx) => {
      dot.classList.toggle('is-active', idx === normalized);
    });
  }

  // Product Grid Actions (Gallery Slide + Detail + Order)
  el.productsGrid.addEventListener('click', (e) => {
    const prevBtn = e.target.closest('.btn-card-img-prev');
    if (prevBtn) {
      const id = prevBtn.getAttribute('data-product-id');
      setCardSlide(id, (state.cardImageIndex[id] || 0) - 1);
      return;
    }
    const nextBtn = e.target.closest('.btn-card-img-next');
    if (nextBtn) {
      const id = nextBtn.getAttribute('data-product-id');
      setCardSlide(id, (state.cardImageIndex[id] || 0) + 1);
      return;
    }
    const dotBtn = e.target.closest('.card-img-dot');
    if (dotBtn) {
      const id = dotBtn.getAttribute('data-product-id');
      const idx = Number(dotBtn.getAttribute('data-img-idx') || 0);
      setCardSlide(id, idx);
      return;
    }
    const cardImg = e.target.closest('.product-img');
    if (cardImg) {
      openDetailModal(cardImg.getAttribute('data-product-id'));
      return;
    }
    const detailBtn = e.target.closest('.btn-detail');
    if (detailBtn) {
      openDetailModal(detailBtn.getAttribute('data-product-id'));
      return;
    }
    const orderBtn = e.target.closest('.btn-order');
    if (orderBtn) {
      openOrderModal(orderBtn.getAttribute('data-product-id'));
    }
  });

  // Detail Modal Controls & Gallery Navigation
  el.closeDetailModal.addEventListener('click', closeDetailModal);
  el.detailModal.addEventListener('click', (e) => {
    if (e.target === el.detailModal) closeDetailModal();
  });
  el.detailPrevImg.addEventListener('click', () => {
    if (!state.detailImages.length) return;
    state.detailImageIndex =
      (state.detailImageIndex - 1 + state.detailImages.length) % state.detailImages.length;
    renderDetailGallery();
  });
  el.detailNextImg.addEventListener('click', () => {
    if (!state.detailImages.length) return;
    state.detailImageIndex = (state.detailImageIndex + 1) % state.detailImages.length;
    renderDetailGallery();
  });
  el.detailThumbs.addEventListener('click', (e) => {
    const thumbBtn = e.target.closest('[data-detail-img-idx]');
    if (!thumbBtn) return;
    state.detailImageIndex = Number(thumbBtn.getAttribute('data-detail-img-idx') || 0);
    renderDetailGallery();
  });
  el.detailOrderBtn.addEventListener('click', () => {
    if (state.selectedProduct) {
      openOrderModal(state.selectedProduct.id);
    }
  });

  // Order Modal Controls
  el.closeOrderModal.addEventListener('click', closeOrderModal);
  el.confirmationDoneBtn.addEventListener('click', closeOrderModal);
  el.orderModal.addEventListener('click', (e) => {
    if (e.target === el.orderModal) closeOrderModal();
  });

  el.orderSizeOptions.addEventListener('click', (e) => {
    const btn = e.target.closest('.option-btn');
    if (!btn || btn.disabled) return;
    state.orderSize = btn.getAttribute('data-size') || 'M';
    Array.from(el.orderSizeOptions.querySelectorAll('.option-btn')).forEach((b) =>
      b.classList.toggle('is-selected', b === btn),
    );
  });

  el.orderColorOptions.addEventListener('click', (e) => {
    const btn = e.target.closest('.option-btn');
    if (!btn) return;
    state.orderColor = btn.getAttribute('data-color') || '';
    Array.from(el.orderColorOptions.querySelectorAll('.option-btn')).forEach((b) =>
      b.classList.toggle('is-selected', b === btn),
    );
  });

  el.qtyMinusBtn.addEventListener('click', () => {
    state.orderQty = Math.max(1, state.orderQty - 1);
    el.orderQtyInput.value = String(state.orderQty);
    updateOrderSummaryUI();
  });
  el.qtyPlusBtn.addEventListener('click', () => {
    state.orderQty = Math.min(50, state.orderQty + 1);
    el.orderQtyInput.value = String(state.orderQty);
    updateOrderSummaryUI();
  });
  el.orderQtyInput.addEventListener('input', () => {
    state.orderQty = Math.min(50, Math.max(1, Math.floor(Number(el.orderQtyInput.value) || 1)));
    updateOrderSummaryUI();
  });

  el.zoneInside.addEventListener('change', updateOrderSummaryUI);
  el.zoneOutside.addEventListener('change', updateOrderSummaryUI);
  el.orderDistrict.addEventListener('input', () => {
    const val = el.orderDistrict.value.trim().toLowerCase();
    if (val === 'ঢাকা' || val === 'dhaka') {
      el.zoneInside.checked = true;
      updateOrderSummaryUI();
    }
  });
  el.checkoutForm.addEventListener('submit', handleOrderSubmit);

  // Footer Policy Links
  document.querySelectorAll('.footer-info-link').forEach((btn) => {
    btn.addEventListener('click', () => openPolicyModal(btn.getAttribute('data-policy')));
  });
  el.closePolicyModal.addEventListener('click', closePolicyModal);
  el.policyModal.addEventListener('click', (e) => {
    if (e.target === el.policyModal) closePolicyModal();
  });

  // Escape key closes modals; ArrowLeft/ArrowRight switches gallery photo
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDetailModal();
      closeOrderModal();
      closePolicyModal();
    } else if (!el.detailModal.classList.contains('hidden') && state.detailImages.length > 1) {
      if (e.key === 'ArrowLeft') {
        state.detailImageIndex =
          (state.detailImageIndex - 1 + state.detailImages.length) % state.detailImages.length;
        renderDetailGallery();
      } else if (e.key === 'ArrowRight') {
        state.detailImageIndex = (state.detailImageIndex + 1) % state.detailImages.length;
        renderDetailGallery();
      }
    }
  });

  // Admin Navigation & Auth
  el.openAdminBtn.addEventListener('click', () => setViewMode(true));
  el.backToStoreFromLogin.addEventListener('click', () => setViewMode(false));
  el.adminViewStoreBtn.addEventListener('click', () => setViewMode(false));

  window.addEventListener('hashchange', () => {
    setViewMode(window.location.hash === '#admin');
  });

  el.adminLoginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    el.adminLoginError.classList.add('hidden');
    const valid = await verifyAdminCredentialsHash(
      el.adminUsername.value,
      el.adminPassword.value,
    );
    if (!valid) {
      el.adminLoginError.textContent = 'ভুল ইউজারনেম অথবা পাসওয়ার্ড।';
      el.adminLoginError.classList.remove('hidden');
      return;
    }
    state.isPanelLoggedIn = true;
    sessionStorage.setItem('sly_admin_session', '1');
    el.adminPassword.value = '';
    showToast('অ্যাডমিন প্যানেলে স্বাগতম!', 'success');
    updateAdminAuthUI();
  });

  el.googleAdminSigninBtn.addEventListener('click', handleGoogleAdminSignIn);
  el.linkGoogleAdminBtn.addEventListener('click', handleGoogleAdminSignIn);

  el.adminLogoutBtn.addEventListener('click', async () => {
    state.isPanelLoggedIn = false;
    sessionStorage.removeItem('sly_admin_session');
    if (state.auth?.currentUser) {
      await fb.signOut(state.auth);
    }
    showToast('সফলভাবে লগআউট সম্পন্ন হয়েছে।');
    updateAdminAuthUI();
  });

  el.adminNavBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      switchAdminTab(btn.getAttribute('data-admin-tab'));
    });
  });

  // Seed Sample Collection (explicit admin action only)
  el.seedSampleProductsBtn.addEventListener('click', async () => {
    if (!requireGoogleAdminWrite()) return;
    el.seedSampleProductsBtn.disabled = true;
    try {
      for (const item of SAMPLE_COLLECTION) {
        const id = generateUniqueId('prod');
        await fb.setDoc(fb.doc(state.db, 'products', id), {
          ...item,
          createdAt: fb.serverTimestamp(),
          updatedAt: fb.serverTimestamp(),
        });
      }
      showToast('৪টি নমুনা প্রিমিয়াম পোশাক সফলভাবে যোগ করা হয়েছে!', 'success');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, 'products');
      } catch {
        showToast('নমুনা পণ্য যোগ করতে সমস্যা হয়েছে।', 'error');
      }
    } finally {
      el.seedSampleProductsBtn.disabled = false;
    }
  });

  function renderAdminProductGallery() {
    el.prodGalleryCount.textContent = String(state.adminProductImages.length);
    if (state.adminProductImages.length === 0) {
      el.prodGalleryPreview.innerHTML =
        '<p class="admin-gallery-empty">এখনো কোনো ছবি যোগ করা হয়নি। উপরে থেকে ফাইল আপলোড করুন অথবা ছবির URL/প্রিসেট যোগ করুন।</p>';
      return;
    }

    el.prodGalleryPreview.innerHTML = state.adminProductImages
      .map(
        (url, idx) => `
      <div class="admin-gallery-item ${idx === 0 ? 'is-primary' : ''}">
        <img src="${escapeHtml(url)}" alt="গ্যালারি ছবি ${idx + 1}" class="admin-gallery-thumb" referrerpolicy="no-referrer" />
        <div class="admin-gallery-meta">
          <span>${idx === 0 ? 'মূল ছবি (#1)' : `ছবি #${idx + 1}`}</span>
        </div>
        <div class="admin-gallery-actions">
          ${
            idx > 0
              ? `<button type="button" class="admin-gallery-mini-btn btn-gallery-primary" data-idx="${idx}">মূল করুন</button>`
              : ''
          }
          <button type="button" class="admin-gallery-mini-btn is-remove btn-gallery-remove" data-idx="${idx}">মুছুন</button>
        </div>
      </div>
    `,
      )
      .join('');
  }

  function addAdminProductImage(rawUrl, { silentDuplicate = false } = {}) {
    const clean = String(rawUrl || '').trim().slice(0, 150000);
    if (!clean) return false;
    if (state.adminProductImages.includes(clean)) {
      if (!silentDuplicate) showToast('এই ছবিটি ইতোমধ্যে গ্যালারিতে যোগ করা আছে।');
      return false;
    }
    if (state.adminProductImages.length >= 8) {
      showToast('সর্বোচ্চ ৮টি ছবি যোগ করা যাবে।', 'error');
      return false;
    }
    state.adminProductImages.push(clean);
    renderAdminProductGallery();
    return true;
  }

  // Product Form Upload & URL Add
  el.prodAddUrlBtn.addEventListener('click', () => {
    const url = el.prodImageUrl.value.trim();
    if (!url) {
      showToast('অনুগ্রহ করে আগে একটি ছবির URL লিখুন।', 'error');
      el.prodImageUrl.focus();
      return;
    }
    if (addAdminProductImage(url)) {
      el.prodImageUrl.value = '';
      showToast('ছবি গ্যালারিতে যোগ হয়েছে।', 'success');
    }
  });

  el.prodImageUrl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      el.prodAddUrlBtn.click();
    }
  });

  el.prodGalleryPreview.addEventListener('click', (e) => {
    const primaryBtn = e.target.closest('.btn-gallery-primary');
    if (primaryBtn) {
      const idx = Number(primaryBtn.getAttribute('data-idx'));
      if (idx > 0 && idx < state.adminProductImages.length) {
        const [picked] = state.adminProductImages.splice(idx, 1);
        state.adminProductImages.unshift(picked);
        renderAdminProductGallery();
      }
      return;
    }
    const removeBtn = e.target.closest('.btn-gallery-remove');
    if (removeBtn) {
      const idx = Number(removeBtn.getAttribute('data-idx'));
      if (idx >= 0 && idx < state.adminProductImages.length) {
        state.adminProductImages.splice(idx, 1);
        renderAdminProductGallery();
      }
    }
  });

  el.prodImageFile.addEventListener('change', async () => {
    const files = Array.from(el.prodImageFile.files || []);
    if (files.length === 0) return;
    const remainingSlots = Math.max(0, 8 - state.adminProductImages.length);
    if (remainingSlots === 0) {
      showToast('সর্বোচ্চ ৮টি ছবি ইতোমধ্যে যোগ করা হয়েছে।', 'error');
      el.prodImageFile.value = '';
      return;
    }
    const queue = files.slice(0, remainingSlots);
    let uploadedCount = 0;
    try {
      for (const file of queue) {
        const url = await uploadImageToStorage(file, 'products', el.prodUploadStatus, {
          maxWidth: 680,
          maxHeight: 680,
          maxChars: 75000,
        });
        if (url && addAdminProductImage(url, { silentDuplicate: true })) {
          uploadedCount += 1;
        }
      }
      if (uploadedCount > 0) {
        el.prodUploadStatus.textContent = `${uploadedCount}টি ছবি সফলভাবে গ্যালারিতে যুক্ত হয়েছে!`;
        showToast(`${uploadedCount}টি ছবি গ্যালারিতে যুক্ত হয়েছে!`, 'success');
      }
    } catch (err) {
      console.error('Image processing error:', err);
      el.prodUploadStatus.textContent = 'দুঃখিত, এই ছবি ফরম্যাটটি পড়া যায়নি — JPG/PNG ছবি বা URL ব্যবহার করুন';
      showToast('ছবি পড়া যায়নি, অনুগ্রহ করে JPG বা PNG ছবি দিন।', 'error');
    } finally {
      el.prodImageFile.value = '';
    }
  });

  function resetProductForm() {
    el.prodEditId.value = '';
    el.adminProductForm.reset();
    el.prodDiscount.value = '0';
    el.prodColors.value = 'আইভরি গোল্ড, শ্যাম্পেন, ক্রিম';
    el.prodInstock.checked = true;
    state.adminProductImages = [];
    el.prodUploadStatus.textContent = 'ফোন বা কম্পিউটার থেকে একসাথে ৩–৪টি (সর্বোচ্চ ৮টি) ছবি নির্বাচন করুন';
    renderAdminProductGallery();
    el.productFormHeading.textContent = 'নতুন পণ্য যোগ করুন';
    el.saveProductBtn.textContent = 'পণ্য সেভ করুন';
    el.cancelEditProductBtn.classList.add('hidden');
  }
  el.cancelEditProductBtn.addEventListener('click', resetProductForm);
  renderAdminProductGallery();

  el.adminProductForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!requireGoogleAdminWrite()) return;

    const pendingUrl = el.prodImageUrl.value.trim();
    if (pendingUrl) {
      addAdminProductImage(pendingUrl, { silentDuplicate: true });
      el.prodImageUrl.value = '';
    }

    const selectedSizes = Array.from(
      document.querySelectorAll('input[name="prod-size"]:checked'),
    ).map((i) => i.value);
    const colors = el.prodColors.value
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .slice(0, 12);

    const price = Number(el.prodPrice.value);
    const discountPrice = Number(el.prodDiscount.value || 0);
    const name = el.prodName.value.trim().slice(0, 120);
    const galleryImages = [...state.adminProductImages].slice(0, 8);
    const imageUrl = galleryImages[0] || '';

    if (!name || !imageUrl || !(price > 0) || discountPrice > price || selectedSizes.length === 0 || colors.length === 0) {
      showToast('সকল পণ্যের তথ্য, মূল্য এবং কমপক্ষে একটি ছবি, সাইজ ও রং সঠিকভাবে দিন।', 'error');
      return;
    }

    const editId = el.prodEditId.value;
    const productId = editId || generateUniqueId('prod');
    el.saveProductBtn.disabled = true;

    try {
      const existing = state.products.find((p) => p.id === editId);
      const docData = {
        name,
        category: el.prodCategory.value,
        price,
        discountPrice,
        imageUrl,
        images: galleryImages,
        description: el.prodDesc.value.trim().slice(0, 2000),
        sizes: selectedSizes,
        colors,
        inStock: el.prodInstock.checked,
        createdAt: editId && existing?.createdAt ? existing.createdAt : fb.serverTimestamp(),
        updatedAt: fb.serverTimestamp(),
      };

      await fb.setDoc(fb.doc(state.db, 'products', productId), docData);
      showToast(editId ? 'পণ্য আপডেট হয়েছে!' : 'নতুন পণ্য যোগ হয়েছে!', 'success');
      resetProductForm();
    } catch (err) {
      try {
        handleFirestoreError(err, editId ? OperationType.UPDATE : OperationType.CREATE, `products/${productId}`);
      } catch {
        showToast('পণ্য সংরক্ষণ করা যায়নি।', 'error');
      }
    } finally {
      el.saveProductBtn.disabled = false;
    }
  });

  el.adminProductsList.addEventListener('click', async (e) => {
    const editBtn = e.target.closest('.admin-edit-product-btn');
    if (editBtn) {
      const p = state.products.find((item) => item.id === editBtn.getAttribute('data-id'));
      if (!p) return;
      el.prodEditId.value = p.id;
      el.prodName.value = p.name;
      el.prodCategory.value = p.category;
      el.prodPrice.value = String(p.price);
      el.prodDiscount.value = String(p.discountPrice || 0);
      el.prodImageUrl.value = '';
      state.adminProductImages = getProductImages(p);
      renderAdminProductGallery();
      el.prodColors.value = (p.colors || []).join(', ');
      el.prodDesc.value = p.description || '';
      el.prodInstock.checked = p.inStock !== false;
      document.querySelectorAll('input[name="prod-size"]').forEach((cb) => {
        cb.checked = (p.sizes || []).includes(cb.value);
      });
      el.productFormHeading.textContent = 'পণ্য সম্পাদনা করুন';
      el.saveProductBtn.textContent = 'আপডেট সেভ করুন';
      el.cancelEditProductBtn.classList.remove('hidden');
      el.prodName.focus();
      return;
    }

    const delBtn = e.target.closest('.admin-delete-product-btn');
    if (delBtn) {
      if (!requireGoogleAdminWrite()) return;
      const id = delBtn.getAttribute('data-id');
      try {
        await fb.deleteDoc(fb.doc(state.db, 'products', id));
        showToast('পণ্য মুছে ফেলা হয়েছে।', 'success');
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.DELETE, `products/${id}`);
        } catch {
          showToast('পণ্য মুছতে সমস্যা হয়েছে।', 'error');
        }
      }
    }
  });

  // Banner Form
  document.querySelectorAll('[data-banner-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      el.bannerImageUrl.value = btn.getAttribute('data-banner-preset') || '';
    });
  });

  el.bannerImageFile.addEventListener('change', async () => {
    const file = el.bannerImageFile.files?.[0];
    if (!file) return;
    try {
      const url = await uploadImageToStorage(file, 'banners', el.bannerUploadStatus, {
        maxWidth: 1080,
        maxHeight: 640,
        maxChars: 145000,
      });
      if (url) {
        el.bannerImageUrl.value = url;
        showToast('ব্যানার ছবি প্রস্তুত হয়েছে!', 'success');
      }
    } catch {
      el.bannerUploadStatus.textContent = 'ছবি পড়া যায়নি — JPG/PNG বা ছবির URL দিন';
      showToast('ব্যানার ছবি প্রসেস করা যায়নি।', 'error');
    } finally {
      el.bannerImageFile.value = '';
    }
  });

  function resetBannerForm() {
    el.bannerEditId.value = '';
    el.adminBannerForm.reset();
    el.bannerActiveInput.checked = true;
    el.bannerFormHeading.textContent = 'নতুন ব্যানার যোগ বা পরিবর্তন করুন';
    el.cancelEditBannerBtn.classList.add('hidden');
  }
  el.cancelEditBannerBtn.addEventListener('click', resetBannerForm);

  el.adminBannerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!requireGoogleAdminWrite()) return;
    const imageUrl = el.bannerImageUrl.value.trim().slice(0, 250000);
    if (!imageUrl) {
      showToast('অনুগ্রহ করে ব্যানার ছবির URL দিন বা আপলোড করুন।', 'error');
      return;
    }
    const editId = el.bannerEditId.value;
    const bannerId = editId || generateUniqueId('banner');
    el.saveBannerBtn.disabled = true;

    try {
      const existing = state.banners.find((b) => b.id === editId);
      await fb.setDoc(fb.doc(state.db, 'banners', bannerId), {
        title: el.bannerTitleInput.value.trim().slice(0, 120),
        subtitle: el.bannerSubtitleInput.value.trim().slice(0, 240),
        imageUrl,
        active: el.bannerActiveInput.checked,
        order: existing?.order ?? state.banners.length,
        createdAt: editId && existing?.createdAt ? existing.createdAt : fb.serverTimestamp(),
        updatedAt: fb.serverTimestamp(),
      });
      showToast('ব্যানার সফলভাবে সংরক্ষণ হয়েছে!', 'success');
      resetBannerForm();
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, `banners/${bannerId}`);
      } catch {
        showToast('ব্যানার সেভ করতে সমস্যা হয়েছে।', 'error');
      }
    } finally {
      el.saveBannerBtn.disabled = false;
    }
  });

  el.adminBannersList.addEventListener('click', async (e) => {
    const editBtn = e.target.closest('.admin-edit-banner-btn');
    if (editBtn) {
      const b = state.banners.find((item) => item.id === editBtn.getAttribute('data-id'));
      if (!b) return;
      el.bannerEditId.value = b.id;
      el.bannerTitleInput.value = b.title || '';
      el.bannerSubtitleInput.value = b.subtitle || '';
      el.bannerImageUrl.value = b.imageUrl || '';
      el.bannerActiveInput.checked = b.active !== false;
      el.bannerFormHeading.textContent = 'ব্যানার পরিবর্তন করুন';
      el.cancelEditBannerBtn.classList.remove('hidden');
      return;
    }

    const delBtn = e.target.closest('.admin-delete-banner-btn');
    if (delBtn) {
      if (!requireGoogleAdminWrite()) return;
      const id = delBtn.getAttribute('data-id');
      try {
        await fb.deleteDoc(fb.doc(state.db, 'banners', id));
        showToast('ব্যানার মুছে ফেলা হয়েছে।', 'success');
      } catch (err) {
        try {
          handleFirestoreError(err, OperationType.DELETE, `banners/${id}`);
        } catch {
          showToast('ব্যানার মুছতে সমস্যা হয়েছে।', 'error');
        }
      }
    }
  });

  // Orders Management
  el.orderStatusFilter.addEventListener('change', renderAdminOrders);
  el.adminOrdersList.addEventListener('change', async (e) => {
    const select = e.target.closest('.order-status-select');
    if (!select) return;
    if (!requireGoogleAdminWrite()) return;
    const orderId = select.getAttribute('data-order-id');
    const status = select.value;
    try {
      await fb.updateDoc(fb.doc(state.db, 'orders', orderId), {
        status,
        updatedAt: fb.serverTimestamp(),
      });
      showToast('অর্ডার স্ট্যাটাস আপডেট হয়েছে!', 'success');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.UPDATE, `orders/${orderId}`);
      } catch {
        showToast('স্ট্যাটাস আপডেট করতে সমস্যা হয়েছে।', 'error');
      }
    }
  });

  el.adminOrdersList.addEventListener('click', async (e) => {
    const delBtn = e.target.closest('.admin-delete-order-btn');
    if (!delBtn) return;
    if (!requireGoogleAdminWrite()) return;
    const orderId = delBtn.getAttribute('data-id');
    try {
      await fb.deleteDoc(fb.doc(state.db, 'orders', orderId));
      showToast('অর্ডার মুছে ফেলা হয়েছে।', 'success');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.DELETE, `orders/${orderId}`);
      } catch {
        showToast('অর্ডার মুছতে সমস্যা হয়েছে।', 'error');
      }
    }
  });

  // Website Settings Form
  el.adminSettingsForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!requireGoogleAdminWrite()) return;
    el.saveSettingsBtn.disabled = true;

    try {
      await fb.setDoc(fb.doc(state.db, 'settings', 'storeConfig'), {
        storeName: el.setStoreName.value.trim().slice(0, 80) || 'SLY SHOP',
        whatsappNumber: el.setWhatsapp.value.trim().slice(0, 20) || '01343030051',
        insideDhakaCharge: Math.max(0, Number(el.setInsideDhaka.value) || 0),
        outsideDhakaCharge: Math.max(0, Number(el.setOutsideDhaka.value) || 0),
        footerAbout: el.setFooterAbout.value.trim().slice(0, 500),
        footerAddress: el.setFooterAddress.value.trim().slice(0, 200),
        updatedAt: fb.serverTimestamp(),
      });
      showToast('ওয়েবসাইট সেটিংস সংরক্ষণ হয়েছে!', 'success');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.WRITE, 'settings/storeConfig');
      } catch {
        showToast('সেটিংস সংরক্ষণ করতে সমস্যা হয়েছে।', 'error');
      }
    } finally {
      el.saveSettingsBtn.disabled = false;
    }
  });

  // Boot App
  setViewMode(state.isAdminView);
  renderStorefront();
  await initFirebase();
      }
