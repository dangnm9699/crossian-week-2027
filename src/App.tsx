/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PAGE_IDS, PAGE_TITLES, PageId } from './data/events';
import { EventsPage } from './pages/EventsPage';
import { GalaPage } from './pages/GalaPage';
import { HomePage } from './pages/HomePage';
import { OnboardingPage } from './pages/OnboardingPage';
import { TownHallPage } from './pages/TownHallPage';

function getPageFromHash(): PageId {
  const id = (window.location.hash || '#home').slice(1) as PageId;
  return PAGE_IDS.includes(id) ? id : 'home';
}

export default function App() {
  const [page, setPage] = useState<PageId>(getPageFromHash);

  useEffect(() => {
    const onHashChange = () => {
      setPage(getPageFromHash());
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = `${PAGE_TITLES[page]} · Crossian Week 2027`;
  }, [page]);

  const navigate = useCallback((nextPage: PageId) => {
    const targetHash = `#${nextPage}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setPage(nextPage);
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <>
      <Header currentPage={page} onNavigate={navigate} />

      <main>
        {page === 'home' && <HomePage onNavigate={navigate} />}
        {page === 'events' && <EventsPage onNavigate={navigate} />}
        {page === 'onboarding' && <OnboardingPage />}
        {page === 'townhall' && <TownHallPage />}
        {page === 'gala' && <GalaPage />}
      </main>

      <Footer />
    </>
  );
}
