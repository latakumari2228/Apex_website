import { SiteProvider } from './context/SiteContext.jsx';

import Hero from './components/Hero.jsx';
import ProofStrip from './components/ProofStrip.jsx';
import Portfolio from './components/Portfolio.jsx';
import SharkTank from './components/SharkTank.jsx';
import CreativeArchive from './components/CreativeArchive.jsx';
import MarketOverview from './components/MarketOverview.jsx';
import BusinessModel from './components/BusinessModel.jsx';
import Results from './components/Results.jsx';
import Phases from './components/Phases.jsx';
import Process from './components/Process.jsx';
import Questions from './components/Questions.jsx';
import RiskFactors from './components/RiskFactors.jsx';
import FounderLetter from './components/FounderLetter.jsx';
import FinalCta from './components/FinalCta.jsx';
import Footer from './components/Footer.jsx';

import RevenueTracker from './components/overlays/RevenueTracker.jsx';
import StickyCta from './components/overlays/StickyCta.jsx';
import IdleToast from './components/overlays/IdleToast.jsx';
import BookingModal from './components/overlays/BookingModal.jsx';

export default function App() {
  return (
    <SiteProvider>
      <RevenueTracker />
      <main>
        <Hero />
        <ProofStrip />
        <Portfolio />
        <SharkTank />
        <CreativeArchive />
        <MarketOverview />
        <BusinessModel />
        <Results />
        <Phases />
        <Process />
        <Questions />
        <RiskFactors />
        <FounderLetter />
        <FinalCta />
      </main>
      <Footer />
      <StickyCta />
      <IdleToast />
      <BookingModal />
    </SiteProvider>
  );
}
