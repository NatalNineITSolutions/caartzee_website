/**
 * Complete Caartzee Developer V2 Commerce API Catalog
 * Includes every externally exposed endpoint, required scopes, auth modes,
 * query/path parameters, request body examples, response shapes, and @caartzee/storefront-sdk snippets.
 */

export type V2AuthMode = 'publishable_or_secret' | 'customer_required' | 'confidential_only';
export type V2RateTier = 'read' | 'write' | 'auth' | 'checkout';

export interface V2EndpointCatalogEntry {
  id: string;
  method: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';
  /** Relative to /api/developer/v2 */
  path: string;
  fullPath: string;
  tag: string;
  summary: string;
  requiredScope: string;
  authMode: V2AuthMode;
  rateTier: V2RateTier;
  idempotent?: boolean;
  sdkMethod?: string;
  headers: Array<{ name: string; required: boolean; description: string }>;
  pathParams?: Array<{ name: string; type: string; description: string }>;
  queryParams?: Array<{ name: string; type: string; required?: boolean; description: string }>;
  requestBody?: Record<string, unknown>;
  responseExample?: Record<string, unknown>;
}

const BASE_HEADERS = [
  { name: 'X-Caartzee-Key', required: true, description: 'Publishable key (cz_pk_...) for mobile/browser apps or confidential key (cz_live_...) for servers.' },
  { name: 'X-Caartzee-Store', required: true, description: 'Authorized merchant store domain (e.g. dots.caartzee.com) or tenant ID.' },
];

const CUSTOMER_HEADERS = [
  ...BASE_HEADERS,
  { name: 'X-Customer-Token', required: true, description: 'Customer JWT obtained from POST /api/developer/v2/login or /signup.' },
];

function ep(
  def: Omit<V2EndpointCatalogEntry, 'fullPath' | 'headers'> & { extraHeaders?: V2EndpointCatalogEntry['headers'] },
): V2EndpointCatalogEntry {
  const baseHeaders = def.authMode === 'customer_required' ? CUSTOMER_HEADERS : BASE_HEADERS;
  return {
    ...def,
    fullPath: `/api/developer/v2${def.path}`,
    headers: [...baseHeaders, ...(def.extraHeaders || [])],
  };
}

export const CAARTZEE_V2_API_CATALOG: V2EndpointCatalogEntry[] = [
  // ─── Store Configuration & Branding ─────────────────────────────────────────
  ep({
    id: 'getBootstrap', method: 'GET', path: '/bootstrap', tag: 'Store',
    summary: 'Get store bootstrap configuration (branding, currency, payment, features, customCode CSS/JS). Automatically cached on window.__CAARTZEE_BOOTSTRAP__ by @caartzee/storefront-sdk.',
    requiredScope: 'storefront.branding.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.store.bootstrap()',
    responseExample: {
      store: { name: 'Dots Store', domain: 'dots.caartzee.com', logo: 'https://cdn.caartzee.com/logo.png', currency: 'INR', currency_symbol: '₹' },
      customCode: { customCss: 'body { scroll-behavior: smooth; }', customJs: '', hasCustomCss: true, hasCustomJs: false },
    },
  }),
  ep({
    id: 'getCustomCode', method: 'GET', path: '/custom-code', tag: 'Store',
    summary: 'Get merchant Custom CSS and Custom JS snippets for storefront injection (cached on window.__CAARTZEE_CUSTOM_CODE__)',
    requiredScope: 'storefront.branding.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.store.customCode()',
    responseExample: {
      success: true,
      customCss: '.hero { letter-spacing: 0.02em; }',
      customJs: 'console.log("Store custom JS loaded");',
      hasCustomCss: true,
      hasCustomJs: true,
    },
  }),
  ep({
    id: 'getSiteSettings', method: 'GET', path: '/site/settings', tag: 'Store',
    summary: 'Get public storefront site settings (logo, favicon, contact info, social links)',
    requiredScope: 'storefront.branding.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.store.settings()',
    responseExample: { site_title: 'Dots Store', site_logo: 'https://cdn.caartzee.com/logo.png', contact_email: 'support@dots.caartzee.com' },
  }),
  ep({
    id: 'getCurrencySymbol', method: 'GET', path: '/site-currency-symbol', tag: 'Store',
    summary: 'Get store currency code, symbol, and decimal formatting',
    requiredScope: 'storefront.branding.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.store.currencySymbol()',
    responseExample: { symbol: '₹', code: 'INR', position: 'left' },
  }),
  ep({
    id: 'getMobileSliders', method: 'GET', path: '/mobile-slider', tag: 'Store',
    summary: 'Get mobile app hero sliders (images, titles, CTA links)',
    requiredScope: 'storefront.branding.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.store.mobileSliders()',
    responseExample: { data: [{ id: 1, title: 'Summer Sale', description: 'Up to 40% off', image: 'https://cdn.caartzee.com/slide1.jpg', button_text: 'Shop Now', url: '/products' }] },
  }),
  ep({
    id: 'getMobileIntro', method: 'GET', path: '/mobile-intro', tag: 'Store',
    summary: 'Get mobile app onboarding intro screens',
    requiredScope: 'storefront.branding.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.store.mobileIntro()',
    responseExample: { data: [{ id: 1, title: 'Fast Delivery', description: 'Delivered in 24h', image: 'https://cdn.caartzee.com/intro1.png' }] },
  }),
  ep({
    id: 'getLanguages', method: 'GET', path: '/site/languages', tag: 'Store',
    summary: 'List enabled storefront languages',
    requiredScope: 'storefront.branding.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.request("GET", "/site/languages")',
    responseExample: { data: [{ code: 'en', name: 'English', direction: 'ltr', is_default: true }] },
  }),
  ep({
    id: 'subscribeNewsletter', method: 'POST', path: '/newsletter/subscribe', tag: 'Store',
    summary: 'Subscribe an email address to the store newsletter',
    requiredScope: 'storefront.branding.read', authMode: 'publishable_or_secret', rateTier: 'write',
    sdkMethod: 'await commerce.request("POST", "/newsletter/subscribe", { body: { email } })',
    requestBody: { email: 'shopper@example.com' },
    responseExample: { success: true, message: 'Subscribed successfully' },
  }),

  // ─── Products & Search ──────────────────────────────────────────────────────
  ep({
    id: 'listProducts', method: 'GET', path: '/product', tag: 'Products',
    summary: 'List store products with pagination, category, price, and sort filters',
    requiredScope: 'storefront.products.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.products.list({ page: 1, per_page: 20, sort: "new" })',
    queryParams: [
      { name: 'page', type: 'integer', description: 'Page number (default 1)' },
      { name: 'per_page', type: 'integer', description: 'Items per page (max 50)' },
      { name: 'category_id', type: 'string', description: 'Filter by category ID' },
      { name: 'sort', type: 'string', description: 'Sort order: new | price_asc | price_desc | avg_rating' },
    ],
    responseExample: {
      data: [{
        prd_id: 1, title: 'Double the Glow, Free Balm', slug: 'double-the-glow', price: 1299, discount_price: 999,
        img_url: 'https://cdn.caartzee.com/p1.jpg', stock_count: 25, avg_rating: 4.8,
        variants: [{ id: 10, sku: 'GLOW-50ML', price: 999, stock_count: 15, attributes: { Size: '50ml' } }],
      }],
      current_page: 1, last_page: 5, per_page: 20, total: 96,
    },
  }),
  ep({
    id: 'searchProducts', method: 'GET', path: '/product/search', tag: 'Products',
    summary: 'Search storefront products by keyword',
    requiredScope: 'storefront.search.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.products.search("glow")',
    queryParams: [
      { name: 'q', type: 'string', required: true, description: 'Search keyword' },
      { name: 'page', type: 'integer', description: 'Page number' },
      { name: 'per_page', type: 'integer', description: 'Items per page' },
    ],
    responseExample: { data: [{ prd_id: 1, title: 'Double the Glow, Free Balm', slug: 'double-the-glow', price: 999, img_url: 'https://cdn.caartzee.com/p1.jpg' }], total: 1 },
  }),
  ep({
    id: 'getProduct', method: 'GET', path: '/product/:id', tag: 'Products',
    summary: 'Get full product details, inventory_details, videos, description_gallery, related_products, return_policy, meta, and coupons by slug or ID',
    requiredScope: 'storefront.products.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.products.get("kanni-puppies")',
    pathParams: [{ name: 'id', type: 'string', description: 'Product slug (recommended) or numeric product ID' }],
    responseExample: {
      success: true,
      data: {
        product: {
          id: 218, name: 'Kanni Puppies', slug: 'kanni-puppies', summary: '...', description: '<p>...</p>',
          price: 5000, salePrice: 4000, minPurchase: 1, maxPurchase: 5, isRefundable: 1,
          image: 'https://cdn.caartzee.com/product.jpg',
          category: { id: 13, name: 'Dog', slug: 'dog', categoryImage: 'https://cdn.caartzee.com/cat.png' },
          unit: { id: 6, name: 'Piece', quantity: 1 },
          gallery_images: [], reviews: [], tax_options: [],
        },
        inventory_details: [
          { id: 415, colorId: 'Black', sizeId: 'Large', additional_price: 0, stock_count: 10, attributes: [{ id: 26, attribute_name: 'Unit', attribute_value: 'Dozen' }] },
        ],
        videos: { items: [{ id: 1019, title: 'video.mp4', url: 'https://cdn.caartzee.com/video.mp4', mimeType: 'video/mp4' }], total: 1 },
        description_gallery: { items: [], total: 0 },
        badge: { id: null, name: null, image: null },
        product_url: 'https://store.caartzee.com/kanni-puppies',
        related_products: [{ prd_id: 219, title: 'Related Product', price: 5000, discount_price: 4000, image: 'https://cdn.caartzee.com/rel.jpg' }],
        ratings: [], avg_rating: null, review_count: 0,
        return_policy: { id: 59, productId: 218, shippingReturnDescription: '<p></p>' },
        meta: { title: 'Kanni Puppies', description: '...' },
      },
      videos: { items: [], total: 0 },
      description_gallery: { items: [], total: 0 },
      coupons: [],
    },
  }),
  ep({
    id: 'getFeaturedProducts', method: 'GET', path: '/featured/product', tag: 'Products',
    summary: 'List featured products',
    requiredScope: 'storefront.products.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.products.featured()',
    responseExample: { data: [{ prd_id: 1, title: 'Double the Glow', price: 999, img_url: 'https://cdn.caartzee.com/p1.jpg' }] },
  }),
  ep({
    id: 'getFeaturedProductsLimit', method: 'GET', path: '/featured/product/:limit', tag: 'Products',
    summary: 'List featured products with an explicit item limit',
    requiredScope: 'storefront.products.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.products.featured(8)',
    pathParams: [{ name: 'limit', type: 'integer', description: 'Maximum items to return' }],
    responseExample: { data: [{ prd_id: 1, title: 'Double the Glow', price: 999 }] },
  }),
  ep({
    id: 'getRecentProducts', method: 'GET', path: '/recent/product/:limit', tag: 'Products',
    summary: 'List recently added products with limit',
    requiredScope: 'storefront.products.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.products.recent(8)',
    pathParams: [{ name: 'limit', type: 'integer', description: 'Maximum items to return' }],
    responseExample: { data: [{ prd_id: 12, title: 'New Arrival Serum', price: 799 }] },
  }),
  ep({
    id: 'getProductReviews', method: 'GET', path: '/product-reviews/:id', tag: 'Products',
    summary: 'Get customer reviews and average rating for a product',
    requiredScope: 'storefront.products.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.products.reviews(1)',
    pathParams: [{ name: 'id', type: 'string', description: 'Product ID' }],
    responseExample: { data: [{ id: 5, rating: 5, review_text: 'Amazing quality!', user_name: 'Asha', created_at: '2026-12-01T10:00:00Z' }], average_rating: 4.8 },
  }),
  ep({
    id: 'createProductReview', method: 'POST', path: '/product-review', tag: 'Products',
    summary: 'Submit a product review (customer authenticated)',
    requiredScope: 'storefront.customer.profile', authMode: 'customer_required', rateTier: 'write',
    sdkMethod: 'await commerce.request("POST", "/product-review", { body: { product_id: 1, rating: 5, review_text: "Loved it!" } })',
    requestBody: { product_id: 1, rating: 5, review_text: 'Loved it!' },
    responseExample: { success: true, review: { id: 6, product_id: 1, rating: 5 } },
  }),

  // ─── Collections & Categories ───────────────────────────────────────────────
  ep({
    id: 'listCategories', method: 'GET', path: '/all-categories', tag: 'Collections',
    summary: 'List all published store categories/collections',
    requiredScope: 'storefront.collections.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.collections.list()',
    responseExample: { data: [{ id: 1, name: 'Skincare', slug: 'skincare', image_url: 'https://cdn.caartzee.com/cat1.jpg', product_count: 14 }] },
  }),
  ep({
    id: 'getSubcategories', method: 'GET', path: '/:id/subcategories', tag: 'Collections',
    summary: 'List subcategories for a parent category ID',
    requiredScope: 'storefront.collections.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.collections.subcategories(1)',
    pathParams: [{ name: 'id', type: 'string', description: 'Parent category ID' }],
    responseExample: { data: [{ id: 11, name: 'Serums', slug: 'serums', category_id: 1 }] },
  }),
  ep({
    id: 'getSubcategoryDetail', method: 'GET', path: '/:id/subcategory/:sub_id', tag: 'Collections',
    summary: 'Get subcategory details and products',
    requiredScope: 'storefront.collections.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    pathParams: [
      { name: 'id', type: 'string', description: 'Parent category ID' },
      { name: 'sub_id', type: 'string', description: 'Subcategory ID' },
    ],
    responseExample: { id: 11, name: 'Serums', products: [] },
  }),
  ep({
    id: 'getCampaigns', method: 'GET', path: '/campaign/product/all', tag: 'Collections',
    summary: 'List active promotional campaigns and campaign products',
    requiredScope: 'storefront.collections.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.collections.campaigns()',
    responseExample: { data: [{ id: 3, title: 'Winter Glow Sale', slug: 'winter-glow', ends_at: '2026-12-31T23:59:59Z' }] },
  }),
  ep({
    id: 'getCampaignById', method: 'GET', path: '/campaign/:id', tag: 'Collections',
    summary: 'Get promotional campaign by ID',
    requiredScope: 'storefront.collections.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    pathParams: [{ name: 'id', type: 'string', description: 'Campaign ID' }],
    responseExample: { id: 3, title: 'Winter Glow Sale', products: [] },
  }),
  ep({
    id: 'getCampaignBySlug', method: 'GET', path: '/campaigns/:slug', tag: 'Collections',
    summary: 'Get promotional campaign by slug',
    requiredScope: 'storefront.collections.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    pathParams: [{ name: 'slug', type: 'string', description: 'Campaign slug' }],
    responseExample: { id: 3, slug: 'winter-glow', title: 'Winter Glow Sale', products: [] },
  }),
  ep({
    id: 'getCampaignProducts', method: 'GET', path: '/campaign/product/:id', tag: 'Collections',
    summary: 'List products in a promotional campaign',
    requiredScope: 'storefront.collections.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    pathParams: [{ name: 'id', type: 'string', description: 'Campaign ID' }],
    responseExample: { data: [{ prd_id: 1, title: 'Double the Glow', campaign_price: 899 }] },
  }),

  // ─── Cart ───────────────────────────────────────────────────────────────────
  ep({
    id: 'getCart', method: 'GET', path: '/cart', tag: 'Cart',
    summary: 'Retrieve current guest or authenticated customer cart with live Caartzee Commerce Functions (all 5 targets)',
    requiredScope: 'storefront.cart.manage', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'const res = await commerce.cart.get(); const fn = commerce.helpers.parseCommerceFunctions(res);',
    responseExample: {
      success: true,
      data: {
        identifier: 'guest:abc123',
        items: [{ id: 1, product_id: 1, variant_id: 10, title: 'Double the Glow', quantity: 2, price: 999, line_total: 1998 }],
        checkout: { allowed: true, violations: [], messages: [], remainingAmountMinor: 0, hiddenPaymentMethods: [], renamedPaymentMethods: {}, hiddenShippingMethods: [], freeShippingApplied: false, shippingDiscountMinor: 0, orderDiscountMinor: 0 },
        functions: {
          cart: { allowed: true, violations: [], messages: [], remainingAmountMinor: 0 },
          checkout: { allowed: true, violations: [], messages: [], remainingAmountMinor: 0 },
          payment: { hiddenMethods: [], renamedMethods: {} },
          shipping: { hiddenMethods: [], freeShippingApplied: false, shippingDiscountMinor: 0 },
          discount: { orderDiscountMinor: 0 },
        },
        function_discount_minor: 0,
      },
    },
  }),
  ep({
    id: 'addToCart', method: 'POST', path: '/cart', tag: 'Cart',
    summary: 'Add/sync product or real variant to cart and receive live Caartzee Commerce Functions evaluation',
    requiredScope: 'storefront.cart.manage', authMode: 'publishable_or_secret', rateTier: 'write',
    sdkMethod: 'const res = await commerce.cart.add({ product_id: 1, variant_id: 10, quantity: 1, price: 999 });',
    requestBody: { identifier: 'guest:abc123', items: [{ product_id: 1, variant_id: 10, quantity: 1, price: 999 }] },
    responseExample: {
      success: true,
      items: [{ product_id: 1, variant_id: 10, quantity: 1, price: 999 }],
      checkout: { allowed: true, violations: [], remainingAmountMinor: 0, hiddenPaymentMethods: [] },
      functions: { cart: { allowed: true }, checkout: { allowed: true }, payment: { hiddenMethods: [], renamedMethods: {} }, shipping: { hiddenMethods: [], freeShippingApplied: false, shippingDiscountMinor: 0 }, discount: { orderDiscountMinor: 0 } },
      function_discount_minor: 0,
    },
  }),
  ep({
    id: 'evaluateCart', method: 'POST', path: '/cart/evaluate', tag: 'Cart',
    summary: 'Evaluate cart coupon discounts, automatic promotions, taxes, and backend-authoritative totals',
    requiredScope: 'storefront.cart.manage', authMode: 'publishable_or_secret', rateTier: 'write',
    sdkMethod: 'await commerce.cart.evaluate({ coupon_code: "WELCOME10" })',
    requestBody: { coupon_code: 'WELCOME10', items: [{ product_id: 1, variant_id: 10, quantity: 2 }] },
    responseExample: { subtotal: 1998, discount: 200, shipping: 0, tax: 0, total: 1798, applied_coupon: 'WELCOME10' },
  }),
  ep({
    id: 'removeCartItem', method: 'DELETE', path: '/cart/item', tag: 'Cart',
    summary: 'Remove a single item from cart',
    requiredScope: 'storefront.cart.manage', authMode: 'publishable_or_secret', rateTier: 'write',
    sdkMethod: 'await commerce.cart.removeItem({ product_id: 1, variant_id: 10 })',
    requestBody: { product_id: 1, variant_id: 10 },
    responseExample: { success: true, items: [], subtotal: 0 },
  }),
  ep({
    id: 'clearCart', method: 'DELETE', path: '/cart', tag: 'Cart',
    summary: 'Clear all items in cart',
    requiredScope: 'storefront.cart.manage', authMode: 'publishable_or_secret', rateTier: 'write',
    sdkMethod: 'await commerce.cart.clear()',
    responseExample: { success: true, items: [], subtotal: 0 },
  }),
  ep({
    id: 'listCoupons', method: 'GET', path: '/product/coupon', tag: 'Cart',
    summary: 'List active storefront coupons',
    requiredScope: 'storefront.products.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.coupons.list()',
    responseExample: { success: true, data: [{ id: 4, code: 'PREP50', discount: '50', discountType: 'fixed', minimumSpend: 100 }] },
  }),
  ep({
    id: 'validateCoupon', method: 'GET', path: '/product/coupon/validate/:code', tag: 'Cart',
    summary: 'Validate a coupon code with cart subtotal and product_ids, enforcing minimumSpend and returning authoritative discountAmount (fixed vs percentage)',
    requiredScope: 'storefront.cart.manage', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.coupons.validate("PREP50", { subtotal: 150, productIds: [1, 2] })',
    pathParams: [{ name: 'code', type: 'string', description: 'Coupon code (URL-encoded)' }],
    queryParams: [
      { name: 'subtotal', type: 'number', description: 'Numeric cart subtotal before coupon discount (required for minimumSpend check)' },
      { name: 'product_ids', type: 'string', description: 'Comma-separated list of product IDs in cart (required for product/category-scoped coupons)' },
    ],
    responseExample: {
      success: true,
      data: { id: 4, title: 'New Customers', code: 'PREP50', discount: '50', discountType: 'fixed', discountOn: 'all', condition: 'minimum_spend', conditionValue: '100', minimumSpend: 100, discountAmount: 50 },
    },
  }),
  ep({
    id: 'listPages', method: 'GET', path: '/pages', tag: 'Content',
    summary: 'List published rich_text, structured_content, and dynamic_layout pages for a sales channel (storefront, mobile, headless, whatsapp)',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.pages.list({ channel: "mobile", locale: "en" })',
    queryParams: [
      { name: 'channel', type: 'string', description: 'storefront | mobile | headless | whatsapp' },
      { name: 'locale', type: 'string', description: 'Locale code (default en)' },
      { name: 'type', type: 'string', description: 'Optional filter: rich_text | structured_content | dynamic_layout' },
    ],
    responseExample: { success: true, data: [{ id: 'page_101', handle: 'faq', title: 'FAQ', type: 'structured_content', channels: ['storefront', 'mobile'] }] },
  }),
  ep({
    id: 'getPage', method: 'GET', path: '/pages/:handle', tag: 'Content',
    summary: 'Fetch a published page by handle (sanitized HTML, structuredRef, or dynamic_layout sections) with ETag caching',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.pages.get("christmas-offer", { channel: "mobile" })',
    pathParams: [{ name: 'handle', type: 'string', description: 'Page URL handle' }],
    queryParams: [
      { name: 'channel', type: 'string', description: 'storefront | mobile | headless | whatsapp' },
      { name: 'locale', type: 'string', description: 'Locale code (default en)' },
    ],
    responseExample: { success: true, data: { id: 'page_201', handle: 'christmas-offer', type: 'dynamic_layout', schemaVersion: 1, sections: [] } },
  }),
  ep({
    id: 'getPageLayout', method: 'GET', path: '/pages/:handle/layout', tag: 'Content',
    summary: 'Fetch declarative server-driven layout sections for a published dynamic page',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.pages.getLayout("christmas-offer", { channel: "mobile" })',
    responseExample: { success: true, data: { handle: 'christmas-offer', schemaVersion: 1, sections: [] } },
  }),
  ep({
    id: 'getPageContent', method: 'GET', path: '/pages/:handle/content', tag: 'Content',
    summary: 'Fetch sanitized HTML content, structuredRef, and SEO metadata for a published page',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.pages.getContent("about-us")',
    responseExample: { success: true, data: { handle: 'about-us', content: { format: 'html', html: '<h2>Our Story</h2>' } } },
  }),
  ep({
    id: 'listMetaobjects', method: 'GET', path: '/metaobjects/:type', tag: 'Content',
    summary: 'Fetch public structured content entries (e.g. faq, size-guide, store-locations)',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.metaobjects.list("faq")',
    responseExample: { success: true, data: { type: 'faq', entries: [{ id: 'faq_1', handle: 'delivery', fields: { question: 'Delivery time?', answer: '3-5 days' } }] } },
  }),
  ep({
    id: 'getMetaobject', method: 'GET', path: '/metaobjects/:type/:handle', tag: 'Content',
    summary: 'Fetch a single public metaobject entry by type and handle',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.metaobjects.get("faq", "delivery")',
    responseExample: { success: true, data: { id: 'faq_1', type: 'faq', handle: 'delivery', fields: {} } },
  }),
  ep({
    id: 'listNavigation', method: 'GET', path: '/navigation', tag: 'Content',
    summary: 'List dynamic navigation menus for a channel (unpublished page links filtered server-side)',
    requiredScope: 'storefront.navigation.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.navigation.list({ channel: "mobile" })',
    responseExample: { success: true, data: [{ handle: 'mobile-bottom-navigation', items: [] }] },
  }),
  ep({
    id: 'getNavigation', method: 'GET', path: '/navigation/:handle', tag: 'Content',
    summary: 'Fetch a dynamic navigation menu by handle (e.g. mobile-bottom-navigation)',
    requiredScope: 'storefront.navigation.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.navigation.get("mobile-bottom-navigation", { channel: "mobile" })',
    responseExample: { success: true, data: { handle: 'mobile-bottom-navigation', version: 2, items: [] } },
  }),
  ep({
    id: 'getMobileConfig', method: 'GET', path: '/mobile/config', tag: 'Content',
    summary: 'Fetch shared mobile theme tokens, active mobile navigation menus, and published mobile pages index',
    requiredScope: 'storefront.branding.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.mobile.getConfig({ locale: "en" })',
    responseExample: { success: true, data: { schemaVersion: 1, theme: { colors: { primary: '#111827' } }, navigation: [], pages: [] } },
  }),
  ep({
    id: 'recoverCart', method: 'POST', path: '/cart/recover', tag: 'Cart',
    summary: 'Recover an abandoned cart by recovery token',
    requiredScope: 'storefront.cart.manage', authMode: 'publishable_or_secret', rateTier: 'write',
    requestBody: { token: 'recovery_token_here' },
    responseExample: { success: true, items: [] },
  }),
  ep({
    id: 'cartPromotionRewards', method: 'POST', path: '/cart/promotion-rewards', tag: 'Cart',
    summary: 'Evaluate automatic cart promotion rewards (free gifts, tiered discounts)',
    requiredScope: 'storefront.cart.manage', authMode: 'publishable_or_secret', rateTier: 'write',
    requestBody: { items: [{ product_id: 1, quantity: 2 }] },
    responseExample: { rewards: [{ type: 'free_gift', product_id: 9, title: 'Free Lip Balm' }] },
  }),

  // ─── Customer Authentication ────────────────────────────────────────────────
  ep({
    id: 'customerLogin', method: 'POST', path: '/login', tag: 'Auth',
    summary: 'Authenticate customer with email/username and password; returns customer JWT token',
    requiredScope: 'storefront.customer.authenticate', authMode: 'publishable_or_secret', rateTier: 'auth',
    sdkMethod: 'await commerce.auth.login({ email, password })',
    requestBody: { email: 'customer@example.com', password: 'SecretPassword123' },
    responseExample: { token: 'eyJhbGciOiJIUzI1NiIs...', user: { id: 42, name: 'Asha', email: 'customer@example.com', phone: '+919999999999' } },
  }),
  ep({
    id: 'customerSignup', method: 'POST', path: '/signup', tag: 'Auth',
    summary: 'Register a new customer account and return customer JWT token',
    requiredScope: 'storefront.customer.authenticate', authMode: 'publishable_or_secret', rateTier: 'auth',
    sdkMethod: 'await commerce.auth.signup({ name, email, password, phone })',
    requestBody: { name: 'Asha', email: 'customer@example.com', password: 'SecretPassword123', phone: '+919999999999' },
    responseExample: { token: 'eyJhbGciOiJIUzI1NiIs...', user: { id: 43, name: 'Asha', email: 'customer@example.com' } },
  }),
  ep({
    id: 'customerFirebaseLogin', method: 'POST', path: '/login/firebase', tag: 'Auth',
    summary: 'Authenticate customer using Google / Firebase ID token',
    requiredScope: 'storefront.customer.authenticate', authMode: 'publishable_or_secret', rateTier: 'auth',
    sdkMethod: 'await commerce.auth.loginWithFirebase(idToken)',
    requestBody: { id_token: 'firebase_id_token_jwt' },
    responseExample: { token: 'eyJhbGciOiJIUzI1NiIs...', user: { id: 42, email: 'customer@example.com' } },
  }),
  ep({
    id: 'customerLoginCheck', method: 'GET', path: '/login-check', tag: 'Auth',
    summary: 'Verify active customer session token',
    requiredScope: 'storefront.customer.authenticate', authMode: 'customer_required', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.auth.checkSession()',
    responseExample: { authenticated: true, user: { id: 42, name: 'Asha', email: 'customer@example.com' } },
  }),
  ep({
    id: 'customerLogout', method: 'GET', path: '/logout', tag: 'Auth',
    summary: 'Log out active customer session',
    requiredScope: 'storefront.customer.authenticate', authMode: 'publishable_or_secret', rateTier: 'auth',
    sdkMethod: 'await commerce.auth.logout()',
    responseExample: { success: true, message: 'Logged out' },
  }),
  ep({
    id: 'forgotPasswordOtp', method: 'POST', path: '/forgot-password/send-otp', tag: 'Auth',
    summary: 'Send password recovery OTP to customer email',
    requiredScope: 'storefront.customer.authenticate', authMode: 'publishable_or_secret', rateTier: 'auth',
    requestBody: { email: 'customer@example.com' },
    responseExample: { success: true, message: 'OTP sent' },
  }),
  ep({
    id: 'resetPasswordOtp', method: 'POST', path: '/reset-password-otp', tag: 'Auth',
    summary: 'Reset customer password using OTP',
    requiredScope: 'storefront.customer.authenticate', authMode: 'publishable_or_secret', rateTier: 'auth',
    requestBody: { email: 'customer@example.com', otp: '123456', password: 'NewPassword123' },
    responseExample: { success: true, message: 'Password reset successful' },
  }),
  ep({
    id: 'sendOtpInMail', method: 'POST', path: '/send-otp-in-mail', tag: 'Auth',
    summary: 'Send email OTP for customer verification',
    requiredScope: 'storefront.customer.authenticate', authMode: 'publishable_or_secret', rateTier: 'auth',
    requestBody: { email: 'customer@example.com' },
    responseExample: { success: true },
  }),
  ep({
    id: 'verifyOtpSuccess', method: 'POST', path: '/otp-success', tag: 'Auth',
    summary: 'Verify email OTP and establish customer session',
    requiredScope: 'storefront.customer.authenticate', authMode: 'publishable_or_secret', rateTier: 'auth',
    requestBody: { email: 'customer@example.com', otp: '123456' },
    responseExample: { success: true, token: 'eyJhbGciOiJIUzI1NiIs...' },
  }),
  ep({
    id: 'resetPassword', method: 'POST', path: '/reset-password', tag: 'Auth',
    summary: 'Reset customer password',
    requiredScope: 'storefront.customer.authenticate', authMode: 'publishable_or_secret', rateTier: 'auth',
    requestBody: { email: 'customer@example.com', password: 'NewPassword123' },
    responseExample: { success: true },
  }),

  // ─── Customer Profile & Addresses ───────────────────────────────────────────
  ep({
    id: 'getCustomerProfile', method: 'GET', path: '/user/profile', tag: 'Customer',
    summary: 'Get authenticated customer profile',
    requiredScope: 'storefront.customer.profile', authMode: 'customer_required', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.customer.profile()',
    responseExample: { id: 42, name: 'Asha', email: 'customer@example.com', phone: '+919999999999' },
  }),
  ep({
    id: 'updateCustomerProfile', method: 'PATCH', path: '/user/profile', tag: 'Customer',
    summary: 'Update authenticated customer profile',
    requiredScope: 'storefront.customer.profile', authMode: 'customer_required', rateTier: 'write',
    sdkMethod: 'await commerce.customer.updateProfile({ name: "Asha K", phone: "+919999999999" })',
    requestBody: { name: 'Asha K', phone: '+919999999999' },
    responseExample: { success: true, user: { id: 42, name: 'Asha K' } },
  }),
  ep({
    id: 'changeCustomerPassword', method: 'POST', path: '/user/change-password', tag: 'Customer',
    summary: 'Change authenticated customer password',
    requiredScope: 'storefront.customer.profile', authMode: 'customer_required', rateTier: 'auth',
    requestBody: { current_password: 'OldPassword123', new_password: 'NewPassword456' },
    responseExample: { success: true },
  }),
  ep({
    id: 'listCustomerAddresses', method: 'GET', path: '/user/addresses', tag: 'Customer',
    summary: 'List authenticated customer shipping addresses',
    requiredScope: 'storefront.customer.addresses', authMode: 'customer_required', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.customer.addresses()',
    responseExample: { data: [{ id: 7, name: 'Home', address: '12 MG Road', city: 'Kochi', state: 'Kerala', postal_code: '682001', country: 'India', is_default: true }] },
  }),
  ep({
    id: 'createCustomerAddress', method: 'POST', path: '/user/addresses', tag: 'Customer',
    summary: 'Add a shipping/billing address for authenticated customer',
    requiredScope: 'storefront.customer.addresses', authMode: 'customer_required', rateTier: 'write',
    sdkMethod: 'await commerce.customer.addAddress({ name, address, city, state, postal_code, country, phone })',
    requestBody: { name: 'Home', address: '12 MG Road', city: 'Kochi', state: 'Kerala', postal_code: '682001', country: 'India', phone: '+919999999999' },
    responseExample: { success: true, address: { id: 8, name: 'Home', is_default: false } },
  }),
  ep({
    id: 'setDefaultAddress', method: 'POST', path: '/user/addresses/:id/default', tag: 'Customer',
    summary: 'Set default customer shipping address',
    requiredScope: 'storefront.customer.addresses', authMode: 'customer_required', rateTier: 'write',
    sdkMethod: 'await commerce.customer.setDefaultAddress(8)',
    pathParams: [{ name: 'id', type: 'string', description: 'Address ID' }],
    responseExample: { success: true },
  }),
  ep({
    id: 'deleteCustomerAddress', method: 'DELETE', path: '/user/addresses/:id', tag: 'Customer',
    summary: 'Delete a customer address',
    requiredScope: 'storefront.customer.addresses', authMode: 'customer_required', rateTier: 'write',
    sdkMethod: 'await commerce.customer.deleteAddress(8)',
    pathParams: [{ name: 'id', type: 'string', description: 'Address ID' }],
    responseExample: { success: true },
  }),
  ep({
    id: 'getProfileAddress', method: 'GET', path: '/user/profile-address', tag: 'Customer',
    summary: 'Get customer primary profile address',
    requiredScope: 'storefront.customer.addresses', authMode: 'customer_required', rateTier: 'read', idempotent: true,
    responseExample: { address: '12 MG Road', city: 'Kochi', state: 'Kerala', postal_code: '682001' },
  }),
  ep({
    id: 'updateProfileAddress', method: 'PUT', path: '/user/profile-address', tag: 'Customer',
    summary: 'Update customer primary profile address',
    requiredScope: 'storefront.customer.addresses', authMode: 'customer_required', rateTier: 'write',
    requestBody: { address: '12 MG Road', city: 'Kochi', state: 'Kerala', postal_code: '682001' },
    responseExample: { success: true },
  }),
  ep({
    id: 'getNotifications', method: 'GET', path: '/notify', tag: 'Customer',
    summary: 'Get storefront notifications',
    requiredScope: 'storefront.customer.profile', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    responseExample: { data: [] },
  }),

  // ─── Shipping, Checkout & Orders ────────────────────────────────────────────
  ep({
    id: 'getShippingMethods', method: 'GET', path: '/shipping/methods', tag: 'Shipping',
    summary: 'List available shipping methods for the store',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.shipping.methods()',
    responseExample: { data: [{ id: 1, name: 'Standard Delivery', cost: 49, free_above: 999 }] },
  }),
  ep({
    id: 'calculateShippingCharge', method: 'POST', path: '/shipping/charge', tag: 'Shipping',
    summary: 'Calculate shipping charge for destination and cart subtotal',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'write',
    sdkMethod: 'await commerce.shipping.calculateCharge({ country_id: 101, state_id: 12, subtotal: 999 })',
    requestBody: { country_id: 101, state_id: 12, postal_code: '682001', subtotal: 999 },
    responseExample: { shipping_cost: 0, free_shipping_applied: true },
  }),
  ep({
    id: 'getEstimatedDelivery', method: 'GET', path: '/edd', tag: 'Shipping',
    summary: 'Get estimated delivery date for a pincode/product',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    queryParams: [
      { name: 'pincode', type: 'string', description: 'Destination postal/PIN code' },
      { name: 'product_id', type: 'string', description: 'Optional product ID' },
    ],
    responseExample: { serviceable: true, estimated_days: 3, estimated_date: '2026-12-09' },
  }),
  ep({
    id: 'getCodFee', method: 'GET', path: '/payment/cod-fee', tag: 'Checkout',
    summary: 'Get Cash-on-Delivery fee and prepayment configuration',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.checkout.codFee()',
    responseExample: { cod_enabled: true, cod_fee: 40, cod_prepay_required: false },
  }),
  ep({
    id: 'getPaymentGatewayList', method: 'GET', path: '/site/payment-gateway-list', tag: 'Checkout',
    summary: 'List enabled public payment gateways (all secret keys are redacted by the gateway)',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    responseExample: { gateways: [{ name: 'razorpay', enabled: true, public_key: 'rzp_live_xxx' }, { name: 'cod', enabled: true }] },
  }),
  ep({
    id: 'checkout', method: 'POST', path: '/order/checkout', tag: 'Checkout',
    summary: 'Place an order and initialize payment (totals are always recalculated server-side)',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'checkout',
    sdkMethod: 'await commerce.checkout.placeOrder(payload, idempotencyKey)',
    extraHeaders: [{ name: 'Idempotency-Key', required: false, description: 'Unique UUID to safely retry checkout without duplicate orders.' }],
    requestBody: {
      name: 'Asha', email: 'customer@example.com', phone: '+919999999999',
      address: '12 MG Road', city: 'Kochi', state: 'Kerala', country: 'India', postal_code: '682001',
      payment_gateway: 'cod', coupon_code: 'WELCOME10',
      items: [{ product_id: 1, variant_id: 10, quantity: 1 }],
    },
    responseExample: { success: true, order_id: 1054, order_number: 'ORD-1054', total: 899, payment_status: 'pending' },
  }),
  ep({
    id: 'checkoutAlias', method: 'POST', path: '/checkout', tag: 'Checkout',
    summary: 'Checkout alias for /order/checkout',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'checkout',
    requestBody: { payment_gateway: 'cod', items: [{ product_id: 1, quantity: 1 }] },
    responseExample: { success: true, order_id: 1054 },
  }),
  ep({
    id: 'updateOrderPayment', method: 'POST', path: '/order/update-payment', tag: 'Checkout',
    summary: 'Verify payment gateway signature and update order payment status on backend',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'checkout',
    requestBody: { order_id: 1054, payment_gateway: 'razorpay', razorpay_payment_id: 'pay_xxx', razorpay_order_id: 'order_xxx', razorpay_signature: 'sig_xxx' },
    responseExample: { success: true, payment_status: 'paid', order_id: 1054 },
  }),
  ep({
    id: 'razorpayMagicInit', method: 'POST', path: '/order/razorpay/magic-init', tag: 'Checkout',
    summary: 'Initialize Razorpay Magic Checkout session',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'checkout',
    requestBody: { items: [{ product_id: 1, variant_id: 10, quantity: 1 }] },
    responseExample: { razorpay_order_id: 'order_xxx', amount: 99900, currency: 'INR' },
  }),
  ep({
    id: 'razorpayMagicComplete', method: 'POST', path: '/order/razorpay/magic-complete', tag: 'Checkout',
    summary: 'Complete and verify Razorpay Magic Checkout order',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'checkout',
    requestBody: { razorpay_order_id: 'order_xxx', razorpay_payment_id: 'pay_xxx', razorpay_signature: 'sig_xxx' },
    responseExample: { success: true, order_id: 1055 },
  }),
  ep({
    id: 'listCustomerOrders', method: 'GET', path: '/order/orders', tag: 'Orders',
    summary: 'List authenticated customer order history',
    requiredScope: 'storefront.customer.orders', authMode: 'customer_required', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.orders.list()',
    responseExample: { data: [{ id: 1054, order_number: 'ORD-1054', status: 'processing', payment_status: 'paid', total: 899, created_at: '2026-12-05T12:00:00Z' }] },
  }),
  ep({
    id: 'getOrderById', method: 'GET', path: '/order/:id', tag: 'Orders',
    summary: 'Get full order details by ID (customer authenticated)',
    requiredScope: 'storefront.customer.orders', authMode: 'customer_required', rateTier: 'read', idempotent: true,
    pathParams: [{ name: 'id', type: 'string', description: 'Order ID' }],
    responseExample: { id: 1054, order_number: 'ORD-1054', status: 'processing', items: [], total: 899 },
  }),
  ep({
    id: 'getOrderInvoice', method: 'GET', path: '/order/invoice/:id', tag: 'Orders',
    summary: 'Get order invoice data/URL by order ID',
    requiredScope: 'storefront.customer.orders', authMode: 'customer_required', rateTier: 'read', idempotent: true,
    pathParams: [{ name: 'id', type: 'string', description: 'Order ID' }],
    responseExample: { order_id: 1054, invoice_number: 'INV-1054', total: 899 },
  }),
  ep({
    id: 'getPreviousOrders', method: 'GET', path: '/order/previous-orders', tag: 'Orders',
    summary: 'Get previous customer orders',
    requiredScope: 'storefront.customer.orders', authMode: 'customer_required', rateTier: 'read', idempotent: true,
    responseExample: { data: [] },
  }),
  ep({
    id: 'getOrderStatus', method: 'GET', path: '/order/status/:id', tag: 'Orders',
    summary: 'Get order status by order ID',
    requiredScope: 'storefront.order_tracking.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.orders.status(1054)',
    pathParams: [{ name: 'id', type: 'string', description: 'Order ID' }],
    responseExample: { order_id: 1054, status: 'shipped', payment_status: 'paid' },
  }),
  ep({
    id: 'trackOrder', method: 'GET', path: '/order/track', tag: 'Orders',
    summary: 'Track an order by order number and/or email',
    requiredScope: 'storefront.order_tracking.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.orders.track({ order_id: "ORD-1054", email: "customer@example.com" })',
    queryParams: [
      { name: 'order_id', type: 'string', description: 'Order ID or order number' },
      { name: 'email', type: 'string', description: 'Customer email' },
    ],
    responseExample: { order_id: 1054, status: 'in_transit', tracking_number: 'AWB123456', events: [] },
  }),
  ep({
    id: 'getCodPrepaymentStatus', method: 'GET', path: '/order/payment/cod-prepayment-status/:paymentTrack', tag: 'Orders',
    summary: 'Check COD prepayment status by payment track token',
    requiredScope: 'storefront.order_tracking.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    pathParams: [{ name: 'paymentTrack', type: 'string', description: 'Payment track identifier' }],
    responseExample: { status: 'paid', order_id: 1054 },
  }),

  // ─── Locations ──────────────────────────────────────────────────────────────
  ep({
    id: 'getCountries', method: 'GET', path: '/country/get-countries', tag: 'Locations',
    summary: 'List supported shipping countries',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.locations.countries()',
    responseExample: { data: [{ id: 101, name: 'India', code: 'IN' }] },
  }),
  ep({
    id: 'getStates', method: 'GET', path: '/country/get-states/:country_id', tag: 'Locations',
    summary: 'List states for a country ID',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.locations.states(101)',
    pathParams: [{ name: 'country_id', type: 'string', description: 'Country ID' }],
    responseExample: { data: [{ id: 12, name: 'Kerala', country_id: 101 }] },
  }),
  ep({
    id: 'getCities', method: 'GET', path: '/country/get-cities/:state_id', tag: 'Locations',
    summary: 'List cities for a state ID',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.locations.cities(12)',
    pathParams: [{ name: 'state_id', type: 'string', description: 'State ID' }],
    responseExample: { data: [{ id: 305, name: 'Kochi', state_id: 12 }] },
  }),
  ep({
    id: 'searchCountry', method: 'GET', path: '/country/search/country/:name', tag: 'Locations',
    summary: 'Search countries by name',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    pathParams: [{ name: 'name', type: 'string', description: 'Country name query' }],
    responseExample: { data: [{ id: 101, name: 'India' }] },
  }),
  ep({
    id: 'searchState', method: 'GET', path: '/country/search/state/:name', tag: 'Locations',
    summary: 'Search states by name',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    pathParams: [{ name: 'name', type: 'string', description: 'State name query' }],
    responseExample: { data: [{ id: 12, name: 'Kerala' }] },
  }),
  ep({
    id: 'searchCity', method: 'GET', path: '/country/search/city/:id/:name', tag: 'Locations',
    summary: 'Search cities by state ID and city name',
    requiredScope: 'storefront.checkout.manage', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    pathParams: [
      { name: 'id', type: 'string', description: 'State ID' },
      { name: 'name', type: 'string', description: 'City name query' },
    ],
    responseExample: { data: [{ id: 305, name: 'Kochi' }] },
  }),

  // ─── Content, Policies, Blogs, Forms & Custom Data ──────────────────────────
  ep({
    id: 'getPages', method: 'GET', path: '/site/pages', tag: 'Content',
    summary: 'List published storefront CMS pages',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.content.pages()',
    responseExample: { data: [{ id: 1, title: 'About Us', slug: 'about-us', content: '<p>Our story</p>' }] },
  }),
  ep({
    id: 'getTermsPage', method: 'GET', path: '/terms-and-condition-page', tag: 'Policies',
    summary: 'Get store Terms & Conditions policy',
    requiredScope: 'storefront.policies.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.content.terms()',
    responseExample: { title: 'Terms & Conditions', content: '<p>...</p>' },
  }),
  ep({
    id: 'getPrivacyPage', method: 'GET', path: '/privacy-policy-page', tag: 'Policies',
    summary: 'Get store Privacy Policy',
    requiredScope: 'storefront.policies.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.content.privacy()',
    responseExample: { title: 'Privacy Policy', content: '<p>...</p>' },
  }),
  ep({
    id: 'getBlogs', method: 'GET', path: '/news/get-blogs', tag: 'Content',
    summary: 'List published store blog posts',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.content.blogs()',
    responseExample: { data: [{ id: 1, title: 'Skincare Guide', slug: 'skincare-guide', image: 'https://cdn.caartzee.com/blog1.jpg' }] },
  }),
  ep({
    id: 'getBlogBySlug', method: 'GET', path: '/news/get-blog/:slug', tag: 'Content',
    summary: 'Get blog post details by slug',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    sdkMethod: 'await commerce.content.blog("skincare-guide")',
    pathParams: [{ name: 'slug', type: 'string', description: 'Blog post slug' }],
    responseExample: { id: 1, title: 'Skincare Guide', slug: 'skincare-guide', content: '<p>...</p>' },
  }),
  ep({
    id: 'listBlogComments', method: 'GET', path: '/blog-comments/:blogId', tag: 'Content',
    summary: 'List comments on a blog post',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    pathParams: [{ name: 'blogId', type: 'string', description: 'Blog post ID' }],
    responseExample: { data: [{ id: 1, comment: 'Great post!', user_name: 'Asha' }] },
  }),
  ep({
    id: 'createBlogComment', method: 'POST', path: '/blog-comments', tag: 'Content',
    summary: 'Post a blog comment (customer authenticated)',
    requiredScope: 'storefront.customer.profile', authMode: 'customer_required', rateTier: 'write',
    requestBody: { blog_id: 1, comment: 'Great post!' },
    responseExample: { success: true, id: 2 },
  }),
  ep({
    id: 'deleteBlogComment', method: 'DELETE', path: '/blog-comments/:id', tag: 'Content',
    summary: 'Delete own blog comment (customer authenticated)',
    requiredScope: 'storefront.customer.profile', authMode: 'customer_required', rateTier: 'write',
    pathParams: [{ name: 'id', type: 'string', description: 'Comment ID' }],
    responseExample: { success: true },
  }),
  ep({
    id: 'incrementBlogViews', method: 'POST', path: '/news/increment-views/:id', tag: 'Content',
    summary: 'Increment blog post view count',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'write',
    pathParams: [{ name: 'id', type: 'string', description: 'Blog post ID' }],
    responseExample: { success: true, views: 42 },
  }),
  ep({
    id: 'getForm', method: 'GET', path: '/forms/:id', tag: 'Forms',
    summary: 'Get custom form schema by ID',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    pathParams: [{ name: 'id', type: 'string', description: 'Form ID' }],
    responseExample: { id: 1, title: 'Wholesale Inquiry', fields: [{ name: 'email', type: 'email', required: true }] },
  }),
  ep({
    id: 'submitFormById', method: 'POST', path: '/forms/:id/submit', tag: 'Forms',
    summary: 'Submit a custom form by ID',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'write',
    pathParams: [{ name: 'id', type: 'string', description: 'Form ID' }],
    requestBody: { email: 'buyer@example.com', message: 'Bulk quote request' },
    responseExample: { success: true },
  }),
  ep({
    id: 'submitForm', method: 'POST', path: '/forms/submit', tag: 'Forms',
    summary: 'Submit a custom form payload',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'write',
    requestBody: { form_id: 1, data: { email: 'buyer@example.com' } },
    responseExample: { success: true },
  }),
  ep({
    id: 'submitContactMessage', method: 'POST', path: '/contact-message', tag: 'Forms',
    summary: 'Submit a store contact message',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'write',
    requestBody: { name: 'Asha', email: 'asha@example.com', subject: 'Order Help', message: 'Hello!' },
    responseExample: { success: true, message: 'Message received' },
  }),
  ep({
    id: 'trackPageView', method: 'POST', path: '/tracking/page-view', tag: 'Analytics',
    summary: 'Track a storefront page view event',
    requiredScope: 'storefront.branding.read', authMode: 'publishable_or_secret', rateTier: 'write',
    requestBody: { path: '/products/double-the-glow', referrer: 'https://instagram.com' },
    responseExample: { success: true },
  }),
  ep({
    id: 'readCustomData', method: 'GET', path: '/custom-data/:slug', tag: 'Custom Data',
    summary: 'Read custom storefront data record by slug',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    pathParams: [{ name: 'slug', type: 'string', description: 'Custom data slug' }],
    responseExample: { slug: 'store-locator', data: { branches: [] } },
  }),
  ep({
    id: 'checkCustomDataExists', method: 'GET', path: '/custom-data/:slug/exists', tag: 'Custom Data',
    summary: 'Check if custom storefront data exists by slug',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    pathParams: [{ name: 'slug', type: 'string', description: 'Custom data slug' }],
    responseExample: { exists: true },
  }),
  ep({
    id: 'saveCustomData', method: 'POST', path: '/custom-data/:slug', tag: 'Custom Data',
    summary: 'Save custom storefront data by slug',
    requiredScope: 'storefront.pages.read', authMode: 'publishable_or_secret', rateTier: 'write',
    pathParams: [{ name: 'slug', type: 'string', description: 'Custom data slug' }],
    requestBody: { data: { key: 'value' } },
    responseExample: { success: true },
  }),

  // ─── Digital Products ───────────────────────────────────────────────────────
  ep({
    id: 'listDigitalProducts', method: 'GET', path: '/digital-shop/product', tag: 'Digital Products',
    summary: 'List digital products',
    requiredScope: 'storefront.products.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    responseExample: { data: [{ id: 1, title: 'UI Kit Pro', slug: 'ui-kit-pro', price: 499 }] },
  }),
  ep({
    id: 'getDigitalProduct', method: 'GET', path: '/digital-shop/product/:slug', tag: 'Digital Products',
    summary: 'Get digital product details by slug',
    requiredScope: 'storefront.products.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    pathParams: [{ name: 'slug', type: 'string', description: 'Digital product slug' }],
    responseExample: { id: 1, title: 'UI Kit Pro', slug: 'ui-kit-pro', price: 499 },
  }),
  ep({
    id: 'listDigitalCategories', method: 'GET', path: '/digital-shop/categories', tag: 'Digital Products',
    summary: 'List digital product categories',
    requiredScope: 'storefront.collections.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    responseExample: { data: [{ id: 1, name: 'Design Assets' }] },
  }),
  ep({
    id: 'getDigitalCategory', method: 'GET', path: '/digital-shop/categories/:id', tag: 'Digital Products',
    summary: 'Get digital products in a category',
    requiredScope: 'storefront.collections.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    pathParams: [{ name: 'id', type: 'string', description: 'Category ID' }],
    responseExample: { id: 1, name: 'Design Assets', products: [] },
  }),
  ep({
    id: 'listDigitalAuthors', method: 'GET', path: '/digital-shop/authors', tag: 'Digital Products',
    summary: 'List digital product authors',
    requiredScope: 'storefront.products.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    responseExample: { data: [{ id: 1, name: 'Studio Caartzee' }] },
  }),
  ep({
    id: 'listDigitalFreebies', method: 'GET', path: '/digital-shop/freebies', tag: 'Digital Products',
    summary: 'List free digital products',
    requiredScope: 'storefront.products.read', authMode: 'publishable_or_secret', rateTier: 'read', idempotent: true,
    responseExample: { data: [{ id: 2, title: 'Free Icon Pack', price: 0 }] },
  }),
  ep({
    id: 'listMyDigitalDownloads', method: 'GET', path: '/digital-shop/my-downloads', tag: 'Digital Products',
    summary: 'List authenticated customer digital downloads',
    requiredScope: 'storefront.customer.orders', authMode: 'customer_required', rateTier: 'read', idempotent: true,
    responseExample: { data: [{ order_id: 1054, product_id: 1, title: 'UI Kit Pro', download_url: 'https://...' }] },
  }),
  ep({
    id: 'checkDigitalDownload', method: 'GET', path: '/digital-shop/download-check/:order_id/:product_id', tag: 'Digital Products',
    summary: 'Verify digital download entitlement for an order and product',
    requiredScope: 'storefront.customer.orders', authMode: 'customer_required', rateTier: 'read', idempotent: true,
    pathParams: [
      { name: 'order_id', type: 'string', description: 'Order ID' },
      { name: 'product_id', type: 'string', description: 'Digital product ID' },
    ],
    responseExample: { entitled: true, download_url: 'https://...' },
  }),
  ep({
    id: 'createDigitalProductReview', method: 'POST', path: '/digital-shop/product-review', tag: 'Digital Products',
    summary: 'Submit review for a digital product',
    requiredScope: 'storefront.customer.profile', authMode: 'customer_required', rateTier: 'write',
    requestBody: { product_id: 1, rating: 5, review_text: 'Super useful!' },
    responseExample: { success: true },
  }),
];

export const CAARTZEE_V2_SCOPES = {
  storefront: [
    'storefront.products.read', 'storefront.collections.read', 'storefront.inventory.read',
    'storefront.branding.read', 'storefront.navigation.read', 'storefront.pages.read',
    'storefront.policies.read', 'storefront.search.read', 'storefront.cart.manage',
    'storefront.wishlist.manage', 'storefront.checkout.manage', 'storefront.customer.authenticate',
    'storefront.customer.profile', 'storefront.customer.addresses', 'storefront.customer.orders',
    'storefront.order_tracking.read',
  ],
  merchantConfidentialOnly: [
    'merchant.products.read', 'merchant.products.write', 'merchant.collections.read', 'merchant.collections.write',
    'merchant.inventory.read', 'merchant.inventory.write', 'merchant.orders.read', 'merchant.orders.write',
    'merchant.customers.read', 'merchant.customers.write', 'merchant.discounts.read', 'merchant.discounts.write',
    'merchant.shipping.read', 'merchant.analytics.read', 'merchant.webhooks.manage',
  ],
  testing: [
    'store.test.cart', 'store.test.wishlist', 'store.test.authentication',
    'store.test.checkout', 'store.test.payments', 'store.test.orders',
  ],
};

export const CAARTZEE_V2_RATE_LIMITS = {
  read: { windowSeconds: 60, maxRequests: 120 },
  write: { windowSeconds: 60, maxRequests: 60 },
  auth: { windowSeconds: 60, maxRequests: 30 },
  checkout: { windowSeconds: 60, maxRequests: 30 },
  headers: ['X-RateLimit-Limit', 'X-RateLimit-Remaining', 'X-RateLimit-Reset', 'Retry-After'],
};

export const CAARTZEE_V2_ERRORS = [
  { status: 400, code: 'MISSING_STORE_HEADER', message: 'Missing X-Caartzee-Store header.' },
  { status: 401, code: 'MISSING_API_KEY / INVALID_API_KEY', message: 'Missing, invalid, or revoked X-Caartzee-Key.' },
  { status: 401, code: 'CUSTOMER_AUTH_REQUIRED', message: 'Endpoint requires customer JWT via X-Customer-Token.' },
  { status: 403, code: 'ENDPOINT_FORBIDDEN', message: 'Internal admin route is blocked from external developer access.' },
  { status: 403, code: 'INSUFFICIENT_SCOPE', message: 'API key or merchant grant does not include the required scope.' },
  { status: 403, code: 'MERCHANT_AUTHORIZATION_REQUIRED', message: 'Merchant has not approved this app for the requested store.' },
  { status: 403, code: 'CONFIDENTIAL_KEY_REQUIRED', message: 'Publishable key (cz_pk_) cannot access merchant.* scopes; use cz_live_ on a server.' },
  { status: 422, code: 'VALIDATION_ERROR', message: 'Invalid request payload (e.g. missing required fields or synthetic -default variant ID).' },
  { status: 429, code: 'RATE_LIMIT_EXCEEDED', message: 'Per-app/store sliding-window rate limit exceeded; back off until Retry-After.' },
];
