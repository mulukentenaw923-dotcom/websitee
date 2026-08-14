import { useState } from 'react';
import {
  Target,
  Eye,
  Heart,
  Shield,
  Zap,
  Users,
  Award,
  ArrowRight,
  CheckCircle2,
  CreditCard,
  Lock,
  Smartphone,
  CreditCard as CreditCardIcon,
  Nfc,
  Globe,
  Building2,
  Briefcase,
  Landmark,
  PiggyBank,
  Wallet,
  Sparkles,
  TrendingUp,
  Upload,
  Send,
  X,
  Calendar,
  MapPin,
} from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import { useRouter } from '@/router/RouterContext';
import { newsItems, vacancies, type NewsItem, type Vacancy } from '@/data/mockData';
import { NewsCard } from '@/components/NewsCard';

function PageHero({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <section className="gradient-bank py-16">
      <div className="container-page">
        <div className="max-w-2xl">
          <h1 className="text-4xl font-extrabold text-white sm:text-5xl">{title}</h1>
          <p className="mt-4 text-lg text-bank-100">{subtitle}</p>
        </div>
      </div>
    </section>
  );
}

export function AboutPage() {
  const { t } = useI18n();
  const values = t.about.valuesList as readonly { title: string; desc: string }[];
  const valueIcons = [Shield, Zap, Users, Award];

  return (
    <div>
      <PageHero title={t.about.title} subtitle={t.about.subtitle} />

      <section className="py-16">
        <div className="container-page">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-ink-100 bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-bank-50 text-bank-600">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold text-ink-900">{t.about.mission}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">{t.about.missionText}</p>
            </div>
            <div className="rounded-2xl border border-ink-100 bg-white p-8 shadow-sm">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gold-100 text-gold-700">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-bold text-ink-900">{t.about.vision}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-600">{t.about.visionText}</p>
            </div>
          </div>

          <div className="mt-8">
            <h2 className="text-center section-title">{t.about.values}</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value, i) => {
                const Icon = valueIcons[i] || Heart;
                return (
                  <div key={i} className="card-surface p-6 text-center hover:-translate-y-1">
                    <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-bank-50 text-bank-600">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-base font-bold text-ink-900">{value.title}</h3>
                    <p className="mt-2 text-sm text-ink-500">{value.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-12 rounded-2xl gradient-bank p-8 text-white shadow-lg">
            <h2 className="text-2xl font-bold">{t.about.story}</h2>
            <p className="mt-4 text-sm leading-relaxed text-bank-100">{t.about.storyText}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function PersonalPage() {
  const { t } = useI18n();
  const { navigate } = useRouter();
  const products = [
    { icon: PiggyBank, title: t.services.items.savings.title, desc: t.services.items.savings.desc },
    { icon: Wallet, title: t.services.items.current.title, desc: t.services.items.current.desc },
    { icon: Users, title: 'Youth & Women Accounts', desc: 'Special accounts designed for youth and women with unique benefits and lower fees.' },
    { icon: Globe, title: t.services.items.diaspora.title, desc: t.services.items.diaspora.desc },
    { icon: Landmark, title: 'Fixed/Time Deposit', desc: 'Lock in your savings for higher returns with flexible deposit terms.' },
    { icon: CreditCard, title: t.services.items.cards.title, desc: t.services.items.cards.desc },
  ];

  return (
    <div>
      <PageHero title={t.personal.title} subtitle={t.personal.subtitle} />
      <section className="py-16">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <div key={i} className="card-surface group p-6 hover:-translate-y-1">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-bank-50 text-bank-600 transition-all group-hover:bg-bank-600 group-hover:text-white">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-ink-900">{p.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-2xl bg-bank-50 p-8">
            <h3 className="text-xl font-bold text-ink-900">{t.personal.title}</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {t.personal.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-ink-700">
                  <CheckCircle2 className="h-4 w-4 text-bank-600" />
                  {f}
                </li>
              ))}
            </ul>
            <button onClick={() => navigate('account-opening')} className="btn-primary mt-6">
              {t.header.openAccount}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function BusinessPage() {
  const { t } = useI18n();
  const { navigate } = useRouter();
  const products = [
    { icon: Building2, title: 'Business Accounts', desc: 'Flexible accounts for businesses of all sizes with multi-user access.' },
    { icon: Briefcase, title: 'SME Banking', desc: 'Tailored solutions for small and medium enterprises including advisory.' },
    { icon: Landmark, title: 'Corporate Banking', desc: 'Comprehensive corporate financial services and cash management.' },
    { icon: TrendingUp, title: 'Trade Finance', desc: 'Letters of credit, guarantees, and trade finance solutions.' },
    { icon: Wallet, title: 'Business Loans', desc: 'Term loans, overdrafts, and financing for growth and expansion.' },
    { icon: PiggyBank, title: 'Working Capital', desc: 'Short-term financing to manage your day-to-day operations.' },
  ];

  return (
    <div>
      <PageHero title={t.business.title} subtitle={t.business.subtitle} />
      <section className="py-16">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <div key={i} className="card-surface group p-6 hover:-translate-y-1">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gold-100 text-gold-700 transition-all group-hover:bg-gold-400 group-hover:text-gold-950">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-ink-900">{p.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-2xl bg-gold-50 p-8">
            <h3 className="text-xl font-bold text-ink-900">{t.business.title}</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {t.business.features.map((f, i) => (
                <li key={i} className="flex items-center gap-2.5 text-sm text-ink-700">
                  <CheckCircle2 className="h-4 w-4 text-gold-600" />
                  {f}
                </li>
              ))}
            </ul>
            <button onClick={() => navigate('account-opening')} className="btn-gold mt-6">
              {t.header.openAccount}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function DigitalPage() {
  const { t } = useI18n();
  const services = [
    { icon: Smartphone, title: 'Mobile Banking', desc: 'Bank on the go with our feature-rich mobile app for iOS and Android.' },
    { icon: Lock, title: 'Internet Banking', desc: 'Full-service online banking accessible from any web browser.' },
    { icon: Smartphone, title: 'USSD Banking', desc: 'Bank without internet using USSD code *804# on any phone.' },
    { icon: CreditCardIcon, title: 'ATM Services', desc: '24/7 cash access at 1,200+ ATMs nationwide.' },
    { icon: CreditCard, title: 'POS Terminals', desc: 'Accept card payments at your business with our POS network.' },
    { icon: Users, title: 'Agency Banking', desc: 'Banking services through authorized agents in your community.' },
    { icon: Wallet, title: 'E-Wallet', desc: 'Digital wallet for instant payments and transfers.' },
    { icon: CreditCard, title: 'Card Services', desc: 'Debit, ATM, and international cards for every need.' },
  ];

  return (
    <div>
      <PageHero title={t.nav.digital} subtitle={t.services.items.digital.desc} />
      <section className="py-16">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <div key={i} className="card-surface group p-6 text-center hover:-translate-y-1">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-bank-50 text-bank-600 transition-all group-hover:bg-bank-600 group-hover:text-white">
                  <s.icon className="h-7 w-7" />
                </div>
                <h3 className="text-base font-bold text-ink-900">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export function InterestFreePage() {
  const { t } = useI18n();
  const { navigate } = useRouter();
  const products = [
    { name: 'Wadia\'h', desc: 'Safekeeping deposit accounts with full capital protection.', icon: Shield },
    { name: 'Mudarabah', desc: 'Profit-sharing investment accounts with shared returns.', icon: TrendingUp },
    { name: 'Amanah', desc: 'Trust-based financial services built on integrity.', icon: Heart },
    { name: 'Wakalah', desc: 'Agency-based services for investments and payments.', icon: ArrowRight },
    { name: 'Kafalah', desc: 'Guarantee services for trade and business financing.', icon: Award },
    { name: 'Murabaha', desc: 'Cost-plus financing for asset purchases and trade.', icon: Landmark },
  ];

  return (
    <div>
      <PageHero title={t.interestFree.title} subtitle={t.interestFree.subtitle} />
      <section className="py-16">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((p, i) => (
              <div key={i} className="card-surface group p-6 hover:-translate-y-1">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-bank-50 text-bank-600 transition-all group-hover:bg-bank-600 group-hover:text-white">
                  <p.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-ink-900">{p.name}</h3>
                <p className="mt-2 text-sm text-ink-500">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 rounded-2xl gradient-bank p-8 text-white">
            <div className="flex items-center gap-3">
              <Sparkles className="h-6 w-6 text-gold-400" />
              <h3 className="text-xl font-bold">{t.interestFree.title}</h3>
            </div>
            <p className="mt-3 text-sm text-bank-100">{t.interestFree.subtitle}</p>
            <button onClick={() => navigate('account-opening')} className="btn-gold mt-6">
              {t.header.openAccount}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function CardsPage() {
  const { t } = useI18n();
  const { navigate } = useRouter();
  const cards = [
    { ...t.cards.debit, icon: CreditCard, color: 'bank' },
    { ...t.cards.atm, icon: CreditCardIcon, color: 'gold' },
    { ...t.cards.international, icon: Globe, color: 'bank' },
  ];
  const actions = [
    { label: t.cards.apply, icon: Send },
    { label: t.cards.activate, icon: CheckCircle2 },
    { label: t.cards.block, icon: Lock },
    { label: t.cards.replace, icon: ArrowRight },
  ];

  return (
    <div>
      <PageHero title={t.cards.title} subtitle={t.cards.subtitle} />
      <section className="py-16">
        <div className="container-page">
          <div className="grid gap-5 lg:grid-cols-3">
            {cards.map((card, i) => (
              <div key={i} className="card-surface group p-6 hover:-translate-y-1">
                <div
                  className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${
                    card.color === 'bank'
                      ? 'bg-bank-50 text-bank-600'
                      : 'bg-gold-100 text-gold-700'
                  } transition-all group-hover:scale-110`}
                >
                  <card.icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-ink-900">{card.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{card.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-bold text-ink-900">{t.cards.features}</h3>
              <ul className="space-y-3">
                {t.cards.featuresList.map((f, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-ink-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-bank-600" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-ink-100 bg-white p-6 shadow-sm">
              <h3 className="mb-4 text-lg font-bold text-ink-900">{t.common.learnMore}</h3>
              <div className="grid grid-cols-2 gap-3">
                {actions.map((a, i) => (
                  <button
                    key={i}
                    onClick={() => navigate('account-opening')}
                    className="flex items-center justify-center gap-2 rounded-xl border border-ink-200 py-3 text-sm font-semibold text-ink-700 transition-colors hover:border-bank-400 hover:bg-bank-50 hover:text-bank-700"
                  >
                    <a.icon className="h-4 w-4" />
                    {a.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function AccountsPage() {
  const { t } = useI18n();
  const { navigate } = useRouter();
  const accounts = [
    { icon: PiggyBank, title: t.services.items.savings.title, desc: t.services.items.savings.desc, rate: '7.5%' },
    { icon: Wallet, title: t.services.items.current.title, desc: t.services.items.current.desc, rate: '0%' },
    { icon: Landmark, title: 'Fixed/Time Deposit', desc: 'Lock in higher returns with fixed-term deposits.', rate: '11%' },
    { icon: Users, title: 'Youth Account', desc: 'Designed for young Ethiopians aged 14–25 with no fees.', rate: '8%' },
    { icon: Heart, title: 'Women\'s Account', desc: 'Empowering women with special benefits and lower fees.', rate: '8.5%' },
    { icon: Globe, title: t.services.items.diaspora.title, desc: t.services.items.diaspora.desc, rate: 'Varies' },
    { icon: Wallet, title: 'Foreign Currency Account', desc: 'Hold and manage foreign currency with ease.', rate: 'Varies' },
    { icon: Sparkles, title: 'Marhaba Account', desc: 'Sharia-compliant interest-free account.', rate: 'Profit-share' },
  ];

  return (
    <div>
      <PageHero title={t.nav.accounts} subtitle={t.services.subtitle} />
      <section className="py-16">
        <div className="container-page">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {accounts.map((a, i) => (
              <div key={i} className="card-surface group p-6 hover:-translate-y-1">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-bank-50 text-bank-600 transition-all group-hover:bg-bank-600 group-hover:text-white">
                  <a.icon className="h-6 w-6" />
                </div>
                <h3 className="text-base font-bold text-ink-900">{a.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{a.desc}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-ink-400">Interest Rate</span>
                  <span className="text-lg font-extrabold text-bank-700">{a.rate}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <button onClick={() => navigate('account-opening')} className="btn-primary">
              {t.header.openAccount}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export function NewsPage() {
  const { t } = useI18n();
  const [category, setCategory] = useState<'all' | 'announcements' | 'press' | 'events'>('all');

  const filtered = category === 'all' ? newsItems : newsItems.filter((n) => n.category === category);
  const categories = [
    { key: 'all' as const, label: t.newsPage.all },
    { key: 'announcements' as const, label: t.newsPage.announcements },
    { key: 'press' as const, label: t.newsPage.press },
    { key: 'events' as const, label: t.newsPage.events },
  ];

  return (
    <div>
      <PageHero title={t.newsPage.title} subtitle={t.newsPage.subtitle} />
      <section className="py-12">
        <div className="container-page">
          <div className="mb-8 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.key}
                onClick={() => setCategory(c.key)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${
                  category === c.key
                    ? 'gradient-bank text-white shadow-md'
                    : 'border border-ink-200 bg-white text-ink-600 hover:bg-ink-50'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-ink-400">{t.newsPage.noResults}</div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((item) => (
                <NewsCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function CareersPage() {
  const { t } = useI18n();
  const [selected, setSelected] = useState<Vacancy | null>(null);

  return (
    <div>
      <PageHero title={t.careers.title} subtitle={t.careers.subtitle} />
      <section className="py-12">
        <div className="container-page">
          <h2 className="mb-6 text-xl font-bold text-ink-900">{t.careers.openPositions}</h2>
          {vacancies.length === 0 ? (
            <div className="py-16 text-center text-ink-400">{t.careers.noPositions}</div>
          ) : (
            <div className="space-y-4">
              {vacancies.map((v) => (
                <div
                  key={v.id}
                  className="card-surface group p-6 hover:-translate-y-0.5"
                >
                  <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-lg font-bold text-ink-900">{v.title}</h3>
                      <div className="mt-2 flex flex-wrap gap-4 text-sm text-ink-500">
                        <span className="flex items-center gap-1.5">
                          <Briefcase className="h-4 w-4" />
                          {v.department}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <MapPin className="h-4 w-4" />
                          {v.location}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <Calendar className="h-4 w-4" />
                          {v.deadline}
                        </span>
                        <span className="rounded-md bg-bank-50 px-2 py-0.5 text-xs font-semibold text-bank-700">
                          {v.type}
                        </span>
                      </div>
                    </div>
                    <button onClick={() => setSelected(v)} className="btn-primary shrink-0">
                      {t.careers.apply}
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Apply modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/50 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl animate-fade-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold text-ink-900">{t.careers.applyTitle}</h3>
              <button
                onClick={() => setSelected(null)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-500 hover:bg-ink-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mb-4 text-sm font-semibold text-bank-700">{selected.title}</p>
            <form onSubmit={(e) => { e.preventDefault(); setSelected(null); }} className="space-y-4">
              <div>
                <label className="label-field">{t.careers.yourName} *</label>
                <input type="text" required className="input-field" />
              </div>
              <div>
                <label className="label-field">{t.careers.yourEmail} *</label>
                <input type="email" required className="input-field" />
              </div>
              <div>
                <label className="label-field">{t.careers.yourPhone}</label>
                <input type="tel" className="input-field" />
              </div>
              <div>
                <label className="label-field">{t.careers.coverLetter}</label>
                <textarea className="input-field" rows={4} />
              </div>
              <div>
                <label className="label-field">{t.careers.uploadCv}</label>
                <div className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink-200 px-4 py-8 text-sm text-ink-500 transition-colors hover:border-bank-400 hover:bg-bank-50">
                  <Upload className="h-5 w-5" />
                  Click to upload your CV
                </div>
              </div>
              <button type="submit" className="btn-primary w-full">
                <Send className="h-4 w-4" />
                {t.careers.submit}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
