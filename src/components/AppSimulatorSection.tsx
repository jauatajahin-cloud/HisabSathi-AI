import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  Briefcase,
  CheckCircle2,
  Download,
  Landmark,
  Megaphone,
  Mic,
  Plus,
  Receipt,
  RotateCcw,
  ScanLine,
  ShieldAlert,
  UserCheck,
  Wallet,
  PiggyBank,
} from 'lucide-react';
import {
  formatBdt,
  formatBdtDecimal,
  INITIAL_TRANSACTIONS,
  ITP_CONSULTANTS,
  Language,
  OCR_SAMPLES,
  SimulatorTx,
  VOICE_PRESETS,
} from '../data/hisabsathiData';

interface AppSimulatorSectionProps {
  lang: Language;
  onBookItp: (consultantName?: string) => void;
}

type PhoneTab = 'ledger' | 'mushak' | 'tax' | 'itp';
type FilterMode = 'all' | 'income' | 'expense' | 'tax';

export function AppSimulatorSection({ lang, onBookItp }: AppSimulatorSectionProps) {
  const [phoneTab, setPhoneTab] = useState<PhoneTab>('ledger');
  const [transactions, setTransactions] = useState<SimulatorTx[]>(INITIAL_TRANSACTIONS);
  const [filterMode, setFilterMode] = useState<FilterMode>('all');
  const [showNotif, setShowNotif] = useState(false);

  // OCR State
  const [showOcrBox, setShowOcrBox] = useState(false);
  const [ocrIndex, setOcrIndex] = useState(0);

  // Voice State
  const [isListening, setIsListening] = useState(false);
  const [voiceIndex, setVoiceIndex] = useState(0);
  const [showVoicePicker, setShowVoicePicker] = useState(false);
  const [customVoiceText, setCustomVoiceText] = useState('');

  // Manual Quick Entry
  const [showManualForm, setShowManualForm] = useState(false);
  const [manualTitle, setManualTitle] = useState('');
  const [manualAmount, setManualAmount] = useState('');
  const [manualType, setManualType] = useState<'income' | 'expense'>('income');

  // VDS Alert toggle
  const [showVdsDetail, setShowVdsDetail] = useState(false);

  // Mushak 6.3 Generator State
  const [mushakBuyer, setMushakBuyer] = useState('ক্রিয়েটিভ এজেন্সী লিমিটেড');
  const [mushakBin, setMushakBin] = useState('001928472-0202');
  const [mushakAmount, setMushakAmount] = useState(12000);
  const [mushakRate, setMushakRate] = useState(15);
  const [mushakIssuedMsg, setMushakIssuedMsg] = useState<string | null>(null);

  // Tax Reserve Calculator State
  const [taxProfile, setTaxProfile] = useState<'freelancer' | 'sme'>('freelancer');
  const [annualIncome, setAnnualIncome] = useState(1200000);
  const [dpsInvestment, setDpsInvestment] = useState(120000);

  // Opening baseline expense offset so initial totals match exact Stitch baseline:
  // Initial incomes = 85,000 + 60,000 = 145,000
  // Initial listed expenses = 4,200 + 12,500 = 16,700 + 25,600 (opening rent/payroll) = 42,300
  // Initial net = 102,700
  const OPENING_EXPENSE_BASELINE = 25600;
  const BASE_TAX_RESERVE = 4500;

  const totals = useMemo(() => {
    let income = 0;
    let expense = OPENING_EXPENSE_BASELINE;
    let addedTax = 0;

    transactions.forEach((tx) => {
      if (tx.type === 'income') {
        income += tx.amount;
      } else {
        expense += tx.amount;
      }
      if (!INITIAL_TRANSACTIONS.some((base) => base.id === tx.id) && tx.taxAmount) {
        addedTax += tx.taxAmount;
      }
    });

    return {
      income,
      expense,
      balance: income - expense,
      taxReserve: BASE_TAX_RESERVE + addedTax,
    };
  }, [transactions]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter((tx) => {
      if (filterMode === 'all') return true;
      if (filterMode === 'tax') return Boolean(tx.isTaxRelated || tx.taxAmount);
      return tx.type === filterMode;
    });
  }, [transactions, filterMode]);

  const activeOcr = OCR_SAMPLES[ocrIndex];
  const activeVoice = VOICE_PRESETS[voiceIndex];

  const handleAddOcrToLedger = () => {
    const newTx: SimulatorTx = {
      id: `ocr-${Date.now()}`,
      type: 'expense',
      title: {
        bn: `${activeOcr.vendor.bn} (মেমো স্ক্যান)`,
        en: `${activeOcr.vendor.en} (Memo Scan)`,
      },
      subtitle: {
        bn: `ভ্যাট ${activeOcr.vatRate}% অন্তর্ভুক্ত (${formatBdtDecimal(activeOcr.vatAmount, 'bn')})`,
        en: `Includes ${activeOcr.vatRate}% VAT (${formatBdtDecimal(activeOcr.vatAmount, 'en')})`,
      },
      amount: activeOcr.amount,
      taxAmount: activeOcr.vatAmount,
      isTaxRelated: true,
      timeLabel: { bn: 'এখনই যুক্ত', en: 'Just added' },
      iconType: 'receipt',
    };
    setTransactions((prev) => [newTx, ...prev]);
    setShowOcrBox(false);
    setOcrIndex((prev) => (prev + 1) % OCR_SAMPLES.length);
  };

  const triggerVoicePreset = (presetIndex: number) => {
    setVoiceIndex(presetIndex);
    setShowVoicePicker(false);
    setIsListening(true);

    window.setTimeout(() => {
      const preset = VOICE_PRESETS[presetIndex];
      const newTx: SimulatorTx = {
        id: `voice-${Date.now()}`,
        type: preset.type,
        title: preset.title,
        subtitle: preset.subtitle,
        amount: preset.amount,
        taxAmount: preset.taxAmount,
        isTaxRelated: true,
        timeLabel: { bn: 'মুহূর্তেই যুক্ত', en: 'Voice added' },
        iconType: 'voice',
      };
      setTransactions((prev) => [newTx, ...prev]);
      setIsListening(false);
    }, 1200);
  };

  const handleCustomVoiceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = customVoiceText.trim();
    if (!text) return;

    const match = text.match(/\d[\d,]*/);
    const parsedNum = match ? Number(match[0].replace(/,/g, '')) : 5000;
    const isThousand = /হাজার|k|thousand/i.test(text);
    const amount = isThousand && parsedNum < 1000 ? parsedNum * 1000 : parsedNum;
    const isExpense = /দিলাম|খরচ|বিল|paid|expense|spent|ভাড়া/i.test(text);

    setShowVoicePicker(false);
    setIsListening(true);

    window.setTimeout(() => {
      const newTx: SimulatorTx = {
        id: `voice-custom-${Date.now()}`,
        type: isExpense ? 'expense' : 'income',
        title: {
          bn: `${text.slice(0, 28)}${text.length > 28 ? '...' : ''} (ভয়েস)`,
          en: `${text.slice(0, 28)}${text.length > 28 ? '...' : ''} (Voice)`,
        },
        subtitle: {
          bn: isExpense ? 'স্বয়ংক্রিয় ব্যয় ও ভ্যাট ট্যাগ' : 'স্বয়ংক্রিয় আয় পোস্টিং',
          en: isExpense ? 'Auto Expense & VAT Tag' : 'Auto Revenue Double-Entry',
        },
        amount,
        taxAmount: isExpense ? Math.round(amount * 0.05) : undefined,
        isTaxRelated: isExpense,
        timeLabel: { bn: 'এখনই', en: 'Just now' },
        iconType: 'voice',
      };
      setTransactions((prev) => [newTx, ...prev]);
      setCustomVoiceText('');
      setIsListening(false);
    }, 1000);
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = Number(manualAmount);
    if (!manualTitle.trim() || !parsedAmount || parsedAmount <= 0) return;

    const newTx: SimulatorTx = {
      id: `manual-${Date.now()}`,
      type: manualType,
      title: { bn: manualTitle.trim(), en: manualTitle.trim() },
      subtitle: {
        bn: manualType === 'income' ? 'ম্যানুয়াল আয় এন্ট্রি' : 'ম্যানুয়াল ব্যয় এন্ট্রি',
        en: manualType === 'income' ? 'Manual Revenue Entry' : 'Manual Expense Entry',
      },
      amount: parsedAmount,
      timeLabel: { bn: 'এখনই', en: 'Just now' },
      iconType: manualType === 'income' ? 'consulting' : 'utility',
    };
    setTransactions((prev) => [newTx, ...prev]);
    setManualTitle('');
    setManualAmount('');
    setShowManualForm(false);
  };

  const resetDemo = () => {
    setTransactions(INITIAL_TRANSACTIONS);
    setFilterMode('all');
    setShowOcrBox(false);
    setShowVoicePicker(false);
    setShowManualForm(false);
    setIsListening(false);
  };

  const renderTxIcon = (tx: SimulatorTx) => {
    const isIncome = tx.type === 'income';
    const wrapClass = isIncome
      ? 'bg-primary/10 text-primary'
      : 'bg-error-container/40 text-error';

    let icon = <ArrowDownLeft className="w-4 h-4" />;
    if (tx.iconType === 'utility') icon = <ArrowUpRight className="w-4 h-4" />;
    if (tx.iconType === 'consulting') icon = <Briefcase className="w-4 h-4" />;
    if (tx.iconType === 'ads') icon = <Megaphone className="w-4 h-4" />;
    if (tx.iconType === 'receipt') icon = <Receipt className="w-4 h-4" />;
    if (tx.iconType === 'voice') icon = <Mic className="w-4 h-4" />;

    return (
      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${wrapClass}`}>
        {icon}
      </div>
    );
  };

  // NBR Tax Act 2023 simplified estimator for Tax Reserve tab
  const taxEstimate = useMemo(() => {
    if (taxProfile === 'freelancer') {
      const normalTax = Math.max(0, (annualIncome - 350000) * 0.12);
      return {
        taxable: 0,
        grossTax: normalTax,
        rebate: normalTax,
        payable: 0,
        saved: normalTax,
      };
    }
    let remaining = Math.max(0, annualIncome - 350000);
    let tax = 0;
    const slab1 = Math.min(remaining, 100000);
    tax += slab1 * 0.05;
    remaining -= slab1;
    const slab2 = Math.min(remaining, 400000);
    tax += slab2 * 0.1;
    remaining -= slab2;
    const slab3 = Math.min(remaining, 500000);
    tax += slab3 * 0.15;
    remaining -= slab3;
    if (remaining > 0) tax += remaining * 0.2;

    const allowableRebate = Math.min(annualIncome * 0.03, dpsInvestment * 0.15);
    const payable = Math.max(0, Math.round(tax - allowableRebate));
    return {
      taxable: Math.max(0, annualIncome - 350000),
      grossTax: Math.round(tax),
      rebate: Math.round(allowableRebate),
      payable,
      saved: Math.round(allowableRebate),
    };
  }, [taxProfile, annualIncome, dpsInvestment]);

  const mushakVat = Math.round((mushakAmount * mushakRate) / 100);
  const mushakTotal = mushakAmount + mushakVat;

  const handleIssueMushak = () => {
    const newTx: SimulatorTx = {
      id: `mushak-${Date.now()}`,
      type: 'income',
      title: {
        bn: `${mushakBuyer} (মুশক ৬.৩)`,
        en: `${mushakBuyer} (Mushak 6.3)`,
      },
      subtitle: {
        bn: `ভ্যাট ${mushakRate}% চালান ইস্যু (${formatBdt(mushakVat, 'bn')})`,
        en: `Issued ${mushakRate}% VAT Challan (${formatBdt(mushakVat, 'en')})`,
      },
      amount: mushakTotal,
      taxAmount: mushakVat,
      isTaxRelated: true,
      timeLabel: { bn: 'চালান ইস্যু', en: 'Challan Issued' },
      iconType: 'receipt',
    };
    setTransactions((prev) => [newTx, ...prev]);
    setMushakIssuedMsg(
      lang === 'bn'
        ? 'মুশক-৬.৩ চালান লেজারে যুক্ত হয়েছে!'
        : 'Mushak-6.3 Challan posted to Ledger!'
    );
    window.setTimeout(() => setMushakIssuedMsg(null), 2500);
  };

  return (
    <section id="simulator" className="w-full py-12 sm:py-16 bg-surface">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col items-center">
        {/* Section Tagline */}
        <div className="text-center max-w-3xl mb-8">
          <span className="text-[11px] text-primary uppercase font-bold tracking-wider">
            {lang === 'bn' ? 'রিয়েল-টাইম ইন্টারেক্টিভ সিমুলেটর' : 'Real-Time Interactive Simulator'}
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-bold text-on-surface mt-1 text-balance">
            {lang === 'bn'
              ? 'হাতে নিয়ে দেখুন হিসাবসাথীর লাইভ এআই ফিচার'
              : 'Test HisabSathi’s Live AI Ledger & NBR Tools'}
          </h2>
          <p className="text-sm sm:text-base text-on-surface-variant mt-2">
            {lang === 'bn'
              ? 'নিচের মেমো স্ক্যান বাটনে ক্লিক করুন কিংবা বাংলা ভয়েস বাটনে চাপ দিয়ে টেস্ট লেনদেন যুক্ত করুন। নিচের ট্যাবগুলোতে মুশক-৬.৩ ও কর ক্যালকুলেটরও চলবে।'
              : 'Click Scan Memo (OCR) or Bangla Voice to post live entries, or switch tabs below for Mushak-6.3 VAT Challan, Tax Calculator, and ITP Booking.'}
          </p>
        </div>

        {/* Smartphone Device Mockup Canvas */}
        <div className="relative w-full max-w-md mx-auto bg-inverse-surface rounded-[40px] p-3 shadow-2xl ring-8 ring-surface-variant/40">
          {/* Phone Speaker & Notch */}
          <div className="w-32 h-4 bg-inverse-surface rounded-full mx-auto mb-2 flex items-center justify-center">
            <div className="w-10 h-1.5 bg-outline rounded-full" />
          </div>

          {/* Phone Screen Content */}
          <div className="w-full bg-surface-container-lowest rounded-[32px] overflow-hidden flex flex-col">
            {/* App Bar */}
            <div className="relative bg-surface-container-high/80 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-on-primary shrink-0">
                  <Landmark className="w-4 h-4" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="text-xs text-on-surface font-bold truncate">
                    {lang === 'bn' ? 'রহিম ট্রেডার্স ও কনসাল্টিং' : 'Rahim Traders & Consulting'}
                  </span>
                  <span className="font-mono text-[10px] text-on-surface-variant">
                    BIN: 004928192-0101
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-primary/10 text-primary font-bold">
                  NBR SYNC
                </span>
                <button
                  type="button"
                  onClick={() => setShowNotif((p) => !p)}
                  aria-label="Toggle NBR notifications"
                  className="p-1 rounded-full hover:bg-surface-container text-on-surface-variant cursor-pointer"
                >
                  <Bell className="w-4 h-4" />
                </button>
              </div>

              {showNotif && (
                <div className="absolute right-3 top-12 z-20 w-64 bg-surface-container-lowest rounded-xl shadow-xl border border-outline-variant/40 p-3 text-left text-xs">
                  <div className="font-bold text-on-surface mb-1.5">
                    {lang === 'bn' ? 'এনবিআর স্মার্ট অ্যালার্ট' : 'NBR Smart Alerts'}
                  </div>
                  <p className="text-on-surface-variant leading-snug mb-2">
                    {lang === 'bn'
                      ? 'মে মাসের মুশক-৯.১ ভ্যাট রিটার্ন জমার শেষ তারিখ ১৫ জুন।'
                      : 'Mushak-9.1 monthly VAT return due by 15th next month.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowNotif(false)}
                    className="text-primary font-bold text-[11px] hover:underline cursor-pointer"
                  >
                    {lang === 'bn' ? 'বন্ধ করুন' : 'Dismiss'}
                  </button>
                </div>
              )}
            </div>

            {/* Dynamic Financial Summary Header */}
            <div className="p-4 bg-gradient-to-br from-primary to-primary-container text-on-primary">
              <div className="flex items-center justify-between text-on-primary/85 text-xs mb-1">
                <span>{lang === 'bn' ? 'চলতি মাস: মে ২০২৪' : 'Current Month: May 2024'}</span>
                <button
                  type="button"
                  onClick={resetDemo}
                  title={lang === 'bn' ? 'ডেমো রিসেট করুন' : 'Reset Demo'}
                  className="inline-flex items-center gap-1 font-mono text-[10px] bg-black/15 hover:bg-black/25 px-2 py-0.5 rounded transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{lang === 'bn' ? 'রিসেট' : 'Reset'}</span>
                </button>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="font-mono tabular-nums text-2xl font-bold">
                  {formatBdt(totals.balance, lang)}
                </span>
                <span className="text-xs text-on-primary/80">
                  {lang === 'bn' ? 'নেট মার্জিন' : 'Net Margin'}
                </span>
              </div>

              {/* Mini Ledger Stat Tiles */}
              <div className="grid grid-cols-3 gap-1.5 mt-3 bg-black/15 rounded-lg p-2 text-center">
                <div>
                  <span className="block text-[10px] text-on-primary/75">
                    {lang === 'bn' ? 'মোট আয়' : 'Total Income'}
                  </span>
                  <span className="font-mono tabular-nums font-bold text-xs text-on-primary">
                    {formatBdt(totals.income, lang)}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] text-on-primary/75">
                    {lang === 'bn' ? 'মোট ব্যয়' : 'Total Expense'}
                  </span>
                  <span className="font-mono tabular-nums font-bold text-xs text-error-container">
                    {formatBdt(totals.expense, lang)}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] text-on-primary/75">
                    {lang === 'bn' ? 'কর সঞ্চয়' : 'Tax Reserve'}
                  </span>
                  <span className="font-mono tabular-nums font-bold text-xs text-tertiary-fixed">
                    {formatBdt(totals.taxReserve, lang)}
                  </span>
                </div>
              </div>
            </div>

            {/* PHONE TAB 1: LEDGER */}
            {phoneTab === 'ledger' && (
              <>
                {/* Interactive Action Buttons */}
                <div className="p-2.5 bg-surface-container-low flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowOcrBox((prev) => !prev);
                      setShowVoicePicker(false);
                      setShowManualForm(false);
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 bg-surface-container-lowest hover:bg-surface text-primary rounded shadow-sm text-xs font-bold transition-colors cursor-pointer"
                  >
                    <ScanLine className="w-4 h-4 shrink-0" />
                    <span className="whitespace-nowrap">
                      {lang === 'bn' ? 'মেমো স্ক্যান (OCR)' : 'Scan Memo (OCR)'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowVoicePicker((prev) => !prev);
                      setShowOcrBox(false);
                      setShowManualForm(false);
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 px-2 bg-surface-container-lowest hover:bg-surface text-secondary rounded shadow-sm text-xs font-bold transition-colors cursor-pointer"
                  >
                    <Mic className="w-4 h-4 shrink-0" />
                    <span className="whitespace-nowrap">
                      {isListening
                        ? lang === 'bn'
                          ? 'শুনছি...'
                          : 'Listening...'
                        : lang === 'bn'
                        ? 'মুখে বলুন (Voice)'
                        : 'Bangla Voice'}
                    </span>
                  </button>
                </div>

                {/* Voice Command Chooser / Custom Voice Input */}
                {showVoicePicker && !isListening && (
                  <div className="mx-3 mt-2 p-2.5 bg-secondary-fixed/40 rounded-lg border border-secondary/20 text-left">
                    <div className="flex items-center justify-between text-[11px] font-bold text-on-secondary-fixed mb-1.5">
                      <span>
                        {lang === 'bn'
                          ? 'ভয়েস স্যাম্পল বাছুন বা বাংলায় লিখুন:'
                          : 'Pick a voice sample or type Bangla/Banglish:'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowVoicePicker(false)}
                        className="text-secondary hover:underline cursor-pointer"
                      >
                        ✕
                      </button>
                    </div>
                    <div className="flex flex-col gap-1 mb-2">
                      {VOICE_PRESETS.map((preset, idx) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => triggerVoicePreset(idx)}
                          className="text-left px-2 py-1.5 rounded bg-surface-container-lowest hover:bg-surface text-[11px] text-on-surface font-medium flex items-center justify-between shadow-xs cursor-pointer"
                        >
                          <span className="truncate pr-2">&ldquo;{preset.phrase}&rdquo;</span>
                          <span className="text-primary font-bold shrink-0">
                            {formatBdt(preset.amount, lang)}
                          </span>
                        </button>
                      ))}
                    </div>
                    <form onSubmit={handleCustomVoiceSubmit} className="flex gap-1">
                      <input
                        type="text"
                        value={customVoiceText}
                        onChange={(e) => setCustomVoiceText(e.target.value)}
                        placeholder={
                          lang === 'bn'
                            ? 'যেমন: ডেলিভারি বিল ১৫০০ টাকা দিলাম'
                            : 'e.g. Upwork 15000 ashche'
                        }
                        className="flex-1 px-2 py-1 rounded bg-surface-container-lowest text-[11px] text-on-surface border border-outline-variant/50 focus:outline-none focus:border-primary"
                      />
                      <button
                        type="submit"
                        className="px-2.5 py-1 rounded bg-secondary text-on-secondary text-[11px] font-bold cursor-pointer"
                      >
                        {lang === 'bn' ? 'পোস্ট' : 'Post'}
                      </button>
                    </form>
                  </div>
                )}

                {/* Real-Time Voice Wave Overlay */}
                {isListening && (
                  <div className="p-3 bg-secondary-fixed/50 flex flex-col gap-1 items-center justify-center">
                    <div className="flex items-center gap-1">
                      <span className="w-1 h-3 bg-secondary animate-bounce" />
                      <span className="w-1 h-5 bg-secondary animate-bounce [animation-delay:75ms]" />
                      <span className="w-1 h-7 bg-secondary animate-bounce [animation-delay:150ms]" />
                      <span className="w-1 h-4 bg-secondary animate-bounce [animation-delay:100ms]" />
                      <span className="w-1 h-6 bg-secondary animate-bounce" />
                      <span className="text-xs font-medium text-on-secondary-fixed ml-1.5">
                        {lang === 'bn'
                          ? `শুনছি: "${customVoiceText || activeVoice.phrase}"`
                          : `Listening: "${customVoiceText || activeVoice.phrase}"`}
                      </span>
                    </div>
                    <span className="text-[10px] font-mono text-secondary font-semibold">
                      Whisper Bangla AI Fine-tuned Model
                    </span>
                  </div>
                )}

                {/* OCR Extracted Toast Result */}
                {showOcrBox && (
                  <div className="p-3 bg-primary/10 rounded-lg mx-3 my-2 shadow-sm text-left border border-primary/20">
                    <div className="flex items-center justify-between text-primary font-bold text-[11px] mb-1.5">
                      <span className="flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {lang === 'bn' ? 'OCR এক্সট্র্যাক্ট সম্পন্ন' : 'OCR Extract Complete'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setOcrIndex((prev) => (prev + 1) % OCR_SAMPLES.length)}
                        className="font-mono text-[10px] underline cursor-pointer"
                      >
                        {lang === 'bn' ? 'অন্য মেমো দেখুন' : 'Next Sample'} ({activeOcr.confidence})
                      </button>
                    </div>
                    <div className="text-[11px] text-on-surface grid grid-cols-2 gap-1.5 font-mono bg-surface-container-lowest p-2 rounded">
                      <div>
                        {lang === 'bn' ? 'দোকান:' : 'Vendor:'}{' '}
                        <strong>{activeOcr.vendor[lang]}</strong>
                      </div>
                      <div>
                        {lang === 'bn' ? 'তারিখ:' : 'Date:'} <strong>{activeOcr.date[lang]}</strong>
                      </div>
                      <div>
                        {lang === 'bn' ? 'মূল্য:' : 'Amount:'}{' '}
                        <strong>{formatBdt(activeOcr.amount, lang)}</strong>
                      </div>
                      <div>
                        {lang === 'bn' ? `ভ্যাট (${activeOcr.vatRate}%):` : `VAT (${activeOcr.vatRate}%):`}{' '}
                        <strong>{formatBdtDecimal(activeOcr.vatAmount, lang)}</strong>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleAddOcrToLedger}
                      className="w-full mt-2 py-1.5 bg-primary hover:bg-primary-container text-on-primary rounded text-[11px] font-bold transition-colors cursor-pointer"
                    >
                      {lang === 'bn'
                        ? '+ লেজারে ভ্যাট চালান সহ যুক্ত করুন'
                        : '+ Post to Ledger with VAT Challan'}
                    </button>
                  </div>
                )}

                {/* NBR VDS AI Alert Box */}
                <div className="mx-3 mt-2 p-2.5 bg-secondary-container/20 rounded-lg flex items-start gap-2 text-left">
                  <AlertTriangle className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                  <div className="flex flex-col text-[11px] text-on-surface flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bold text-secondary">
                        {lang === 'bn'
                          ? 'সতর্কতা: পরামর্শ ফি-তে NBR নিয়ম'
                          : 'NBR Rule Alert: Consulting Fee'}
                      </span>
                      <button
                        type="button"
                        onClick={() => setShowVdsDetail((p) => !p)}
                        className="text-[10px] font-bold text-primary hover:underline cursor-pointer"
                      >
                        {showVdsDetail
                          ? lang === 'bn'
                            ? 'লুকান'
                            : 'Hide'
                          : lang === 'bn'
                          ? 'বিস্তারিত'
                          : 'Details'}
                      </button>
                    </div>
                    <p className="text-on-surface-variant leading-tight mt-0.5">
                      {lang === 'bn'
                        ? 'পরামর্শ ফি-তে ১০% AIT ও ১৫% VDS প্রযোজ্য। আপনার কর কর্তন সার্টিফিকেট (TDS) আজই সংগ্রহ করুন।'
                        : '10% AIT & 15% VDS apply to consulting fees. Collect your TDS Treasury Challan.'}
                    </p>
                    {showVdsDetail && (
                      <div className="mt-1.5 p-1.5 rounded bg-surface-container-lowest font-mono text-[10px] text-on-surface">
                        Section 52AA TDS: 10% | Mushak 6.6 VDS Certificate Required within 3 days.
                      </div>
                    )}
                  </div>
                </div>

                {/* Filter Tabs + Quick Manual Entry Trigger */}
                <div className="px-3 pt-3 flex items-center justify-between gap-1 text-[11px]">
                  <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                    {(
                      [
                        { id: 'all', label: { bn: 'সকল', en: 'All' } },
                        { id: 'income', label: { bn: 'আয়', en: 'Income' } },
                        { id: 'expense', label: { bn: 'ব্যয়', en: 'Expense' } },
                        { id: 'tax', label: { bn: 'কর চালান', en: 'Tax/VAT' } },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setFilterMode(tab.id)}
                        className={`px-2.5 py-1 rounded-full font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                          filterMode === tab.id
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container text-on-surface-variant hover:text-on-surface'
                        }`}
                      >
                        {tab.label[lang]}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowManualForm((p) => !p)}
                    className="inline-flex items-center gap-0.5 px-2 py-1 rounded bg-surface-container-high hover:bg-surface-variant text-primary font-bold whitespace-nowrap cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>{lang === 'bn' ? 'এন্ট্রি' : 'Add'}</span>
                  </button>
                </div>

                {showManualForm && (
                  <form
                    onSubmit={handleManualSubmit}
                    className="mx-3 mt-2 p-2.5 rounded-lg bg-surface-container-low border border-outline-variant/30 flex flex-col gap-1.5 text-left"
                  >
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setManualType('income')}
                        className={`flex-1 py-1 rounded text-[11px] font-bold cursor-pointer ${
                          manualType === 'income'
                            ? 'bg-primary text-on-primary'
                            : 'bg-surface-container-lowest text-on-surface-variant'
                        }`}
                      >
                        {lang === 'bn' ? 'আয় (+)' : 'Income (+)'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setManualType('expense')}
                        className={`flex-1 py-1 rounded text-[11px] font-bold cursor-pointer ${
                          manualType === 'expense'
                            ? 'bg-error text-on-error'
                            : 'bg-surface-container-lowest text-on-surface-variant'
                        }`}
                      >
                        {lang === 'bn' ? 'ব্যয় (-)' : 'Expense (-)'}
                      </button>
                    </div>
                    <input
                      type="text"
                      required
                      value={manualTitle}
                      onChange={(e) => setManualTitle(e.target.value)}
                      placeholder={lang === 'bn' ? 'বিবরণ (যেমন: ক্লায়েন্ট পেমেন্ট)' : 'Description'}
                      className="px-2 py-1.5 rounded bg-surface-container-lowest text-xs border border-outline-variant/40 focus:outline-none focus:border-primary"
                    />
                    <div className="flex gap-1.5">
                      <input
                        type="number"
                        required
                        min="1"
                        value={manualAmount}
                        onChange={(e) => setManualAmount(e.target.value)}
                        placeholder={lang === 'bn' ? 'টাকা (BDT)' : 'Amount (BDT)'}
                        className="flex-1 px-2 py-1.5 rounded bg-surface-container-lowest text-xs border border-outline-variant/40 focus:outline-none focus:border-primary"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded bg-primary text-on-primary text-xs font-bold cursor-pointer"
                      >
                        {lang === 'bn' ? 'সেভ' : 'Save'}
                      </button>
                    </div>
                  </form>
                )}

                {/* Live Transactions List */}
                <div className="p-3 flex flex-col gap-2 max-h-72 overflow-y-auto">
                  {filteredTransactions.map((tx) => (
                    <div
                      key={tx.id}
                      className="p-2.5 rounded-lg bg-surface-container-lowest hover:bg-surface-container-low transition-colors shadow-sm border border-outline-variant/15 flex items-center justify-between gap-2"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {renderTxIcon(tx)}
                        <div className="flex flex-col text-left min-w-0">
                          <span className="text-xs font-semibold text-on-surface truncate">
                            {tx.title[lang]}
                          </span>
                          <span className="text-[10px] text-primary font-mono truncate">
                            {tx.subtitle[lang]}
                          </span>
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span
                          className={`font-mono tabular-nums text-[13px] font-bold ${
                            tx.type === 'income' ? 'text-primary' : 'text-error'
                          }`}
                        >
                          {tx.type === 'income' ? '+' : '-'}
                          {formatBdt(tx.amount, lang)}
                        </span>
                        <span className="block text-[10px] text-on-surface-variant">
                          {tx.timeLabel[lang]}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* PHONE TAB 2: MUSHAK 6.3 */}
            {phoneTab === 'mushak' && (
              <div className="p-3.5 flex flex-col gap-3 text-left max-h-[420px] overflow-y-auto">
                <div className="flex items-center justify-between border-b border-surface-container pb-2">
                  <div>
                    <h3 className="text-xs font-bold text-on-surface">
                      {lang === 'bn' ? 'মুশক-৬.৩ কর চালানপত্র' : 'Mushak-6.3 Tax Invoice'}
                    </h3>
                    <p className="text-[10px] text-on-surface-variant">
                      {lang === 'bn'
                        ? 'বিধি ৪০(১)(গ) অনুযায়ী স্বয়ংক্রিয় ফরম্যাট'
                        : 'Auto-formatted under VAT Rule 40(1)(c)'}
                    </p>
                  </div>
                  <span className="px-2 py-0.5 rounded bg-primary/10 text-primary font-mono text-[10px] font-bold">
                    #M63-2049
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 text-xs">
                  <label className="flex flex-col gap-0.5">
                    <span className="text-[10px] font-semibold text-on-surface-variant">
                      {lang === 'bn' ? 'ক্রেতার নাম' : 'Buyer Name'}
                    </span>
                    <input
                      type="text"
                      value={mushakBuyer}
                      onChange={(e) => setMushakBuyer(e.target.value)}
                      className="px-2.5 py-1.5 rounded bg-surface-container-low border border-outline-variant/40 text-xs"
                    />
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <label className="flex flex-col gap-0.5">
                      <span className="text-[10px] font-semibold text-on-surface-variant">
                        {lang === 'bn' ? 'ক্রেতার BIN' : 'Buyer BIN'}
                      </span>
                      <input
                        type="text"
                        value={mushakBin}
                        onChange={(e) => setMushakBin(e.target.value)}
                        className="px-2.5 py-1.5 rounded bg-surface-container-low border border-outline-variant/40 text-xs font-mono"
                      />
                    </label>
                    <label className="flex flex-col gap-0.5">
                      <span className="text-[10px] font-semibold text-on-surface-variant">
                        {lang === 'bn' ? 'মূল্য (BDT)' : 'Base Value (BDT)'}
                      </span>
                      <input
                        type="number"
                        min={100}
                        value={mushakAmount}
                        onChange={(e) => setMushakAmount(Number(e.target.value) || 0)}
                        className="px-2.5 py-1.5 rounded bg-surface-container-low border border-outline-variant/40 text-xs font-mono"
                      />
                    </label>
                  </div>
                  <div>
                    <span className="text-[10px] font-semibold text-on-surface-variant block mb-1">
                      {lang === 'bn' ? 'ভ্যাট হার নির্বাচন' : 'Select VAT Rate'}
                    </span>
                    <div className="grid grid-cols-3 gap-1.5">
                      {[5, 7.5, 15].map((rate) => (
                        <button
                          key={rate}
                          type="button"
                          onClick={() => setMushakRate(rate)}
                          className={`py-1 rounded font-mono text-xs font-bold cursor-pointer ${
                            mushakRate === rate
                              ? 'bg-primary text-on-primary'
                              : 'bg-surface-container text-on-surface-variant'
                          }`}
                        >
                          {rate}%
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-surface-container-low font-mono text-xs flex flex-col gap-1">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">
                      {lang === 'bn' ? 'করযোগ্য মূল্য:' : 'Taxable Value:'}
                    </span>
                    <span className="tabular-nums font-semibold">{formatBdt(mushakAmount, lang)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">
                      {lang === 'bn' ? `ভ্যাট (${mushakRate}%):` : `VAT (${mushakRate}%):`}
                    </span>
                    <span className="tabular-nums font-semibold text-secondary">
                      {formatBdt(mushakVat, lang)}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-outline-variant/30 pt-1 mt-1 font-bold text-primary">
                    <span>{lang === 'bn' ? 'সর্বমোট চালান:' : 'Total Invoice:'}</span>
                    <span className="tabular-nums">{formatBdt(mushakTotal, lang)}</span>
                  </div>
                </div>

                {mushakIssuedMsg && (
                  <div className="p-2 rounded bg-primary/10 text-primary text-[11px] font-bold flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{mushakIssuedMsg}</span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleIssueMushak}
                  className="w-full py-2 rounded bg-primary hover:bg-primary-container text-on-primary text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'bn'
                      ? 'মুশক-৬.৩ চালান ইস্যু ও লেজারে সেভ'
                      : 'Issue & Post Mushak-6.3 to Ledger'}
                  </span>
                </button>
              </div>
            )}

            {/* PHONE TAB 3: TAX RESERVE CALCULATOR */}
            {phoneTab === 'tax' && (
              <div className="p-3.5 flex flex-col gap-3 text-left max-h-[420px] overflow-y-auto">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-on-surface">
                    {lang === 'bn'
                      ? 'আয়কর আইন ২০২৩ — লাইভ ক্যালকুলেটর'
                      : 'Income Tax Act 2023 Estimator'}
                  </h3>
                  <ShieldAlert className="w-4 h-4 text-primary" />
                </div>

                <div className="grid grid-cols-2 gap-1.5 bg-surface-container p-1 rounded-lg">
                  <button
                    type="button"
                    onClick={() => setTaxProfile('freelancer')}
                    className={`py-1.5 rounded text-[11px] font-bold cursor-pointer ${
                      taxProfile === 'freelancer'
                        ? 'bg-surface-container-lowest text-primary shadow-sm'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {lang === 'bn' ? 'ফ্রিল্যান্সার (82C)' : 'Freelancer (82C)'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setTaxProfile('sme')}
                    className={`py-1.5 rounded text-[11px] font-bold cursor-pointer ${
                      taxProfile === 'sme'
                        ? 'bg-surface-container-lowest text-primary shadow-sm'
                        : 'text-on-surface-variant'
                    }`}
                  >
                    {lang === 'bn' ? 'সাধারণ / SME' : 'Standard / SME'}
                  </button>
                </div>

                <label className="flex flex-col gap-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-on-surface-variant font-semibold">
                      {lang === 'bn' ? 'বার্ষিক মোট আয়' : 'Annual Gross Income'}
                    </span>
                    <span className="font-mono font-bold text-on-surface tabular-nums">
                      {formatBdt(annualIncome, lang)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={350000}
                    max={3000000}
                    step={50000}
                    value={annualIncome}
                    onChange={(e) => setAnnualIncome(Number(e.target.value))}
                    className="accent-primary cursor-pointer"
                  />
                </label>

                {taxProfile === 'sme' && (
                  <label className="flex flex-col gap-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-on-surface-variant font-semibold">
                        {lang === 'bn' ? 'DPS / সঞ্চয়পত্র বিনিয়োগ' : 'DPS / Sanchayapatra'}
                      </span>
                      <span className="font-mono font-bold text-on-surface tabular-nums">
                        {formatBdt(dpsInvestment, lang)}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={500000}
                      step={20000}
                      value={dpsInvestment}
                      onChange={(e) => setDpsInvestment(Number(e.target.value))}
                      className="accent-secondary cursor-pointer"
                    />
                  </label>
                )}

                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 flex flex-col gap-1.5 font-mono text-xs">
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">
                      {lang === 'bn' ? 'প্রদেয় আয়কর:' : 'Net Tax Payable:'}
                    </span>
                    <span className="font-bold text-primary tabular-nums">
                      {formatBdt(taxEstimate.payable, lang)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-on-surface-variant">
                      {lang === 'bn' ? 'কর ছাড় / রিবেট সাশ্রয়:' : 'Tax Exemption / Rebate:'}
                    </span>
                    <span className="font-bold text-secondary tabular-nums">
                      {formatBdt(taxEstimate.saved, lang)}
                    </span>
                  </div>
                  <p className="text-[10px] font-sans text-on-surface-variant mt-1 leading-snug">
                    {taxProfile === 'freelancer'
                      ? lang === 'bn'
                        ? 'আইটি সফটওয়্যার ও ফ্রিল্যান্সিং রপ্তানি আয় সেকশন ৮২সি ও এসআরও অনুযায়ী করমুক্ত (জুলাই ২০২৭ পর্যন্ত), তবে জিরো রিটার্ন দাখিল বাধ্যতামূলক।'
                        : 'IT/Freelance export remittance qualifies for statutory exemption until 2027. Zero-tax annual return filing remains mandatory.'
                      : lang === 'bn'
                      ? 'প্রথম ৳৩,৫০,০০০ করমুক্ত; এরপর ৫%, ১০%, ১৫% এবং ২০% স্ল্যাব অনুযায়ী হিসাব করা হয়েছে।'
                      : 'Calculated with ৳350,000 zero-tax threshold followed by 5%, 10%, 15%, and 20% NBR slabs.'}
                  </p>
                </div>
              </div>
            )}

            {/* PHONE TAB 4: TAX ITP MARKETPLACE */}
            {phoneTab === 'itp' && (
              <div className="p-3.5 flex flex-col gap-2.5 text-left max-h-[420px] overflow-y-auto">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold text-on-surface">
                    {lang === 'bn'
                      ? 'এনবিআর নিবন্ধিত আইটিপি ও সিএ'
                      : 'Verified NBR ITP & CA Network'}
                  </h3>
                  <span className="text-[10px] font-mono text-primary font-bold">Live Booking</span>
                </div>
                {ITP_CONSULTANTS.map((itp) => (
                  <div
                    key={itp.id}
                    className="p-2.5 rounded-lg bg-surface-container-low border border-outline-variant/25 flex flex-col gap-1"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-on-surface">{itp.name[lang]}</div>
                        <div className="text-[10px] text-on-surface-variant">
                          {itp.credential[lang]}
                        </div>
                      </div>
                      <span className="font-mono text-xs font-bold text-primary shrink-0">
                        {itp.fee}
                      </span>
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-[10px] text-secondary font-semibold">
                        {itp.specialty[lang]}
                      </span>
                      <button
                        type="button"
                        onClick={() => onBookItp(itp.name[lang])}
                        className="px-2.5 py-1 rounded bg-primary hover:bg-primary-container text-on-primary text-[10px] font-bold cursor-pointer"
                      >
                        {lang === 'bn' ? 'অ্যাপয়েন্টমেন্ট নিন' : 'Book Now'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Bottom Navigation Bar for Mockup */}
            <div className="bg-surface-container-lowest py-2 px-3 border-t border-surface-container flex items-center justify-around">
              {(
                [
                  { id: 'ledger', icon: Wallet, label: { bn: 'লেজার', en: 'Ledger' } },
                  { id: 'mushak', icon: Receipt, label: { bn: 'মুশক ৬.৩', en: 'Mushak 6.3' } },
                  { id: 'tax', icon: PiggyBank, label: { bn: 'কর সঞ্চয়', en: 'Tax Calc' } },
                  { id: 'itp', icon: UserCheck, label: { bn: 'ট্যাক্স আইটিপি', en: 'Tax ITP' } },
                ] as const
              ).map((nav) => {
                const IconComp = nav.icon;
                const active = phoneTab === nav.id;
                return (
                  <button
                    key={nav.id}
                    type="button"
                    onClick={() => setPhoneTab(nav.id)}
                    className={`flex flex-col items-center gap-0.5 px-2 py-1 rounded-lg transition-colors cursor-pointer ${
                      active ? 'text-primary font-bold' : 'text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <IconComp className="w-5 h-5" />
                    <span className="text-[10px] whitespace-nowrap">{nav.label[lang]}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
