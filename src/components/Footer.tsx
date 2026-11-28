import { BadgeCheck } from 'lucide-react';
import { Language } from '../data/hisabsathiData';

interface FooterProps {
  lang: Language;
}

export function Footer({ lang }: FooterProps) {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-surface-container-lowest py-12 border-t border-outline-variant/30">
      <div className="w-full px-4 sm:px-6 max-w-7xl mx-auto flex flex-col gap-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex flex-col gap-2 md:col-span-2">
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold text-on-surface">HisabSathi AI</span>
              <span className="text-xs font-semibold text-primary">(হিসাবসাথী)</span>
            </div>
            <p className="text-sm text-on-surface-variant max-w-md leading-relaxed">
              {lang === 'bn'
                ? 'বাংলাদেশের এসএমই, ফ্রিল্যান্সার ও চার্টার্ড অ্যাকাউন্ট্যান্টদের জন্য স্বায়ত্তশাসিত, এনবিআর-কমপ্লায়েন্ট কর ও খতিয়ান অ্যাকাউন্টিং ইঞ্জিন।'
                : 'Autonomous, NBR-compliant tax accounting engine and intelligent copilot for Bangladeshi SMEs, freelancers, and chartered accountants.'}
            </p>
            <div className="mt-2 flex items-center gap-2 text-on-surface-variant">
              <BadgeCheck className="w-5 h-5 text-primary shrink-0" />
              <span className="text-xs font-semibold">
                Recognized by iDEA Project, ICT Division &amp; Startup Bangladesh Limited
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-on-surface uppercase tracking-wider">
              {lang === 'bn' ? 'প্ল্যাটফর্ম নেভিগেশন' : 'Platform Jump'}
            </span>
            <nav className="flex flex-col gap-1.5 text-xs text-on-surface-variant">
              <button
                type="button"
                onClick={() => scrollTo('overview')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Platform Overview
              </button>
              <button
                type="button"
                onClick={() => scrollTo('simulator')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Interactive AI Simulator
              </button>
              <button
                type="button"
                onClick={() => scrollTo('architecture')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Security &amp; Tax Graph Architecture
              </button>
              <button
                type="button"
                onClick={() => scrollTo('pricing')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Pricing &amp; Plans
              </button>
            </nav>
          </div>

          <div className="flex flex-col gap-2">
            <span className="text-xs font-bold text-on-surface uppercase tracking-wider">
              {lang === 'bn' ? 'কমপ্লায়েন্স ও ট্রাস্ট' : 'Compliance & Trust'}
            </span>
            <nav className="flex flex-col gap-1.5 text-xs text-on-surface-variant">
              <button
                type="button"
                onClick={() => scrollTo('roadmap')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                NBR Regulatory Roadmap
              </button>
              <button
                type="button"
                onClick={() => scrollTo('investment-vision')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Investor Relations &amp; Vision
              </button>
              <button
                type="button"
                onClick={() => scrollTo('architecture')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Income Tax Act 2023 Reference
              </button>
              <button
                type="button"
                onClick={() => scrollTo('problem-market')}
                className="text-left hover:text-primary transition-colors cursor-pointer"
              >
                Bangladesh VAT &amp; SD Act 2012
              </button>
            </nav>
          </div>
        </div>

        <div className="bg-surface-container-low rounded-lg p-4 border border-outline-variant/20">
          <p className="text-xs text-on-surface-variant leading-relaxed">
            <strong>NBR Statutory Disclaimer:</strong> HisabSathi AI automates ledger calculation,
            TDS/VDS reconciliations, and draft tax return synthesis under the Income Tax Act 2023
            and Value Added Tax &amp; Supplementary Duty Act 2012. Tax submissions remain the legal
            fiduciary responsibility of the registered entity or accredited tax practitioner.
            Supported and recognized under the national Startup Ecosystem acceleration pipeline.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 text-xs text-on-surface-variant">
          <span>© 2025 HisabSathi Technologies Bangladesh Ltd. All rights reserved.</span>
          <div className="flex items-center gap-3 font-medium">
            <span>Dhaka, Bangladesh</span>
            <span aria-hidden="true">|</span>
            <span>NBR e-TIN / BIN Certified Systems</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
