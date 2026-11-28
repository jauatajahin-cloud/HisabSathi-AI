export type Language = 'bn' | 'en';

export interface BilingualText {
  bn: string;
  en: string;
}

export const LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrB8zDqbWuLi2a1JwqZMBT4LErMjteOdPlXXSsvrMABWBAcWaWNHqP0LziNs8nPDj6B_oICBe19exoLXnINv1HFbkYTe2td8c-89IAVlIedCDxcnGiE2Mj4EUs0ta2nwvdxsyPLnoEQDGGd08HVM9ofvb-0ZQbYmMtvCfEXIUl7YA2c3Ss8NYegEQwbSlocdsWu5WPY-_kGah-1_GCQ9KDyNKosSV11wgSPQB5umLHk';

export const NAV_ITEMS = [
  { id: 'overview', label: { bn: 'ওভারভিউ', en: 'Overview' } },
  { id: 'problem-market', label: { bn: 'সমস্যা ও বাজার', en: 'Problem & Market' } },
  { id: 'simulator', label: { bn: 'অ্যাপ সিমুলেটর', en: 'App Simulator' } },
  { id: 'architecture', label: { bn: 'আর্কিটেকচার', en: 'Architecture' } },
  { id: 'pricing', label: { bn: 'প্রাইসিং', en: 'Pricing' } },
  { id: 'marketing-ads', label: { bn: 'মার্কেটিং ও অ্যাড', en: 'Marketing & Ads' } },
  { id: 'roadmap', label: { bn: 'রোডম্যাপ', en: 'Roadmap' } },
  { id: 'investment-vision', label: { bn: 'বিনিয়োগ ও ভিশন', en: 'Investment & Vision' } },
];

export const HERO_STATS = [
  {
    value: { bn: '৳১,২০,০০০+', en: '৳120,000+' },
    label: {
      bn: 'গড় বার্ষিক প্রত্যক্ষ কর ও জরিমানা সাশ্রয়',
      en: 'Avg. Annual Tax & Penalty Savings',
    },
    colorClass: 'text-primary',
  },
  {
    value: { bn: '৯৯.৪%', en: '99.4%' },
    label: {
      bn: 'বাংলা ও বাংলিশ ভয়েস রিকগনিশন এক্যুরেসি',
      en: 'Bangla & Banglish Voice Recognition Accuracy',
    },
    colorClass: 'text-on-surface',
  },
  {
    value: { bn: '১০ মিনিটে', en: '10 Mins' },
    label: {
      bn: 'বার্ষিক ট্যাক্স রিটার্ন ফাইল ড্রাফট প্রস্তুত',
      en: 'Annual Tax Return Draft Prepared',
    },
    colorClass: 'text-secondary',
  },
];

export const TRUST_BADGES = [
  { icon: 'verified', label: { bn: 'NBR Tax Act 2023', en: 'NBR Tax Act 2023' }, accent: 'primary' },
  { icon: 'lock', label: { bn: '256-bit Bank Grade', en: '256-bit Bank Grade' }, accent: 'primary' },
  { icon: 'wallet', label: { bn: 'bKash & Nagad Ready', en: 'bKash & Nagad Ready' }, accent: 'secondary' },
  { icon: 'flag', label: { bn: 'iDEA & Startup BD', en: 'iDEA & Startup BD' }, accent: 'primary' },
] as const;

export const PROBLEM_CARDS = [
  {
    id: 'cmsme',
    icon: 'book',
    tone: 'error' as const,
    metric: { bn: '৭৮ লাখ+ (7.8M+)', en: '7.8M+ Entities' },
    title: { bn: 'CMSME সনাতন খাতা নির্ভর', en: 'Red-Khata Dependency in CMSMEs' },
    desc: {
      bn: '৮৫% ব্যবসায়ী ম্যানুয়াল লাল খাতা বা সাধারণ এক্সেল শিটে হিসাব রাখেন, যার ফলে ভ্যাট নিরীক্ষা ও ব্যাংকিং লোনের সময় প্রামাণ্য নথির অভাবে জরিমানা গুণতে হয়।',
      en: '85% of merchants rely on manual paper ledgers or spreadsheets, facing steep penalties during VAT audits and missing documentation for SME bank loans.',
    },
    footerLabel: { bn: 'ত্রুটি হার: ৭২%', en: 'Error Rate: 72%' },
  },
  {
    id: 'freelancer',
    icon: 'currency',
    tone: 'primary' as const,
    metric: { bn: '১০ লাখ+ (1.0M+)', en: '1.0M+ Earners' },
    title: { bn: 'গ্লোবাল ফ্রিল্যান্সার জটিলতা', en: 'Global Freelancer Compliance Gap' },
    desc: {
      bn: 'Upwork, Fiverr এবং Payoneer থেকে আসা ফরেন রেমিট্যান্সের প্রণোদনা প্রাপ্তি, PRC কালেকশন এবং সেকশন ৮২সি অনুযায়ী ট্যাক্স এক্সাম্পশন সার্টিফিকেট তৈরি দুঃসাধ্য।',
      en: 'Tracking Upwork, Fiverr, and Payoneer inward remittances for cash incentives, PRC collection, and Section 82C tax exemption certificates remains daunting.',
    },
    footerLabel: { bn: 'ট্যাক্স ফ্রি রিবেট হারায় ৪০%', en: '40% Miss Tax Rebates' },
  },
  {
    id: 'vat',
    icon: 'receipt',
    tone: 'secondary' as const,
    metric: { bn: '৪৫% পর্যন্ত', en: 'Up to 45%' },
    title: { bn: 'ভ্যাট মিসক্যালকুলেশন', en: 'VAT & VDS Miscalculation' },
    desc: {
      bn: 'নতুন ভ্যাট আইন অনুযায়ী উৎসে ভ্যাট কর্তন (VDS) ও মুশক ৬.৩ চালান জারি করতে না পারায় মাঝারি ব্যবসায়ীদের প্রতি বছর লাখ টাকার বিলম্ব ফি ও জরিমানা হয়।',
      en: 'Failing to reconcile VAT Deducted at Source (VDS) and issue Mushak-6.3 challans exposes mid-sized businesses to heavy annual NBR late fees.',
    },
    footerLabel: { bn: 'বার্ষিক গড় ফাইন: ৳৩৫,০০০', en: 'Avg. Annual Fine: ৳35,000' },
  },
  {
    id: 'global',
    icon: 'globe',
    tone: 'neutral' as const,
    metric: { bn: 'গ্লোবাল টুলস', en: 'Global Software' },
    title: { bn: 'কুইকবুকস/জেরো ব্যর্থ', en: 'QuickBooks & Xero Mismatch' },
    desc: {
      bn: 'QuickBooks, Zoho বা Xero-তে বাংলা ভাষা সাপোর্ট নেই, BDT ডিরেক্ট ব্যাংক ফিড নেই, এবং বাংলাদেশের আয়কর আইন ২০২৩-এর কোনো ট্যাক্স স্ল্যাব বা রুলস ইন্টিগ্রেশন নেই।',
      en: 'QuickBooks, Zoho, and Xero lack Bengali support, direct BDT bank/MFS feeds, and Bangladesh Income Tax Act 2023 statutory slab integrations.',
    },
    footerLabel: { bn: 'লোকাল অ্যাডাপ্টেশন: < ২%', en: 'Local Adoption: < 2%' },
  },
];

export const COMPARISON_ROWS = [
  {
    feature: { bn: 'ডাটা এন্ট্রি মেথড', en: 'Data Entry Method' },
    redKhata: {
      bn: 'কলম ও ম্যানুয়াল হিসাব (ভুল হওয়ার ঝুঁকি)',
      en: 'Pen & paper manual entry (high error risk)',
    },
    globalTools: {
      bn: 'ইংরেজি কীবোর্ড টাইপিং ও জটিল ড্রপডাউন',
      en: 'English keyboard typing & complex dropdowns',
    },
    hisabSathi: {
      bn: 'বাংলা ভয়েস অডিও নোট + মেমো ও রসিদ OCR স্ক্যান',
      en: 'Bangla Voice Audio Note + Memo & Receipt OCR Scan',
    },
  },
  {
    feature: { bn: 'NBR ভ্যাট ও কর চালান', en: 'NBR VAT & Tax Challan' },
    redKhata: {
      bn: 'অপ্রস্তুত, জরিমানা ও অডিট নোটিশের ঝুঁকি',
      en: 'Unprepared; exposed to audits and penalties',
    },
    globalTools: {
      bn: 'ইউরোপ/ইউএস ট্যাক্স ফরম্যাট (BD অনুপযোগী)',
      en: 'US/EU tax templates (incompatible in BD)',
    },
    hisabSathi: {
      bn: 'স্বয়ংক্রিয় মুশক-৬.৩, VDS ও TDS ডিডাকশন রিপোর্ট',
      en: 'Automated Mushak-6.3, VDS & TDS Deduction Reports',
    },
  },
  {
    feature: { bn: 'ফ্রিল্যান্সার রেমিট্যান্স ট্র্যাকিং', en: 'Freelancer Remittance Tracking' },
    redKhata: {
      bn: 'কোনো হিসেব নেই (ব্যাংক স্টেটমেন্ট নির্ভর)',
      en: 'No tracking (relies on raw bank statements)',
    },
    globalTools: {
      bn: 'ট্যাক্স ফ্রেমওয়ার্ক নেই (ম্যানুয়াল ক্যালকুলেশন)',
      en: 'No local tax framework (manual calculation)',
    },
    hisabSathi: {
      bn: 'ট্যাক্স এক্সাম্পশন কোড ৮২সি ও পিআরসি ট্র্যাকার',
      en: 'Tax Exemption Code 82C & PRC Tracker',
    },
  },
  {
    feature: { bn: 'মাসিক খরচ / প্রাইসিং', en: 'Monthly Cost / Pricing' },
    redKhata: {
      bn: 'খাতা ৫০-২০০ টাকা (কিন্তু সময়ের অপচয়)',
      en: '৳50–200 notebook (huge manual time waste)',
    },
    globalTools: {
      bn: '$৩০ - $৭০/মাস (৳৩,৫০০ - ৳৮,৫০০ BDT)',
      en: '$30–$70/mo (৳3,500–৳8,500 BDT)',
    },
    hisabSathi: {
      bn: '৳০ থেকে শুরু (প্রো মাত্র ৳২৯৯/মাস) bKash সাপোর্টেড',
      en: 'Starts at ৳0 (Pro ৳299/mo) via bKash & Nagad',
    },
  },
];

export interface SimulatorTx {
  id: string;
  type: 'income' | 'expense';
  title: BilingualText;
  subtitle: BilingualText;
  amount: number;
  taxAmount?: number;
  isTaxRelated?: boolean;
  timeLabel: BilingualText;
  iconType: 'remittance' | 'utility' | 'consulting' | 'ads' | 'receipt' | 'voice';
}

export const INITIAL_TRANSACTIONS: SimulatorTx[] = [
  {
    id: 'tx-1',
    type: 'income',
    title: { bn: 'Upwork রেমিট্যান্স (USD to BDT)', en: 'Upwork Remittance (USD to BDT)' },
    subtitle: { bn: 'ট্যাক্স ফ্রি রেমিট্যান্স কোড 82C', en: 'Tax-Free Remittance Code 82C' },
    amount: 85000,
    isTaxRelated: true,
    timeLabel: { bn: 'গতকাল', en: 'Yesterday' },
    iconType: 'remittance',
  },
  {
    id: 'tx-2',
    type: 'expense',
    title: { bn: 'অফিস ওয়াইফাই ও ইউটিলিটি', en: 'Office Wi-Fi & Utilities' },
    subtitle: { bn: 'ভ্যাট চালান যুক্ত (মুশক ৬.৩)', en: 'VAT Challan Attached (Mushak 6.3)' },
    amount: 4200,
    taxAmount: 630,
    isTaxRelated: true,
    timeLabel: { bn: '৩ দিন আগে', en: '3 days ago' },
    iconType: 'utility',
  },
  {
    id: 'tx-3',
    type: 'income',
    title: { bn: 'মেঘনা কনসাল্টিং ফি', en: 'Meghna Consulting Fee' },
    subtitle: { bn: 'AIT ১০% বাদ দিয়ে প্রাপ্ত', en: 'Received net of 10% AIT' },
    amount: 60000,
    taxAmount: 6000,
    isTaxRelated: true,
    timeLabel: { bn: '৬ মে', en: 'May 6' },
    iconType: 'consulting',
  },
  {
    id: 'tx-4',
    type: 'expense',
    title: { bn: 'ফেসবুক বিজ্ঞাপন বিলিং', en: 'Meta Ads Billing' },
    subtitle: { bn: '১৫% ভ্যাট ব্যাংক থেকে কর্তন', en: '15% VAT deducted by bank' },
    amount: 12500,
    taxAmount: 1875,
    isTaxRelated: true,
    timeLabel: { bn: '৮ মে', en: 'May 8' },
    iconType: 'ads',
  },
];

export interface OcrSample {
  id: string;
  vendor: BilingualText;
  bin: string;
  date: BilingualText;
  amount: number;
  vatRate: number;
  vatAmount: number;
  confidence: string;
}

export const OCR_SAMPLES: OcrSample[] = [
  {
    id: 'ocr-bata',
    vendor: { bn: 'বাটা শুজ বিডি', en: 'Bata Shoe BD' },
    bin: '000492184-0101',
    date: { bn: '১২ মে, ২০২৪', en: 'May 12, 2024' },
    amount: 3450,
    vatRate: 5,
    vatAmount: 172.5,
    confidence: '99.1%',
  },
  {
    id: 'ocr-shwapno',
    vendor: { bn: 'স্বপ্ন সুপারশপ (প্যান্ট্রি)', en: 'Shwapno Supershop (Office Pantry)' },
    bin: '000118923-0202',
    date: { bn: '১৪ মে, ২০২৪', en: 'May 14, 2024' },
    amount: 4800,
    vatRate: 5,
    vatAmount: 240,
    confidence: '98.7%',
  },
  {
    id: 'ocr-startech',
    vendor: { bn: 'স্টার টেক অ্যান্ড ইঞ্জিনিয়ারিং', en: 'Star Tech & Engineering' },
    bin: '001827364-0103',
    date: { bn: '১৫ মে, ২০২৪', en: 'May 15, 2024' },
    amount: 18500,
    vatRate: 7.5,
    vatAmount: 1387.5,
    confidence: '99.4%',
  },
];

export interface VoicePreset {
  id: string;
  phrase: string;
  type: 'income' | 'expense';
  title: BilingualText;
  subtitle: BilingualText;
  amount: number;
  taxAmount?: number;
}

export const VOICE_PRESETS: VoicePreset[] = [
  {
    id: 'voice-fiverr',
    phrase: 'Fiverr থেকে ২০ হাজার পাইলাম...',
    type: 'income',
    title: { bn: 'Fiverr রেভিনিউ (ভয়েস নোট)', en: 'Fiverr Revenue (Voice Note)' },
    subtitle: { bn: 'ট্যাক্স কোড 82C অটো-ডিটেক্ট', en: 'Tax Code 82C Auto-Detected' },
    amount: 20000,
  },
  {
    id: 'voice-shyamoli',
    phrase: 'শ্যামলী ট্রান্সপোর্টে ৫ হাজার টাকা ডেলিভারি দিলাম',
    type: 'expense',
    title: { bn: 'শ্যামলী ট্রান্সপোর্ট ডেলিভারি (ভয়েস)', en: 'Shyamoli Transport Delivery (Voice)' },
    subtitle: { bn: 'লজিস্টিকস খরচ · ৭.৫% VDS চিহ্নিত', en: 'Logistics Expense · 7.5% VDS Flagged' },
    amount: 5000,
    taxAmount: 375,
  },
  {
    id: 'voice-payoneer',
    phrase: 'Payoneer থেকে আজকে ৫৫ হাজার টাকা ক্যাশ করলাম',
    type: 'income',
    title: { bn: 'Payoneer ইনওয়ার্ড রেমিট্যান্স (ভয়েস)', en: 'Payoneer Inward Remittance (Voice)' },
    subtitle: { bn: '২.৫% প্রণোদনা ও 82C এক্সাম্পশন', en: '2.5% Incentive & 82C Exemption' },
    amount: 55000,
  },
];

export const ITP_CONSULTANTS = [
  {
    id: 'itp-1',
    name: { bn: 'অ্যাড. মাহমুদুল হাসান (ITP)', en: 'Adv. Mahmudul Hasan (ITP)' },
    credential: { bn: 'এনবিআর লাইসেন্স #DH-4821 · ৮ বছরের অভিজ্ঞতা', en: 'NBR License #DH-4821 · 8 Yrs Exp' },
    specialty: { bn: 'ফ্রিল্যান্সার ৮২সি ও ভ্যাট অডিট', en: 'Freelancer 82C & VAT Audit' },
    fee: '৳১,৫০০',
  },
  {
    id: 'itp-2',
    name: { bn: 'তাসনিম আক্তার, এসিএ (CA)', en: 'Tasnim Akter, ACA (CA)' },
    credential: { bn: 'আইসিএবি ফেলো · কর্পোরেট ট্যাক্স', en: 'ICAB Fellow · Corporate Tax' },
    specialty: { bn: 'মুশক-৯.১ ও কোম্পানি রিটার্ন', en: 'Mushak-9.1 & Company Returns' },
    fee: '৳৩,৫০০',
  },
  {
    id: 'itp-3',
    name: { bn: 'রফিকুল ইসলাম (VAT Specialist)', en: 'Rafiqul Islam (VAT Specialist)' },
    credential: { bn: 'প্রাক্তন এনবিআর ভ্যাট কনসালট্যান্ট', en: 'Ex-NBR VAT Consultant' },
    specialty: { bn: 'VDS/TDS রিকনসিলিয়েশন ও চালান', en: 'VDS/TDS Reconciliation & Challan' },
    fee: '৳২,০০০',
  },
];

export const PRICING_TIERS = [
  {
    id: 'free',
    name: { bn: 'ফ্রি / স্টার্টার', en: 'Free / Starter' },
    badge: { bn: 'আজীবন বিনামূল্যে', en: 'Free Forever' },
    description: {
      bn: 'নতুন ফ্রিল্যান্সার ও অতি ক্ষুদ্র খুচরা দোকানের জন্য আদর্শ।',
      en: 'Ideal for new freelancers and micro retail stores getting started.',
    },
    monthlyPrice: { bn: '৳০', en: '৳0' },
    yearlyPrice: { bn: '৳০', en: '৳0' },
    featured: false,
    cta: { bn: 'বিনামূল্যে রেজিস্টার করুন', en: 'Register for Free' },
    features: [
      { included: true, text: { bn: 'মাসিক ৩০টি পর্যন্ত লেনদেন ট্র্যাকিং', en: 'Up to 30 monthly transactions tracked' } },
      { included: true, text: { bn: 'মৌলিক আয়-ব্যয় ড্যাশবোর্ড', en: 'Core Income & Expense Ledger Dashboard' } },
      { included: true, text: { bn: 'বাংলা ভয়েস ইনপুট (১০টি/মাস)', en: 'Bangla Voice Entry (10/month)' } },
      { included: true, text: { bn: 'প্রাথমিক এনবিআর কর স্লেট ক্যালকুলেটর', en: 'Basic NBR Tax Slab Calculator' } },
      { included: false, text: { bn: 'মুশক-৬.৩ স্বয়ংক্রিয় চালান জেনারেটর', en: 'Automated Mushak-6.3 Challan Generator' } },
      { included: false, text: { bn: 'আইটিপি ভেরিফিকেশন ও কনসালট্যান্সি', en: 'ITP Verification & Consultation' } },
    ],
  },
  {
    id: 'pro',
    name: { bn: 'ফ্রিল্যান্সার ও প্রো', en: 'Freelancer & Pro' },
    badge: { bn: 'Best for Upwork/Fiverr', en: 'Best for Upwork/Fiverr' },
    popularBadge: { bn: 'সর্বাধিক জনপ্রিয় (Most Popular)', en: 'Most Popular' },
    description: {
      bn: 'পেশাদার ফ্রিল্যান্সার, আইটি কনসালট্যান্ট ও একক প্রফেশনালদের জন্য।',
      en: 'Built for professional freelancers, IT consultants, and solo practitioners.',
    },
    monthlyPrice: { bn: '৳২৯৯', en: '৳299' },
    yearlyPrice: { bn: '৳২৪৯', en: '৳249' },
    featured: true,
    cta: { bn: '৩০ দিনের ফ্রি ট্রায়াল নিন', en: 'Start 30-Day Free Trial' },
    features: [
      { included: true, text: { bn: 'আনলিমিটেড লেনদেন ও ক্লাউড সিঙ্ক', en: 'Unlimited transactions & cloud sync' } },
      { included: true, text: { bn: 'স্মার্ট মেমো ও রসিদ OCR স্ক্যানার (৫০টি/মাস)', en: 'Smart Memo & Receipt OCR (50/month)' } },
      { included: true, text: { bn: 'NBR কর-ছাড় ও এআই অডিট অ্যালার্ট', en: 'NBR Tax Rebate & AI Audit Alerts' } },
      { included: true, text: { bn: 'রেমিট্যান্স সার্টিফিকেট (PRC) ট্র্যাকার (82C)', en: 'Remittance PRC & Section 82C Tracker' } },
      { included: true, text: { bn: 'প্রি-ফিল্ড ইনকাম ট্যাক্স রিটার্ন খসড়া জেনারেটর', en: 'Pre-filled Income Tax Return Draft Generator' } },
      { included: true, text: { bn: 'আনলিমিটেড বাংলা ও বাংলিশ ভয়েস এন্ট্রি', en: 'Unlimited Bangla & Banglish Voice Entry' } },
    ],
  },
  {
    id: 'sme',
    name: { bn: 'বিজনেস ও এসএমই', en: 'Business & SME' },
    badge: { bn: 'Full NBR Suite', en: 'Full NBR Suite' },
    description: {
      bn: 'দোকান, ট্রেডিং প্রতিষ্ঠান ও রেজিস্টার্ড কোম্পানির ভ্যাট কমপ্লায়েন্স।',
      en: 'Complete VAT compliance for retail shops, trading firms, and registered companies.',
    },
    monthlyPrice: { bn: '৳৭৯৯', en: '৳799' },
    yearlyPrice: { bn: '৳৬৪৯', en: '৳649' },
    featured: false,
    cta: { bn: 'এসএমই হিসেবে যোগ দিন', en: 'Join as SME' },
    features: [
      { included: true, text: { bn: 'প্রো প্ল্যানের সকল ফিচার অন্তর্ভুক্ত', en: 'Includes all Freelancer & Pro features' } },
      { included: true, text: { bn: '১-ক্লিকে স্বয়ংক্রিয় মুশক-৬.৩ ভ্যাট চালান ইস্যু', en: '1-Click Automated Mushak-6.3 VAT Challan' } },
      { included: true, text: { bn: 'মাল্টি-ইউজার রোলস (মালিক, ম্যানেজার, ক্যাশিয়ার)', en: 'Multi-User Roles (Owner, Manager, Cashier)' } },
      { included: true, text: { bn: 'ব্যাংক স্টেটমেন্ট এবং bKash মার্চেন্ট অটো-রিকনসিলিয়েশন', en: 'Bank & bKash Merchant Auto-Reconciliation' } },
      { included: true, text: { bn: 'আনলিমিটেড মেমো স্ক্যান ও আর্কাইভ', en: 'Unlimited Memo Scans & Audit Archive' } },
      { included: true, text: { bn: 'ডেডিকেটেড একাউন্ট্যান্ট ও অডিট সাপোর্ট', en: 'Dedicated Accountant & Audit Support' } },
    ],
  },
];

export const ROADMAP_MILESTONES = [
  {
    id: 'w1-4',
    weeks: { bn: '১-৪', en: 'W1-4' },
    title: { bn: 'রিসার্চ ও NBR আইন বিশ্লেষণ', en: 'Research & NBR Tax Law Parsing' },
    subtitle: 'Tax Act 2023 Rules Parsing & Double-Entry Schema',
    progress: 100,
    progressText: { bn: '১০০%', en: '100%' },
    status: { bn: 'সম্পন্ন (Done)', en: 'Done' },
    state: 'done' as const,
    deliverables: {
      bn: 'আয়কর আইন ২০২৩ এবং ভ্যাট আইন ২০১২-এর সকল স্ল্যাব, এসআরও ও VDS/TDS নিয়ম ডাবল-এন্ট্রি পোস্টগ্রিস স্কিমায় ম্যাপ করা হয়েছে।',
      en: 'Mapped all Income Tax Act 2023 slabs, VAT 2012 SROs, and VDS/TDS deduction rules into an immutable PostgreSQL double-entry schema.',
    },
  },
  {
    id: 'w5-8',
    weeks: { bn: '৫-৮', en: 'W5-8' },
    title: { bn: 'ভয়েস ও মেমো OCR ফাইন-টিউনিং', en: 'Voice & Memo OCR Fine-Tuning' },
    subtitle: 'Whisper Bangla Accents + Mushak 6.3 Vision Model',
    progress: 100,
    progressText: { bn: '১০০%', en: '100%' },
    status: { bn: 'সম্পন্ন (Done)', en: 'Done' },
    state: 'done' as const,
    deliverables: {
      bn: 'আঞ্চলিক বাংলা অডিও কর্পাস ও হাতে লেখা ক্যাশ মেমোর উপর ৯৭.৮%+ অ্যাক্যুরেসি সহ ভিশন ওসিআর মডেল সম্পন্ন।',
      en: 'Completed dialect-aware Whisper Bangla fine-tuning and handwritten Bengali cash-memo OCR model reaching 97.8%+ field accuracy.',
    },
  },
  {
    id: 'w9-12',
    weeks: { bn: '৯-১২', en: 'W9-12' },
    title: { bn: 'RAG নলেজ ইঞ্জিন ও সিকিউরিটি অডিট', en: 'RAG Knowledge Engine & Security Audit' },
    subtitle: 'Chroma Vector Store + Bank Grade 256-bit Audit',
    progress: 65,
    progressText: { bn: '৬৫%', en: '65%' },
    status: { bn: 'চলমান (Active Sprint)', en: 'Active Sprint' },
    state: 'active' as const,
    deliverables: {
      bn: 'pgvector ও জিরো-রিটেনশন LLM পাইপলাইন ইন্ট্রিগেশন, লোকাল ঢাকা টিয়ার-৩ ডেটা সেন্টারে এনক্রিপশন পেন-টেস্টিং চলমান।',
      en: 'Integrating pgvector NBR statutory retrieval with zero-retention LLM pipeline and 256-bit penetration testing in Dhaka Tier-3 nodes.',
    },
  },
  {
    id: 'w13-16',
    weeks: { bn: '১৩-১৬', en: 'W13-16' },
    title: { bn: 'বিটা টেস্ট (৫০০ মার্চেন্ট) ও গ্র্যান্ড লঞ্চ', en: '500-Merchant Beta & Public Launch' },
    subtitle: 'Closed Beta with BASIS Freelancers & SME Chamber',
    progress: 10,
    progressText: { bn: '১০%', en: '10%' },
    status: { bn: 'আসন্ন (Upcoming)', en: 'Upcoming' },
    state: 'upcoming' as const,
    deliverables: {
      bn: 'BASIS ফ্রিল্যান্সার ও এসএমই চেম্বারের ৫০০ মার্চেন্টের সাথে ক্লোজড বিটা, bKash অটো-পে ও গুগল প্লে / ওয়েব রিলিজ।',
      en: 'Closed beta rollout across 500 BASIS freelancers and SME traders, bKash recurring billing activation, and public web/mobile launch.',
    },
  },
];

export const FUNDING_PARTNERS = [
  {
    id: 'idea',
    icon: 'domain',
    tone: 'primary' as const,
    title: 'iDEA Project',
    subtitle: 'ICT Division Bangladesh',
    desc: {
      bn: 'ম্যাচিং গ্র্যান্ট এবং জাতীয় ইনকিউবেশন সাপোর্ট। সরকারের ডিজিটাল বাংলাদেশ ভিশনের সাথে প্রত্যক্ষ কোলাবোরেশন।',
      en: 'Matching pre-seed grant and national incubation support aligned with Bangladesh ICT Division initiatives.',
    },
    status: 'Grant Status: Pipeline Reviewed',
  },
  {
    id: 'startup-bd',
    icon: 'rocket',
    tone: 'secondary' as const,
    title: 'Startup Bangladesh',
    subtitle: 'National Sovereign VC Fund',
    desc: {
      bn: 'সরকারি ভেঞ্চার ফান্ডিংয়ের মাধ্যমে প্রাক-বীজ মূলধন এবং ফিনটেক লাইসেন্সিং সুবিধার জন্য প্রস্তুতি।',
      en: 'Pre-seed sovereign venture capital alignment and regulatory fintech sandbox licensing facilitation.',
    },
    status: 'Co-Investment Readiness: 92%',
  },
  {
    id: 'basis',
    icon: 'groups',
    tone: 'primary' as const,
    title: 'BASIS & BACCO',
    subtitle: 'Freelance & Tech Industry',
    desc: {
      bn: '১০ লাখ ফ্রিল্যান্সার কমিউনিটির কাছে পৌঁছাতে প্রাতিষ্ঠানিক পার্টনারশিপ ও কর্মশালা পরিচালনা।',
      en: 'Institutional channel partnership and tax literacy workshops reaching 1M+ Bangladeshi freelancers.',
    },
    status: 'Community Outreach: 50,000+',
  },
  {
    id: 'sandbox',
    icon: 'hub',
    tone: 'neutral' as const,
    title: 'Fintech Sandboxes',
    subtitle: 'bKash & Leading Banks',
    desc: {
      bn: 'ব্র্যাক ব্যাংক, সিটি ব্যাংক এবং মোবাইল ফাইন্যান্সিয়াল সার্ভিসেস (MFS) এর সরাসরি পেমেন্ট গেটওয়ে সিঙ্ক।',
      en: 'Direct statement sync and merchant gateway integration with BRAC Bank, City Bank, and leading MFS networks.',
    },
    status: 'Sandbox Integration: Active',
  },
];

export const VISION_YEARS = [
  {
    year: { bn: 'YEAR 1 (২০২৪-২৫)', en: 'YEAR 1 (2024–25)' },
    tag: { bn: 'ভিত্তি ও গ্রহণ', en: 'Foundation & PMF' },
    title: { bn: 'ফাউন্ডেশন ও প্রোডাক্ট-মার্কেট ফিট', en: 'Foundation & Product-Market Fit' },
    bullets: [
      { bn: '৫০,০০০+ সক্রিয় ফ্রিল্যান্সার ও মার্চেন্ট গ্রাহক', en: '50,000+ active freelancers & SME merchants' },
      { bn: 'বাংলা ভয়েস রিকগনিশনের জন্য লোকাল পেটেন্ট', en: 'Proprietary Bangla/Banglish financial voice corpus' },
      { bn: '৯৮% নির্ভুল মেমো ও মুশক-৬.৩ এক্সট্র্যাকশন', en: '98% accurate handwritten memo & Mushak-6.3 OCR' },
    ],
    arr: { bn: 'লক্ষ্যমাত্রা: ৳১.২ কোটি ARR', en: 'Target: ৳1.2 Crore ARR' },
    badgeClass: 'bg-primary/10 text-primary',
    dotClass: 'bg-primary',
    arrClass: 'text-primary',
  },
  {
    year: { bn: 'YEAR 2 (২০২৫-২৬)', en: 'YEAR 2 (2025–26)' },
    tag: { bn: 'ইকোসিস্টেম বিস্তার', en: 'Ecosystem Scale' },
    title: { bn: 'ব্যাংক এপিআই ও আইটিপি মার্কেটপ্লেস', en: 'Bank APIs & ITP Marketplace' },
    bullets: [
      { bn: '২,৫০,০০০+ সক্রিয় সাবস্ক্রাইবার ও মার্চেন্ট', en: '250,000+ active subscribers & SMEs' },
      { bn: 'বিকাশ ও লোকাল ব্যাংক স্টেটমেন্ট অটো-সিঙ্ক', en: 'Automated bKash & commercial bank statement sync' },
      { bn: 'এনবিআর সার্টিফাইড আইটিপি মার্কেটপ্লেস স্কেলিং', en: 'Scaling NBR-certified ITP & CA marketplace' },
    ],
    arr: { bn: 'লক্ষ্যমাত্রা: ৳৫.৫ কোটি ARR', en: 'Target: ৳5.5 Crore ARR' },
    badgeClass: 'bg-secondary-container text-on-secondary-container',
    dotClass: 'bg-secondary',
    arrClass: 'text-secondary',
  },
  {
    year: { bn: 'YEAR 3 (২০২৬-২৭)', en: 'YEAR 3 (2026–27)' },
    tag: { bn: 'মাইক্রো-লোন বিপ্লব', en: 'Embedded Credit' },
    title: { bn: 'অল্টারনেটিভ AI ক্রেডিট স্কোরিং ও লোন', en: 'Alternative AI Credit Scoring & Lending' },
    bullets: [
      { bn: '১০ লাখ+ নথিভুক্ত উদ্যোক্তা ও ফ্রিল্যান্সার', en: '1M+ registered entrepreneurs & freelancers' },
      { bn: 'কোনো জামানত ছাড়া খতিয়ান তথ্যে মাইক্রো-লোন প্রদান', en: 'Collateral-free SME working capital from verified ledgers' },
      { bn: 'দক্ষিণ এশিয়ায় অনুরূপ কর বাজারে আঞ্চলিক বিস্তার', en: 'Regional expansion across South Asian SME tax markets' },
    ],
    arr: { bn: 'লক্ষ্যমাত্রা: ৳১৫+ কোটি ARR', en: 'Target: ৳15+ Crore ARR' },
    badgeClass: 'bg-inverse-surface text-inverse-on-surface',
    dotClass: 'bg-primary',
    arrClass: 'text-on-surface',
  },
];

export const SAMPLE_LEDGER_JSON = `{
  "ledger_uuid": "bd_tx_88492019",
  "entity_tin": "684920182741",
  "fiscal_year": "2024-2025",
  "entries": [
    {
      "account": "Cash_and_Equivalents:bKash",
      "type": "DEBIT",
      "amount_bdt": 50000.00
    },
    {
      "account": "Revenue:Consulting_Services",
      "type": "CREDIT",
      "amount_bdt": 45000.00
    },
    {
      "account": "Statutory_VDS_TDS_Withholding",
      "type": "CREDIT",
      "amount_bdt": 5000.00,
      "nbr_rule": "Section 52 TDS"
    }
  ],
  "audit_trail": {
    "hash_sha256": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    "verified_by_ai": true
  }
}`;

export function formatBdt(amount: number, lang: Language): string {
  const formatted = Math.round(amount).toLocaleString('en-IN');
  if (lang === 'en') {
    return `৳${formatted}`;
  }
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const localized = formatted.replace(/\d/g, (d) => bnDigits[Number(d)]);
  return `৳${localized}`;
}

export function formatBdtDecimal(amount: number, lang: Language): string {
  const formatted = amount.toLocaleString('en-IN', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  });
  if (lang === 'en') {
    return `৳${formatted}`;
  }
  const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const localized = formatted.replace(/\d/g, (d) => bnDigits[Number(d)]);
  return `৳${localized}`;
}
