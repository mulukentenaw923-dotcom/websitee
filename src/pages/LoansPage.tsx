import { useState, useMemo } from 'react';
import {
  Landmark,
  Building2,
  Home,
  Car,
  Briefcase,
  CheckCircle2,
  FileText,
  Calculator,
  ArrowRight,
} from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import { useRouter } from '@/router/RouterContext';

export function LoansPage() {
  const { t } = useI18n();
  const { navigate } = useRouter();

  const loanTypes = [
    { key: 'personal', icon: Landmark, color: 'bank' },
    { key: 'business', icon: Building2, color: 'gold' },
    { key: 'housing', icon: Home, color: 'bank' },
    { key: 'vehicle', icon: Car, color: 'gold' },
    { key: 'sme', icon: Briefcase, color: 'bank' },
  ];

  // Calculator state
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(14);
  const [years, setYears] = useState(5);

  const { monthlyPayment, totalRepayment, totalInterest } = useMemo(() => {
    const monthlyRate = rate / 100 / 12;
    const numPayments = years * 12;
    if (monthlyRate === 0) {
      return {
        monthlyPayment: amount / numPayments,
        totalRepayment: amount,
        totalInterest: 0,
      };
    }
    const monthly =
      (amount * monthlyRate * Math.pow(1 + monthlyRate, numPayments)) /
      (Math.pow(1 + monthlyRate, numPayments) - 1);
    return {
      monthlyPayment: monthly,
      totalRepayment: monthly * numPayments,
      totalInterest: monthly * numPayments - amount,
    };
  }, [amount, rate, years]);

  const fmt = (n: number) =>
    n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="gradient-bank py-16">
        <div className="container-page">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">{t.loans.title}</h1>
            <p className="mt-4 text-lg text-bank-100">{t.loans.subtitle}</p>
          </div>
        </div>
      </section>

      {/* Loan types */}
      <section className="py-16">
        <div className="container-page">
          <h2 className="section-title">{t.loans.types}</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {loanTypes.map((lt) => {
              const data = t.loans[lt.key as keyof typeof t.loans] as { title: string; desc: string };
              return (
                <div key={lt.key} className="card-surface group p-6 hover:-translate-y-1">
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${
                      lt.color === 'bank'
                        ? 'bg-bank-50 text-bank-600'
                        : 'bg-gold-100 text-gold-600'
                    } transition-all group-hover:scale-110`}
                  >
                    <lt.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-ink-900">{data.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{data.desc}</p>
                  <button
                    onClick={() => navigate('account-opening')}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-bank-600 transition-colors hover:text-bank-700"
                  >
                    {t.loans.apply}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Calculator */}
      <section className="bg-ink-50 py-16">
        <div className="container-page">
          <div className="mx-auto max-w-4xl">
            <div className="mb-8 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl gradient-bank shadow-lg">
                <Calculator className="h-6 w-6 text-white" />
              </div>
              <h2 className="section-title">{t.loans.calculator}</h2>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {/* Inputs */}
              <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
                <div className="space-y-6">
                  <div>
                    <label className="label-field">{t.loans.loanAmount} (ETB)</label>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(Math.max(0, Number(e.target.value)))}
                      className="input-field"
                    />
                    <input
                      type="range"
                      min="10000"
                      max="5000000"
                      step="10000"
                      value={amount}
                      onChange={(e) => setAmount(Number(e.target.value))}
                      className="mt-2 w-full accent-bank-600"
                    />
                    <div className="mt-1 flex justify-between text-xs text-ink-400">
                      <span>10,000</span>
                      <span>5,000,000</span>
                    </div>
                  </div>

                  <div>
                    <label className="label-field">{t.loans.interestRate} (%)</label>
                    <input
                      type="number"
                      value={rate}
                      onChange={(e) => setRate(Math.max(0, Number(e.target.value)))}
                      className="input-field"
                      step="0.5"
                    />
                    <input
                      type="range"
                      min="0"
                      max="30"
                      step="0.5"
                      value={rate}
                      onChange={(e) => setRate(Number(e.target.value))}
                      className="mt-2 w-full accent-bank-600"
                    />
                    <div className="mt-1 flex justify-between text-xs text-ink-400">
                      <span>0%</span>
                      <span>30%</span>
                    </div>
                  </div>

                  <div>
                    <label className="label-field">{t.loans.period}</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        value={years}
                        onChange={(e) => setYears(Math.max(1, Math.min(30, Number(e.target.value))))}
                        className="input-field"
                      />
                      <span className="text-sm font-medium text-ink-600">{t.loans.years}</span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="30"
                      step="1"
                      value={years}
                      onChange={(e) => setYears(Number(e.target.value))}
                      className="mt-2 w-full accent-bank-600"
                    />
                    <div className="mt-1 flex justify-between text-xs text-ink-400">
                      <span>1 {t.loans.years}</span>
                      <span>30 {t.loans.years}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Results */}
              <div className="rounded-2xl gradient-bank p-6 text-white shadow-lg">
                <h3 className="text-sm font-medium uppercase tracking-wider text-bank-200">
                  {t.loans.monthlyPayment}
                </h3>
                <div className="mt-2 text-4xl font-extrabold">
                  ETB {fmt(monthlyPayment)}
                </div>

                <div className="mt-8 space-y-4">
                  <div className="rounded-xl bg-bank-800/50 p-4">
                    <div className="text-xs text-bank-200">{t.loans.totalRepayment}</div>
                    <div className="mt-1 text-2xl font-bold">ETB {fmt(totalRepayment)}</div>
                  </div>
                  <div className="rounded-xl bg-bank-800/50 p-4">
                    <div className="text-xs text-bank-200">{t.loans.totalInterest}</div>
                    <div className="mt-1 text-2xl font-bold text-gold-400">
                      ETB {fmt(totalInterest)}
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => navigate('account-opening')}
                  className="btn-gold mt-6 w-full"
                >
                  {t.loans.apply}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Requirements */}
      <section className="py-16">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-ink-100 bg-white p-8 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-bank-50 text-bank-600">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-ink-900">{t.loans.eligibility}</h3>
              </div>
              <ul className="space-y-3">
                {[
                  'Ethiopian citizen or resident, 21–65 years old',
                  'Regular monthly income (employed or self-employed)',
                  'Valid national ID or passport',
                  'Active bank account with Amhara Bank',
                  'Collateral or guarantor (for larger loans)',
                  'Good credit history',
                ].map((req, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-ink-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bank-600" />
                    {req}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-ink-100 bg-white p-8 shadow-sm">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-100 text-gold-700">
                  <FileText className="h-5 w-5" />
                </div>
                <h3 className="text-xl font-bold text-ink-900">{t.loans.documents}</h3>
              </div>
              <ul className="space-y-3">
                {t.loans.reqList.map((doc, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-ink-700">
                    <FileText className="mt-0.5 h-4 w-4 shrink-0 text-gold-600" />
                    {doc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
