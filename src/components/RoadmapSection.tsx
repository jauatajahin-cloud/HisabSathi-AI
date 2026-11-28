import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { Language, ROADMAP_MILESTONES } from '../data/hisabsathiData';

interface RoadmapSectionProps {
  lang: Language;
}

export function RoadmapSection({ lang }: RoadmapSectionProps) {
  const [expandedId, setExpandedId] = useState<string>('w9-12');

  return (
    <section id="roadmap" className="w-full py-12 sm:py-16 bg-surface">
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col gap-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-[11px] text-primary uppercase font-bold tracking-wider">
              {lang === 'bn' ? 'বাস্তবায়ন পরিকল্পনা ও মাইলস্টোন' : 'Execution Plan & Milestones'}
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-on-surface mt-1 text-balance">
              {lang === 'bn'
                ? '১৬ সপ্তাহের প্রোডাক্ট রিলিজ ও রেগুলেটরি রোডম্যাপ'
                : '16-Week Product Release & Regulatory Roadmap'}
            </h2>
          </div>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded bg-primary/10 text-primary font-mono text-xs font-bold self-start md:self-auto">
            <span>CURRENT STAGE: WEEK 10 (RAG &amp; SECURITY)</span>
          </div>
        </div>

        {/* Gantt Timeline Visual Matrix */}
        <div className="w-full bg-surface-container-lowest rounded-xl p-5 sm:p-6 shadow-sm border border-outline-variant/20 flex flex-col gap-3">
          {ROADMAP_MILESTONES.map((m) => {
            const isExpanded = expandedId === m.id;
            const circleStyle =
              m.state === 'done'
                ? 'bg-primary text-on-primary'
                : m.state === 'active'
                ? 'bg-secondary text-on-secondary shadow-md'
                : 'bg-surface-container-highest text-on-surface-variant';

            const barStyle =
              m.state === 'done'
                ? 'bg-primary'
                : m.state === 'active'
                ? 'bg-secondary'
                : 'bg-outline-variant';

            const statusStyle =
              m.state === 'done'
                ? 'bg-primary/10 text-primary'
                : m.state === 'active'
                ? 'bg-secondary-container text-on-secondary-container'
                : 'bg-surface-container text-on-surface-variant';

            return (
              <div
                key={m.id}
                className={`rounded-lg transition-colors ${
                  m.state === 'active' ? 'bg-surface-container-low/80' : 'hover:bg-surface-container-low/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? '' : m.id)}
                  className="w-full text-left p-3 sm:p-4 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center gap-3 w-full md:w-1/3">
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold shrink-0 ${circleStyle}`}
                    >
                      {m.weeks[lang]}
                    </div>
                    <div>
                      <span className="text-sm font-bold text-on-surface block">
                        {m.title[lang]}
                      </span>
                      <span className="text-xs text-on-surface-variant">{m.subtitle}</span>
                    </div>
                  </div>

                  <div className="flex-1 w-full flex items-center gap-3">
                    <div className="w-full bg-surface-container-highest rounded-full h-3 overflow-hidden">
                      <div
                        className={`h-3 rounded-full transition-all duration-300 ${barStyle}`}
                        style={{ width: `${m.progress}%` }}
                      />
                    </div>
                    <span
                      className={`font-mono tabular-nums text-xs font-bold shrink-0 ${
                        m.state === 'done'
                          ? 'text-primary'
                          : m.state === 'active'
                          ? 'text-secondary'
                          : 'text-on-surface-variant'
                      }`}
                    >
                      {m.progressText[lang]}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`px-2.5 py-0.5 rounded text-[11px] font-bold ${statusStyle}`}>
                      {m.status[lang]}
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-on-surface-variant" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-on-surface-variant" />
                    )}
                  </div>
                </button>

                {isExpanded && (
                  <div className="px-4 pb-4 pt-1 text-xs sm:text-sm text-on-surface-variant md:pl-16">
                    {m.deliverables[lang]}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Roadmap Details Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-5 rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/20 flex flex-col gap-1.5">
            <span className="text-xs text-primary font-bold">
              {lang === 'bn' ? 'টেকনোলজি স্ট্যাক ও ইনফ্রা' : 'Technology Stack & Infrastructure'}
            </span>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {lang === 'bn'
                ? 'Next.js 14, Tailwind CSS, FastAPI (Python), PostgreSQL, pgvector, Whisper fine-tuned on National Bengali Audio Corpus, এবং zero-retention cloud hosting inside local Dhaka tier-3 data centers.'
                : 'React/TypeScript, Tailwind CSS, FastAPI (Python), PostgreSQL with pgvector, Whisper fine-tuned on National Bengali Audio Corpus, and zero-retention hosting inside local Dhaka Tier-3 data centers.'}
            </p>
          </div>
          <div className="p-5 rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/20 flex flex-col gap-1.5">
            <span className="text-xs text-secondary font-bold">
              {lang === 'bn'
                ? 'এনবিআর ও আইসিটি বিভাগ অ্যালাইনমেন্ট'
                : 'NBR & ICT Division Alignment'}
            </span>
            <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
              {lang === 'bn'
                ? 'জাতীয় রাজস্ব বোর্ডের ই-টিন ও ভ্যাট অনলাইন পোর্টাল (VOP) এপিআই ফ্রেমওয়ার্কের সাথে সামঞ্জস্য রেখে স্বয়ংক্রিয় ডাটা ফিলিং ডিজাইন করা হয়েছে, যাতে সরাসরি ভ্যাট রিটার্ন (মুশক-৯.১) জেনারেট করা সম্ভব হয়।'
                : 'Schema outputs are aligned with the National Board of Revenue e-TIN and VAT Online Portal (VOP) specification for streamlined Mushak-9.1 return generation.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
