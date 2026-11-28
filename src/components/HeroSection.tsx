import { Award, Flag, Lock, PlayCircle, ShieldCheck, Wallet } from 'lucide-react';
import { HERO_STATS, Language, TRUST_BADGES } from '../data/hisabsathiData';

interface HeroSectionProps {
  lang: Language;
  onOpenTrial: () => void;
}

export function HeroSection({ lang, onOpenTrial }: HeroSectionProps) {
  const scrollToSimulator = () => {
    document.getElementById('simulator')?.scrollIntoView({ behavior: 'smooth' });
  };

  const renderTrustIcon = (icon: (typeof TRUST_BADGES)[number]['icon'], accent: string) => {
    const colorClass = accent === 'secondary' ? 'text-secondary' : 'text-primary';
    switch (icon) {
      case 'verified':
        return <ShieldCheck className={`w-5 h-5 ${colorClass}`} />;
      case 'lock':
        return <Lock className={`w-5 h-5 ${colorClass}`} />;
      case 'wallet':
        return <Wallet className={`w-5 h-5 ${colorClass}`} />;
      case 'flag':
        return <Flag className={`w-5 h-5 ${colorClass}`} />;
    }
  };

  return (
    <section
      id="overview"
      className="relative w-full pt-10 pb-16 sm:pb-20 overflow-hidden bg-gradient-to-b from-surface via-surface-container-low/40 to-surface"
    >
      {/* Atmospheric Ambient Glows */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-primary/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute top-48 right-10 w-96 h-96 bg-secondary-container/10 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
        {/* Regulatory Compliance Tagline */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-surface-container-highest/80 backdrop-blur-md shadow-sm mb-6 border border-outline-variant/30">
          <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
          <span className="text-[11px] text-primary font-bold tracking-wide uppercase">
            NBR Tax Act 2023 Compliant
          </span>
          <span className="text-outline-variant" aria-hidden="true">
            •
          </span>
          <span className="text-[11px] text-on-surface-variant font-semibold">
            {lang === 'bn' ? 'মুশক-৬.৩ স্বয়ংক্রিয় প্রস্তুতকারক' : 'Automated Mushak-6.3 VAT Generator'}
          </span>
        </div>

        {/* Main Master Heading */}
        <h1 className="font-display text-3xl sm:text-5xl font-bold text-on-surface max-w-4xl tracking-tight leading-[1.18] text-balance">
          {lang === 'bn' ? (
            <>
              বাংলাদেশের প্রথম এআই-চালিত <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-container to-secondary">
                হিসাব, ভ্যাট ও ইনকাম ট্যাক্স সহকারী
              </span>
            </>
          ) : (
            <>
              Bangladesh&apos;s First AI-Powered <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-primary-container to-secondary">
                Accounting, VAT &amp; Income Tax Copilot
              </span>
            </>
          )}
        </h1>

        {/* Dual Strategic Tagline */}
        <div className="mt-4 max-w-3xl flex flex-col gap-1.5">
          <p className="font-display text-base sm:text-lg text-on-surface font-semibold">
            {lang === 'bn'
              ? 'হাতে খাতা নয়, পকেটে স্মার্ট এআই হিসাবসাথী — এনবিআর নিয়মে নির্ভুল কর হিসাব মুহূর্তেই।'
              : 'Ditch manual red-ledger books — keep an intelligent NBR-compliant AI accountant in your pocket.'}
          </p>
          <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
            Autonomous BDT Ledger, NBR-Compliant VDS/TDS Reconciliation, and 1-Click Income Tax
            Return Automation engineered for 1M+ Global Freelancers and 7.8M+ Bangladeshi CMSMEs.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={scrollToSimulator}
            className="flex items-center gap-2 px-7 py-3.5 bg-primary hover:bg-primary-container text-on-primary text-[13px] font-semibold rounded shadow-lg shadow-primary/20 transition-all hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
          >
            <PlayCircle className="w-5 h-5" />
            <span>
              {lang === 'bn'
                ? 'বিনামূল্যে ডেমো দেখুন (Live Simulator)'
                : 'Try Live App Simulator'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenTrial}
            className="flex items-center gap-2 px-6 py-3.5 bg-surface-container-highest hover:bg-surface-variant text-on-surface text-[13px] font-semibold rounded shadow-sm transition-all hover:-translate-y-0.5 whitespace-nowrap cursor-pointer"
          >
            <Award className="w-5 h-5 text-secondary" />
            <span>
              {lang === 'bn'
                ? '৩০ দিনের ফ্রি প্রো ট্রায়াল শুরু করুন'
                : 'Start 30-Day Free Pro Trial'}
            </span>
          </button>
        </div>

        {/* Trust Badges Bar */}
        <div className="mt-8 w-full max-w-4xl grid grid-cols-2 md:grid-cols-4 gap-2.5 pt-4">
          {TRUST_BADGES.map((badge) => (
            <div
              key={badge.icon}
              className="flex items-center justify-center gap-2 px-3 py-2.5 rounded bg-surface-container-lowest shadow-sm border border-outline-variant/20"
            >
              {renderTrustIcon(badge.icon, badge.accent)}
              <span className="text-[12px] font-semibold text-on-surface whitespace-nowrap">
                {badge.label[lang]}
              </span>
            </div>
          ))}
        </div>

        {/* Hero Stat Ribbon */}
        <div className="mt-6 w-full max-w-5xl p-4 sm:p-5 rounded-xl bg-gradient-to-r from-primary/10 via-surface-container-low to-secondary/10 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4 text-center border border-outline-variant/20">
          {HERO_STATS.map((stat) => (
            <div key={stat.value.en} className="flex flex-col items-center justify-center py-1">
              <span className={`font-mono tabular-nums text-2xl sm:text-[28px] font-bold ${stat.colorClass}`}>
                {stat.value[lang]}
              </span>
              <span className="text-[12px] text-on-surface-variant font-medium mt-0.5">
                {stat.label[lang]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
