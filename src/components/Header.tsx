import { useState, useEffect } from 'react';
import {
  Search,
  Menu,
  X,
  Globe,
  ChevronDown,
  Lock,
  User,
} from 'lucide-react';
import { useI18n } from '@/i18n/I18nContext';
import { useRouter, type Route } from '@/router/RouterContext';
import { BankLogo } from './BankLogo';

export function Header() {
  const { t, lang, toggleLang } = useI18n();
  const { route, navigate } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems: { key: keyof typeof t.nav; route: Route }[] = [
    { key: 'home', route: 'home' },
    { key: 'about', route: 'about' },
    { key: 'personal', route: 'personal' },
    { key: 'business', route: 'business' },
    { key: 'digital', route: 'digital' },
    { key: 'interestFree', route: 'interest-free' },
    { key: 'loans', route: 'loans' },
    { key: 'cards', route: 'cards' },
    { key: 'accounts', route: 'accounts' },
    { key: 'forex', route: 'forex' },
    { key: 'locator', route: 'locator' },
    { key: 'news', route: 'news' },
    { key: 'careers', route: 'careers' },
    { key: 'contact', route: 'contact' },
  ];

  const handleNav = (r: Route) => {
    navigate(r);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Top bar */}
      <div className="hidden bg-bank-900 text-bank-100 lg:block">
        <div className="container-page flex h-9 items-center justify-between text-xs">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5">
              <Lock className="h-3 w-3" />
              Secure & Encrypted Banking
            </span>
            <span className="text-bank-700">|</span>
            <span>Customer Support: 6880 (Toll-free)</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-bank-300">{t.footer.email}: info@amharabank.com</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? 'glass shadow-md border-b border-ink-100' : 'bg-white'
        }`}
      >
        <div className="container-page">
          <div className="flex h-16 items-center justify-between gap-4 lg:h-20">
            {/* Logo */}
            <button onClick={() => handleNav('home')} className="shrink-0">
              <BankLogo />
            </button>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-0.5 xl:flex">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => handleNav(item.route)}
                  className={`nav-link rounded-lg ${
                    route === item.route ? 'nav-link-active' : ''
                  }`}
                >
                  {t.nav[item.key]}
                </button>
              ))}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-500 transition-colors hover:bg-ink-100 hover:text-bank-700"
                aria-label={t.header.search}
              >
                <Search className="h-4.5 w-4.5" />
              </button>

              <button
                onClick={toggleLang}
                className="flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-bank-700"
              >
                <Globe className="h-4 w-4" />
                <span className="hidden sm:inline">{lang === 'en' ? 'EN' : 'አማ'}</span>
                <ChevronDown className="h-3 w-3" />
              </button>

              <button
                onClick={() => handleNav('account-opening')}
                className="btn-gold hidden h-10 px-5 py-2 text-xs sm:inline-flex"
              >
                <User className="h-4 w-4" />
                {t.header.openAccount}
              </button>

              <button
                className="btn-primary hidden h-10 px-5 py-2 text-xs md:inline-flex"
                onClick={() => handleNav('home')}
              >
                <Lock className="h-4 w-4" />
                {t.header.internetBanking}
              </button>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-700 transition-colors hover:bg-ink-100 xl:hidden"
                aria-label="Menu"
              >
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Search bar */}
        {searchOpen && (
          <div className="border-t border-ink-100 bg-white animate-fade-in">
            <div className="container-page py-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />
                <input
                  type="text"
                  placeholder={t.header.search + '...'}
                  className="w-full rounded-xl border border-ink-200 bg-ink-50 py-3 pl-11 pr-4 text-sm focus:border-bank-500 focus:outline-none focus:ring-2 focus:ring-bank-500/20"
                  autoFocus
                />
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-ink-950/40 backdrop-blur-sm xl:hidden"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="absolute right-0 top-0 h-full w-80 max-w-[85vw] overflow-y-auto bg-white shadow-2xl animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-ink-100 p-4">
              <BankLogo />
              <button
                onClick={() => setMobileOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-ink-500 hover:bg-ink-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col p-2">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => handleNav(item.route)}
                  className={`rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors hover:bg-bank-50 ${
                    route === item.route ? 'bg-bank-50 text-bank-700' : 'text-ink-700'
                  }`}
                >
                  {t.nav[item.key]}
                </button>
              ))}
            </nav>
            <div className="flex flex-col gap-2 border-t border-ink-100 p-4">
              <button onClick={() => handleNav('account-opening')} className="btn-gold w-full">
                <User className="h-4 w-4" />
                {t.header.openAccount}
              </button>
              <button onClick={() => handleNav('home')} className="btn-primary w-full">
                <Lock className="h-4 w-4" />
                {t.header.internetBanking}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
