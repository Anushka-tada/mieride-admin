import { Outlet, useNavigation } from 'react-router';

import { AppBrand } from '@/components/app-layout/app-brand';
import { MainMenu } from '@/components/app-layout/main-menu';
import { SubMenu } from '@/components/app-layout/sub-menu';
import { TopBar } from '@/components/app-layout/top-bar';

/**
 * The frame of every signed-in page: the top bar, the main menu (icon rail) and the sub menu stay in
 * place while the page (<Outlet />) scrolls. Its parts live in components/app-layout.
 */
export function AppLayout() {
  const navigation = useNavigation();

  return (
    <div className="min-h-dvh">
      {navigation.state !== 'idle' && (
        <div
          role="progressbar"
          aria-label="Loading page"
          className="fixed inset-x-0 top-0 z-50 h-0.5 animate-pulse bg-accent"
        />
      )}
      <header className="fixed inset-x-0 top-0 z-40 flex h-15 bg-chrome">
        <AppBrand />
        <TopBar />
      </header>
      <aside className="fixed top-15 bottom-0 left-0 z-30 flex bg-chrome">
        <MainMenu />
        <SubMenu className="hidden md:flex" />
      </aside>
      <main className="pt-15 pl-15 md:pl-60">
        <div className="px-4 pt-3 pb-8 md:px-5">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
