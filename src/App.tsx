import { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import Navbar from './components/Navbar';
import SideNavigation from './components/SideNavigation';
import HeroSection from './components/HeroSection';
import AboutWhatWeDo from './components/AboutWhatWeDo';
import ServicesSection from './components/ServicesSection';
import AboutSection from './components/AboutSection';
import StatsSection from './components/StatsSection';
import MethodologySection from './components/MethodologySection';
import SelectionProcessSection from './components/SelectionProcessSection';
import TrustedClientsSection from './components/TrustedClientsSection';
import ImpactStoriesSection from './components/ImpactStoriesSection';
import TeamSection from './components/TeamSection';
import { FooterSection } from './components/FooterSection';
import PrivacyPolicyPage from './components/PrivacyPolicyPage';

export type Language = 'es' | 'en';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [language, setLanguage] = useState<Language>('es');
  const [showPrivacyPolicy, setShowPrivacyPolicy] = useState(false);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'es' ? 'en' : 'es');
  };

  const handleShowPrivacyPolicy = () => {
    setShowPrivacyPolicy(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackFromPrivacy = () => {
    setShowPrivacyPolicy(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {showSplash ? (
        <SplashScreen 
          onComplete={() => setShowSplash(false)} 
          language={language}
          toggleLanguage={toggleLanguage}
        />
      ) : showPrivacyPolicy ? (
        <PrivacyPolicyPage 
          language={language} 
          onBack={handleBackFromPrivacy}
        />
      ) : (
        <div className="relative bg-gradient-to-b from-black via-[#0a0a0a] to-black min-h-screen">
          {/* Navbar */}
          <Navbar language={language} setLanguage={setLanguage} />
        
        {/* Side Navigation */}
        <SideNavigation language={language} />
        
        {/* Fondo global uniforme para toda la página */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute bg-[rgba(0,230,255,0.06)] blur-3xl filter left-[20%] opacity-50 rounded-full w-[500px] h-[500px] top-[10%]" />
          <div className="absolute bg-[rgba(173,70,255,0.06)] blur-3xl filter left-[60%] opacity-40 rounded-full w-[500px] h-[500px] top-[5%]" />
          <div className="absolute bg-[rgba(0,230,255,0.05)] blur-3xl filter right-[15%] opacity-45 rounded-full w-[500px] h-[500px] top-[35%]" />
          <div className="absolute bg-[rgba(173,70,255,0.05)] blur-3xl filter left-[25%] opacity-40 rounded-full w-[500px] h-[500px] top-[60%]" />
          <div className="absolute bg-[rgba(0,230,255,0.04)] blur-3xl filter right-[30%] opacity-35 rounded-full w-[500px] h-[500px] top-[85%]" />
          <div className="absolute bg-[rgba(173,70,255,0.04)] blur-3xl filter left-[10%] opacity-30 rounded-full w-[500px] h-[500px] top-[110%]" />
          <div className="absolute bg-[rgba(0,230,255,0.04)] blur-3xl filter right-[20%] opacity-35 rounded-full w-[500px] h-[500px] top-[135%]" />
        </div>

        <HeroSection language={language} />
        <AboutWhatWeDo language={language} />
        <ServicesSection language={language} />
        <AboutSection language={language} />
        <StatsSection language={language} />
        <MethodologySection language={language} />
        <SelectionProcessSection language={language} />
        <TrustedClientsSection language={language} />
        <ImpactStoriesSection language={language} />
        <TeamSection language={language} />
        <FooterSection language={language} onPrivacyClick={handleShowPrivacyPolicy} />
        </div>
      )}
    </>
  );
}