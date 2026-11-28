import { useState } from 'react';
import { Check, CheckCircle2, Copy } from 'lucide-react';
import { Language, SAMPLE_LEDGER_JSON } from '../data/hisabsathiData';

interface ArchitectureSectionProps {
  lang: Language;
}

type ArchTab = 'tab-voice' | 'tab-ocr' | 'tab-rag' | 'tab-json';

export function ArchitectureSection({ lang }: ArchitectureSectionProps) {
  const [activeTab, setActiveTab] = useState<ArchTab>('tab-voice');
  const [copied, setCopied] = useState(false);

  const handleCopyJson = async () => {
    try {
      await navigator.clipboard.writeText(SAMPLE_LEDGER_JSON);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  const tabs: { id: ArchTab; label: { bn: string; en: string } }[] = [
    { id: 'tab-voice', label: { bn: 'বাংলা ভয়েস এআই (Whisper BD)', en: 'Bangla Voice AI (Whisper BD)' } },
    { id: 'tab-ocr', label: { bn: 'মুশক-৬.৩ ওসিআর ইঞ্জিন', en: 'Mushak-6.3 OCR Engine' } },
    { id: 'tab-rag', label: { bn: 'NBR RAG নলেজ গ্রাফ', en: 'NBR RAG Knowledge Graph' } },
    { id: 'tab-json', label: { bn: 'সিকিউর লেজার পাইপলাইন', en: 'Secure Ledger Pipeline' } },
  ];

  return (
    <section id="architecture" className="w-full py-12 sm:py-16 bg-surface-container-low">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] text-primary uppercase font-bold tracking-wider">
              {lang === 'bn' ? 'ডোমেন-স্পেসিফিক আর্কিটেকচার' : 'Domain-Specific Architecture'}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-on-surface mt-1 text-balance">
              {lang === 'bn'
                ? 'স্বায়ত্তশাসিত বাংলা এআই ও এনবিআর নলেজ ইঞ্জিন'
                : 'Autonomous Bangla AI & NBR Knowledge Engine'}
            </h2>
          </div>
          <div className="text-[11px] font-semibold text-on-surface-variant bg-surface-container px-4 py-2 rounded self-start md:self-auto whitespace-nowrap">
            Enterprise Security: Zero-Retention LLM Pipeline
          </div>
        </div>

        {/* Tab Navigator */}
        <div className="flex flex-wrap gap-1.5 bg-surface-container-high/60 p-1.5 rounded-lg max-w-4xl">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded text-[13px] transition-all whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-surface-container-lowest text-primary font-semibold shadow-sm'
                    : 'text-on-surface-variant hover:text-on-surface font-medium'
                }`}
              >
                {tab.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Tab Panes Container */}
        <div className="w-full bg-surface-container-lowest rounded-xl p-6 shadow-sm border border-outline-variant/20">
          {activeTab === 'tab-voice' && (
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              <div className="flex-1 flex flex-col gap-3">
                <div className="inline-flex items-center px-2.5 py-1 rounded bg-primary/10 text-primary font-mono text-[11px] font-bold w-fit">
                  VOICE-TO-DOUBLE-ENTRY PIPELINE
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-on-surface">
                  {lang === 'bn'
                    ? 'আঞ্চলিক টান ও বাংলিশ যুক্ত স্বাভাবিক কথার স্বয়ংক্রিয় পোস্টিং'
                    : 'Automated Double-Entry Posting from Dialectal Bangla & Banglish'}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {lang === 'bn' ? (
                    <>
                      বাংলাদেশে প্রথাগত ব্যবসায়ীরা যেভাবে কথা বলেন—যেমন:{' '}
                      <em>
                        &ldquo;আজকে শ্যামলী ট্রান্সপোর্ট রে পাঁচ হাজার টাকা দিলাম ডেলিভারি চার্জ আর
                        নগদ ক্যাশ পাইলাম বিশ হাজার&rdquo;
                      </em>
                      —হিসাবসাথীর বিশেষায়িত Whisper বাংলা ইঞ্জিন তা সঙ্গে সঙ্গে শনাক্ত করে ডেবিট-ক্রেডিট
                      হিসেবে খতিয়ানে পোস্ট করে।
                    </>
                  ) : (
                    <>
                      Natural speech from Bangladeshi merchants—such as{' '}
                      <em>
                        &ldquo;Paid Shyamoli Transport 5,000 taka for delivery and received 20,000
                        cash&rdquo;
                      </em>
                      —is parsed instantly by our fine-tuned Whisper Bangla engine into verified
                      debit-credit journal entries.
                    </>
                  )}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="p-3 rounded bg-surface-container-low">
                    <span className="text-xs text-on-surface font-bold block mb-1">
                      {lang === 'bn' ? 'বাংলিশ রিকগনিশন' : 'Banglish Recognition'}
                    </span>
                    <p className="text-xs text-on-surface-variant">
                      {lang === 'bn'
                        ? '"Fiverr theke 200 dollar ashche" অডিও থেকে ডলার কনভার্সন রেট হিসাব করে BDT এন্ট্রি।'
                        : '"Fiverr theke 200 dollar ashche" converts USD inflow into BDT with FX rate tracking.'}
                    </p>
                  </div>
                  <div className="p-3 rounded bg-surface-container-low">
                    <span className="text-xs text-on-surface font-bold block mb-1">
                      {lang === 'bn' ? 'অটো অ্যাকাউন্ট ট্যাংগিং' : 'Auto CoA Account Tagging'}
                    </span>
                    <p className="text-xs text-on-surface-variant">
                      {lang === 'bn'
                        ? 'চার্ট অব অ্যাকাউন্টস (CoA) স্বয়ংক্রিয়ভাবে এক্সপেন্স বা রেভিনিউ হেডে রূপান্তর করে।'
                        : 'Maps colloquial expense and income phrases directly to Chart of Accounts heads.'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2 p-4 rounded-xl bg-surface-container font-mono text-xs text-on-surface flex flex-col gap-3">
                <div className="flex items-center justify-between text-on-surface-variant">
                  <span>Audio Waveform Spectral Analysis</span>
                  <span className="text-primary font-bold">Latency: 180ms</span>
                </div>
                <div className="h-24 bg-surface-container-highest rounded-lg flex items-center justify-center gap-1.5 px-4 overflow-hidden">
                  {[24, 48, 80, 64, 32, 56, 72, 40, 16, 52, 68, 36].map((h, i) => (
                    <span
                      key={i}
                      style={{ height: `${h}%` }}
                      className={`w-1.5 rounded-full ${
                        i === 4 ? 'bg-secondary' : i % 3 === 2 ? 'bg-primary-container' : 'bg-primary'
                      }`}
                    />
                  ))}
                </div>
                <div className="p-3 bg-surface-container-lowest rounded text-[11px] leading-relaxed overflow-x-auto">
                  <span className="text-on-surface-variant block mb-1">Extracted Token Stream:</span>
                  <code>
                    {`{ "intent": "TRANSACTION_RECORD", "amount": 20000, "currency": "BDT", "account_dr": "Bank_bKash", "account_cr": "Consulting_Revenue" }`}
                  </code>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tab-ocr' && (
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              <div className="flex-1 flex flex-col gap-3">
                <div className="inline-flex items-center px-2.5 py-1 rounded bg-secondary/10 text-secondary font-mono text-[11px] font-bold w-fit">
                  HANDWRITTEN &amp; PRINTED OCR
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-on-surface">
                  {lang === 'bn'
                    ? 'হাতে লেখা মেমো এবং এনবিআর মুশক-৬.৩ চালানের সঠিক রিডিং'
                    : 'Handwritten Cash Memo & Mushak-6.3 VAT Challan Vision Engine'}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {lang === 'bn'
                    ? 'বাংলা মেমো এবং সরকারি মুশক চালানের প্রতিটি ফিল্ড—যেমন ভেন্ডরের ৯ বা ১৩ ডিজিটের BIN নম্বর, এসআরও কোড, ভ্যাট হার (৫%, ৭.৫%, ১৫%) এবং অগ্রিম আয়কর (AIT) অত্যন্ত নিখুঁতভাবে রিড করে স্বয়ংক্রিয়ভাবে প্রস্তুত রাখে।'
                    : 'Extracts vendor 9/13-digit BIN numbers, SRO codes, VAT slabs (5%, 7.5%, 15%), and Advance Income Tax (AIT) from handwritten Bengali cash memos and printed Mushak-6.3 invoices.'}
                </p>
                <ul className="flex flex-col gap-2 text-xs sm:text-sm text-on-surface">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>
                      {lang === 'bn'
                        ? 'হাতের লেখা বাংলা সংখ্যার উপর ৯৭.৮% নির্ভুলতা'
                        : '97.8% accuracy on handwritten Bengali numerals'}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>
                      {lang === 'bn'
                        ? 'ভেন্ডর BIN ভ্যালিডেশন চেক এনবিআর ডাটাবেজ প্রোটোকলে'
                        : 'Vendor BIN validation against NBR protocol'}
                    </span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>
                      {lang === 'bn'
                        ? 'ইনভয়েস ট্রু-কপি ক্লাউড আর্কাইভিং (NBR অডিট প্রস্তুত)'
                        : 'Immutable invoice archiving ready for NBR VAT audits'}
                    </span>
                  </li>
                </ul>
              </div>

              <div className="w-full lg:w-1/2 p-4 rounded-xl bg-surface-container font-mono text-xs">
                <div className="bg-surface-container-lowest p-4 rounded-lg shadow-sm flex flex-col gap-2.5">
                  <div className="flex justify-between text-on-surface-variant text-[11px]">
                    <span>MUSHAK_6_3_TEMPLATE_ID: #40921</span>
                    <span className="text-primary font-bold">VERIFIED</span>
                  </div>
                  <div className="border-b border-surface-container-high pb-2">
                    <span className="text-on-surface font-bold text-base font-display">
                      {lang === 'bn' ? 'চালানপত্র (কর চালানপত্র)' : 'Tax Invoice (Mushak-6.3)'}
                    </span>
                    <p className="text-[11px] text-on-surface-variant font-sans mt-0.5">
                      {lang === 'bn'
                        ? 'বিধি ৪০ এর উপবিধি (১) এর দফা (গ) ও (চ) অনুযায়ী'
                        : 'Issued under Rule 40, Sub-rule (1), Clauses (c) & (f)'}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                    <div>
                      {lang === 'bn' ? 'ক্রেতার নাম: ক্রিয়েটিভ এজেন্সী' : 'Buyer: Creative Agency Ltd.'}
                    </div>
                    <div>BIN: 001928472-0202</div>
                    <div>{lang === 'bn' ? 'পণ্য/সেবা: ক্লাউড সফটওয়্যার' : 'Service: Cloud Software'}</div>
                    <div className="text-primary font-bold">
                      {lang === 'bn' ? 'ভ্যাট হার: ১৫% (৳১,৮০০)' : 'VAT Rate: 15% (৳1,800)'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tab-rag' && (
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              <div className="flex-1 flex flex-col gap-3">
                <div className="inline-flex items-center px-2.5 py-1 rounded bg-primary/10 text-primary font-mono text-[11px] font-bold w-fit">
                  EMBEDDED NBR KNOWLEDGE BASE
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-on-surface">
                  {lang === 'bn'
                    ? 'আয়কর আইন ২০২৩ ও ভ্যাট এসআরও ভেক্টর নলেজ বেস'
                    : 'Income Tax Act 2023 & VAT SRO Vector Knowledge Base'}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {lang === 'bn'
                    ? 'নতুন ইনকাম ট্যাক্স অ্যাক্ট ২০২৩ এবং সর্বশেষ জাতীয় বাজেট নির্দেশিকার সকল ধারা ভেক্টর ডাটাবেজে এম্বেড করা। যখনই কোনো ট্রানজাকশন সম্পন্ন হয়, এআই স্বয়ংক্রিয়ভাবে প্রযোজ্য ট্যাক্স রিবেট এবং কর কর্তনের সতর্কতা প্রদান করে।'
                    : 'Every clause of the Income Tax Act 2023 and annual Finance Act SRO circulars is indexed in a vector knowledge graph, automatically surfacing rebate caps and withholding triggers on every transaction.'}
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] text-on-surface-variant">
                  <span>{lang === 'bn' ? 'DPS রিবেট রুলস (Max ৳১.২ লাখ)' : 'DPS Rebate Cap (Max ৳1.2L)'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lang === 'bn' ? 'সঞ্চয়পত্র রিবেট ক্যাপিং' : 'Sanchayapatra Rebate Rules'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lang === 'bn' ? 'আইটি ফ্রিল্যান্সার শূন্য ট্যাক্স রিটার্ন' : 'IT Freelancer 82C Zero-Tax Return'}</span>
                </div>
              </div>

              <div className="w-full lg:w-1/2 p-4 rounded-xl bg-inverse-surface text-inverse-on-surface font-mono text-xs flex flex-col gap-2.5">
                <span className="text-tertiary-fixed text-[11px] font-bold">
                  RAG Retrieval Query Execution:
                </span>
                <div className="p-3 bg-black/30 rounded text-[11px] leading-relaxed">
                  SELECT clause, rebate_percentage FROM nbr_income_tax_2023
                  <br />
                  WHERE category = &apos;FREELANCE_IT_REMITTANCE&apos;
                  <br />
                  AND sro_exemption = TRUE;
                </div>
                <div className="p-3 bg-primary-container/40 rounded text-on-primary-container text-[11px] leading-relaxed">
                  &gt; MATCH: Section 82C + Statutory Exemption up to June 2027. Tax applied:
                  0.00%. Universal TIN Return Filing Mandatory.
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tab-json' && (
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              <div className="flex-1 flex flex-col gap-3">
                <div className="inline-flex items-center px-2.5 py-1 rounded bg-error-container/40 text-error font-mono text-[11px] font-bold w-fit">
                  ZERO-RETENTION &amp; HASH ENCRYPTION
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-on-surface">
                  {lang === 'bn'
                    ? 'এন্ড-টু-এন্ড এনক্রিপ্টেড ডাবল এন্ট্রি পোস্টগ্রিস পাইপলাইন'
                    : 'End-to-End Encrypted Double-Entry PostgreSQL Pipeline'}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {lang === 'bn'
                    ? 'ইউজারের কোনো ফাইন্যান্সিয়াল ডেটা বা অডিও ফাইল পাবলিক এলএলএম-এ স্থায়ী থাকে না। লোকাল সল্ট দিয়ে হ্যাশিংয়ের পর শুধুমাত্র এক্সট্র্যাকশন পাইপলাইনে পাস করা হয় এবং এনক্রিপ্টেড ডাটাবেজে স্টোর হয়।'
                    : 'Zero financial data or voice recordings are ever retained by external LLM providers. PII is salted and hashed before structured extraction and written to an immutable SHA-256 ledger trail.'}
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-semibold text-primary">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>SOC2 Type II Ready</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Bangladesh Bank ICT Policy Aligned</span>
                  </div>
                </div>
              </div>

              <div className="w-full lg:w-1/2 p-4 rounded-xl bg-surface-container font-mono text-xs">
                <div className="flex items-center justify-between text-on-surface-variant text-[11px] mb-2">
                  <span>Standard Ledger Double-Entry JSON</span>
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="inline-flex items-center gap-1 text-primary font-bold hover:underline cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>
                      {copied
                        ? lang === 'bn'
                          ? 'কপি হয়েছে!'
                          : 'Copied!'
                        : lang === 'bn'
                        ? 'JSON কপি করুন'
                        : 'Copy JSON'}
                    </span>
                  </button>
                </div>
                <pre className="p-3 bg-inverse-surface text-inverse-on-surface rounded-lg overflow-x-auto text-[11px] leading-relaxed">
                  {SAMPLE_LEDGER_JSON}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
