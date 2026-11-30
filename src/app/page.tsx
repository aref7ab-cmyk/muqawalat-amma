import { preload } from 'react-dom';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import HomeBelowFold from '@/components/HomeBelowFold';
import Footer from '@/components/Footer';

export default function Home() {
  preload('/images/hero-5.webp', {
    as: 'image',
    type: 'image/webp',
    fetchPriority: 'high',
  });

  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <HomeBelowFold />
      </main>
      <Footer />
    </>
  );
}
