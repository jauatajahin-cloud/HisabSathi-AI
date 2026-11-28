import { useState } from 'react';
import { Check, Copy, Download, Film, Phone, QrCode, Wallet } from 'lucide-react';
import { Language } from '../data/hisabsathiData';

interface MarketingSectionProps {
  lang: Language;
}

type AdFormat = 'ad-reel' | 'ad-carousel' | 'ad-story';

export function MarketingSection({ lang }: MarketingSectionProps) {
  const [activeAd, setActiveAd] = useState<AdFormat>('ad-reel');
  const [promoCopied, setPromoCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleCopyPromo = async () => {
    try {
      await navigator.clipboard.writeText('HISAB2024');
    } catch {
      // Fallback handled cleanly
    }
    setPromoCopied(true);
    window.setTimeout(() => setPromoCopied(false), 1800);
  };

  const handleDownloadCreative = () => {
    const content = [
      'HisabSathi AI — Meta & Storefront Campaign Pack',
      '==============================================',
      'Target CAC: < ৳180 | Benchmark CTR: 4.2% | Target ROAS: 3.8x',
      'Promo Code: HISAB2024 (30 Days Free Pro Trial)',
      '',
      '[Reel Script Hook]',
      '"Upwork বা Fiverr-এর ডলার ব্যাংকে ভাঙ্গাতে গিয়ে কত টাকা ট্যাক্স বা সোর্স ভ্যাট কাটলো জানেন কি?"',
      '',
      '[Carousel Slides]',
      '1. ক্যাশবুকের ভুল হিসাব বনাম NBR নোটিশ',
      '2. মেমো স্ক্যান করতেই তৈরি মুশক ৬.৩',
      '3. ১-ক্লিকে ট্যাক্স অডিট পাস সার্টিফিকেট',
      '',
      '[Story Swipe-Up]',
      '"বিকাশ ক্যাশইন আর ব্যাংক স্টেটমেন্ট রিকনসিল নিয়ে আর মাথা ঘামাতে হবে না। হিসাবসাথী দিয়ে মাত্র ১০ মিনিটে আপনার বার্ষিক আয়কর ড্রাফট করুন।"',
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'HisabSathi_Campaign_Creatives.txt';
    a.click();
    URL.revokeObjectURL(url);

    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2000);
  };

  return (
    <section id="marketing-ads" className="w-full py-12 sm:py-16 bg-surface-container-low">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5 max-w-2xl">
            <span className="text-[11px] text-primary uppercase font-bold tracking-wider">
              {lang === 'bn' ? 'মার্কেটিং ও গ্রোথ মেটেরিয়ালস' : 'Go-To-Market & Growth Assets'}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-on-surface text-balance">
              {lang === 'bn'
                ? 'ফিজিক্যাল স্টোরফ্রন্ট ফ্লায়ার ও হাই-কনভার্টিং ডিজিটাল অ্যাড'
                : 'Storefront Print Flyers & High-Converting Digital Campaigns'}
            </h2>
            <p className="text-sm sm:text-base text-on-surface-variant">
              {lang === 'bn'
                ? 'ঢাকাসহ সারা দেশের স্থানীয় বাজার এবং মেটা প্ল্যাটফর্মে ফ্রিল্যান্সার ও উদ্যোক্তাদের আকৃষ্ট করতে প্রস্তুতকৃত ক্যাম্পেইন ক্রিয়েটিভস।'
                : 'Ready-to-deploy print collateral for Dhaka SME markets and Meta conversion scripts for freelancers.'}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 bg-surface-container px-4 py-2 rounded font-mono text-xs text-on-surface font-semibold shrink-0 self-start md:self-auto">
            <span>Target CAC: &lt; ৳১৮০ | ROAS: 3.8x</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Card A: Physical Print Leaflet */}
          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-md flex flex-col justify-between relative overflow-hidden border border-outline-variant/20">
            <div className="absolute top-0 right-0 w-36 h-36 bg-primary/10 rounded-bl-full pointer-events-none" />
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <span className="px-2.5 py-1 rounded bg-secondary-fixed text-on-secondary-fixed text-[11px] font-bold uppercase">
                  {lang === 'bn' ? 'মার্কেট ও শোরুম লিফলেট' : 'Merchant & Showroom Leaflet'}
                </span>
                <span className="font-mono text-[11px] text-on-surface-variant">
                  Print Spec: A5 / 300 DPI
                </span>
              </div>

              {/* Visual Mockup Canvas of the Print Leaflet */}
              <div className="p-5 rounded-xl bg-gradient-to-br from-primary via-primary-container to-tertiary text-on-primary shadow-inner mb-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-on-primary/15">
                  <div className="flex items-center gap-2">
                    <Wallet className="w-5 h-5" />
                    <span className="font-display text-base font-bold">
                      HisabSathi AI (হিসাবসাথী)
                    </span>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-secondary-container text-on-secondary-container text-[11px] font-bold">
                    {lang === 'bn' ? 'জাতীয় বাজেট ২০২৪-২৫ সংস্করণ' : 'National Budget FY24-25 Edition'}
                  </span>
                </div>

                <div className="py-4">
                  <h3 className="font-display text-xl sm:text-2xl font-bold leading-tight">
                    {lang === 'bn' ? (
                      <>
                        খাতার হিসাবে গরমিল?
                        <br />
                        <span className="text-secondary-fixed">আর নয় ভ্যাট জরিমানা!</span>
                      </>
                    ) : (
                      <>
                        Messy Paper Ledgers?
                        <br />
                        <span className="text-secondary-fixed">End NBR VAT Fines Forever!</span>
                      </>
                    )}
                  </h3>
                  <p className="text-xs sm:text-sm text-on-primary/85 mt-2">
                    {lang === 'bn'
                      ? 'দোকানের মেমো ছবি তুলুন, মুখে বলুন — ভ্যাট ও ইনকাম ট্যাক্স ফাইল প্রস্তুত হোক মুহূর্তেই।'
                      : 'Snap any memo or speak in Bangla — generate audit-ready VAT and income tax returns in moments.'}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-2 bg-black/20 rounded-lg p-2.5 text-center text-[11px]">
                  <div>
                    <span className="font-bold block text-secondary-fixed">মুশক ৬.৩</span>
                    <span>{lang === 'bn' ? 'স্বয়ংক্রিয় ভ্যাট রসিদ' : 'Auto VAT Challan'}</span>
                  </div>
                  <div>
                    <span className="font-bold block text-secondary-fixed">বাংলা ভয়েস</span>
                    <span>{lang === 'bn' ? 'কথা বললেই খতিয়ান' : 'Speak to Post'}</span>
                  </div>
                  <div>
                    <span className="font-bold block text-secondary-fixed">ট্যাক্স অডিট</span>
                    <span>{lang === 'bn' ? 'শূন্য ঝামেলার রিটার্ন' : 'Zero-Stress Return'}</span>
                  </div>
                </div>

                {/* Promo Code Voucher Area */}
                <div className="mt-4 p-3 bg-surface-container-lowest text-on-surface rounded-lg flex items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] text-on-surface-variant uppercase font-bold block">
                      {lang === 'bn' ? 'স্পেশাল মার্চেন্ট অফার' : 'Special Merchant Offer'}
                    </span>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="font-mono font-bold text-lg text-primary">HISAB2024</span>
                      <button
                        type="button"
                        onClick={handleCopyPromo}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold hover:bg-primary/20 cursor-pointer"
                      >
                        {promoCopied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                        <span>{promoCopied ? (lang === 'bn' ? 'কপিড' : 'Copied') : 'Copy'}</span>
                      </button>
                    </div>
                    <span className="text-[11px] text-on-surface-variant block mt-0.5">
                      {lang === 'bn'
                        ? 'প্রথম ১০০ জন ব্যবসায়ীর জন্য ৩০ দিন ফ্রি!'
                        : '30 days free Pro access for the first 100 merchants!'}
                    </span>
                  </div>
                  <div className="w-16 h-16 bg-surface-container flex flex-col items-center justify-center rounded p-1 shrink-0">
                    <QrCode className="w-8 h-8 text-primary" />
                    <span className="text-[9px] font-mono text-on-surface-variant mt-0.5">
                      {lang === 'bn' ? 'স্ক্যান করুন' : 'Scan QR'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-on-surface-variant pt-1">
              <span className="flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-primary" />
                <span>
                  {lang === 'bn' ? 'হটলাইন: ০৯৬১২-হিসাব (৪৪৭২২)' : 'Hotline: 09612-HISAB (44722)'}
                </span>
              </span>
              <span className="font-mono">www.hisabsathi.ai</span>
            </div>
          </div>

          {/* Card B: Meta / Reels Strategy */}
          <div className="bg-surface-container-lowest rounded-2xl p-6 shadow-md flex flex-col justify-between border border-outline-variant/20">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="px-2.5 py-1 rounded bg-primary/10 text-primary text-[11px] font-bold uppercase">
                  Meta (Facebook/Instagram) {lang === 'bn' ? 'ক্যাম্পেইন' : 'Campaign'}
                </span>

                {/* Ad Format Switcher */}
                <div className="flex gap-1 bg-surface-container p-1 rounded text-[11px]">
                  {(
                    [
                      { id: 'ad-reel', label: 'Reel Script' },
                      { id: 'ad-carousel', label: 'Carousel' },
                      { id: 'ad-story', label: 'Story Ad' },
                    ] as const
                  ).map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveAd(tab.id)}
                      className={`px-2.5 py-1 rounded transition-colors cursor-pointer ${
                        activeAd === tab.id
                          ? 'bg-surface-container-lowest text-primary font-bold shadow-xs'
                          : 'text-on-surface-variant hover:text-on-surface font-medium'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {activeAd === 'ad-reel' && (
                <div className="flex flex-col gap-3">
                  <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-primary text-xs font-bold">
                      <Film className="w-4 h-4" />
                      <span>
                        {lang === 'bn'
                          ? 'Hook & Script (ট্যাক্স রিটার্ন মৌসুমের ভাইরাল রিল)'
                          : 'Hook & Script (Tax Return Season Viral Reel)'}
                      </span>
                    </div>
                    <div className="p-3 bg-surface-container-lowest rounded text-xs text-on-surface flex flex-col gap-2">
                      <p className="font-semibold text-secondary">
                        &ldquo;Upwork বা Fiverr-এর ডলার ব্যাংকে ভাঙ্গাতে গিয়ে কত টাকা ট্যাক্স বা সোর্স
                        ভ্যাট কাটলো জানেন কি?&rdquo;
                      </p>
                      <p className="text-on-surface-variant leading-relaxed">
                        অনেকেই জানেন না—আইসিটি ফ্রিল্যান্সারদের জন্য রেমিট্যান্স আয় সম্পূর্ণ করমুক্ত!
                        তবে এনবিআরে রিটার্ন ফাইল না করলে হতে পারে ব্যাংক একাউন্ট ফ্রিজ। আর হিসাব রাখতে
                        খাতা বা জটিল সফটওয়্যার লাগবে না—হিসাবসাথী এআই-তে অডিও নোট দিন অথবা ব্যাংক
                        স্টেটমেন্ট আপলোড করুন। ২ মিনিটেই তৈরি হবে আপনার এনবিআর কমপ্লায়েন্ট রিটার্ন
                        ড্রাফট!
                      </p>
                    </div>
                  </div>

                  {/* High Conversion Ad Metrics */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3 rounded bg-surface-container text-center">
                      <span className="block font-mono tabular-nums font-bold text-lg text-primary">
                        ৪.২%
                      </span>
                      <span className="text-[11px] text-on-surface-variant">Benchmark CTR</span>
                    </div>
                    <div className="p-3 rounded bg-surface-container text-center">
                      <span className="block font-mono tabular-nums font-bold text-lg text-secondary">
                        ৳১৫০
                      </span>
                      <span className="text-[11px] text-on-surface-variant">Avg. Sign-up CAC</span>
                    </div>
                    <div className="p-3 rounded bg-surface-container text-center">
                      <span className="block font-mono tabular-nums font-bold text-lg text-on-surface">
                        ৩.৮x
                      </span>
                      <span className="text-[11px] text-on-surface-variant">Targeted ROAS</span>
                    </div>
                  </div>
                </div>
              )}

              {activeAd === 'ad-carousel' && (
                <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-3">
                  <span className="text-xs text-primary font-bold">
                    {lang === 'bn'
                      ? 'মাল্টি-স্লাইড ক্যারোজেল স্ট্র্যাটেজি (SME Owners)'
                      : 'Multi-Slide Carousel Strategy (SME Owners)'}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-center text-xs text-on-surface">
                    <div className="p-3 bg-surface-container-lowest rounded-lg shadow-xs">
                      <strong className="block text-primary mb-1">স্লাইড ১:</strong>
                      ক্যাশবুকের ভুল হিসাব বনাম NBR নোটিশ
                    </div>
                    <div className="p-3 bg-surface-container-lowest rounded-lg shadow-xs">
                      <strong className="block text-primary mb-1">স্লাইড ২:</strong>
                      মেমো স্ক্যান করতেই তৈরি মুশক ৬.৩
                    </div>
                    <div className="p-3 bg-surface-container-lowest rounded-lg shadow-xs">
                      <strong className="block text-primary mb-1">স্লাইড ৩:</strong>
                      ১-ক্লিকে ট্যাক্স অডিট পাস সার্টিফিকেট
                    </div>
                  </div>
                </div>
              )}

              {activeAd === 'ad-story' && (
                <div className="p-4 rounded-xl bg-surface-container-low flex flex-col gap-2">
                  <span className="text-xs text-primary font-bold">
                    Instagram &amp; Messenger Story Swipe-up
                  </span>
                  <p className="text-sm text-on-surface leading-relaxed bg-surface-container-lowest p-3 rounded-lg">
                    &ldquo;বিকাশ ক্যাশইন আর ব্যাংক স্টেটমেন্ট রিকনসিল নিয়ে আর মাথা ঘামাতে হবে না।
                    হিসাবসাথী দিয়ে মাত্র ১০ মিনিটে আপনার বার্ষিক আয়কর ড্রাফট করুন।&rdquo;
                  </p>
                </div>
              )}
            </div>

            <div className="pt-5 flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-on-surface-variant">
                Audience: 22-45 Years, Freelancers &amp; MSME Owners
              </span>
              <button
                type="button"
                onClick={handleDownloadCreative}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-primary hover:bg-primary-container text-on-primary text-xs font-semibold transition-colors cursor-pointer"
              >
                {downloaded ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                <span>
                  {downloaded
                    ? lang === 'bn'
                      ? 'ডাউনলোড হয়েছে!'
                      : 'Downloaded!'
                    : lang === 'bn'
                    ? 'অ্যাড ক্রিয়েটিভ ডাউনলোড'
                    : 'Download Creative Brief'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
