import { useState } from 'react';
import {
  Heart,
  ShieldCheck,
  Copy,
  Check,
  Landmark,
  Package,
  CheckCircle2,
} from 'lucide-react';
import { ORG_INFO, MATERIAL_DONATIONS } from '../data/nttrustData';

export default function DonatePage() {
  const [copiedField, setCopiedField] = useState('');
  const [selectedAmount, setSelectedAmount] = useState(1100);

  const copyText = (text, field) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(''), 2000);
  };

  return (
    <main id="main-content">
      <section className="bg-cream border-b border-border py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
            Support Nttrust
          </span>
          <h1 className="font-heading text-3xl sm:text-5xl font-extrabold text-text-primary max-w-3xl">
            Every Contribution Fuels Education, Health &amp; Dignity
          </h1>
          <p className="mt-4 text-base sm:text-lg text-text-secondary max-w-2xl">
            All donations to {ORG_INFO.name} are eligible for 80G tax exemption. Support via UPI,
            direct bank transfer, or essential material contributions.
          </p>
        </div>
      </section>

      {/* UPI + Bank Transfer + Tax Benefits */}
      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-3">
            {/* 1. Quick Amount & UPI Card */}
            <div className="rounded-2xl bg-cream p-7 border border-border shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-forest font-bold text-sm mb-3">
                  <Heart className="h-4 w-4 fill-current" />
                  Scan &amp; Pay via UPI
                </div>
                <h2 className="font-heading text-xl font-bold text-text-primary">
                  Choose an Impact Tier
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 my-5">
                  {[500, 1100, 2500, 5000, 11000, 21000].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setSelectedAmount(amt)}
                      className={`rounded-xl py-2.5 text-sm font-bold border transition-all ${
                        selectedAmount === amt
                          ? 'bg-forest text-white border-forest shadow-xs'
                          : 'bg-white text-text-primary border-border hover:border-forest'
                      }`}
                    >
                      ₹{amt.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>

                <div className="rounded-xl bg-white p-4 border border-border flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-text-secondary">
                      Official UPI ID
                    </p>
                    <p className="font-heading text-sm font-bold text-text-primary break-all">
                      {ORG_INFO.bankDetails.upiId}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(ORG_INFO.bankDetails.upiId, 'upi')}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-soft-green px-3 py-1.5 text-xs font-bold text-forest-dark hover:bg-muted-green transition-colors"
                  >
                    {copiedField === 'upi' ? (
                      <>
                        <Check className="h-3.5 w-3.5" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <a
                href={`upi://pay?pa=${ORG_INFO.bankDetails.upiId}&pn=Nttrust&am=${selectedAmount}&cu=INR`}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-forest py-3.5 text-sm font-bold text-white hover:bg-forest-dark transition-colors"
              >
                Pay ₹{selectedAmount.toLocaleString('en-IN')} via UPI App
              </a>
            </div>

            {/* 2. Direct Bank Transfer Card */}
            <div className="rounded-2xl bg-cream p-7 border border-border shadow-xs">
              <div className="flex items-center gap-2 text-terracotta font-bold text-sm mb-3">
                <Landmark className="h-4 w-4" />
                Direct Bank Transfer (NEFT / IMPS)
              </div>
              <h2 className="font-heading text-xl font-bold text-text-primary mb-5">
                Official Trust Bank Account
              </h2>

              <div className="space-y-3">
                {[
                  { label: 'Account Name', val: ORG_INFO.bankDetails.accountName },
                  { label: 'Account Number', val: ORG_INFO.bankDetails.accountNumber },
                  { label: 'IFSC Code', val: ORG_INFO.bankDetails.ifsc },
                  { label: 'Bank Name', val: ORG_INFO.bankDetails.bankName },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-2 rounded-xl bg-white p-3.5 border border-border"
                  >
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-text-secondary">
                        {row.label}
                      </p>
                      <p className="font-heading text-sm font-bold text-text-primary">{row.val}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyText(row.val, row.label)}
                      aria-label={`Copy ${row.label}`}
                      className="rounded-lg p-2 text-text-secondary hover:bg-soft-green hover:text-forest-dark transition-colors"
                    >
                      {copiedField === row.label ? (
                        <Check className="h-4 w-4 text-forest" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* 3. Tax Benefits Card */}
            <div className="rounded-2xl bg-[#0B1E15] text-white p-7 flex flex-col justify-between">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy/30 text-mustard-light mb-4">
                  <ShieldCheck className="h-6 w-6" />
                </div>
                <h2 className="font-heading text-xl font-bold text-white mb-2">
                  80G Tax Exemption &amp; Compliance
                </h2>
                <p className="text-sm text-white/75 mb-6">
                  Every donation is transparently recorded and eligible for statutory tax benefits.
                </p>

                <ul className="space-y-3 text-sm text-white/90">
                  {[
                    '80G Tax Exemption',
                    '12A Registration Valid',
                    'CSR-1 Compliant',
                    'Instant exemption receipts on request',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-mustard-light shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-white/15 text-xs text-white/70">
                For 80G receipts or CSR partnerships, email{' '}
                <a href={`mailto:${ORG_INFO.email}`} className="text-mustard-light underline">
                  {ORG_INFO.email}
                </a>{' '}
                or call {ORG_INFO.phonePrimary}.
              </div>
            </div>
          </div>

          {/* What Your Donation Provides */}
          <div className="mt-16 pt-12 border-t border-border">
            <div className="max-w-2xl mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-forest block mb-2">
                Direct Impact
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary">
                What Your Contribution Provides
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { amt: '₹500', title: 'Hygiene & Nutrition Kit', desc: 'Supports sanitary pad kits and essential nutrition for 5 beneficiaries.' },
                { amt: '₹1,100', title: 'Annual School Kit', desc: 'Provides notebooks, textbooks, stationery, and a school bag for 1 child.' },
                { amt: '₹2,500', title: '50 Nutritious Meals', desc: 'Funds a community meal drive serving hot food to 50 children & elders.' },
                { amt: '₹5,000', title: 'Health Camp Sponsor', desc: 'Helps organize a neighborhood medical & menstrual hygiene camp.' },
              ].map((tier) => (
                <div key={tier.amt} className="rounded-2xl bg-soft-green p-6 border border-muted-green">
                  <p className="font-heading text-2xl font-extrabold text-forest-dark">{tier.amt}</p>
                  <h3 className="font-heading text-base font-bold text-text-primary mt-1 mb-2">
                    {tier.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                    {tier.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3-Step 80G Receipt Process */}
          <div className="mt-14 rounded-3xl bg-cream p-7 sm:p-10 border border-border">
            <h2 className="font-heading text-xl sm:text-2xl font-extrabold text-text-primary mb-6">
              How to Claim Your 80G Tax Exemption Receipt
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {[
                { step: 'Step 01', title: 'Make Your Contribution', desc: 'Donate via UPI or NEFT/IMPS using the official trust account details above.' },
                { step: 'Step 02', title: 'Share Transaction Proof', desc: 'Email your UTR/screenshot along with your PAN & name to htstrust@gmail.com.' },
                { step: 'Step 03', title: 'Receive 80G Certificate', desc: 'Our admin team issues your verified 80G tax-exemption receipt promptly.' },
              ].map((s) => (
                <div key={s.step} className="rounded-2xl bg-white p-5 border border-border">
                  <span className="text-xs font-bold uppercase tracking-wider text-terracotta">
                    {s.step}
                  </span>
                  <h3 className="font-heading text-base font-bold text-text-primary mt-1 mb-1.5">
                    {s.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-text-secondary">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Material Donations */}
          <div className="mt-16">
            <div className="flex items-center gap-2 text-forest font-bold text-xs uppercase tracking-widest mb-2">
              <Package className="h-4 w-4" /> In-Kind Contributions
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-text-primary mb-6">
              Donate Essential Supplies &amp; Material Goods
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {MATERIAL_DONATIONS.map((cat) => (
                <div
                  key={cat.category}
                  className="rounded-2xl bg-cream p-6 border border-border"
                >
                  <h3 className="font-heading text-base font-bold text-text-primary mb-3">
                    {cat.category}
                  </h3>
                  <ul className="space-y-2 text-xs sm:text-sm text-text-secondary">
                    {cat.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <CheckCircle2 className="h-3.5 w-3.5 text-forest shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
