import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { ITP_CONSULTANTS, Language, PRICING_TIERS } from '../data/hisabsathiData';

export type ModalMode =
  | { type: 'trial'; planId: string; billing: 'monthly' | 'yearly' }
  | { type: 'itp'; consultantName?: string }
  | null;

interface TrialModalProps {
  lang: Language;
  mode: ModalMode;
  onClose: () => void;
}

export function TrialModal({ lang, mode, onClose }: TrialModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'bkash' | 'nagad' | 'card'>('bkash');
  const [promoCode, setPromoCode] = useState('HISAB2024');
  const [selectedConsultant, setSelectedConsultant] = useState(
    mode?.type === 'itp' && mode.consultantName
      ? mode.consultantName
      : ITP_CONSULTANTS[0].name[lang]
  );
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const selectedPlan =
    mode.type === 'trial'
      ? PRICING_TIERS.find((p) => p.id === mode.planId) || PRICING_TIERS[1]
      : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-inverse-surface/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl shadow-2xl border border-outline-variant/30 overflow-hidden">
        <div className="px-6 py-4 bg-primary text-on-primary flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-bold">
              {mode.type === 'trial'
                ? lang === 'bn'
                  ? 'হিসাবসাথী এআই — অ্যাকাউন্ট শুরু করুন'
                  : 'Start Your HisabSathi AI Workspace'
                : lang === 'bn'
                ? 'এনবিআর আইটিপি / সিএ কনসালটেশন'
                : 'Book NBR Tax Practitioner (ITP/CA)'}
            </h3>
            <p className="text-xs text-on-primary/80">
              {mode.type === 'trial' && selectedPlan
                ? `${selectedPlan.name[lang]} · ${
                    mode.billing === 'monthly'
                      ? selectedPlan.monthlyPrice[lang]
                      : selectedPlan.yearlyPrice[lang]
                  }/mo`
                : lang === 'bn'
                ? 'সরাসরি অডিট ও ট্যাক্স রিটার্ন সহায়তা'
                : 'Direct tax audit & return filing support'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-full hover:bg-white/15 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {submitted ? (
            <div className="flex flex-col items-center text-center gap-3 py-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h4 className="font-display text-lg font-bold text-on-surface">
                {lang === 'bn' ? 'নিবন্ধন সম্পন্ন হয়েছে!' : 'Request Confirmed!'}
              </h4>
              <p className="text-sm text-on-surface-variant">
                {mode.type === 'trial'
                  ? lang === 'bn'
                    ? `${name}, আপনার ${phone} নম্বরে ওটিপি এবং ৩০ দিনের ফ্রি প্রো অ্যাক্টিভেশন লিংক পাঠানো হয়েছে।`
                    : `${name}, your 30-day free trial activation link has been sent to ${phone}.`
                  : lang === 'bn'
                  ? `${selectedConsultant}-এর সাথে আপনার অ্যাপয়েন্টমেন্ট কনফার্ম করতে ${phone} নম্বরে কল করা হবে।`
                  : `Our coordinator will call ${phone} shortly to confirm your session with ${selectedConsultant}.`}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 px-6 py-2.5 rounded-lg bg-primary text-on-primary text-xs font-bold cursor-pointer"
              >
                {lang === 'bn' ? 'ঠিক আছে' : 'Done'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5 text-left">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-on-surface">
                  {lang === 'bn' ? 'আপনার নাম / প্রতিষ্ঠানের নাম' : 'Your Name / Business Name'}
                </span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={lang === 'bn' ? 'যেমন: রহিম ট্রেডার্স' : 'e.g. Rahim Traders'}
                  className="px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 text-sm focus:outline-none focus:border-primary"
                />
              </label>

              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-on-surface">
                  {lang === 'bn' ? 'মোবাইল নম্বর (বাংলাদেশ)' : 'Mobile Number (Bangladesh)'}
                </span>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 text-sm font-mono focus:outline-none focus:border-primary"
                />
              </label>

              {mode.type === 'trial' ? (
                <>
                  <div>
                    <span className="text-xs font-semibold text-on-surface block mb-1.5">
                      {lang === 'bn' ? 'পছন্দের পেমেন্ট মাধ্যম (ট্রায়াল শেষে)' : 'Preferred Payment Method'}
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { id: 'bkash', label: 'bKash' },
                          { id: 'nagad', label: 'Nagad' },
                          { id: 'card', label: 'Visa / MC' },
                        ] as const
                      ).map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setPaymentMethod(m.id)}
                          className={`py-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                            paymentMethod === m.id
                              ? 'border-primary bg-primary/10 text-primary'
                              : 'border-outline-variant/40 bg-surface-container-low text-on-surface-variant'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="flex flex-col gap-1">
                    <span className="text-xs font-semibold text-on-surface">
                      {lang === 'bn' ? 'প্রোমো কোড (ঐচ্ছিক)' : 'Promo Code (Optional)'}
                    </span>
                    <input
                      type="text"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                      className="px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 text-sm font-mono focus:outline-none focus:border-primary"
                    />
                  </label>
                </>
              ) : (
                <label className="flex flex-col gap-1">
                  <span className="text-xs font-semibold text-on-surface">
                    {lang === 'bn' ? 'ট্যাক্স প্র্যাকটিশনার নির্বাচন করুন' : 'Select Practitioner'}
                  </span>
                  <select
                    value={selectedConsultant}
                    onChange={(e) => setSelectedConsultant(e.target.value)}
                    className="px-3 py-2 rounded-lg bg-surface-container-low border border-outline-variant/50 text-sm focus:outline-none focus:border-primary"
                  >
                    {ITP_CONSULTANTS.map((c) => (
                      <option key={c.id} value={c.name[lang]}>
                        {c.name[lang]} ({c.fee})
                      </option>
                    ))}
                  </select>
                </label>
              )}

              <button
                type="submit"
                className="mt-2 w-full py-2.5 rounded-lg bg-primary hover:bg-primary-container text-on-primary text-sm font-bold transition-colors cursor-pointer"
              >
                {mode.type === 'trial'
                  ? lang === 'bn'
                    ? 'ফ্রি ট্রায়াল অ্যাক্টিভেট করুন'
                    : 'Activate Free Trial'
                  : lang === 'bn'
                  ? 'অ্যাপয়েন্টমেন্ট কনফার্ম করুন'
                  : 'Confirm Consultation Request'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
