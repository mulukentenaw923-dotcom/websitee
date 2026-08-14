import { TrendingUp, TrendingDown } from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import type { ExchangeRate } from '@/data/mockData';

export function ExchangeRateTable({
  rates,
  compact = false,
}: {
  rates: ExchangeRate[];
  compact?: boolean;
}) {
  const { t } = useI18n();

  return (
    <div className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-sm">
      <table className="w-full">
        <thead>
          <tr className="border-b border-ink-100 bg-ink-50">
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-ink-500">
              {t.forex.currency}
            </th>
            <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-ink-500">
              {t.forex.code}
            </th>
            {!compact && (
              <th className="hidden px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-ink-500 sm:table-cell">
                {t.rates.buy}
              </th>
            )}
            <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-ink-500">
              {compact ? t.rates.buy : t.forex.buy}
            </th>
            <th className="px-6 py-3 text-right text-xs font-semibold uppercase tracking-wider text-ink-500">
              {compact ? t.rates.sell : t.forex.sell}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-ink-50">
          {rates.map((rate) => (
            <tr key={rate.code} className="transition-colors hover:bg-bank-50/50">
              <td className="px-6 py-3.5">
                <div className="flex items-center gap-2.5">
                  <span className="text-xl">{rate.flag}</span>
                  <span className="text-sm font-medium text-ink-900">{rate.currency}</span>
                </div>
              </td>
              <td className="px-6 py-3.5">
                <span className="rounded-md bg-ink-100 px-2 py-0.5 text-xs font-semibold text-ink-600">
                  {rate.code}
                </span>
              </td>
              {!compact && (
                <td className="hidden px-6 py-3.5 text-right text-sm text-ink-500 sm:table-cell">
                  <span className="inline-flex items-center gap-1 text-xs text-bank-600">
                    <TrendingUp className="h-3 w-3" />
                    {((rate.sell - rate.buy) / rate.buy * 100).toFixed(2)}%
                  </span>
                </td>
              )}
              <td className="px-6 py-3.5 text-right">
                <span className="text-sm font-semibold text-bank-700">
                  {rate.buy.toFixed(2)}
                </span>
              </td>
              <td className="px-6 py-3.5 text-right">
                <span className="text-sm font-semibold text-gold-700">
                  {rate.sell.toFixed(2)}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
