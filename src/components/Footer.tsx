import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Send,
  ArrowUp,
  ShieldCheck,
} from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import { useRouter, type Route } from '@/router/RouterContext';
import { BankLogo } from './BankLogo';

export function Footer() {
  const { t } = useI18n();
  const { navigate } = useRouter();

  const quickLinks: { label: string; route: Route }[] = [
    { label: t.nav.about, route: 'about' },
    { label: t.nav.locator, route: 'locator' },
    { label: t.nav.news, route: 'news' },
    { label: t.nav.careers, route: 'careers' },
    { label: t.nav.contact, route: 'contact' },
  ];

  const serviceLinks: { label: string; route: Route }[] = [
    { label: t.nav.personal, route: 'personal' },
    { label: t.nav.business, route: 'business' },
    { label: t.nav.digital, route: 'digital' },
    { label: t.nav.interestFree, route: 'interest-free' },
    { label: t.nav.loans, route: 'loans' },
    { label: t.nav.cards, route: 'cards' },
  ];

  return (
    <footer className="bg-ink-950 text-ink-300">
      {/* Newsletter */}
      <div className="border-b border-ink-800">
        <div className="container-page py-10">
          <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
            <div>
              <h3 className="text-xl font-bold text-white">{t.footer.newsletter}</h3>
              <p className="mt-1 text-sm text-ink-400">{t.footer.about.slice(0, 80)}...</p>
            </div>
            <div className="flex w-full max-w-md gap-2">
              <input
                type="email"
                placeholder={t.footer.emailPlaceholder}
                className="flex-1 rounded-full border border-ink-700 bg-ink-900 px-4 py-3 text-sm text-white placeholder-ink-500 focus:border-bank-500 focus:outline-none"
              />
              <button className="btn-gold shrink-0">
                <Send className="h-4 w-4" />
                {t.footer.subscribe}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-page py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* About */}
          <div className="lg:col-span-1">
            <BankLogo />
            <p className="mt-4 text-sm leading-relaxed text-ink-400">{t.footer.about}</p>
            <div className="mt-4 flex gap-2">
              {[Facebook, Twitter, Linkedin, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-900 text-ink-400 transition-all hover:bg-bank-600 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.route}>
                  <button
                    onClick={() => navigate(link.route)}
                    className="text-sm text-ink-400 transition-colors hover:text-bank-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.services}
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.route}>
                  <button
                    onClick={() => navigate(link.route)}
                    className="text-sm text-ink-400 transition-colors hover:text-bank-300"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.contact}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5 text-sm text-ink-400">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-bank-400" />
                {t.footer.address}
              </li>
              <li className="flex items-center gap-2.5 text-sm text-ink-400">
                <Phone className="h-4 w-4 shrink-0 text-bank-400" />
                {t.footer.phone}
              </li>
              <li className="flex items-center gap-2.5 text-sm text-ink-400">
                <Mail className="h-4 w-4 shrink-0 text-bank-400" />
                {t.footer.email}
              </li>
              <li className="flex items-start gap-2.5 text-sm text-ink-400">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-bank-400" />
                {t.contact.hours}
                <br />
                {t.contact.hoursWeekend}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-ink-800">
        <div className="container-page py-5">
          <div className="flex flex-col items-center justify-between gap-3 sm:flex-row">
            <div className="flex items-center gap-4 text-xs text-ink-500">
              <span>&copy; {new Date().getFullYear()} Amhara Bank S.C. {t.footer.rights}</span>
              <span className="flex items-center gap-1.5 rounded-full bg-ink-900 px-3 py-1 text-gold-400">
                <ShieldCheck className="h-3.5 w-3.5" />
                {t.footer.disclaimer}
              </span>
            </div>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink-900 text-ink-400 transition-colors hover:bg-bank-600 hover:text-white"
              aria-label="Back to top"
            >
              <ArrowUp className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
