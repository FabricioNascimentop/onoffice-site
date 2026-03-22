import Header               from '../components/Header/Header';
import Hero                 from '../components/Hero/Hero';
import RoomsSection         from '../components/RoomsSection/RoomsSection';
import FiscalAddressSection from '../components/FiscalAddressSection/FiscalAddressSection';
import PlansSection         from '../components/PlansSection/PlansSection';
import AboutSection         from '../components/AboutSection/AboutSection';
import Footer               from '../components/Footer/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <RoomsSection />
        <FiscalAddressSection />
        <PlansSection />
        <AboutSection />
      </main>
      <Footer />
    </>
  );
}
