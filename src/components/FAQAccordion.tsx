import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';

export function FAQAccordion() {
  const { t } = useI18n();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {t.faq.items.map((item, i) => (
        <div
          key={i}
          className="overflow-hidden rounded-2xl border border-ink-100 bg-white shadow-sm transition-all hover:shadow-md"
        >
          <button
            onClick={() => setOpen(open === i ? null : i)}
            className="flex w-full items-center justify-between gap-4 p-5 text-left"
          >
            <span className="text-base font-semibold text-ink-900">{item.q}</span>
            <ChevronDown
              className={`h-5 w-5 shrink-0 text-bank-600 transition-transform ${
                open === i ? 'rotate-180' : ''
              }`}
            />
          </button>
          <div
            className={`grid transition-all duration-300 ${
              open === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
            }`}
          >
            <div className="overflow-hidden">
              <p className="px-5 pb-5 text-sm leading-relaxed text-ink-600">{item.a}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
