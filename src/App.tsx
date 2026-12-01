import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BadgeCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Clipboard,
  Code2,
  FileText,
  Globe2,
  Layers3,
  LifeBuoy,
  MessageCircle,
  Minus,
  Plus,
  RefreshCw,
  Settings2,
  SlidersHorizontal,
  ShieldCheck,
  Sparkles,
  Zap,
  X,
} from "lucide-react";

type PackageKey = "landing" | "standard" | "premium" | "business";
type ProjectTypeId = "landing" | "portfolio" | "cms" | "ecommerce" | "custom";
type RequestPath = "website" | "instant-feature" | "custom-system" | "website-update" | "calculator-modification";
type ProjectType = {
  id: ProjectTypeId;
  key: PackageKey;
  label: string;
  description: string;
  icon: typeof FileText;
  minPages: number;
};
type RequestPathOption = {
  id: RequestPath;
  label: string;
  description: string;
  icon: typeof FileText;
};
type PackageInfo = {
  name: string;
  tagline: string;
  price: number;
  pages: string;
  warranty: number;
  features: string[];
  care: { name: string; price: number; description: string };
};
type FeatureOption = {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  includedIn: ProjectTypeId[];
};

const projectTypes: ProjectType[] = [
  { id: "landing", key: "landing", label: "Landing page", description: "A focused page that converts", icon: FileText, minPages: 1 },
  { id: "portfolio", key: "standard", label: "Company / portfolio", description: "A polished site for your business", icon: Globe2, minPages: 2 },
  { id: "cms", key: "premium", label: "CMS / blog / catalog", description: "Content you can manage yourself", icon: Layers3, minPages: 4 },
  { id: "ecommerce", key: "business", label: "E-commerce / booking / app", description: "A custom system built around you", icon: Code2, minPages: 7 },
  { id: "custom", key: "business", label: "Business package / custom app", description: "A custom-built system in the Business package", icon: Settings2, minPages: 7 },
];

const requestPaths: RequestPathOption[] = [
  { id: "website", label: "New website", description: "Choose a package and build your site", icon: Globe2 },
  { id: "instant-feature", label: "Instant feature", description: "Price individual features for an existing site", icon: Zap },
  { id: "custom-system", label: "Custom system", description: "Describe your workflow for a scoped quote", icon: Settings2 },
  { id: "website-update", label: "Update an existing website", description: "Request changes or new functionality", icon: RefreshCw },
  { id: "calculator-modification", label: "Modify a pricing calculator", description: "Request changes to an existing calculator", icon: SlidersHorizontal },
];

const packages: Record<PackageKey, PackageInfo> = {
  landing: {
    name: "Landing Page",
    tagline: "A high-converting single-page experience.",
    price: 300_000,
    pages: "1 page",
    warranty: 30,
    features: ["High-converting single page", "Basic SEO + contact form", "2 revision rounds", "Deployment included"],
    care: { name: "Standard Care", price: 300_000, description: "Hosting/SSL, backups, security patches, minor text tweaks" },
  },
  standard: {
    name: "Standard",
    tagline: "Everything you need to show up professionally.",
    price: 500_000,
    pages: "2–3 pages",
    warranty: 30,
    features: ["Custom responsive design", "Domain & SSL setup", "Contact form + basic SEO", "30 days technical support"],
    care: { name: "Standard Care", price: 300_000, description: "Hosting/SSL, backups, security patches, minor text tweaks" },
  },
  premium: {
    name: "Premium",
    tagline: "A flexible content platform with a polished feel.",
    price: 900_000,
    pages: "4–6 pages",
    warranty: 30,
    features: ["Premium UI/UX", "CMS integration", "Cloud hosting", "Admin dashboard + 30 days support"],
    care: { name: "Pro CMS Care", price: 600_000, description: "Cloud hosting, CMS/plugin updates, monthly health checks, 2 design tweaks/mo" },
  },
  business: {
    name: "Business",
    tagline: "A custom-built system to power your business.",
    price: 1_700_000,
    pages: "7–10 pages",
    warranty: 60,
    features: ["Custom web app, shop, or booking system", "Custom UI/UX", "Business hosting + admin dashboard", "60 days technical support"],
    care: { name: "Business Systems AMC", price: 900_000, description: "Server uptime, e-commerce/API checks, priority SLA, 4 updates/mo" },
  },
};

const featureCategories = [
  "Booking, Shopping & Payments",
  "User Accounts & Authentication",
  "Content, CMS & Discovery",
  "Customer Support & Communication",
  "Interactive Tools & Engagement",
  "Design, UI & Media Enhancements",
  "SEO, Marketing & Social Integration",
  "Analytics, Tracking & Performance",
  "Admin, Database & Operations",
  "Security, Compliance & Integrations",
];

const featureCatalog: FeatureOption[] = [
  { id: "product-catalog", name: "Product Catalog & Grid", category: featureCategories[0], description: "Display products with images, variants, and pricing", price: 120_000, includedIn: ["ecommerce", "custom"] },
  { id: "shopping-cart", name: "Shopping Cart & Checkout Flow", category: featureCategories[0], description: "Full cart drawer, order review, and guest checkout", price: 150_000, includedIn: ["ecommerce", "custom"] },
  { id: "kbzpay-wavepay", name: "KBZPay & WavePay Integration", category: featureCategories[0], description: "Manual or automated local mobile wallet payment proofs/QR", price: 100_000, includedIn: ["ecommerce", "custom"] },
  { id: "booking-calendar", name: "Appointment & Service Booking", category: featureCategories[0], description: "Date/time slot picker with automated reservation schedule", price: 150_000, includedIn: ["ecommerce", "custom"] },
  { id: "discount-coupons", name: "Discount Codes & Promo Coupons", category: featureCategories[0], description: "Percentage or fixed-amount discount codes at checkout", price: 50_000, includedIn: ["custom"] },
  { id: "order-tracking", name: "Order Status Tracking", category: featureCategories[0], description: "Public tracking page for customers by order phone/ID", price: 80_000, includedIn: ["ecommerce", "custom"] },
  { id: "shipping-calc", name: "Regional Shipping Fee Calculator", category: featureCategories[0], description: "Auto-calculates delivery rates by township/state", price: 60_000, includedIn: ["ecommerce", "custom"] },
  { id: "pos-inventory-sync", name: "Basic Inventory / Stock Counters", category: featureCategories[0], description: "Low-stock badges and automatic out-of-stock limits", price: 80_000, includedIn: ["ecommerce", "custom"] },
  { id: "pdf-invoice-gen", name: "Automated PDF Invoices", category: featureCategories[0], description: "Auto-generated downloadable PDF invoice per order", price: 80_000, includedIn: ["custom"] },
  { id: "deposit-partial-pay", name: "Partial / Deposit Payment Option", category: featureCategories[0], description: "Charge 50% deposit with remaining balance on delivery", price: 70_000, includedIn: ["custom"] },
  { id: "user-auth", name: "User Registration & Login", category: featureCategories[1], description: "Email and password account creation with secure sessions", price: 120_000, includedIn: ["custom"] },
  { id: "social-login", name: "Google / Facebook Sign-In", category: featureCategories[1], description: "One-click OAuth authentication for rapid user onboarding", price: 80_000, includedIn: ["custom"] },
  { id: "password-reset", name: "Self-Service Password Reset", category: featureCategories[1], description: "Automated email link for password recovery", price: 50_000, includedIn: ["custom"] },
  { id: "user-profiles", name: "Customer Profile & Address Book", category: featureCategories[1], description: "Saved shipping details and personal info management", price: 70_000, includedIn: ["ecommerce", "custom"] },
  { id: "role-permissions", name: "Role-Based Permissions (RBAC)", category: featureCategories[1], description: "Separate admin, editor, staff, and customer view permissions", price: 150_000, includedIn: ["custom"] },
  { id: "customer-order-history", name: "Order & Booking History Portal", category: featureCategories[1], description: "Logged-in users can view past invoices and status", price: 80_000, includedIn: ["ecommerce", "custom"] },
  { id: "wishlist-system", name: "Saved Wishlist / Favorites", category: featureCategories[1], description: "Allow customers to bookmark items for later purchase", price: 50_000, includedIn: [] },
  { id: "email-verification", name: "Email Verification Flow", category: featureCategories[1], description: "Prevent fake signups with automated email verification links", price: 60_000, includedIn: ["custom"] },
  { id: "multi-session-mgmt", name: "Active Session & Security Control", category: featureCategories[1], description: "Users can view active logins and log out remotely", price: 90_000, includedIn: ["custom"] },
  { id: "activity-logs", name: "User Audit & Activity Log", category: featureCategories[1], description: "Timestamped history of logins, edits, and actions", price: 120_000, includedIn: ["custom"] },
  { id: "cms-articles", name: "Blog & Article Manager", category: featureCategories[2], description: "Publish, edit, and organize articles with rich text editor", price: 120_000, includedIn: ["cms", "ecommerce", "custom"] },
  { id: "category-tagging", name: "Dynamic Categories & Tagging", category: featureCategories[2], description: "Taxonomy system for organizing content and items", price: 50_000, includedIn: ["cms", "ecommerce", "custom"] },
  { id: "live-search", name: "Instant Keyword Search", category: featureCategories[2], description: "Fast real-time search with instant dropdown previews", price: 80_000, includedIn: ["cms", "ecommerce", "custom"] },
  { id: "facets-filter", name: "Multi-Attribute Filtering & Sorting", category: featureCategories[2], description: "Filter by price, date, category, and popularity", price: 90_000, includedIn: ["ecommerce", "custom"] },
  { id: "multilingual-en-my", name: "Bilingual Switcher (EN / Myanmar)", category: featureCategories[2], description: "Complete language toggle with Zawgyi/Unicode support", price: 120_000, includedIn: [] },
  { id: "faq-accordion", name: "FAQ Interactive Accordion", category: featureCategories[2], description: "Clean expandable questions section with schema markup", price: 40_000, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "portfolio-gallery", name: "Filterable Project Gallery / Lightbox", category: featureCategories[2], description: "Categorized grid with full-screen zoomable lightbox", price: 70_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
  { id: "testimonials-slider", name: "Client Reviews & Testimonials Carousel", category: featureCategories[2], description: "Touch-friendly carousel with star ratings and photos", price: 40_000, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "document-downloads", name: "Resource / PDF Download Vault", category: featureCategories[2], description: "Protected or public brochures and file download links", price: 50_000, includedIn: ["cms", "custom"] },
  { id: "rss-news-feed", name: "RSS / News Feed Syndication", category: featureCategories[2], description: "Automated feeds for subscribers and content distribution", price: 40_000, includedIn: [] },
  { id: "viber-telegram-cta", name: "Floating Viber & Telegram Chat Buttons", category: featureCategories[3], description: "One-tap direct chat launch for fast local response", price: 30_000, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "whatsapp-click", name: "WhatsApp Direct Chat Widget", category: featureCategories[3], description: "Direct click-to-chat button with pre-filled greeting", price: 30_000, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "lead-capture-form", name: "Custom Lead & Inquiry Form", category: featureCategories[3], description: "Form with validation, spam protection, and email alerts", price: 50_000, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "interactive-quote-form", name: "Multi-Step Quotation Form", category: featureCategories[3], description: "Wizard form asking specific project needs to qualify leads", price: 90_000, includedIn: [] },
  { id: "newsletter-signup", name: "Email Newsletter Subscription Box", category: featureCategories[3], description: "Collect emails synced with Mailchimp or database", price: 40_000, includedIn: ["cms", "ecommerce", "custom"] },
  { id: "live-chat-crisp", name: "Live Chat Widget (Crisp / Tawk.to)", category: featureCategories[3], description: "Embed real-time customer support chat on all pages", price: 50_000, includedIn: [] },
  { id: "automated-autoresponder", name: "Instant Email Autoresponder", category: featureCategories[3], description: "Immediate branded thank-you email sent upon submission", price: 40_000, includedIn: ["cms", "ecommerce", "custom"] },
  { id: "click-to-call", name: "One-Tap Phone & Location Map", category: featureCategories[3], description: "Clickable phone call links and embedded interactive Google Map", price: 30_000, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "announcement-bar", name: "Top Notification & Promo Banner", category: featureCategories[3], description: "Dismissible marquee/banner for announcements and deals", price: 30_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
  { id: "feedback-rating-widget", name: "Customer Satisfaction Feedback Form", category: featureCategories[3], description: "Quick 1-5 star emoji rating popup after service", price: 50_000, includedIn: [] },
  { id: "cost-calculator", name: "Interactive Price & Cost Calculator", category: featureCategories[4], description: "Dynamic slider-based cost estimator with live total", price: 120_000, includedIn: ["custom"] },
  { id: "interactive-quiz", name: "Lead Qualification Quiz / Assessment", category: featureCategories[4], description: "Multi-step quiz that recommends tailored packages", price: 100_000, includedIn: [] },
  { id: "roi-savings-calc", name: "ROI / Financial Savings Calculator", category: featureCategories[4], description: "Calculate client savings or returns based on custom inputs", price: 90_000, includedIn: [] },
  { id: "before-after-slider", name: "Before / After Visual Image Comparison", category: featureCategories[4], description: "Interactive image slider showing makeover or results", price: 50_000, includedIn: [] },
  { id: "interactive-timeline", name: "Company Milestones & Roadmap Timeline", category: featureCategories[4], description: "Animated vertical or horizontal interactive history", price: 50_000, includedIn: ["portfolio", "custom"] },
  { id: "team-bios-modal", name: "Interactive Team Grid with Bio Modals", category: featureCategories[4], description: "Clean profile cards with popup biographies and social links", price: 50_000, includedIn: ["portfolio", "cms", "custom"] },
  { id: "pricing-toggle-table", name: "Monthly / Annual Pricing Toggle Table", category: featureCategories[4], description: "Comparison matrix with switchable billing cycles", price: 60_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
  { id: "countdown-timer", name: "Event / Flash-Sale Countdown Timer", category: featureCategories[4], description: "Live countdown clock driving urgency for promotions", price: 40_000, includedIn: [] },
  { id: "interactive-map-branches", name: "Multi-Branch Store Locator Map", category: featureCategories[4], description: "Interactive map with pins, opening hours, and directions", price: 80_000, includedIn: ["ecommerce", "custom"] },
  { id: "poll-voting-widget", name: "Community Poll & Live Voting Widget", category: featureCategories[4], description: "Interactive polling with instant percentage visualization", price: 60_000, includedIn: [] },
  { id: "responsive-mobile", name: "Mobile-First Fluid Responsive Design", category: featureCategories[5], description: "Flawless layout across phones, tablets, and desktops", price: 70_000, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "dark-light-mode", name: "Dark & Light Mode Theme Switcher", category: featureCategories[5], description: "System-synced or user-toggled dark mode palette", price: 60_000, includedIn: [] },
  { id: "smooth-animations", name: "Framer Motion / Micro-Interactions", category: featureCategories[5], description: "Smooth entrance effects, hover states, and transitions", price: 60_000, includedIn: ["cms", "ecommerce", "custom"] },
  { id: "custom-brand-styling", name: "Bespoke Brand Color & Typography System", category: featureCategories[5], description: "Tailored styling matching client brand guidelines exactly", price: 60_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
  { id: "video-embed-lightbox", name: "Video Background or Lightbox Player", category: featureCategories[5], description: "Hero video backgrounds and popup YouTube/Vimeo modals", price: 50_000, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "mega-menu-nav", name: "Multi-Column Desktop Mega Menu", category: featureCategories[5], description: "Organized multi-tier dropdown navigation for large sites", price: 80_000, includedIn: ["ecommerce", "custom"] },
  { id: "sticky-header-progress", name: "Sticky Header with Scroll Reading Bar", category: featureCategories[5], description: "Persistent header navigation with scroll progress line", price: 40_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
  { id: "custom-404-page", name: "Custom Branded 404 & Error Pages", category: featureCategories[5], description: "Helpful error page with search bar and top link suggestions", price: 30_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
  { id: "image-webp-optimization", name: "Next-Gen WebP Image Compression", category: featureCategories[5], description: "Auto-compressed modern image formats for ultra-fast load", price: 50_000, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "skeleton-loaders", name: "Skeleton Loading Screens & Shimmers", category: featureCategories[5], description: "Polished placeholder skeletons during data fetching", price: 60_000, includedIn: ["custom"] },
  { id: "meta-seo-setup", name: "Comprehensive On-Page Meta SEO", category: featureCategories[6], description: "Title, meta description, and canonical tags optimization", price: 60_000, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "open-graph-social", name: "Open Graph & Social Share Cards", category: featureCategories[6], description: "Rich preview images and titles when shared on Facebook/Viber", price: 40_000, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "schema-org-jsonld", name: "Schema.org Rich Snippets (JSON-LD)", category: featureCategories[6], description: "Structured data for business, reviews, products, and FAQs", price: 70_000, includedIn: ["cms", "ecommerce", "custom"] },
  { id: "dynamic-sitemap-xml", name: "Automated XML Sitemap & Robots.txt", category: featureCategories[6], description: "Auto-updating sitemap for search engine crawlers", price: 40_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
  { id: "google-search-console", name: "Google Search Console Indexing Setup", category: featureCategories[6], description: "Verification and submission of site for Google indexing", price: 50_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
  { id: "social-share-buttons", name: "One-Click Social Sharing Buttons", category: featureCategories[6], description: "Easy sharing to Facebook, Telegram, Viber, and LinkedIn", price: 30_000, includedIn: ["cms", "ecommerce", "custom"] },
  { id: "social-feed-embed", name: "Live Facebook / Instagram Feed Embed", category: featureCategories[6], description: "Display latest social media photo grid on website", price: 60_000, includedIn: [] },
  { id: "qr-code-generator", name: "Custom QR Code for Website & Menus", category: featureCategories[6], description: "High-res printable QR code linking directly to site or menu", price: 30_000, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "lead-magnet-popup", name: "Exit-Intent Lead Magnet Popup", category: featureCategories[6], description: "Trigger promo popup when visitor moves mouse to exit", price: 60_000, includedIn: [] },
  { id: "utm-campaign-tracking", name: "UTM Campaign & Referrer Tracker", category: featureCategories[6], description: "Captures ad campaign sources in contact submissions", price: 60_000, includedIn: ["ecommerce", "custom"] },
  { id: "google-analytics-4", name: "Google Analytics 4 (GA4) Setup", category: featureCategories[7], description: "Track visitors, bounce rates, and traffic sources", price: 50_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
  { id: "facebook-pixel", name: "Meta (Facebook) Pixel & CAPI", category: featureCategories[7], description: "Track conversions and build custom retargeting audiences", price: 60_000, includedIn: ["ecommerce", "custom"] },
  { id: "google-tag-manager", name: "Google Tag Manager (GTM) Container", category: featureCategories[7], description: "Centralized tag management for marketing scripts", price: 50_000, includedIn: ["ecommerce", "custom"] },
  { id: "hotjar-heatmaps", name: "Heatmap & User Session Recording", category: featureCategories[7], description: "Visualize user clicks and scroll depth with Hotjar/Clarity", price: 60_000, includedIn: [] },
  { id: "speed-caching-cdn", name: "Global CDN & Cache Optimization", category: featureCategories[7], description: "Edge caching for lightning-fast page loading speeds", price: 60_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
  { id: "lazy-loading", name: "Asset & Script Lazy Loading", category: featureCategories[7], description: "Deferred loading of non-critical assets to boost Core Web Vitals", price: 40_000, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "conversion-goals-tracking", name: "Custom Form Conversion Goal Tracking", category: featureCategories[7], description: "Track completed purchases or form fills as GA4 conversions", price: 60_000, includedIn: ["ecommerce", "custom"] },
  { id: "cookie-consent-banner", name: "GDPR / Cookie Privacy Consent Banner", category: featureCategories[7], description: "Compliant consent banner with customizable cookie settings", price: 40_000, includedIn: [] },
  { id: "uptime-monitoring", name: "24/7 Server Uptime & Alert Setup", category: featureCategories[7], description: "Automated Telegram/email alerts if website goes down", price: 50_000, includedIn: ["cms", "ecommerce", "custom"] },
  { id: "performance-audit-report", name: "Lighthouse 90+ Performance Tuning", category: featureCategories[7], description: "Guaranteed high Google PageSpeed performance score", price: 80_000, includedIn: ["custom"] },
  { id: "custom-admin-dashboard", name: "Basic Admin Dashboard", category: featureCategories[8], description: "Overview of orders, inquiries, visitor stats, and updates", price: 180_000, includedIn: ["cms", "ecommerce", "custom"] },
  { id: "full-admin-dashboard", name: "Full Admin Dashboard", category: featureCategories[8], description: "Advanced controls for orders, users, reporting, and business operations", price: 180_000, includedIn: ["ecommerce", "custom"] },
  { id: "relational-database", name: "PostgreSQL / Cloud Database Setup", category: featureCategories[8], description: "Scalable relational database schema and hosting setup", price: 150_000, includedIn: ["custom"] },
  { id: "csv-excel-export", name: "Export Data to CSV / Excel", category: featureCategories[8], description: "One-click export of orders, leads, and customer databases", price: 70_000, includedIn: ["custom"] },
  { id: "bulk-data-import", name: "Bulk Product / Content Excel Import", category: featureCategories[8], description: "Upload hundreds of items at once via CSV/Excel", price: 90_000, includedIn: ["ecommerce", "custom"] },
  { id: "file-media-manager", name: "Admin Media & Image Library", category: featureCategories[8], description: "Upload, crop, replace, and organize media in cloud storage", price: 80_000, includedIn: ["cms", "ecommerce", "custom"] },
  { id: "automated-db-backups", name: "Automated Daily Database Backups", category: featureCategories[8], description: "Scheduled point-in-time cloud backups with easy recovery", price: 70_000, includedIn: ["cms", "ecommerce", "custom"] },
  { id: "admin-push-notifications", name: "Admin Telegram Alert on New Orders/Leads", category: featureCategories[8], description: "Receive instant notification on your phone when order arrives", price: 60_000, includedIn: ["ecommerce", "custom"] },
  { id: "maintenance-mode-toggle", name: "Admin Maintenance Mode Switch", category: featureCategories[8], description: "Show friendly under-construction page during updates", price: 40_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
  { id: "multi-currency-display", name: "Multi-Currency Switcher (MMK / USD / THB)", category: featureCategories[8], description: "Real-time or fixed rate currency converter for prices", price: 80_000, includedIn: [] },
  { id: "audit-revision-history", name: "Content Revision History & Rollback", category: featureCategories[8], description: "Restore previous versions of edited pages or blog posts", price: 90_000, includedIn: ["custom"] },
  { id: "deployment", name: "Production Deployment & Launch", category: featureCategories[8], description: "Deploy the website to production and complete launch checks", price: 0, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "workflow-engine", name: "Custom Workflow Automation Engine", category: featureCategories[8], description: "Connect business events into automated multi-step workflows; suggested rate: 150,000 MMK (estimate)", price: 150_000, includedIn: ["custom"] },
  { id: "ssl-encryption", name: "Free SSL Certificate (HTTPS Encryption)", category: featureCategories[9], description: "End-to-end encryption securing customer data and logins", price: 40_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
  { id: "ddos-waf-protection", name: "Cloudflare DDoS & Web Application Firewall", category: featureCategories[9], description: "Block malicious bots, brute force, and scraping attacks", price: 60_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
  { id: "form-recaptcha-turnstile", name: "Spam Defense (Cloudflare Turnstile / Captcha)", category: featureCategories[9], description: "Invisible anti-bot protection on all public forms", price: 40_000, includedIn: ["landing", "portfolio", "cms", "ecommerce", "custom"] },
  { id: "zapier-make-webhooks", name: "Zapier / Make.com Webhook Integration", category: featureCategories[9], description: "Send form submissions and orders to 5,000+ business apps", price: 80_000, includedIn: ["custom"] },
  { id: "google-sheets-sync", name: "Live Google Sheets Sync", category: featureCategories[9], description: "Auto-append every website lead/order into a Google Sheet", price: 70_000, includedIn: ["ecommerce", "custom"] },
  { id: "telegram-bot-integration", name: "Custom Telegram Bot Commands", category: featureCategories[9], description: "Query orders, approve bookings, or check stats via bot", price: 120_000, includedIn: ["custom"] },
  { id: "sms-otp-gateway", name: "SMS OTP Verification Gateway", category: featureCategories[9], description: "Verify phone numbers via local SMS gateway integration", price: 150_000, includedIn: ["custom"] },
  { id: "custom-api-endpoint", name: "Custom RESTful API Endpoints", category: featureCategories[9], description: "Connect external mobile apps or third-party platforms", price: 160_000, includedIn: ["custom"] },
  { id: "terms-privacy-generator", name: "Terms of Service & Privacy Policy Template", category: featureCategories[9], description: "Standard legal compliance pages tailored to business", price: 40_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
  { id: "domain-dns-management", name: "Custom Domain & DNS Setup Assistance", category: featureCategories[9], description: "Professional DNS routing and custom business domain linking", price: 40_000, includedIn: ["portfolio", "cms", "ecommerce", "custom"] },
];

const formatMMK = (amount: number) => `${amount.toLocaleString("en-US")} MMK`;
const packageForPages = (pages: number): PackageKey => {
  if (pages <= 1) return "landing";
  if (pages <= 3) return "standard";
  if (pages <= 6) return "premium";
  return "business";
};

function App() {
  const [requestPath, setRequestPath] = useState<RequestPath>("website");
  const [pageCount, setPageCount] = useState(1);
  const [selectedProjectTypeId, setSelectedProjectTypeId] = useState<ProjectTypeId>("landing");
  const [clientName, setClientName] = useState("");
  const [contact, setContact] = useState("");
  const [scopeDescription, setScopeDescription] = useState("");
  const [existingWebsiteUrl, setExistingWebsiteUrl] = useState("");
  const [toast, setToast] = useState("");
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>([]);
  const [featureDropdownOpen, setFeatureDropdownOpen] = useState(false);

  const packageKey = packageForPages(pageCount);
  const selectedPackage = packages[packageKey];
  const selectedProjectType = projectTypes.find((type) => type.id === selectedProjectTypeId) ?? projectTypes[0];
  const selectedPackageId = selectedProjectTypeId;
  const isFeatureLocked = (feature: FeatureOption) =>
    requestPath === "website" && feature.includedIn.includes(selectedPackageId);
  const includedFeatures = useMemo(
    () => requestPath === "website" ? featureCatalog.filter(isFeatureLocked) : [],
    [requestPath, selectedPackageId],
  );
  const selectedFeatures = useMemo(
    () => requestPath === "website" || requestPath === "instant-feature"
      ? featureCatalog.filter((feature) => !isFeatureLocked(feature) && selectedAddonIds.includes(feature.id))
      : [],
    [requestPath, selectedPackageId, selectedAddonIds],
  );
  const featureTotal = featureCatalog.reduce(
    (total, feature) =>
      (requestPath === "website" || requestPath === "instant-feature") &&
      !isFeatureLocked(feature) &&
      selectedAddonIds.includes(feature.id)
        ? total + feature.price
        : total,
    0,
  );
  const basePackagePrice = requestPath === "website" ? selectedPackage.price : 0;
  const developmentTotal = basePackagePrice + featureTotal;
  const annualCare = requestPath === "website" ? selectedPackage.care.price : 0;
  const grandTotal = developmentTotal + annualCare;
  const deposit = Math.ceil(developmentTotal / 2);
  const remainingPayment = grandTotal - deposit;
  const requestPathLabel = requestPaths.find((path) => path.id === requestPath)?.label ?? "New website";
  const needsScopeDetails = requestPath === "custom-system" ||
    requestPath === "website-update" ||
    requestPath === "calculator-modification";
  const needsExistingWebsiteUrl = requestPath === "website-update" ||
    requestPath === "calculator-modification";

  const quoteText = useMemo(() => {
    const lines = [
      "WEBDEVPORT — WEBSITE PROJECT QUOTE",
      "",
      `Request type: ${requestPathLabel}`,
      `Client: ${clientName.trim() || "Not provided"}`,
      `Contact: ${contact.trim() || "Not provided"}`,
      ...(needsExistingWebsiteUrl ? [`Existing website URL: ${existingWebsiteUrl.trim() || "Not provided"}`] : []),
      ...(needsScopeDetails ? [`Requested work: ${scopeDescription.trim() || "Not provided"}`] : []),
      ...(requestPath === "website"
        ? [
          `Selected package: ${selectedPackage.name} — ${formatMMK(selectedPackage.price)}`,
          `Project type: ${selectedProjectType.label}`,
          `Pages: ${pageCount} ${pageCount === 1 ? "page" : "pages"}`,
        ]
        : []),
      ...(includedFeatures.length > 0
        ? ["", "Included functional features (0 MMK):", ...includedFeatures.map((feature) => `- ${feature.name}: Included in package`)]
        : []),
      ...(selectedFeatures.length > 0
        ? ["", "Selected functional features:", ...selectedFeatures.map((feature) => `- ${feature.name}: ${formatMMK(feature.price)}`), `Feature add-ons total: ${formatMMK(featureTotal)}`]
        : ["", "Selected functional features: None"]),
      ...(requestPath === "website"
        ? [
          `Included warranty: ${selectedPackage.warranty}-day defect warranty`,
          `One-time development total: ${formatMMK(developmentTotal)}`,
          `Payment terms: 50% upfront deposit (${formatMMK(deposit)}) to start, 50% upon demo approval before launch.`,
          `Included 1-year care: ${selectedPackage.care.name} — ${formatMMK(annualCare)}/year`,
          `Care includes: ${selectedPackage.care.description}`,
          `First-year grand total: ${formatMMK(grandTotal)}`,
        ]
        : requestPath === "instant-feature"
          ? [
            `One-time feature estimate: ${formatMMK(developmentTotal)}`,
            `Deposit: ${formatMMK(deposit)} (50% of selected feature total, rounded up)`,
            `Remaining payment: ${formatMMK(remainingPayment)}`,
            "Feature-only requests do not include a website package or annual care.",
          ]
          : ["Pricing: Quote required after scope review; no fixed price is shown for this request."]),
      "",
      ...(requestPath === "website" || requestPath === "instant-feature"
        ? ["Feature add-on prices follow the supplied list; the workflow engine rate is an estimate. Final scope is confirmed with WebDevPort."]
        : []),
    ];
    return lines.join("\n");
  }, [
    annualCare,
    clientName,
    contact,
    deposit,
    developmentTotal,
    existingWebsiteUrl,
    featureTotal,
    grandTotal,
    includedFeatures,
    needsExistingWebsiteUrl,
    needsScopeDetails,
    pageCount,
    remainingPayment,
    requestPath,
    requestPathLabel,
    scopeDescription,
    selectedFeatures,
    selectedPackage,
    selectedProjectType,
  ]);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 2800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const selectProjectType = (type: ProjectType) => {
    setSelectedProjectTypeId(type.id);
    setPageCount(type.minPages);
  };
  const updatePageCount = (value: number) => {
    const nextPageCount = Math.min(10, Math.max(1, Math.floor(value)));
    const nextPackageKey = packageForPages(nextPageCount);
    const activeProjectType = projectTypes.find((type) => type.id === selectedProjectTypeId);
    if (activeProjectType?.key !== nextPackageKey) {
      const defaultProjectType = projectTypes.find((type) => type.key === nextPackageKey);
      if (defaultProjectType) setSelectedProjectTypeId(defaultProjectType.id);
    }
    setPageCount(nextPageCount);
  };
  const updatePages = (value: string) => {
    const parsed = Number(value);
    if (Number.isFinite(parsed)) updatePageCount(parsed);
  };
  const isExistingUrlValid = (() => {
    if (!needsExistingWebsiteUrl || !existingWebsiteUrl.trim()) return !needsExistingWebsiteUrl;
    try {
      const url = new URL(existingWebsiteUrl.trim());
      return url.protocol === "http:" || url.protocol === "https:";
    } catch {
      return false;
    }
  })();
  const scopeDetailsReady = !needsScopeDetails ||
    (scopeDescription.trim().length > 0 && isExistingUrlValid);
  const quoteReady =
    clientName.trim().length > 0 &&
    contact.trim().length > 0 &&
    scopeDetailsReady &&
    (requestPath !== "instant-feature" || selectedFeatures.length > 0);
  const encodedQuote = encodeURIComponent(quoteText);
  const toggleFeature = (feature: FeatureOption) => {
    if (isFeatureLocked(feature)) return;
    setSelectedAddonIds((current) => current.includes(feature.id)
      ? current.filter((id) => id !== feature.id)
      : [...current, feature.id]);
  };
  const removeFeature = (id: string) => setSelectedAddonIds((current) => current.filter((item) => item !== id));

  const copyQuote = async () => {
    try {
      await navigator.clipboard.writeText(quoteText);
      setToast("Quote copied to clipboard");
    } catch {
      setToast("Could not copy. Check clipboard permissions and try again.");
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden text-slate-100">
      <div aria-hidden="true" className="grid-glow pointer-events-none absolute inset-x-0 top-0 h-[680px] opacity-40" />
      <header className="relative z-10 mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-8 lg:px-10">
        <a href="#" className="group inline-flex items-center gap-3" aria-label="WebDevPort home">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-300/20 bg-emerald-300/[0.09] text-emerald-300 shadow-[0_0_26px_rgba(52,211,153,0.12)]">
            <Code2 size={21} strokeWidth={2.2} />
          </span>
          <span className="text-[17px] font-bold tracking-tight text-white">webdev<span className="text-emerald-300">port</span></span>
        </a>
        <a href="#calculator" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm font-medium text-slate-300 transition hover:border-emerald-300/40 hover:text-white">
          Start your estimate <ArrowRight size={15} />
        </a>
      </header>

      <main className="relative z-[1] mx-auto max-w-7xl px-5 pb-20 sm:px-8 lg:px-10">
        <section className="mx-auto max-w-3xl pb-10 pt-12 text-center sm:pb-14 sm:pt-16">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/15 bg-emerald-300/[0.07] px-3 py-1.5 text-xs font-semibold tracking-wide text-emerald-200">
            <Sparkles size={14} /> INSTANT ESTIMATE · ZERO PRESSURE
          </div>
          <h1 className="text-balance text-4xl font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl">
            Your next website, <span className="bg-gradient-to-r from-emerald-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">priced in seconds.</span>
          </h1>
        </section>

        <div id="calculator" className="grid scroll-mt-6 items-start gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(340px,0.75fr)] lg:gap-7">
          <section className="glass-card rounded-3xl border border-white/[0.08] p-5 sm:p-8">
            <div className="mb-7 flex items-start justify-between gap-4">
              <div>
                <p className="mb-1.5 text-xs font-semibold uppercase tracking-[0.17em] text-emerald-300">Project builder</p>
                <h2 className="text-2xl font-semibold tracking-tight text-white">Tell us what you’re building</h2>
                <p className="mt-2 text-sm text-slate-400">Choose a package estimate or send us a scoped request.</p>
              </div>
              <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-2xl border border-blue-300/15 bg-blue-300/[0.07] text-blue-200 sm:grid"><Zap size={19} /></span>
            </div>

            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm font-medium text-slate-200">Choose a project path</label>
                <span className="text-xs text-slate-500">What can we help with?</span>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {requestPaths.map((path) => {
                  const Icon = path.icon;
                  const selected = requestPath === path.id;
                  return (
                    <button
                      type="button"
                      key={path.id}
                      onClick={() => setRequestPath(path.id)}
                      aria-pressed={selected}
                      className={`group flex min-h-[76px] items-center gap-3 rounded-2xl border p-3.5 text-left transition duration-200 ${
                        selected
                          ? "border-cyan-300/40 bg-cyan-300/[0.07]"
                          : "border-white/[0.07] bg-white/[0.025] hover:border-white/15 hover:bg-white/[0.045]"
                      }`}
                    >
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${selected ? "bg-cyan-300/15 text-cyan-200" : "bg-white/[0.05] text-slate-400 group-hover:text-slate-200"}`}>
                        <Icon size={18} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={`block text-sm font-semibold ${selected ? "text-white" : "text-slate-200"}`}>{path.label}</span>
                        <span className="mt-1 block text-xs text-slate-500">{path.description}</span>
                      </span>
                      {selected && <CheckCircle2 className="shrink-0 text-cyan-300" size={17} />}
                    </button>
                  );
                })}
              </div>
            </div>

            {requestPath === "website" && <>
            <div className="my-7 h-px bg-gradient-to-r from-transparent via-white/[0.09] to-transparent" />

            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm font-medium text-slate-200">What do you need?</label>
                <span className="text-xs text-slate-500">Choose a starting point</span>
              </div>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {projectTypes.map((type) => {
                  const Icon = type.icon;
                  const selected = selectedProjectTypeId === type.id;
                  return (
                    <button
                      type="button"
                      key={type.id}
                      onClick={() => selectProjectType(type)}
                      aria-pressed={selected}
                      className={`group flex min-h-[78px] items-center gap-3 rounded-2xl border p-3.5 text-left transition duration-200 ${
                        selected
                          ? "border-emerald-300/45 bg-emerald-300/[0.08] shadow-[inset_0_0_20px_rgba(52,211,153,0.04)]"
                          : "border-white/[0.07] bg-white/[0.025] hover:border-white/15 hover:bg-white/[0.045]"
                      }`}
                    >
                      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${selected ? "bg-emerald-300/15 text-emerald-200" : "bg-white/[0.05] text-slate-400 group-hover:text-slate-200"}`}>
                        <Icon size={18} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={`block text-sm font-semibold ${selected ? "text-white" : "text-slate-200"}`}>{type.label}</span>
                        <span className="mt-1 block text-xs text-slate-500">{type.description}</span>
                      </span>
                      {selected && <CheckCircle2 className="shrink-0 text-emerald-300" size={17} />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="my-7 h-px bg-gradient-to-r from-transparent via-white/[0.09] to-transparent" />

            <div>
              <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <label htmlFor="page-count" className="block text-sm font-medium text-slate-200">How many pages?</label>
                  <span className="mt-1 block text-xs text-slate-500">We’ll match you to the right package automatically.</span>
                </div>
                <div className="flex items-center rounded-xl border border-white/10 bg-[#0a0f18] p-1">
                  <button type="button" aria-label="Decrease page count" onClick={() => updatePageCount(pageCount - 1)} className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition hover:bg-white/[0.07] hover:text-white"><Minus size={15} /></button>
                  <input
                    id="page-count"
                    aria-label="Page count"
                    type="number"
                    min={1}
                    max={10}
                    value={pageCount}
                    onChange={(event) => updatePages(event.target.value)}
                    className="w-16 border-0 bg-transparent text-center text-lg font-semibold tabular-nums text-white outline-none"
                  />
                  <button type="button" aria-label="Increase page count" onClick={() => updatePageCount(pageCount + 1)} className="grid h-9 w-9 place-items-center rounded-lg text-slate-400 transition hover:bg-white/[0.07] hover:text-white"><Plus size={15} /></button>
                </div>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={pageCount}
                onChange={(event) => updatePageCount(Number(event.target.value))}
                aria-label="Adjust page count from 1 to 10"
                className="range-track h-1.5 w-full cursor-pointer appearance-none rounded-full"
              />
              <div className="mt-2 flex justify-between text-[11px] text-slate-600"><span>1 page</span><span>5 pages</span><span>10 pages max</span></div>
            </div>
            </>}

            {(requestPath === "website" || requestPath === "instant-feature") && <>
            <div className="my-7 h-px bg-gradient-to-r from-transparent via-white/[0.09] to-transparent" />

            <section aria-labelledby="feature-selection-title">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <h3 id="feature-selection-title" className="text-sm font-medium text-slate-200">{requestPath === "instant-feature" ? "Choose instant features" : "Choose website features"}</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">
                    {requestPath === "instant-feature"
                      ? "Select individual features for an existing website. Listed prices are used; included-package features are priced as standalone work."
                      : "Pick features and see their one-time prices added to your quote."}
                  </p>
                </div>
                <span className="shrink-0 rounded-full border border-blue-300/15 bg-blue-300/[0.06] px-2.5 py-1 text-[10px] font-medium text-blue-200">{featureCatalog.length} options</span>
              </div>
              <div className="relative">
                <button
                  type="button"
                  aria-expanded={featureDropdownOpen}
                  aria-controls="feature-dropdown"
                  onClick={() => setFeatureDropdownOpen((open) => !open)}
                  className="flex min-h-12 w-full items-center justify-between gap-3 rounded-xl border border-white/[0.09] bg-[#0a0f18] px-3.5 py-3 text-left transition hover:border-emerald-300/30"
                >
                  <span className="flex items-center gap-2.5">
                    <Layers3 size={17} className="shrink-0 text-emerald-300" />
                    <span className="text-sm font-medium text-slate-200">{selectedFeatures.length ? `${selectedFeatures.length} feature${selectedFeatures.length === 1 ? "" : "s"} selected` : requestPath === "instant-feature" ? "Select instant features" : "Select features to add"}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-emerald-200">
                    {selectedFeatures.length ? `+${formatMMK(featureTotal)}` : "Browse features"}
                    <ChevronDown size={15} className={`transition-transform ${featureDropdownOpen ? "rotate-180" : ""}`} />
                  </span>
                </button>
                {featureDropdownOpen && (
                  <div id="feature-dropdown" className="absolute left-0 right-0 top-full z-30 mt-2 max-h-[390px] overflow-y-auto rounded-2xl border border-white/10 bg-[#0b111a] p-2 shadow-2xl shadow-black/50">
                    <p className="sticky top-0 z-10 rounded-xl border-b border-white/[0.06] bg-[#0b111a] px-3 py-2 text-[11px] leading-5 text-slate-500">
                      {requestPath === "instant-feature"
                        ? "Listed one-time prices. Selected features are priced as standalone work."
                        : `Listed one-time prices. Features included in ${selectedProjectType.label} are locked at 0 MMK.`}
                    </p>
                    {featureCategories.map((category) => {
                      const categoryFeatures = featureCatalog.filter((feature) => feature.category === category);
                      return (
                        <details key={category} className="group border-b border-white/[0.055] last:border-0">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-xl px-3 py-3 text-xs font-semibold text-slate-200 transition hover:bg-white/[0.035]">
                            <span>{category}</span>
                            <span className="flex items-center gap-2 text-[10px] font-normal text-slate-500">
                              {categoryFeatures.length} features
                              <ChevronDown size={14} className="transition-transform group-open:rotate-180" />
                            </span>
                          </summary>
                          <div className="grid gap-1 px-1 pb-2">
                            {categoryFeatures.map((feature) => {
                              const isLocked = isFeatureLocked(feature);
                              const isChecked = isLocked || selectedAddonIds.includes(feature.id);
                              return (
                                <label
                                  key={feature.id}
                                  onClick={(event) => { if (isLocked) event.preventDefault(); }}
                                  className={`flex items-center gap-2.5 rounded-lg border px-2.5 py-2 transition ${isLocked ? "cursor-not-allowed border-emerald-500/30 bg-emerald-950/20" : "cursor-pointer border-transparent hover:bg-white/[0.04]"}`}
                                >
                                  <input
                                    type="checkbox"
                                    checked={isChecked}
                                    disabled={isLocked}
                                    onChange={() => toggleFeature(feature)}
                                    className="h-4 w-4 shrink-0 rounded border-white/20 bg-[#111a26] accent-emerald-400"
                                  />
                                  <span className="min-w-0 flex-1 text-xs leading-5 text-slate-300">
                                    <span className="block">{feature.name}</span>
                                    <span className="block text-[10px] leading-4 text-slate-500">{feature.description}</span>
                                  </span>
                                  <span className="flex shrink-0 flex-col items-end gap-0.5">
                                    {isLocked
                                      ? <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-1 text-[9px] font-semibold text-emerald-300"><Check size={10} /> Included (0 MMK)</span>
                                      : <span className="text-[10px] font-medium tabular-nums text-slate-400">{formatMMK(feature.price)}</span>}
                                  </span>
                                </label>
                              );
                            })}
                          </div>
                        </details>
                      );
                    })}
                  </div>
                )}
              </div>
              {selectedFeatures.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedFeatures.map((feature) => (
                    <span key={feature.id} className="inline-flex max-w-full items-center gap-1.5 rounded-lg border border-emerald-300/15 bg-emerald-300/[0.055] py-1 pl-2.5 pr-1.5 text-[11px] text-emerald-100">
                      <span className="truncate">{feature.name}</span>
                      <button type="button" aria-label={`Remove ${feature.name}`} onClick={() => removeFeature(feature.id)} className="grid h-5 w-5 shrink-0 place-items-center rounded text-emerald-200/70 transition hover:bg-white/10 hover:text-white"><X size={12} /></button>
                    </span>
                  ))}
                </div>
              )}
              <p className="mt-2 text-[10px] leading-4 text-slate-600">Feature prices follow the supplied list; the workflow engine rate is an estimate. WebDevPort will confirm the final scope.</p>
            </section>
            </>}

            {requestPath === "website" && <>
            <div className="my-7 h-px bg-gradient-to-r from-transparent via-white/[0.09] to-transparent" />

            <div className="rounded-2xl border border-blue-300/25 bg-blue-300/[0.045] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-blue-300/15 text-blue-200"><ShieldCheck size={18} /></span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-100">1-Year Website Care &amp; Maintenance</h3>
                      <p className="mt-1 text-xs leading-5 text-slate-400">Automatically included in your quote based on the selected package.</p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-200"><Check size={12} /> Included</span>
                  </div>
                  <div className="mt-4 flex items-start justify-between gap-4 border-t border-white/[0.08] pt-3">
                    <div>
                      <p className="text-sm font-medium text-blue-100">{selectedPackage.care.name}</p>
                      <p className="mt-1 max-w-md text-xs leading-5 text-slate-400">{selectedPackage.care.description}</p>
                    </div>
                    <span className="shrink-0 text-right text-sm font-semibold tabular-nums text-blue-200">{formatMMK(selectedPackage.care.price)}<span className="block text-[10px] font-normal text-slate-500">per year</span></span>
                  </div>
                </div>
              </div>
            </div>
              </>}

              {needsScopeDetails && (
                <section className="mt-7 rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.035] p-4 sm:p-5" aria-labelledby="scope-details-title">
                  <h3 id="scope-details-title" className="text-sm font-semibold text-slate-100">{requestPathLabel} details</h3>
                  <p className="mt-1 text-[11px] leading-5 text-slate-400">Tell us what you need. We’ll review the scope and send a quote; no unapproved fixed price is shown.</p>
                  {needsExistingWebsiteUrl && (
                    <label className="mt-4 block">
                      <span className="mb-1.5 block text-[11px] font-medium text-slate-400">Current website / calculator URL</span>
                      <input
                        type="url"
                        value={existingWebsiteUrl}
                        onChange={(event) => setExistingWebsiteUrl(event.target.value)}
                        placeholder="https://example.com"
                        aria-label="Current website or calculator URL"
                        className="h-10 w-full rounded-xl border border-white/[0.09] bg-[#0a0f18] px-3 text-sm text-white outline-none focus:border-cyan-300/40"
                      />
                    </label>
                  )}
                  <label className="mt-4 block">
                    <span className="mb-1.5 block text-[11px] font-medium text-slate-400">
                      {requestPath === "custom-system" ? "Describe your system and workflow" : "Describe the changes you want"}
                    </span>
                    <textarea
                      value={scopeDescription}
                      onChange={(event) => setScopeDescription(event.target.value)}
                      rows={4}
                      maxLength={2000}
                      placeholder={
                        requestPath === "custom-system"
                          ? "What should the system help your business do?"
                          : requestPath === "website-update"
                            ? "What should be updated, fixed, or added?"
                            : "What should change in the calculator?"
                      }
                      aria-label="Describe requested work"
                      className="w-full resize-y rounded-xl border border-white/[0.09] bg-[#0a0f18] px-3 py-2.5 text-sm text-white outline-none placeholder:text-slate-600 focus:border-cyan-300/40"
                    />
                  </label>
                </section>
              )}
            <div className="my-7 h-px bg-gradient-to-r from-transparent via-white/[0.09] to-transparent" />

            <div className="mb-4">
              <p className="text-sm font-medium text-slate-200">Where should we send your quote?</p>
              <p className="mt-1 text-xs text-slate-500">Add your details so our team can follow up.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-slate-400">Client name</span>
                <input value={clientName} onChange={(event) => setClientName(event.target.value)} placeholder="Your name" autoComplete="name" className="h-11 w-full rounded-xl border border-white/[0.09] bg-[#0a0f18] px-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-emerald-300/40 focus:ring-2 focus:ring-emerald-300/10" />
              </label>
              <label className="block">
                <span className="mb-1.5 block text-xs font-medium text-slate-400">Phone / Telegram handle</span>
                <input value={contact} onChange={(event) => setContact(event.target.value)} placeholder="+95 9... or @handle" autoComplete="tel" className="h-11 w-full rounded-xl border border-white/[0.09] bg-[#0a0f18] px-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-emerald-300/40 focus:ring-2 focus:ring-emerald-300/10" />
              </label>
            </div>
            {!quoteReady && (
              <p className="mt-2.5 text-[11px] text-slate-500">
                {clientName.trim().length === 0 || contact.trim().length === 0
                  ? "Enter your name and contact details to send a quote."
                  : requestPath === "instant-feature" && selectedFeatures.length === 0
                    ? "Select at least one feature to request an instant feature estimate."
                    : !scopeDescription.trim()
                      ? "Describe the requested work before sending."
                      : needsExistingWebsiteUrl && !isExistingUrlValid
                        ? "Enter a valid http:// or https:// website URL."
                        : ""}
              </p>
            )}
          </section>

          <aside className="lg:sticky lg:top-6">
            <div className="relative overflow-hidden rounded-3xl border border-emerald-300/20 bg-[#0d151c] shadow-[0_24px_90px_rgba(0,0,0,0.35),0_0_60px_rgba(16,185,129,0.055)]">
              <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-32 h-64 w-64 rounded-full bg-emerald-400/[0.08] blur-3xl" />
              <div className="relative border-b border-white/[0.08] p-5 sm:p-6">
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.17em] text-emerald-300">Your estimate</p>
                    <h2 className="mt-1.5 text-xl font-semibold text-white">Project quote</h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-2.5 py-1.5 text-[10px] font-semibold tracking-wide text-emerald-200"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-300" /> LIVE</span>
                </div>
                {requestPath === "website" ? <>
                <div className="rounded-2xl border border-white/[0.08] bg-[#080d14]/75 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-lg font-semibold text-white">{selectedPackage.name}</h3>
                        {packageKey === "premium" && <span className="rounded-full border border-blue-300/20 bg-blue-300/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-wide text-blue-200">Most popular</span>}
                      </div>
                      <p className="mt-1 text-xs leading-5 text-slate-400">{selectedPackage.tagline}</p>
                    </div>
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-emerald-200">{formatMMK(selectedPackage.price)}</span>
                  </div>
                  <div className="my-4 h-px bg-white/[0.07]" />
                  <ul className="grid gap-2.5">
                    {selectedPackage.features.map((feature) => <li key={feature} className="flex items-start gap-2 text-xs text-slate-300"><Check size={14} className="mt-0.5 shrink-0 text-emerald-300" />{feature}</li>)}
                  </ul>
                </div>
                <div className="mt-3 flex items-center justify-between rounded-xl bg-white/[0.035] px-3.5 py-3 text-xs">
                  <span className="text-slate-400">Project size</span><span className="font-medium text-slate-200">{pageCount} {pageCount === 1 ? "page" : "pages"}</span>
                </div>
                <div className="mt-2 flex items-center justify-between rounded-xl bg-white/[0.035] px-3.5 py-3 text-xs">
                  <span className="text-slate-400">Project type</span><span className="font-medium text-slate-200">{selectedProjectType.label}</span>
                </div>
                <div className="mt-2 flex items-center justify-between rounded-xl bg-white/[0.035] px-3.5 py-3 text-xs">
                  <span className="flex items-center gap-1.5 text-slate-400"><BadgeCheck size={14} className="text-emerald-300" /> Defect warranty</span><span className="font-medium text-slate-200">{selectedPackage.warranty} days included</span>
                </div>
                </> : requestPath === "instant-feature" ? (
                  <div className="rounded-2xl border border-white/[0.08] bg-[#080d14]/75 p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">Feature-only estimate</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">Select one or more listed features for an existing website. Package features are priced as standalone work.</p>
                    <p className="mt-3 text-xs text-slate-500">{selectedFeatures.length} feature{selectedFeatures.length === 1 ? "" : "s"} selected</p>
                  </div>
                ) : (
                  <div className="rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.04] p-4">
                    <p className="text-xs font-semibold uppercase tracking-wide text-cyan-200">Scope-based quote</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{requestPathLabel}. We’ll review your notes and send a quote; no fixed price is assumed.</p>
                    {needsExistingWebsiteUrl && existingWebsiteUrl.trim() && <p className="mt-2 break-all text-xs text-slate-500">{existingWebsiteUrl.trim()}</p>}
                  </div>
                )}
              </div>

              <div className="relative p-5 sm:p-6">
                {requestPath === "website" ? <>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-3 text-slate-400"><span>Base package</span><span className="shrink-0 tabular-nums text-slate-200">{formatMMK(basePackagePrice)}</span></div>
                  {selectedFeatures.length > 0 && <div className="flex justify-between gap-3 text-slate-400"><span>Feature add-ons · {selectedFeatures.length}</span><span className="shrink-0 tabular-nums text-slate-200">{formatMMK(featureTotal)}</span></div>}
                  <div className="flex justify-between gap-3 text-slate-400"><span className="max-w-[65%]">{selectedPackage.care.name} · 1 year</span><span className="shrink-0 tabular-nums text-blue-200">+{formatMMK(annualCare)}</span></div>
                  <div className="flex justify-between gap-3 border-t border-white/[0.08] pt-3 text-slate-400"><span>Development total</span><span className="shrink-0 tabular-nums text-slate-200">{formatMMK(developmentTotal)}</span></div>
                </div>

                <div className="mt-4 rounded-2xl border border-emerald-300/15 bg-gradient-to-br from-emerald-300/[0.11] to-blue-300/[0.055] p-4">
                  <div className="flex items-end justify-between gap-3">
                    <div>
                      <p className="text-xs font-medium text-emerald-100/80">Grand total · first year</p>
                      <p className="mt-1 text-[10px] text-slate-500">Includes one year of package care</p>
                    </div>
                    <p className="text-right text-2xl font-semibold tracking-tight tabular-nums text-white sm:text-[28px]">{formatMMK(grandTotal)}</p>
                  </div>
                </div>

                <div className="mt-3 flex gap-2.5 rounded-xl border border-blue-300/10 bg-blue-300/[0.04] p-3 text-[11px] leading-[1.65] text-slate-400">
                  <ShieldCheck className="mt-0.5 shrink-0 text-blue-300" size={15} />
                  <p><span className="font-medium text-slate-200">Payment terms:</span> 50% upfront deposit ({formatMMK(deposit)}) to start, 50% upon demo approval before launch.</p>
                </div>
                </> : requestPath === "instant-feature" ? <>
                  <div className="space-y-2.5 text-sm">
                    {selectedFeatures.length > 0
                      ? selectedFeatures.map((feature) => (
                        <div key={feature.id} className="flex justify-between gap-3 text-slate-400">
                          <span className="min-w-0">{feature.name}</span>
                          <span className="shrink-0 tabular-nums text-slate-200">{formatMMK(feature.price)}</span>
                        </div>
                      ))
                      : <p className="text-xs text-slate-500">Choose features to see their prices here.</p>}
                    <div className="flex justify-between gap-3 border-t border-white/[0.08] pt-3 text-slate-300">
                      <span>Selected feature total</span>
                      <span className="shrink-0 tabular-nums">{formatMMK(developmentTotal)}</span>
                    </div>
                  </div>
                  <div className="mt-4 rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.06] p-4">
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <p className="text-xs font-medium text-cyan-100">One-time feature estimate</p>
                        <p className="mt-1 text-[10px] text-slate-500">No package or annual care added</p>
                      </div>
                      <p className="text-right text-2xl font-semibold tabular-nums text-white">{formatMMK(developmentTotal)}</p>
                    </div>
                  </div>
                  {selectedFeatures.length > 0 && (
                    <div className="mt-3 flex gap-2.5 rounded-xl border border-blue-300/10 bg-blue-300/[0.04] p-3 text-[11px] leading-[1.65] text-slate-400">
                      <ShieldCheck className="mt-0.5 shrink-0 text-blue-300" size={15} />
                      <p><span className="font-medium text-slate-200">Deposit:</span> {formatMMK(deposit)} (50% of selected feature total). <span className="font-medium text-slate-200">Remaining:</span> {formatMMK(remainingPayment)} after demo approval before launch.</p>
                    </div>
                  )}
                </> : (
                  <div className="rounded-2xl border border-cyan-300/15 bg-cyan-300/[0.04] p-4">
                    <p className="text-xs font-semibold text-cyan-100">Pricing after scope review</p>
                    <p className="mt-1.5 text-[11px] leading-5 text-slate-400">No package, feature, maintenance, or deposit amount is assumed for this request.</p>
                  </div>
                )}

                <div className="mt-5 grid gap-2.5">
                  <a
                    href={quoteReady ? `https://t.me/webdevport?text=${encodedQuote}` : undefined}
                    target="_blank"
                    rel="noreferrer"
                    aria-disabled={!quoteReady}
                    onClick={(event) => { if (!quoteReady) event.preventDefault(); }}
                    className={`group flex h-12 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition ${quoteReady ? "bg-[#229ed9] text-white shadow-[0_6px_25px_rgba(34,158,217,0.18)] hover:bg-[#36aee8]" : "cursor-not-allowed bg-slate-700/60 text-slate-400"}`}
                  >
                    <MessageCircle size={17} /> Send Quote via Telegram <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href={quoteReady ? `viber://chat?number=%2B959754957369&text=${encodedQuote}` : undefined}
                    aria-disabled={!quoteReady}
                    onClick={(event) => { if (!quoteReady) event.preventDefault(); }}
                    className={`flex h-12 items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition ${quoteReady ? "border-[#8f5be8]/35 bg-[#8f5be8]/10 text-[#d4b8ff] hover:border-[#ad82ff]/55 hover:bg-[#8f5be8]/15" : "cursor-not-allowed border-white/[0.07] bg-white/[0.025] text-slate-500"}`}
                  >
                    <MessageCircle size={17} /> Send Quote via Viber
                  </a>
                  <button type="button" onClick={copyQuote} className="flex h-11 items-center justify-center gap-2 rounded-xl border border-white/[0.09] bg-white/[0.025] text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.055] hover:text-white">
                    <Clipboard size={15} /> Copy quote breakdown
                  </button>
                </div>
                <p className="mt-4 text-center text-[10px] leading-4 text-slate-600">
                  {requestPath === "website"
                    ? "Estimate only. Final scope and pricing confirmed with our team."
                    : requestPath === "instant-feature"
                      ? "Feature prices are estimates; final compatibility and scope are confirmed with our team."
                      : "No price is invented for this request. Our team will scope it and provide a quote."}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-slate-500"><LifeBuoy size={13} className="text-emerald-300/70" /> Questions? Our team is happy to help <ArrowDown size={12} /></div>
          </aside>
        </div>
        <footer className="mt-14 border-t border-white/[0.06] pt-6 text-center text-xs text-slate-600">
          <p>Thoughtful websites. Transparent pricing. Made with care by WebDevPort.</p>
        </footer>
      </main>
      {toast && (
        <div role="status" aria-live="polite" className={`toast-enter fixed bottom-5 left-1/2 z-50 flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2 rounded-xl border px-4 py-3 text-sm shadow-2xl ${toast.startsWith("Could not") ? "border-rose-300/20 bg-[#25151a] text-rose-100" : "border-emerald-300/20 bg-[#10231b] text-emerald-100"}`}>
          {toast.startsWith("Could not") ? <CircleHelp size={16} /> : <CheckCircle2 size={16} />} {toast}
        </div>
      )}
    </div>
  );
}

export default App;
