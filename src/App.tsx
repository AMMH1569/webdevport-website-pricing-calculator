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
  Settings2,
  ShieldCheck,
  Sparkles,
  Zap,
  X,
} from "lucide-react";

type PackageKey = "landing" | "standard" | "premium" | "business";
type ProjectType = {
  id: string;
  key: PackageKey;
  label: string;
  description: string;
  icon: typeof FileText;
  minPages: number;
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
  price: number;
  includedFor?: PackageKey[];
};

const projectTypes: ProjectType[] = [
  { id: "landing", key: "landing", label: "Landing page", description: "A focused page that converts", icon: FileText, minPages: 1 },
  { id: "standard", key: "standard", label: "Company / portfolio", description: "A polished site for your business", icon: Globe2, minPages: 2 },
  { id: "premium", key: "premium", label: "CMS / blog / catalog", description: "Content you can manage yourself", icon: Layers3, minPages: 4 },
  { id: "business", key: "business", label: "E-commerce / booking / app", description: "A custom system built around you", icon: Code2, minPages: 7 },
  { id: "custom-system", key: "business", label: "Custom System", description: "A tailored system for your workflow", icon: Settings2, minPages: 7 },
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
  "User Accounts & Community",
  "Content, Search & Discovery",
  "Customer Support & Communication",
  "Interactive Tools & Engagement",
];

const featureCatalog: FeatureOption[] = [
  { id: "booking-calendar", name: "Online booking calendar", category: featureCategories[0], price: 250_000, includedFor: ["business"] },
  { id: "availability-rules", name: "Advanced availability & time-slot rules", category: featureCategories[0], price: 120_000 },
  { id: "booking-reminders", name: "Booking confirmations & reminders", category: featureCategories[0], price: 120_000 },
  { id: "product-catalog", name: "Product catalog & variants", category: featureCategories[0], price: 250_000, includedFor: ["business"] },
  { id: "shopping-cart", name: "Shopping cart", category: featureCategories[0], price: 180_000, includedFor: ["business"] },
  { id: "checkout", name: "Checkout flow", category: featureCategories[0], price: 180_000, includedFor: ["business"] },
  { id: "payment-gateway", name: "Online payment gateway integration", category: featureCategories[0], price: 300_000 },
  { id: "order-tracking", name: "Order status tracking & history", category: featureCategories[0], price: 150_000 },
  { id: "account-login", name: "Customer registration & login", category: featureCategories[1], price: 150_000 },
  { id: "customer-profile", name: "Customer profile & address management", category: featureCategories[1], price: 100_000 },
  { id: "account-recovery", name: "Email verification & password recovery", category: featureCategories[1], price: 80_000 },
  { id: "member-content", name: "Member-only content access", category: featureCategories[1], price: 150_000 },
  { id: "reviews", name: "Customer reviews & ratings", category: featureCategories[1], price: 120_000 },
  { id: "community-comments", name: "Community comments & discussions", category: featureCategories[1], price: 150_000 },
  { id: "wishlist", name: "Wishlist & saved favorites", category: featureCategories[1], price: 80_000 },
  { id: "staff-roles", name: "Staff roles & permissions", category: featureCategories[1], price: 150_000 },
  { id: "cms-pages", name: "CMS-managed content pages", category: featureCategories[2], price: 250_000, includedFor: ["premium"] },
  { id: "blog-publishing", name: "Blog & article publishing", category: featureCategories[2], price: 180_000, includedFor: ["premium"] },
  { id: "site-search", name: "Site-wide search", category: featureCategories[2], price: 120_000 },
  { id: "category-browsing", name: "Category browsing & filters", category: featureCategories[2], price: 100_000 },
  { id: "advanced-filters", name: "Advanced filters & sorting", category: featureCategories[2], price: 150_000 },
  { id: "multilingual", name: "Multilingual content selector", category: featureCategories[2], price: 250_000 },
  { id: "image-gallery", name: "Interactive image gallery & lightbox", category: featureCategories[2], price: 100_000 },
  { id: "advanced-seo", name: "Advanced SEO & social sharing previews", category: featureCategories[2], price: 120_000 },
  { id: "lead-form", name: "Contact & lead capture form", category: featureCategories[3], price: 80_000, includedFor: ["landing", "standard"] },
  { id: "live-chat", name: "Live chat widget", category: featureCategories[3], price: 100_000 },
  { id: "faq", name: "Interactive FAQ section", category: featureCategories[3], price: 50_000 },
  { id: "messenger-contact", name: "WhatsApp / Messenger quick contact", category: featureCategories[3], price: 50_000 },
  { id: "email-notifications", name: "Automated email notifications", category: featureCategories[3], price: 100_000 },
  { id: "support-tickets", name: "Customer support ticket workflow", category: featureCategories[3], price: 250_000 },
  { id: "newsletter", name: "Newsletter signup integration", category: featureCategories[3], price: 80_000 },
  { id: "feedback-surveys", name: "Feedback & survey forms", category: featureCategories[3], price: 100_000 },
  { id: "testimonials", name: "Testimonial carousel", category: featureCategories[4], price: 50_000 },
  { id: "maps-directions", name: "Interactive map & directions", category: featureCategories[4], price: 80_000 },
  { id: "quote-calculator", name: "Custom price / quote calculator", category: featureCategories[4], price: 200_000 },
  { id: "file-upload", name: "File upload & document submission", category: featureCategories[4], price: 150_000 },
  { id: "resource-library", name: "Downloadable resource library", category: featureCategories[4], price: 100_000 },
  { id: "social-feed", name: "Embedded social media feed", category: featureCategories[4], price: 80_000 },
  { id: "event-calendar", name: "Event calendar & RSVP", category: featureCategories[4], price: 150_000 },
  { id: "analytics-dashboard", name: "Analytics dashboard & data charts", category: featureCategories[4], price: 300_000 },
];

const formatMMK = (amount: number) => `${amount.toLocaleString("en-US")} MMK`;
const packageForPages = (pages: number): PackageKey => {
  if (pages <= 1) return "landing";
  if (pages <= 3) return "standard";
  if (pages <= 6) return "premium";
  return "business";
};

function App() {
  const [pageCount, setPageCount] = useState(1);
  const [selectedProjectTypeId, setSelectedProjectTypeId] = useState("landing");
  const [clientName, setClientName] = useState("");
  const [contact, setContact] = useState("");
  const [toast, setToast] = useState("");
  const [selectedFeatureIds, setSelectedFeatureIds] = useState<string[]>([]);
  const [featureDropdownOpen, setFeatureDropdownOpen] = useState(false);

  const packageKey = packageForPages(pageCount);
  const selectedPackage = packages[packageKey];
  const selectedProjectType = projectTypes.find((type) => type.id === selectedProjectTypeId) ?? projectTypes[0];
  const selectedFeatures = useMemo(
    () => featureCatalog.filter((feature) => selectedFeatureIds.includes(feature.id) && !feature.includedFor?.includes(packageKey)),
    [packageKey, selectedFeatureIds],
  );
  const featureTotal = selectedFeatures.reduce((total, feature) => total + feature.price, 0);
  const developmentTotal = selectedPackage.price + featureTotal;
  const annualCare = selectedPackage.care.price;
  const grandTotal = developmentTotal + annualCare;
  const deposit = Math.ceil(developmentTotal / 2);

  const quoteText = useMemo(() => {
    const lines = [
      "WEBDEVPORT — WEBSITE PROJECT QUOTE",
      "",
      `Client: ${clientName.trim() || "Not provided"}`,
      `Contact: ${contact.trim() || "Not provided"}`,
      `Selected package: ${selectedPackage.name} — ${formatMMK(selectedPackage.price)}`,
      `Project type: ${selectedProjectType.label}`,
      `Pages: ${pageCount} ${pageCount === 1 ? "page" : "pages"}`,
      ...(selectedFeatures.length > 0
        ? ["", "Selected functional features:", ...selectedFeatures.map((feature) => `- ${feature.name}: ${formatMMK(feature.price)}`), `Feature add-ons total: ${formatMMK(featureTotal)}`]
        : ["", "Selected functional features: None"]),
      `Included warranty: ${selectedPackage.warranty}-day defect warranty`,
      `One-time development total: ${formatMMK(developmentTotal)}`,
      `Payment terms: 50% upfront deposit (${formatMMK(deposit)}) to start, 50% upon demo approval before launch.`,
      `Included 1-year care: ${selectedPackage.care.name} — ${formatMMK(annualCare)}/year`,
      `Care includes: ${selectedPackage.care.description}`,
      `First-year grand total: ${formatMMK(grandTotal)}`,
      "",
      "Feature add-on prices are suggested one-time estimates; final scope and pricing are confirmed with WebDevPort.",
    ];
    return lines.join("\n");
  }, [annualCare, clientName, contact, deposit, developmentTotal, featureTotal, grandTotal, pageCount, selectedFeatures, selectedPackage, selectedProjectType]);

  useEffect(() => {
    if (!toast) return;
    const timeout = window.setTimeout(() => setToast(""), 2800);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  useEffect(() => {
    setSelectedFeatureIds((current) => current.filter((id) => {
      const feature = featureCatalog.find((item) => item.id === id);
      return feature && !feature.includedFor?.includes(packageKey);
    }));
  }, [packageKey]);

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
  const contactReady = clientName.trim().length > 0 && contact.trim().length > 0;
  const encodedQuote = encodeURIComponent(quoteText);
  const toggleFeature = (feature: FeatureOption) => {
    if (feature.includedFor?.includes(packageKey)) return;
    setSelectedFeatureIds((current) => current.includes(feature.id)
      ? current.filter((id) => id !== feature.id)
      : [...current, feature.id]);
  };
  const removeFeature = (id: string) => setSelectedFeatureIds((current) => current.filter((item) => item !== id));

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
                <p className="mt-2 text-sm text-slate-400">Your package updates automatically as your project grows.</p>
              </div>
              <span className="hidden h-11 w-11 shrink-0 place-items-center rounded-2xl border border-blue-300/15 bg-blue-300/[0.07] text-blue-200 sm:grid"><Zap size={19} /></span>
            </div>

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

            <div className="my-7 h-px bg-gradient-to-r from-transparent via-white/[0.09] to-transparent" />

            <section aria-labelledby="feature-selection-title">
              <div className="mb-3 flex items-start justify-between gap-3">
                <div>
                  <h3 id="feature-selection-title" className="text-sm font-medium text-slate-200">Choose website features</h3>
                  <p className="mt-1 text-xs leading-5 text-slate-500">Pick useful extras and see their suggested one-time cost in your quote.</p>
                </div>
                <span className="shrink-0 rounded-full border border-blue-300/15 bg-blue-300/[0.06] px-2.5 py-1 text-[10px] font-medium text-blue-200">40 options</span>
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
                    <span className="text-sm font-medium text-slate-200">{selectedFeatures.length ? `${selectedFeatures.length} feature${selectedFeatures.length === 1 ? "" : "s"} selected` : "Select features to add"}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-emerald-200">
                    {selectedFeatures.length ? `+${formatMMK(featureTotal)}` : "Browse features"}
                    <ChevronDown size={15} className={`transition-transform ${featureDropdownOpen ? "rotate-180" : ""}`} />
                  </span>
                </button>
                {featureDropdownOpen && (
                  <div id="feature-dropdown" className="absolute left-0 right-0 top-full z-30 mt-2 max-h-[390px] overflow-y-auto rounded-2xl border border-white/10 bg-[#0b111a] p-2 shadow-2xl shadow-black/50">
                    <p className="sticky top-0 z-10 rounded-xl border-b border-white/[0.06] bg-[#0b111a] px-3 py-2 text-[11px] leading-5 text-slate-500">
                      Suggested one-time prices. Features already included in {selectedPackage.name} are marked.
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
                              const included = feature.includedFor?.includes(packageKey) ?? false;
                              const selected = selectedFeatureIds.includes(feature.id) && !included;
                              return (
                                <label key={feature.id} className={`flex cursor-pointer items-center gap-2.5 rounded-lg px-2.5 py-2 transition ${included ? "cursor-default bg-emerald-300/[0.035]" : "hover:bg-white/[0.04]"}`}>
                                  <input
                                    type="checkbox"
                                    checked={selected}
                                    disabled={included}
                                    onChange={() => toggleFeature(feature)}
                                    className="h-4 w-4 shrink-0 rounded border-white/20 bg-[#111a26] accent-emerald-400"
                                  />
                                  <span className="min-w-0 flex-1 text-xs leading-5 text-slate-300">{feature.name}</span>
                                  <span className={`shrink-0 text-[10px] font-medium tabular-nums ${included ? "text-emerald-300" : "text-slate-400"}`}>
                                    {included ? "Included" : formatMMK(feature.price)}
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
              <p className="mt-2 text-[10px] leading-4 text-slate-600">These are suggested estimates; WebDevPort will confirm the final scope and price.</p>
            </section>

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
            {!contactReady && <p className="mt-2.5 text-[11px] text-slate-500">Enter your name and contact details to send a quote directly.</p>}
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
              </div>

              <div className="relative p-5 sm:p-6">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-3 text-slate-400"><span>Base package</span><span className="shrink-0 tabular-nums text-slate-200">{formatMMK(selectedPackage.price)}</span></div>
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

                <div className="mt-5 grid gap-2.5">
                  <a
                    href={contactReady ? `https://t.me/webdevport?text=${encodedQuote}` : undefined}
                    target="_blank"
                    rel="noreferrer"
                    aria-disabled={!contactReady}
                    onClick={(event) => { if (!contactReady) event.preventDefault(); }}
                    className={`group flex h-12 items-center justify-center gap-2 rounded-xl text-sm font-semibold transition ${contactReady ? "bg-[#229ed9] text-white shadow-[0_6px_25px_rgba(34,158,217,0.18)] hover:bg-[#36aee8]" : "cursor-not-allowed bg-slate-700/60 text-slate-400"}`}
                  >
                    <MessageCircle size={17} /> Send Quote via Telegram <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href={contactReady ? `viber://chat?number=%2B959754957369&text=${encodedQuote}` : undefined}
                    aria-disabled={!contactReady}
                    onClick={(event) => { if (!contactReady) event.preventDefault(); }}
                    className={`flex h-12 items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition ${contactReady ? "border-[#8f5be8]/35 bg-[#8f5be8]/10 text-[#d4b8ff] hover:border-[#ad82ff]/55 hover:bg-[#8f5be8]/15" : "cursor-not-allowed border-white/[0.07] bg-white/[0.025] text-slate-500"}`}
                  >
                    <MessageCircle size={17} /> Send Quote via Viber
                  </a>
                  <button type="button" onClick={copyQuote} className="flex h-11 items-center justify-center gap-2 rounded-xl border border-white/[0.09] bg-white/[0.025] text-sm font-medium text-slate-300 transition hover:border-white/20 hover:bg-white/[0.055] hover:text-white">
                    <Clipboard size={15} /> Copy quote breakdown
                  </button>
                </div>
                <p className="mt-4 text-center text-[10px] leading-4 text-slate-600">Estimate only. Final scope and pricing confirmed with our team.</p>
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
