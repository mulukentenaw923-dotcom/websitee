import { Clock, RefreshCw } from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import { ExchangeRateTable } from '@/components/ExchangeRateTable';
import { exchangeRates } from '@/data/mockData';

export function ForexPage() {
  const { t } = useI18n();
  const now = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  return (
    <div className="flex flex-col">
      <section className="gradient-bank py-16">
        <div className="container-page">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold text-white sm:text-5xl">{t.forex.title}</h1>
            <p className="mt-4 text-lg text-bank-100">{t.forex.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-page">
          <div className="mb-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2 text-sm text-ink-500">
              <Clock className="h-4 w-4 text-bank-600" />
              {t.forex.updated}: {now}
            </div>
            <button className="btn-outline">
              <RefreshCw className="h-4 w-4" />
              Refresh
            </button>
          </div>

          <ExchangeRateTable rates={exchangeRates} />

          <div className="mt-6 rounded-2xl border border-gold-200 bg-gold-50 p-4 text-sm text-gold-800">
            <strong>Note:</strong> Rates shown are for demonstration purposes only. Actual rates may
            vary. Please visit your nearest branch for the most up-to-date rates.
          </div>
        </div>
      </section>
    </div>
  );
}
