import { Building2, Handshake, Network, Rocket, TrendingUp, Users } from 'lucide-react';
import { FUNDING_PARTNERS, Language, VISION_YEARS } from '../data/hisabsathiData';

interface InvestmentVisionSectionProps {
  lang: Language;
  onJumpSimulator: () => void;
  onJumpPricing: () => void;
}

export function InvestmentVisionSection({
  lang,
  onJumpSimulator,
  onJumpPricing,
}: InvestmentVisionSectionProps) {
  const renderPartnerIcon = (icon: string, tone: string) => {
    const colorClass =
      tone === 'secondary'
        ? 'bg-secondary/10 text-secondary'
        : tone === 'primary'
        ? 'bg-primary/10 text-primary'
        : 'bg-surface-container-highest text-on-surface';

    let IconComp = Building2;
    if (icon === 'rocket') IconComp = Rocket;
    if (icon === 'groups') IconComp = Users;
    if (icon === 'hub') IconComp = Network;

    return (
      <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${colorClass}`}>
        <IconComp className="w-5 h-5" />
      </div>
    );
  };

  return (
    <section id="investment-vision" className="w-full py-12 sm:py-16 bg-surface-container-low">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="text-[11px] text-primary uppercase font-bold tracking-wider">
              {lang === 'bn' ? 'বিনিয়োগ ও দীর্ঘমেয়াদী লক্ষ্য' : 'Investment & 3-Year Fintech Vision'}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-on-surface mt-1 text-balance">
              {lang === 'bn'
                ? 'ফান্ডিং গ্র্যান্টস এবং ৩-বছরের ফিনটেক ভিশন'
                : 'Institutional Grants & 3-Year Fintech Roadmap'}
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant mt-1.5">
              {lang === 'bn'
                ? 'বাংলাদেশের ডিজিটাল অর্থনীতিকে স্বয়ংক্রিয় ফাইন্যান্সিয়াল ইনক্লুশনে রূপান্তর করতে আমাদের প্রাতিষ্ঠানিক প্রস্তুতি।'
                : 'Institutional alignment to power autonomous tax compliance and embedded credit across Bangladesh’s digital economy.'}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded bg-surface-container-highest font-mono text-xs text-on-surface font-semibold shrink-0 self-start md:self-auto">
            <Handshake className="w-4 h-4 text-primary" />
            <span>Targeting $400K Pre-Seed / Seed Round</span>
          </div>
        </div>

        {/* Funding Partnerships & Grants Panel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {FUNDING_PARTNERS.map((partner) => (
            <div
              key={partner.id}
              className="p-5 rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/20 flex flex-col justify-between"
            >
              <div>
                {renderPartnerIcon(partner.icon, partner.tone)}
                <h3 className="text-sm font-bold text-on-surface">{partner.title}</h3>
                <span
                  className={`block text-[11px] font-bold ${
                    partner.tone === 'secondary'
                      ? 'text-secondary'
                      : partner.tone === 'primary'
                      ? 'text-primary'
                      : 'text-on-surface'
                  }`}
                >
                  {partner.subtitle}
                </span>
                <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">
                  {partner.desc[lang]}
                </p>
              </div>
              <div className="mt-4 pt-2 border-t border-surface-container text-[11px] font-mono text-on-surface-variant">
                {partner.status}
              </div>
            </div>
          ))}
        </div>

        {/* 3-Year Vision Horizon Timeline Cards */}
        <div className="w-full bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/20">
          <h3 className="font-display text-lg sm:text-xl font-bold text-on-surface mb-5 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            <span>
              {lang === 'bn'
                ? '৩-বছরের গ্রোথ ও ফিনটেক স্কেলিং রোডম্যাপ'
                : '3-Year Growth & Fintech Scaling Horizon'}
            </span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {VISION_YEARS.map((v) => (
              <div
                key={v.year.en}
                className="p-5 rounded-xl bg-surface-container-low flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold ${v.badgeClass}`}>
                      {v.year[lang]}
                    </span>
                    <span className="text-on-surface-variant text-[11px] font-medium">
                      {v.tag[lang]}
                    </span>
                  </div>
                  <h4 className="font-display text-base sm:text-lg font-bold text-on-surface">
                    {v.title[lang]}
                  </h4>
                  <ul className="mt-3 flex flex-col gap-2 text-xs text-on-surface-variant">
                    {v.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${v.dotClass}`} />
                        <span>{b[lang]}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={`mt-4 pt-2 font-mono text-xs font-bold tabular-nums ${v.arrClass}`}>
                  {v.arr[lang]}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Final Master CTA Banner */}
        <div className="w-full rounded-2xl bg-gradient-to-r from-primary via-primary-container to-surface-tint p-6 sm:p-10 text-on-primary shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex flex-col gap-1.5 max-w-xl">
            <span className="text-[11px] uppercase font-bold text-tertiary-fixed tracking-wider">
              {lang === 'bn' ? 'স্মার্ট বাংলাদেশের স্মার্ট ফাইন্যান্স' : 'Smart Finance for Smart Bangladesh'}
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold leading-tight text-balance">
              {lang === 'bn'
                ? 'আজই হিসাবসাথী এআই পরিবারের সাথে যুক্ত হোন'
                : 'Join HisabSathi AI & Automate Your NBR Compliance'}
            </h3>
            <p className="text-sm text-on-primary/85 leading-relaxed">
              {lang === 'bn'
                ? 'কোনো জটিলতা ছাড়াই আপনার মেমো স্ক্যান করুন, বাংলায় কথা বলে খতিয়ান রাখুন এবং এনবিআর নিয়মে প্রস্তুত করুন নির্ভুল রিটার্ন।'
                : 'Scan paper memos, speak transactions in Bangla, and synthesize NBR-compliant tax returns effortlessly.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onJumpSimulator}
              className="px-6 py-3 rounded bg-surface-container-lowest text-primary hover:bg-surface text-xs sm:text-sm font-bold shadow-md transition-all whitespace-nowrap cursor-pointer"
            >
              {lang === 'bn' ? 'অ্যাপ সিমুলেটর ট্রাই করুন' : 'Try App Simulator'}
            </button>
            <button
              type="button"
              onClick={onJumpPricing}
              className="px-5 py-3 rounded bg-black/20 hover:bg-black/30 text-on-primary text-xs sm:text-sm font-semibold transition-all whitespace-nowrap cursor-pointer"
            >
              {lang === 'bn' ? 'প্যাকেজসমূহ দেখুন' : 'View Pricing Plans'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
