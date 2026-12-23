import { Routes, Route } from 'react-router'
import Home from './pages/Home'
import { SiteLayout } from './components/SiteLayout'
import { inIframe } from './lib/env'
import { SkyProvider } from './sky/SkyContext'
import SiteHome from './pages/site/SiteHome'
import NatalPage from './pages/site/NatalPage'
import SynastryPage from './pages/site/SynastryPage'
import LaunchesPage from './pages/site/LaunchesPage'
import SigilPage from './pages/site/SigilPage'
import RunesPage from './pages/site/RunesPage'
import SpellPage from './pages/site/SpellPage'
import PressIndex from './pages/site/PressIndex'
import PressRelease from './pages/site/PressRelease'
import SessionSkyPage from './pages/site/SessionSkyPage'
import LibraryPage from './pages/site/LibraryPage'
import DignitiesPage from './pages/site/DignitiesPage'
import ChartsPage from './pages/site/ChartsPage'
import ArticlesPage from './pages/site/ArticlesPage'
import VedicPage from './pages/site/VedicPage'
import VoidMoonPage from './pages/site/VoidMoonPage'
import HoraryPage from './pages/site/HoraryPage'
import ProfectionsPage from './pages/site/ProfectionsPage'
import { RouteHead } from './components/RouteHead'
import NotFoundPage from './pages/site/NotFoundPage'
import { AboutPage, ContactPage, PricingPage, PrivacyPage } from './pages/site/InfoPages'

export default function App() {
  return (
    <SkyProvider>
      <SiteLayout>
        <RouteHead />
        <Routes>
          <Route path="/" element={<SiteHome />} />
          <Route path="/clock" element={<Home />} />
          <Route path="/void-of-course-moon" element={<VoidMoonPage />} />
          <Route path="/horary" element={<HoraryPage />} />
          <Route path="/profections" element={<ProfectionsPage />} />
          <Route path="/sky" element={<SessionSkyPage />} />
          <Route path="/natal" element={<NatalPage />} />
          <Route path="/synastry" element={<SynastryPage />} />
          <Route path="/launches" element={<LaunchesPage />} />
          <Route path="/sigil" element={<SigilPage />} />
          <Route path="/runes" element={<RunesPage />} />
          <Route path="/spells/love" element={<SpellPage kind="love" />} />
          <Route path="/spells/money" element={<SpellPage kind="money" />} />
          <Route path="/press" element={<PressIndex />} />
          <Route path="/press/:slug" element={<PressRelease />} />
          <Route path="/library" element={<LibraryPage />} />
          <Route path="/library/:book" element={<LibraryPage />} />
          <Route path="/library/*" element={<LibraryPage />} />
          <Route path="/dignities" element={<DignitiesPage />} />
          <Route path="/dignities/:planet" element={<DignitiesPage />} />
          <Route path="/dignities/*" element={<DignitiesPage />} />
          <Route path="/charts" element={<ChartsPage />} />
          <Route path="/charts/:figure" element={<ChartsPage />} />
          <Route path="/charts/*" element={<ChartsPage />} />
          <Route path="/articles" element={<ArticlesPage />} />
          <Route path="/articles/:beat/:slug" element={<ArticlesPage />} />
          <Route path="/articles/*" element={<ArticlesPage />} />
          <Route path="/vedic" element={<VedicPage />} />
          <Route path="/vedic/:slug" element={<VedicPage />} />
          <Route path="/vedic/*" element={<VedicPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="*" element={inIframe ? <Home /> : <NotFoundPage />} />
        </Routes>
      </SiteLayout>
    </SkyProvider>
  );
}
