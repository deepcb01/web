import { useReveal } from './hooks/useReveal';
import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import Hero from './components/Hero';
import ClientLogos from './components/ClientLogos';
import WhyChooseUs from './components/WhyChooseUs';
import AboutPreview from './components/AboutPreview';
import ServicesPreview from './components/ServicesPreview';
import CreativeServices from './components/CreativeServices';
import Process from './components/Process';
import LiveDemoShowcase from './components/LiveDemoShowcase';
import Portfolio from './components/Portfolio';
import BeforeAfter from './components/BeforeAfter';
import Stats from './components/Stats';
import Industries from './components/Industries';
import ComparisonTable from './components/ComparisonTable';
import Testimonials from './components/Testimonials';
import GoogleReviews from './components/GoogleReviews';
import Awards from './components/Awards';
import TechStack from './components/TechStack';
import GrowthReport from './components/GrowthReport';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Contact from './components/Contact';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import ScrollProgress from './components/ScrollProgress';

function App() {
  useReveal();

  return (
    <div className="min-h-screen bg-bg text-primary-800 antialiased">
      <ScrollProgress />
      <AnnouncementBar />
      <Header />
      <main>
        <Hero />
        <ClientLogos />
        <WhyChooseUs />
        <AboutPreview />
        <ServicesPreview />
        <CreativeServices />
        <Process />
        <LiveDemoShowcase />
        <Portfolio />
        <BeforeAfter />
        <Stats />
        <Industries />
        <ComparisonTable />
        <Testimonials />
        <GoogleReviews />
        <Awards />
        <TechStack />
        <GrowthReport />
        <Pricing />
        <FAQ />
        <FinalCTA />
        <Contact />
        <Newsletter />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
