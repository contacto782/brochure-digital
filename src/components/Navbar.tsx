import { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language } from '../App';
import logo from 'figma:asset/9d6e4baee3e27a8284a702df032be9f1292eba8d.png';
import ContactModal from './ContactModal';

const getMenuItems = (language: Language) => [
  { label: language === 'es' ? '¿Qué hacemos?' : 'What We Do?', href: '#que-hacemos' },
  { label: language === 'es' ? 'Servicios' : 'Services', href: '#servicios' },
  { label: language === 'es' ? 'Sobre nosotros' : 'About Us', href: '#sobre-nosotros' },
  { label: language === 'es' ? 'Estadísticas' : 'Statistics', href: '#estadisticas' },
  { label: language === 'es' ? 'Metodología' : 'Methodology', href: '#metodologia' },
  { label: language === 'es' ? 'Proceso de selección' : 'Selection Process', href: '#proceso-seleccion' },
  { label: language === 'es' ? 'Clientes' : 'Clients', href: '#clientes' },
  { label: language === 'es' ? 'Historias de impacto' : 'Impact Stories', href: '#historias-impacto' },
  { label: language === 'es' ? 'Equipo' : 'Team', href: '#equipo' },
];

interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
}

export default function Navbar({ language, setLanguage }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setIsMobileMenuOpen(false);
  };

  const toggleLanguage = () => {
    setLanguage(language === 'es' ? 'en' : 'es');
  };

  const menuItems = getMenuItems(language);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled ? 'backdrop-blur-lg bg-black/30' : 'backdrop-blur-md bg-black/20'
        }`}
        style={{
          boxShadow: scrolled ? '0 4px 30px rgba(0, 0, 0, 0.1)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex items-center">
              <img 
                src={logo} 
                alt="eHunting LATAM" 
                className="h-12 w-auto lg:h-16"
              />
            </div>

            {/* Desktop: Language Toggle + CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-3 py-2 text-white/80 hover:text-white transition-all duration-300"
                aria-label="Change language"
              >
                <Globe className="w-4 h-4" />
                <span className="text-sm uppercase">ES | EN</span>
              </button>

              <button
                onClick={() => setIsContactOpen(true)}
                className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-all duration-300 shadow-lg shadow-orange-500/50"
              >
                {language === 'es' ? 'Contáctanos' : 'Contact Us'}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-white/80 hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-y-0 right-0 z-50 w-80 bg-black/95 backdrop-blur-xl lg:hidden overflow-y-auto"
            style={{
              boxShadow: '-10px 0 50px rgba(0, 0, 0, 0.5)',
            }}
          >
            {/* Header Mobile Menu */}
            <div className="flex items-center justify-between p-6 border-b border-cyan-500/20">
              <img 
                src={logo} 
                alt="eHunting LATAM" 
                className="h-10 hidden"
              />
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2 text-white/80 hover:text-white transition-colors"
                aria-label="Close menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation Links */}
            <div className="px-6 py-8 space-y-4">
              {menuItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className="block w-full text-left px-4 py-3 text-white/80 hover:text-cyan-400 hover:bg-white/5 rounded-lg transition-all duration-200"
                >
                  {item.label}
                </button>
              ))}

              {/* Language Toggle Mobile */}
              <div className="pt-4">
                <div className="space-y-3">
                  <div className="text-xs uppercase tracking-wider text-white/40 px-4">
                    {language === 'es' ? 'Idioma' : 'Language'}
                  </div>
                  <div className="px-4">
                    <button
                      type="button"
                      onClick={toggleLanguage}
                      className="w-full flex items-center justify-center gap-2 px-4 py-4 text-white/80 hover:text-white transition-all duration-300"
                    >
                      <Globe className="w-5 h-5" />
                      <span className="font-medium">
                        ES | EN
                      </span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Button Mobile */}
            <div className="p-6 border-t border-cyan-500/20">
              <button
                onClick={() => setIsContactOpen(true)}
                className="block w-full text-center px-6 py-4 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-all duration-300 shadow-lg shadow-orange-500/50"
              >
                {language === 'es' ? 'Contáctanos' : 'Contact Us'}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Contact Modal */}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} language={language} />
    </>
  );
}