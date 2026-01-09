import React from 'react';
import Hero from './components/Hero';
import AboutArieOn from './components/AboutArieOn';
import PlatformDifferentials from './components/PlatformDifferentials';
import Mission from './components/Mission';
import PlatformStructure from './components/PlatformStructure';
import ExclusiveBonuses from './components/ExclusiveBonuses';
import Pricing from './components/Pricing';
import Guarantee from './components/Guarantee';
import Testimonials from './components/Testimonials';
import AboutInstructor from './components/AboutInstructor';
import StudioVsPlatform from './components/StudioVsPlatform';
import FAQ from './components/FAQ';
import FinalSection from './components/FinalSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <AboutArieOn />
      <PlatformDifferentials />
      <Mission />
      <PlatformStructure />
      <ExclusiveBonuses />
      <Pricing />
      <Guarantee />
      <Testimonials />
      <AboutInstructor />
      <StudioVsPlatform />
      <FAQ />
      <FinalSection />
      <Footer />
    </div>
  );
}

export default App;