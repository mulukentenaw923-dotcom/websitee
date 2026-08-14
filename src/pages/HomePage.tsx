import {
  ArrowRight,
  Lock,
  Sparkles,
  ChevronDown,
  ShieldCheck,
  TrendingUp,
  Award,
  Users,
  Building2,
  Banknote,
  CalendarDays,
} from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import { useRouter } from '@/router/RouterContext';
import { useCountUp } from '@/hooks/useCountUp';
import {
  PiggyBank,
  Wallet,
  Smartphone,
  Landmark,
  CreditCard,
  ArrowLeftRight,
  Globe,
  MapPin,
} from 'lucide-react';
import { services, stats, exchangeRates, newsItems, partnerBanks } from '@/data/mockData';
import { FAQAccordion } from '@/components/FAQAccordion';
import { NewsCard } from '@/components/NewsCard';
import { ExchangeRateTable } from '@/components/ExchangeRateTable';

const iconMap: Record<string, typeof PiggyBank> = {
  PiggyBank,
  Wallet,
  Smartphone,
  Landmark,
  CreditCard,
  Sparkles,
  ArrowLeftRight,
  Globe,
};

const statIcons = [Users, Building2, CreditCard, Award, Banknote, CalendarDays];

function StatCard({
  value,
  suffix,
  label,
  Icon,
}: {
  value: string;
  suffix: string;
  label: string;
  Icon: typeof Users;
}) {
  const num = parseFloat(value);
  const isDecimal = value.includes('.');
  const animated = useCountUp(num, 2000);
  const display = isDecimal ? animated.toFixed(1) : Math.round(animated).toLocaleString();

  return (
    <div className="group relative overflow-hidden rounded-2xl border border-ink-100 bg-white p-6 transition-all hover:border-bank-200 hover:shadow-lg">
      <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-bank-50 transition-transform group-hover:scale-150" />
      <div className="relative">
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-bank-50 text-bank-600">
          <Icon className="h-5.5 w-5.5" />
        </div>
        <div className="text-3xl font-extrabold text-ink-900">
          {display}
          <span className="text-bank-600">{suffix}</span>
        </div>
        <div className="mt-1 text-sm text-ink-500">{label}</div>
      </div>
    </div>
  );
}

export function HomePage() {
  const { t } = useI18n();
  const { navigate } = useRouter();

  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-bank-900 via-bank-800 to-bank-700">
        <div className="absolute inset-0 hero-grid opacity-30" />
        <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold-400/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-bank-400/10 blur-3xl" />

        <div className="container-page relative py-20 lg:py-28">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-bank-600/40 bg-bank-800/50 px-4 py-1.5 text-sm font-medium text-bank-200">
                <ShieldCheck className="h-4 w-4 text-gold-400" />
                {t.hero.badge}
              </div>
              <h1 className="mt-6 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                {t.hero.title}
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-bank-100">
                {t.hero.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => navigate('account-opening')} className="btn-gold">
                  {t.hero.openAccount}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => navigate('digital')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-bank-400/40 bg-bank-800/30 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-bank-300 hover:bg-bank-800/50"
                >
                  <Lock className="h-4 w-4" />
                  {t.hero.internetBanking}
                </button>
              </div>

              {/* Trust indicators */}
              <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-bank-200">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-gold-400" />
                  256-bit SSL Encrypted
                </div>
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-gold-400" />
                  NBE Licensed
                </div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-gold-400" />
                  ISO 27001 Certified
                </div>
              </div>
            </div>

            {/* Hero visual */}
            <div className="relative hidden lg:block animate-fade-up">
              <div className="relative mx-auto max-w-md">
                {/* Phone mockup */}
                <div className="relative rounded-[2.5rem] border-8 border-ink-950/30 bg-gradient-to-b from-bank-700 to-bank-900 p-6 shadow-2xl">
                  <div className="mx-auto mb-4 h-1.5 w-20 rounded-full bg-ink-700/50" />
                  <div className="space-y-4">
                    <div>
                      <div className="text-xs text-bank-300">Total Balance</div>
                      <div className="text-3xl font-extrabold text-white">ETB 248,530</div>
                      <div className="mt-1 flex items-center gap-1 text-xs text-bank-300">
                        <TrendingUp className="h-3 w-3 text-gold-400" />
                        +12.5% this month
                      </div>
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { icon: ArrowLeftRight, label: 'Transfer' },
                        { icon: CreditCard, label: 'Cards' },
                        { icon: Wallet, label: 'Pay' },
                      ].map((item) => (
                        <div
                          key={item.label}
                          className="flex flex-col items-center gap-1.5 rounded-xl bg-bank-600/50 p-3"
                        >
                          <item.icon className="h-5 w-5 text-gold-400" />
                          <span className="text-[10px] text-bank-100">{item.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="space-y-2">
                      {[
                        { name: 'Salary Deposit', amt: '+45,000', date: 'Aug 1' },
                        { name: 'Grocery Store', amt: '-2,340', date: 'Jul 30' },
                        { name: 'Transfer to Sara', amt: '-5,000', date: 'Jul 28' },
                      ].map((tx) => (
                        <div
                          key={tx.name}
                          className="flex items-center justify-between rounded-xl bg-bank-600/30 px-3 py-2.5"
                        >
                          <div>
                            <div className="text-xs font-medium text-white">{tx.name}</div>
                            <div className="text-[10px] text-bank-300">{tx.date}</div>
                          </div>
                          <div
                            className={`text-sm font-semibold ${
                              tx.amt.startsWith('+') ? 'text-gold-400' : 'text-bank-200'
                            }`}
                          >
                            {tx.amt}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Floating card */}
                <div className="absolute -bottom-6 -left-8 w-48 rotate-[-8deg] rounded-2xl gradient-gold p-4 shadow-xl">
                  <div className="flex items-center justify-between">
                    <CreditCard className="h-5 w-5 text-gold-900" />
                    <span className="text-xs font-bold text-gold-900">VISA</span>
                  </div>
                  <div className="mt-3 text-xs font-mono tracking-wider text-gold-900">
                    **** **** **** 4821
                  </div>
                  <div className="mt-1 text-[10px] text-gold-800">Amhara Bank Debit</div>
                </div>
              </div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="mt-12 flex justify-center lg:mt-16">
            <ChevronDown className="h-6 w-6 animate-bounce text-bank-400" />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-ink-100 bg-ink-50 py-12">
        <div className="container-page">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {stats.map((stat, i) => (
              <StatCard
                key={stat.key}
                value={stat.value}
                suffix={stat.suffix}
                label={t.stats[stat.key]}
                Icon={statIcons[i]}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="section-title">{t.services.title}</h2>
            <p className="section-subtitle">{t.services.subtitle}</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || PiggyBank;
              const item = t.services.items[service.key];
              return (
                <div
                  key={service.id}
                  className="card-surface group p-6 hover:-translate-y-1"
                >
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-bank-50 text-bank-600 transition-all group-hover:bg-bank-600 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-lg font-bold text-ink-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.desc}</p>
                  <button
                    onClick={() => navigate('personal')}
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-bank-600 transition-colors hover:text-bank-700"
                  >
                    {t.common.learnMore}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Personal Banking */}
      <section className="bg-gradient-to-br from-bank-50 to-white py-20">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-bank-100 px-3 py-1 text-xs font-semibold text-bank-700">
                <Users className="h-3.5 w-3.5" />
                {t.nav.personal}
              </div>
              <h2 className="mt-4 section-title">{t.personal.title}</h2>
              <p className="section-subtitle">{t.personal.subtitle}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {t.personal.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-sm text-ink-700">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-bank-100 text-bank-700">
                      <ArrowRight className="h-3 w-3" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button onClick={() => navigate('personal')} className="btn-primary mt-8">
                {t.personal.cta}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: PiggyBank, label: t.services.items.savings.title, color: 'bank' },
                  { icon: Wallet, label: t.services.items.current.title, color: 'gold' },
                  { icon: Globe, label: t.services.items.diaspora.title, color: 'bank' },
                  { icon: CreditCard, label: t.services.items.cards.title, color: 'gold' },
                ].map((card, i) => (
                  <div
                    key={i}
                    className={`rounded-2xl p-6 shadow-md transition-all hover:-translate-y-1 ${
                      card.color === 'bank' ? 'gradient-bank text-white' : 'gradient-gold text-gold-950'
                    } ${i % 2 === 1 ? 'mt-8' : ''}`}
                  >
                    <card.icon className="h-8 w-8" />
                    <div className="mt-3 text-sm font-bold">{card.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Banking */}
      <section className="py-20">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="order-2 lg:order-1 relative">
              <div className="rounded-3xl gradient-bank p-8 shadow-xl">
                <div className="grid grid-cols-3 gap-4">
                  {[
                    { label: 'Corporate', val: 'ETB 2.4B+' },
                    { label: 'SME Loans', val: 'ETB 1.1B+' },
                    { label: 'Trade Finance', val: 'ETB 890M+' },
                    { label: 'Active Clients', val: '12,000+' },
                    { label: 'Branch Network', val: '700+' },
                    { label: 'Satisfaction', val: '96%' },
                  ].map((item) => (
                    <div key={item.label} className="rounded-xl bg-bank-700/50 p-4">
                      <div className="text-lg font-extrabold text-white">{item.val}</div>
                      <div className="mt-0.5 text-[10px] uppercase tracking-wide text-bank-200">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-700">
                <Building2 className="h-3.5 w-3.5" />
                {t.nav.business}
              </div>
              <h2 className="mt-4 section-title">{t.business.title}</h2>
              <p className="section-subtitle">{t.business.subtitle}</p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {t.business.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-sm text-ink-700">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-gold-100 text-gold-700">
                      <ArrowRight className="h-3 w-3" />
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button onClick={() => navigate('business')} className="btn-gold mt-8">
                {t.business.cta}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interest-Free Banking */}
      <section className="bg-ink-950 py-20 text-white">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-bank-800/50 px-3 py-1 text-xs font-semibold text-gold-400">
                <Sparkles className="h-3.5 w-3.5" />
                Marhaba
              </div>
              <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {t.interestFree.title}
              </h2>
              <p className="mt-3 text-base text-ink-300 sm:text-lg">{t.interestFree.subtitle}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                {t.interestFree.products.map((product, i) => (
                  <span
                    key={i}
                    className="rounded-full border border-bank-700/50 bg-bank-900/50 px-4 py-2 text-sm text-bank-100"
                  >
                    {product}
                  </span>
                ))}
              </div>
              <button onClick={() => navigate('interest-free')} className="btn-gold mt-8">
                {t.interestFree.cta}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { name: 'Wadia\'h', desc: 'Safekeeping', icon: ShieldCheck },
                { name: 'Mudarabah', desc: 'Profit Sharing', icon: TrendingUp },
                { name: 'Wakalah', desc: 'Agency', icon: ArrowLeftRight },
                { name: 'Kafalah', desc: 'Guarantee', icon: Award },
              ].map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl border border-bank-800 bg-bank-900/30 p-6 transition-all hover:border-gold-400/30 hover:bg-bank-800/30"
                >
                  <item.icon className="h-8 w-8 text-gold-400" />
                  <div className="mt-3 text-lg font-bold text-white">{item.name}</div>
                  <div className="text-sm text-ink-400">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Banking */}
      <section className="py-20">
        <div className="container-page">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative">
              <div className="mx-auto max-w-xs">
                <div className="rounded-[2.5rem] border-8 border-ink-200 bg-gradient-to-b from-bank-50 to-white p-6 shadow-2xl">
                  <div className="mx-auto mb-4 h-1.5 w-20 rounded-full bg-ink-200" />
                  <div className="flex flex-col items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl gradient-bank shadow-lg">
                      <Smartphone className="h-8 w-8 text-white" />
                    </div>
                    <div className="text-center">
                      <div className="text-xl font-bold text-ink-900">Amhara Bank</div>
                      <div className="text-sm text-ink-500">Mobile Banking</div>
                    </div>
                    <div className="w-full space-y-2">
                      {[
                        { icon: ArrowLeftRight, label: t.mobile.feature1 },
                        { icon: Wallet, label: t.mobile.feature2 },
                        { icon: TrendingUp, label: t.mobile.feature3 },
                        { icon: MapPin, label: t.mobile.feature4 },
                      ].map((f) => (
                        <div
                          key={f.label}
                          className="flex items-center gap-3 rounded-xl bg-bank-50 px-3 py-2.5"
                        >
                          <f.icon className="h-4 w-4 text-bank-600" />
                          <span className="text-xs text-ink-700">{f.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h2 className="section-title">{t.mobile.title}</h2>
              <p className="section-subtitle">{t.mobile.subtitle}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button className="btn-primary">
                  <Smartphone className="h-4 w-4" />
                  {t.mobile.download}
                </button>
              </div>
              <div className="mt-4 flex gap-3 text-xs text-ink-400">
                <span className="flex items-center gap-1.5">
                  <span className="font-semibold text-ink-600">4.8</span> App Store
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="font-semibold text-ink-600">4.7</span> Google Play
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="font-semibold text-ink-600">500K+</span> Downloads
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Exchange Rates */}
      <section className="bg-ink-50 py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="section-title">{t.rates.title}</h2>
              <p className="section-subtitle">{t.rates.subtitle}</p>
            </div>
            <button onClick={() => navigate('forex')} className="btn-outline">
              {t.rates.viewAll}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-8">
            <ExchangeRateTable rates={exchangeRates.slice(0, 6)} compact />
          </div>
        </div>
      </section>

      {/* News */}
      <section className="py-20">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="section-title">{t.news.title}</h2>
              <p className="section-subtitle">{t.news.subtitle}</p>
            </div>
            <button onClick={() => navigate('news')} className="btn-outline">
              {t.news.viewAll}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {newsItems.slice(0, 3).map((item) => (
              <NewsCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-ink-50 py-20">
        <div className="container-page">
          <div className="mx-auto max-w-3xl">
            <h2 className="section-title text-center">{t.faq.title}</h2>
            <p className="section-subtitle text-center">{t.faq.subtitle}</p>
            <div className="mt-10">
              <FAQAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16">
        <div className="container-page">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-ink-900">{t.partners.title}</h2>
            <p className="mt-2 text-sm text-ink-500">{t.partners.subtitle}</p>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
            {partnerBanks.map((partner) => (
              <div
                key={partner.name}
                className="flex flex-col items-center gap-1 rounded-xl border border-ink-100 bg-white px-8 py-5 shadow-sm transition-all hover:border-bank-200 hover:shadow-md"
              >
                <Building2 className="h-7 w-7 text-bank-500" />
                <span className="text-sm font-bold text-ink-800">{partner.name}</span>
                <span className="text-xs text-ink-400">{partner.country}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl gradient-bank px-8 py-16 text-center shadow-2xl">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold-400/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-bank-400/10 blur-3xl" />
            <div className="relative">
              <h2 className="text-3xl font-bold text-white sm:text-4xl">{t.cta.title}</h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-bank-100">{t.cta.subtitle}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button onClick={() => navigate('account-opening')} className="btn-gold">
                  {t.cta.openAccount}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => navigate('contact')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-bank-400/40 bg-bank-800/30 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-bank-300 hover:bg-bank-800/50"
                >
                  {t.cta.contactUs}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
