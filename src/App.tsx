/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AtlasProvider, useAtlas } from './context/AtlasContext';
import { SearchModal } from './components/SearchModal';
import { HomePage } from './pages/HomePage';
import { ExploreIndiaPage } from './pages/ExploreIndiaPage';
import { StateGuidePage } from './pages/StateGuidePage';
import { HampiDestinationPage } from './pages/HampiDestinationPage';
import { ExperiencesPage } from './pages/ExperiencesPage';
import { AboutPage } from './pages/AboutPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

function AtlasRouter() {
  const { route } = useAtlas();
  const path = route.path.replace(/\/+$/, '') || '/';

  if (path === '/') {
    return <HomePage />;
  }
  if (path === '/explore') {
    return <ExploreIndiaPage />;
  }
  if (path === '/experiences') {
    return <ExperiencesPage />;
  }
  if (path === '/about') {
    return <AboutPage />;
  }
  if (path === '/admin') {
    return <AdminDashboardPage />;
  }
  if (path === '/destination/hampi') {
    return <HampiDestinationPage />;
  }
  if (path.startsWith('/state/')) {
    const slug = path.slice('/state/'.length);
    return <StateGuidePage slug={slug || 'tamil-nadu'} />;
  }

  return <HomePage />;
}

export default function App() {
  return (
    <AtlasProvider>
      <AtlasRouter />
      <SearchModal />
    </AtlasProvider>
  );
}
