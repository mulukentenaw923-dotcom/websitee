import { useState } from 'react';
import { Search, MapPin, Phone, Clock, Navigation, Building2, CreditCard } from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import { branches, type Branch } from '@/data/mockData';

export function LocatorPage() {
  const { t } = useI18n();
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'branch' | 'atm'>('all');

  const filtered = branches.filter((b) => {
    const matchesFilter = filter === 'all' || b.type === filter;
    const q = query.toLowerCase();
    const matchesQuery =
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.city.toLowerCase().includes(q) ||
      b.address.toLowerCase().includes(q);
    return matchesFilter && matchesQuery;
  });

  return (
    <div className="flex flex-col">
      <section className="gradient-bank py-16">
        <div className="container-page">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">{t.locator.title}</h1>
            <p className="mt-4 text-lg text-bank-100">{t.locator.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-page">
          {/* Search & filter */}
          <div className="mb-8 flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-ink-400" />
              <input
                type="text"
                placeholder={t.locator.searchPlaceholder}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full rounded-xl border border-ink-200 bg-white py-3 pl-11 pr-4 text-sm focus:border-bank-500 focus:outline-none focus:ring-2 focus:ring-bank-500/20"
              />
            </div>
            <div className="flex gap-2">
              {(['all', 'branch', 'atm'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    filter === f
                      ? 'gradient-bank text-white shadow-md'
                      : 'border border-ink-200 bg-white text-ink-600 hover:bg-ink-50'
                  }`}
                >
                  {f === 'all' ? t.locator.filterAll : f === 'branch' ? t.locator.filterBranches : t.locator.filterATMs}
                </button>
              ))}
            </div>
          </div>

          {/* Map placeholder */}
          <div className="mb-8 flex h-64 items-center justify-center rounded-2xl border-2 border-dashed border-ink-200 bg-ink-50">
            <div className="text-center">
              <MapPin className="mx-auto h-10 w-10 text-ink-300" />
              <p className="mt-2 text-sm text-ink-400">Google Maps integration placeholder</p>
            </div>
          </div>

          {/* Results */}
          {filtered.length === 0 ? (
            <div className="py-16 text-center text-ink-400">{t.locator.noResults}</div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((b) => (
                <BranchCard key={b.id} branch={b} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function BranchCard({ branch }: { branch: Branch }) {
  const { t } = useI18n();
  const isBranch = branch.type === 'branch';

  return (
    <div className="card-surface p-5 hover:-translate-y-1">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-xl ${
              isBranch ? 'bg-bank-50 text-bank-600' : 'bg-gold-100 text-gold-700'
            }`}
          >
            {isBranch ? <Building2 className="h-5 w-5" /> : <CreditCard className="h-5 w-5" />}
          </div>
          <div>
            <h3 className="text-sm font-bold text-ink-900">{branch.name}</h3>
            <span
              className={`text-xs font-semibold ${
                isBranch ? 'text-bank-600' : 'text-gold-600'
              }`}
            >
              {isBranch ? t.locator.filterBranches : t.locator.filterATMs}
            </span>
          </div>
        </div>
      </div>

      <div className="mt-4 space-y-2 text-sm text-ink-600">
        <div className="flex items-start gap-2">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink-400" />
          {branch.address}
        </div>
        {branch.phone !== 'N/A' && (
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 shrink-0 text-ink-400" />
            {branch.phone}
          </div>
        )}
        <div className="flex items-center gap-2">
          <Clock className="h-3.5 w-3.5 shrink-0 text-ink-400" />
          {branch.hours}
        </div>
      </div>

      {branch.services.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {branch.services.map((s) => (
            <span
              key={s}
              className="rounded-md bg-ink-100 px-2 py-0.5 text-xs text-ink-600"
            >
              {s}
            </span>
          ))}
        </div>
      )}

      <a
        href={`https://www.google.com/maps?q=${branch.lat},${branch.lng}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-bank-50 py-2.5 text-sm font-semibold text-bank-700 transition-colors hover:bg-bank-100"
      >
        <Navigation className="h-4 w-4" />
        {t.locator.directions}
      </a>
    </div>
  );
}
