import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { RoomsAndServices } from './components/RoomsAndServices';
import { AboutAndTravel } from './components/AboutAndTravel';
import { ReviewsSection } from './components/ReviewsSection';
import { LocationAndContact } from './components/LocationAndContact';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#1C1B19]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#1F4A38] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <RoomsAndServices />
        <AboutAndTravel />
        <ReviewsSection />
        <LocationAndContact />
      </main>

      <Footer />
    </div>
  );
}
