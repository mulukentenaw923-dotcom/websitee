import { I18nProvider } from '@/i18n/I18nContext';
import { RouterProvider, useRouter } from '@/router/RouterContext';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { HomePage } from '@/pages/HomePage';
import { LoansPage } from '@/pages/LoansPage';
import { ForexPage } from '@/pages/ForexPage';
import { LocatorPage } from '@/pages/LocatorPage';
import { AccountOpeningPage } from '@/pages/AccountOpeningPage';
import { ContactPage } from '@/pages/ContactPage';
import {
  AboutPage,
  PersonalPage,
  BusinessPage,
  DigitalPage,
  InterestFreePage,
  CardsPage,
  AccountsPage,
  NewsPage,
  CareersPage,
} from '@/pages/ContentPages';

function PageRenderer() {
  const { route } = useRouter();

  switch (route) {
    case 'home':
      return <HomePage />;
    case 'about':
      return <AboutPage />;
    case 'personal':
      return <PersonalPage />;
    case 'business':
      return <BusinessPage />;
    case 'digital':
      return <DigitalPage />;
    case 'interest-free':
      return <InterestFreePage />;
    case 'loans':
      return <LoansPage />;
    case 'cards':
      return <CardsPage />;
    case 'accounts':
      return <AccountsPage />;
    case 'forex':
      return <ForexPage />;
    case 'locator':
      return <LocatorPage />;
    case 'news':
      return <NewsPage />;
    case 'careers':
      return <CareersPage />;
    case 'contact':
      return <ContactPage />;
    case 'account-opening':
      return <AccountOpeningPage />;
    default:
      return <HomePage />;
  }
}

function App() {
  return (
    <I18nProvider>
      <RouterProvider>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main className="flex-1">
            <PageRenderer />
          </main>
          <Footer />
        </div>
      </RouterProvider>
    </I18nProvider>
  );
}

export default App;
