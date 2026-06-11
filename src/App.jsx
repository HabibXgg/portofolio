import { useState } from 'react';
import { LanguageProvider } from './context/LanguageContext';
import CRTOverlay from './components/CRTOverlay';
import PixelBackground from './components/PixelBackground';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ExperienceSection from './components/ExperienceSection';
import ProjectsSection from './components/ProjectsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import './styles/index.css';

function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <LanguageProvider>
      <PixelBackground />
      <CRTOverlay />
      
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      
      <div style={{ position: 'relative', zIndex: 1, display: showSplash ? 'none' : 'block' }}>
        <Navbar />
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <ContactSection />
        <Footer />
      </div>
    </LanguageProvider>
  );
}

export default App;
