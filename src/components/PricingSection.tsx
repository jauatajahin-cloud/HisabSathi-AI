import { useState } from 'react';
import { ArrowRight, Check, Scale, Star, X } from 'lucide-react';
import { Language, PRICING_TIERS } from '../data/hisabsathiData';

interface PricingSectionProps {
  lang: Language;
  onSelectPlan: (planId: string, billingCycle: 'monthly' | 'yearly') => void;
  onFindItp: () => void;
}

export function PricingSection({ lang, onSelectPlan, onFindItp }: PricingSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'yearly'>('monthly');

  return (
    <section id="pricing" className="w-full py-12 sm:py-16 bg-surface">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center">
        <div className="text-center max-w-2xl mb-8">
          <span className="text-[11px] text-primary uppercase font-bold tracking-wider">
            {lang === 'bn' ? 'ন্যায্য ও লোকাল কারেন্সি প্রাইসিং' : 'Fair Local-Currency Pricing'}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-on-surface mt-1 text-balance">
            {lang === 'bn'
              ? 'সব ধরনের ব্যবসার জন্য উপযুক্ত সাশ্রয়ী প্যাকেজ'
              : 'Transparent BDT Plans for Freelancers & SMEs'}
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant mt-2">
            {lang === 'bn'
              ? 'ডলারের কোনো ঝামেলা নেই—বিকাশ, নগদ কিংবা বাংলাদেশি যেকোনো ভিসা ও মাস্টারকার্ড দিয়ে পরিশোধ করুন।'
              : 'No USD card hassles — pay seamlessly via bKash, Nagad, or any Bangladeshi Visa/Mastercard.'}
          </p>

          {/* Billing Period Toggle */}
          <div className="mt-6 inline-flex items-center gap-1 p-1 bg-surface-container rounded-full shadow-inner">
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                billing === 'monthly'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface font-medium'
              }`}
            >
              {lang === 'bn' ? 'মাসিক বিলিং' : 'Monthly Billing'}
            </button>
            <button
              type="button"
              onClick={() => setBilling('yearly')}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                billing === 'yearly'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface font-medium'
              }`}
            >
              <span>{lang === 'bn' ? 'বার্ষিক বিলিং' : 'Yearly Billing'}</span>
              <span className="px-2 py-0.5 rounded-full text-[10px] bg-secondary-container text-on-secondary-container font-bold">
                {lang === 'bn' ? '২ মাস ফ্রি!' : '2 Months Free!'}
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Tier Cards Grid */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const price = billing === 'monthly' ? tier.monthlyPrice[lang] : tier.yearlyPrice[lang];
            const termText =
              tier.id === 'free'
                ? lang === 'bn'
                  ? '/ প্রতি মাসে'
                  : '/ month'
                : billing === 'monthly'
                ? lang === 'bn'
                  ? '/ প্রতি মাসে'
                  : '/ month'
                : lang === 'bn'
                ? '/ প্রতি মাসে (বার্ষিক চুক্তি)'
                : '/ month (billed annually)';

            return (
              <div
                key={tier.id}
                className={`relative bg-surface-container-lowest rounded-xl p-6 flex flex-col justify-between transition-shadow ${
                  tier.featured
                    ? 'shadow-xl shadow-primary/10 ring-2 ring-primary'
                    : 'shadow-sm hover:shadow-md border border-outline-variant/20'
                }`}
              >
                {tier.featured && tier.popularBadge && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 shadow-sm whitespace-nowrap">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{tier.popularBadge[lang]}</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between gap-2 mb-2 mt-1">
                    <h3 className="font-display text-lg font-bold text-on-surface">
                      {tier.name[lang]}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold whitespace-nowrap ${
                        tier.id === 'pro'
                          ? 'bg-primary/10 text-primary'
                          : tier.id === 'sme'
                          ? 'bg-secondary-fixed text-on-secondary-fixed'
                          : 'bg-surface-container text-on-surface-variant'
                      }`}
                    >
                      {tier.badge[lang]}
                    </span>
                  </div>

                  <p className="text-xs text-on-surface-variant leading-relaxed">
                    {tier.description[lang]}
                  </p>

                  <div className="my-5 flex items-baseline gap-1.5">
                    <span
                      className={`font-mono tabular-nums text-4xl font-bold ${
                        tier.featured ? 'text-primary' : 'text-on-surface'
                      }`}
                    >
                      {price}
                    </span>
                    <span className="text-xs text-on-surface-variant font-medium">{termText}</span>
                  </div>

                  <ul className="flex flex-col gap-2.5 text-xs text-on-surface">
                    {tier.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className={`flex items-start gap-2 ${
                          feat.included ? 'text-on-surface' : 'text-outline'
                        }`}
                      >
                        {feat.included ? (
                          <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-4 h-4 text-outline shrink-0 mt-0.5" />
                        )}
                        <span>{feat.text[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPlan(tier.id, billing)}
                  className={`mt-6 w-full py-2.5 rounded text-[13px] font-bold transition-colors cursor-pointer ${
                    tier.featured
                      ? 'bg-primary hover:bg-primary-container text-on-primary shadow-md'
                      : 'bg-surface-container hover:bg-surface-container-high text-on-surface'
                  }`}
                >
                  {tier.cta[lang]}
                </button>
              </div>
            );
          })}
        </div>

        {/* Marketplace Add-on Banner */}
        <div className="mt-10 w-full p-5 bg-gradient-to-r from-surface-container-highest via-surface-container to-surface-container-low rounded-xl shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-outline-variant/20">
          <div className="flex items-start sm:items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Scale className="w-6 h-6" />
            </div>
            <div className="flex flex-col">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-display text-base sm:text-lg font-bold text-on-surface">
                  {lang === 'bn'
                    ? 'হিসাবসাথী চার্টার্ড একাউন্ট্যান্ট ও আইটিপি নেটওয়ার্ক'
                    : 'HisabSathi Chartered Accountant & ITP Network'}
                </span>
                <span className="px-2 py-0.5 rounded text-[10px] bg-primary text-on-primary font-bold whitespace-nowrap">
                  15% Commission Marketplace
                </span>
              </div>
              <p className="text-xs text-on-surface-variant mt-1">
                {lang === 'bn'
                  ? 'জটিল কর অডিট বা সরাসরি আয়কর জমা দিতে চান? অ্যাপের মাধ্যমেই এনবিআর নিবন্ধিত আইটিপি বা সিএ ফার্ম নিয়োগ দিন।'
                  : 'Need audit representation or assisted filing? Hire an NBR-accredited ITP or CA firm directly inside the platform.'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onFindItp}
            className="px-4 py-2.5 bg-surface-container-lowest hover:bg-surface text-primary text-[13px] font-bold rounded shadow-sm shrink-0 flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
          >
            <span>{lang === 'bn' ? 'ট্যাক্স প্র্যাকটিশনার খুঁজুন' : 'Find a Tax Practitioner'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
