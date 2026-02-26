import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Language } from '../App';

function getSections(language: Language) {
  return [
    { id: 'hero', label: 'Hero' },
    { id: 'que-hacemos', label: language === 'es' ? '¿Qué hacemos?' : 'What we do?' },
    { id: 'servicios', label: language === 'es' ? 'Servicios' : 'Services' },
    { id: 'sobre-nosotros', label: language === 'es' ? 'Sobre nosotros' : 'About us' },
    { id: 'estadisticas', label: language === 'es' ? 'Estadísticas' : 'Stats' },
    { id: 'metodologia', label: language === 'es' ? 'Ecosistema Digital' : 'Digital Ecosystem' },
    { id: 'proceso-seleccion', label: language === 'es' ? 'Proceso de selección' : 'Selection process' },
    { id: 'clientes', label: language === 'es' ? 'Clientes' : 'Clients' },
    { id: 'historias-impacto', label: language === 'es' ? 'Historias de impacto' : 'Impact stories' },
    { id: 'equipo', label: language === 'es' ? 'Equipo' : 'Team' },
    { id: 'contacto', label: language === 'es' ? 'Contacto' : 'Contact' },
  ];
}

interface SideNavigationProps {
  language: Language;
}

export default function SideNavigation({ language }: SideNavigationProps) {
  const sections = getSections(language);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i].id);
        if (section) {
          const offsetTop = section.offsetTop;
          if (scrollPosition >= offsetTop) {
            setActiveSection(sections[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="hidden lg:block fixed right-8 top-1/2 -translate-y-1/2 z-30">
      <div className="relative flex flex-col items-center">
        {/* Vertical Line */}
        <div className="absolute top-0 bottom-0 w-[1px] bg-white/25" />

        {/* Navigation Dots */}
        <div className="relative flex flex-col items-center gap-6 py-4">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className="relative group"
                aria-label={`Ir a ${section.label}`}
              >
                {/* Dot */}
                <motion.div
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    isActive ? 'bg-cyan-400' : 'bg-white/60 group-hover:bg-white/90'
                  }`}
                  style={{
                    boxShadow: isActive
                      ? '0 0 12px rgba(0, 224, 255, 0.8), 0 0 24px rgba(0, 224, 255, 0.4)'
                      : 'none',
                  }}
                  animate={{
                    scale: isActive ? 1.3 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                />

                {/* Tooltip */}
                <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                  <div className="bg-black/90 backdrop-blur-sm text-white text-xs px-3 py-1.5 rounded whitespace-nowrap border border-cyan-400/30">
                    {section.label}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}