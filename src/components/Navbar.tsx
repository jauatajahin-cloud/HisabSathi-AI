import { useState } from 'react';
import { Menu, User, X } from 'lucide-react';
import { Language, LOGO_URL, NAV_ITEMS } from '../data/hisabsathiData';

interface NavbarProps {
  lang: Language;
  onToggleLang: (lang: Language) => void;
  activeSection: string;
  onStartFree: () => void;
}

export function Navbar({ lang, onToggleLang, activeSection, onStartFree }: NavbarProps) {
  const [logoError, setLogoError] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface/85 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-outline-variant/20">
      <div className="h-20 w-full max-w-[1440px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Brand Zone */}
        <a
          href="#overview"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('overview');
          }}
          className="flex items-center gap-2.5 shrink-0 focus-visible:outline-2 focus-visible:outline-primary rounded-lg"
        >
          {!logoError ? (
            <img
              src={LOGO_URL}
              alt="HisabSathi AI Brand Logo"
              referrerPolicy="no-referrer"
              onError={() => setLogoError(true)}
              className="h-9 w-9 rounded-lg object-contain shrink-0"
            />
          ) : (
            <div className="h-9 w-9 rounded-lg bg-primary text-on-primary flex items-center justify-center font-bold text-sm shrink-0">
              হিসা
            </div>
          )}
          <div className="flex flex-col">
            <div className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="font-bold text-base sm:text-lg text-on-surface tracking-tight font-display">
                HisabSathi AI
              </span>
              <span className="text-[11px] text-primary font-bold">(হিসাবসাথী এআই)</span>
            </div>
            <span className="hidden sm:block text-[11px] text-on-surface-variant font-medium whitespace-nowrap">
              Autonomous NBR Tax &amp; Ledger Suite
            </span>
          </div>
        </a>

        {/* Navigation Links */}
        <nav className="hidden xl:flex items-center gap-5" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`text-[13px] whitespace-nowrap shrink-0 transition-colors duration-150 py-1 border-b-2 ${
                  isActive
                    ? 'text-primary font-bold border-primary'
                    : 'text-on-surface-variant hover:text-on-surface font-semibold border-transparent'
                }`}
              >
                {item.label[lang]}
              </a>
            );
          })}
        </nav>

        {/* Actions Zone */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <div
            className="flex items-center bg-surface-container-high rounded-full p-1"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => onToggleLang('bn')}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
                lang === 'bn'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              বাং
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold transition-all whitespace-nowrap cursor-pointer ${
                lang === 'en'
                  ? 'bg-surface-container-lowest text-primary shadow-sm'
                  : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              ENG
            </button>
          </div>

          <div className="hidden sm:flex items-center px-2.5 py-1 rounded bg-surface-container font-mono text-xs text-on-surface-variant font-medium whitespace-nowrap">
            <span className="text-primary font-bold mr-1">৳</span>BDT
          </div>

          <button
            type="button"
            onClick={onStartFree}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 bg-primary hover:bg-primary-container text-on-primary text-[13px] font-semibold rounded shadow-[0_8px_30px_-4px_rgba(4,120,87,0.18)] transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            {lang === 'bn' ? 'বিনামূল্যে শুরু করুন' : 'Start Free'}
          </button>

          <button
            type="button"
            onClick={onStartFree}
            aria-label={lang === 'bn' ? 'অ্যাকাউন্ট প্রোফাইল' : 'Account Profile'}
            className="w-8 h-8 rounded-full bg-primary hover:bg-primary-container text-on-primary flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <User className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="xl:hidden w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-surface-container-lowest border-t border-outline-variant/30 px-4 py-4 shadow-lg">
          <nav className="grid grid-cols-2 gap-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.id);
                }}
                className={`px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                  activeSection === item.id
                    ? 'bg-primary/10 text-primary'
                    : 'text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface'
                }`}
              >
                {item.label[lang]}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onStartFree();
            }}
            className="mt-3 w-full py-2.5 bg-primary text-on-primary rounded-lg text-sm font-bold"
          >
            {lang === 'bn' ? 'বিনামূল্যে শুরু করুন' : 'Start Free Trial'}
          </button>
        </div>
      )}
    </header>
  );
}
