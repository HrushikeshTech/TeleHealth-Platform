import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Services from '@/components/Services';
import HowItWorks from '@/components/HowItWorks';
import AiFeatures from '@/components/AiFeatures';
import EmergencyChat from '@/components/EmergencyChat';
import Footer from '@/components/Footer';
import FinalCTA from '@/components/FinalCTA';
import Navbar from '@/components/Navbar';
export default function Home() {
  return (
    <main className="bg-[#05010d] min-h-screen">
      <Navbar />
      <Hero />
      <Stats />
      <Services />
      <HowItWorks />
      <AiFeatures />
      <FinalCTA />
      

      <Footer />
      <EmergencyChat />
    </main>
  );
}