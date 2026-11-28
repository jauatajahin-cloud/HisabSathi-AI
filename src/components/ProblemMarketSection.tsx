import {
  AlertTriangle,
  BookOpen,
  Globe,
  PieChart,
  Receipt,
  RefreshCw,
  Scale,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { COMPARISON_ROWS, Language, PROBLEM_CARDS } from '../data/hisabsathiData';

interface ProblemMarketSectionProps {
  lang: Language;
}

export function ProblemMarketSection({ lang }: ProblemMarketSectionProps) {
  const getCardStyle = (tone: (typeof PROBLEM_CARDS)[number]['tone']) => {
    switch (tone) {
      case 'error':
        return {
          iconWrap: 'bg-error-container/40 text-error',
          footer: 'text-error',
        };
      case 'primary':
        return {
          iconWrap: 'bg-primary/10 text-primary',
          footer: 'text-primary',
        };
      case 'secondary':
        return {
          iconWrap: 'bg-secondary-container/30 text-secondary',
          footer: 'text-secondary',
        };
      case 'neutral':
        return {
          iconWrap: 'bg-surface-container-highest text-on-surface-variant',
          footer: 'text-on-surface-variant',
        };
    }
  };

  const renderCardIcon = (icon: string) => {
    switch (icon) {
      case 'book':
        return <BookOpen className="w-5 h-5" />;
      case 'currency':
        return <RefreshCw className="w-5 h-5" />;
      case 'receipt':
        return <Receipt className="w-5 h-5" />;
      default:
        return <Globe className="w-5 h-5" />;
    }
  };

  const renderFooterIcon = (tone: string) => {
    switch (tone) {
      case 'error':
        return <TrendingUp className="w-4 h-4" />;
      case 'primary':
        return <AlertTriangle className="w-4 h-4" />;
      case 'secondary':
        return <AlertTriangle className="w-4 h-4" />;
      default:
        return <XCircle className="w-4 h-4" />;
    }
  };

  return (
    <section id="problem-market" className="w-full py-12 sm:py-16 bg-surface-container-low">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
        {/* Section Title & Narrative Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="text-[11px] text-primary uppercase font-bold tracking-wider">
              {lang === 'bn' ? 'বাস্তব সমস্যা ও বাজার বিশ্লেষণ' : 'Market Pain Points & Fiscal Research'}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-on-surface leading-tight text-balance">
              {lang === 'bn'
                ? 'কেন ঐতিহ্যবাহী খাতা ও গ্লোবাল সফটওয়্যার বাংলাদেশে অকার্যকর?'
                : 'Why Paper Ledgers & Global Software Fail in Bangladesh'}
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant leading-relaxed">
              {lang === 'bn'
                ? 'বাংলাদেশের দ্রুত বর্ধনশীল ৭.৮ মিলিয়ন ক্ষুদ্র ও মাঝারি ব্যবসা এবং ১০ লাখ ফ্রিল্যান্সার প্রতিদিন স্থানীয় কর-নিয়ম ও ভাষাভিত্তিক জটিলতায় ভোগেন।'
                : 'Bangladesh’s 7.8M SMEs and 1M+ global freelancers face daily compliance friction due to localized NBR statutory rules and language barriers.'}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-container-highest font-mono text-xs text-on-surface-variant font-semibold shrink-0 self-start md:self-auto">
            <PieChart className="w-4 h-4 text-primary" />
            <span>NBR FY2023-24 Fiscal Insights</span>
          </div>
        </div>

        {/* Problem Metrics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROBLEM_CARDS.map((card) => {
            const style = getCardStyle(card.tone);
            return (
              <div
                key={card.id}
                className="bg-surface-container-lowest p-5 rounded-xl shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between border border-outline-variant/20"
              >
                <div>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${style.iconWrap}`}>
                    {renderCardIcon(card.icon)}
                  </div>
                  <div className="font-mono tabular-nums text-xl font-bold text-on-surface">
                    {card.metric[lang]}
                  </div>
                  <h3 className="font-display text-lg font-semibold text-on-surface mt-1">
                    {card.title[lang]}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-on-surface-variant mt-2 leading-relaxed">
                    {card.desc[lang]}
                  </p>
                </div>
                <div className={`mt-4 pt-3 border-t border-surface-container flex items-center justify-between text-[11px] font-bold ${style.footer}`}>
                  <span>{card.footerLabel[lang]}</span>
                  {renderFooterIcon(card.tone)}
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparative Analysis Table */}
        <div className="w-full bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden border border-outline-variant/20">
          <div className="p-4 sm:p-5 bg-surface-container-high/60 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Scale className="w-5 h-5 text-primary shrink-0" />
              <h3 className="font-display text-base sm:text-lg font-bold text-on-surface">
                {lang === 'bn'
                  ? 'সরাসরি তুলনা: সনাতন লাল খাতা বনাম হিসেবসাথী এআই'
                  : 'Direct Comparison: Manual Red Khata vs Global Tools vs HisabSathi AI'}
              </h3>
            </div>
            <span className="text-[11px] px-2.5 py-1 rounded bg-primary/10 text-primary font-bold whitespace-nowrap">
              Bangladeshi Market Fit
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-lowest text-on-surface-variant text-[11px] font-bold uppercase border-b border-surface-container-high">
                  <th className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                    {lang === 'bn' ? 'বৈশিষ্ট্য / সক্ষমতা' : 'Capability'}
                  </th>
                  <th className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                    {lang === 'bn' ? 'সনাতন লাল খাতা / ক্যাশবুক' : 'Manual Red Khata / Cashbook'}
                  </th>
                  <th className="py-3.5 px-4 sm:px-5 whitespace-nowrap">
                    {lang === 'bn' ? 'বিদেশি টুলস (QuickBooks/Xero)' : 'Global Tools (QuickBooks/Xero)'}
                  </th>
                  <th className="py-3.5 px-4 sm:px-5 bg-primary/5 text-primary font-bold whitespace-nowrap">
                    HisabSathi AI (হিসাবসাথী)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-container-high text-xs sm:text-sm">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature.en} className="hover:bg-surface-container-low/70 transition-colors">
                    <td className="py-3.5 px-4 sm:px-5 font-semibold text-on-surface">
                      {row.feature[lang]}
                    </td>
                    <td className="py-3.5 px-4 sm:px-5 text-error">{row.redKhata[lang]}</td>
                    <td className="py-3.5 px-4 sm:px-5 text-on-surface-variant">
                      {row.globalTools[lang]}
                    </td>
                    <td className="py-3.5 px-4 sm:px-5 bg-primary/5 font-semibold text-primary">
                      {row.hisabSathi[lang]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
