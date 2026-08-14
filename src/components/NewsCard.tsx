import { Calendar, ArrowRight, Tag } from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import { useRouter } from '@/router/RouterContext';
import type { NewsItem } from '@/data/mockData';

const imageGradients: Record<string, string> = {
  finance: 'from-bank-600 to-bank-800',
  mobile: 'from-gold-400 to-gold-600',
  event: 'from-ink-700 to-ink-900',
  branch: 'from-bank-500 to-bank-700',
  partnership: 'from-gold-500 to-gold-700',
  customer: 'from-bank-700 to-ink-800',
};

const imageIcons: Record<string, string> = {
  finance: 'TrendingUp',
  mobile: 'Smartphone',
  event: 'Calendar',
  branch: 'Building2',
  partnership: 'Handshake',
  customer: 'Users',
};

export function NewsCard({ item }: { item: NewsItem }) {
  const { t } = useI18n();
  const { navigate } = useRouter();
  const gradient = imageGradients[item.image] || 'from-bank-600 to-bank-800';

  return (
    <article className="card-surface group overflow-hidden hover:-translate-y-1">
      <div className={`relative h-44 bg-gradient-to-br ${gradient} flex items-center justify-center`}>
        <span className="text-6xl font-black text-white/10">{item.image}</span>
        <div className="absolute top-3 left-3">
          <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold capitalize text-ink-800">
            {item.category}
          </span>
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-center gap-2 text-xs text-ink-400">
          <Calendar className="h-3.5 w-3.5" />
          {item.date}
        </div>
        <h3 className="mt-2 text-base font-bold leading-snug text-ink-900 group-hover:text-bank-700">
          {item.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-ink-500">{item.excerpt}</p>
        <button
          onClick={() => navigate('news')}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-bank-600 transition-colors hover:text-bank-700"
        >
          {t.news.readMore}
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
        </button>
      </div>
    </article>
  );
}
