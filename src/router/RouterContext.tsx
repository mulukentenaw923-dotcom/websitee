import { createContext, useContext, useState, type ReactNode } from 'react';

export type Route =
  | 'home'
  | 'about'
  | 'personal'
  | 'business'
  | 'digital'
  | 'interest-free'
  | 'loans'
  | 'cards'
  | 'accounts'
  | 'forex'
  | 'locator'
  | 'news'
  | 'careers'
  | 'contact'
  | 'account-opening';

interface RouterContextValue {
  route: Route;
  navigate: (route: Route) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const [route, setRoute] = useState<Route>('home');
  const navigate = (r: Route) => {
    setRoute(r);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  return (
    <RouterContext.Provider value={{ route, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error('useRouter must be used within RouterProvider');
  return ctx;
}
