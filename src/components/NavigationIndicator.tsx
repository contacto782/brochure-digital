import { useState, useEffect } from 'react';
import { Home } from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';
import { smoothScrollTo } from '../utils/smoothScroll';

interface NavSection {
  id: string;
  label: string;
  isHome?: boolean;
}

const sections: NavSection[] = [
  { id: 'hero', label: 'Inicio', isHome: true },
  { id: 'services', label: 'Nuestros Servicios' },
  { id: 'about', label: 'Sobre Nosotros' },
  { id: 'methodology', label: 'Metodología' },
  { id: 'funnel', label: 'Nuestro Proceso de Selección' },
  { id: 'clients', label: 'Confían en nosotros' },
  { id: 'stories', label: 'Casos de Éxito' },
  { id: 'team', label: 'EQUIPO' },
  { id: 'footer', label: 'Conversemos' },
];

export function NavigationIndicator() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    smoothScrollTo(sectionId, 1000);
  };

  return (
    <TooltipProvider delayDuration={200}>
      <nav
        className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col items-center gap-0"
        aria-label="Navegación de secciones"
      >
        {/* Línea vertical */}
        <div
          className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px]"
          style={{
            background: 'rgba(255, 255, 255, 0.2)',
          }}
        />

        {/* Navegación */}
        <div className="relative flex flex-col items-center gap-6 py-6">
          {sections.map((section) => {
            const isActive = activeSection === section.id;
            
            return (
              <Tooltip key={section.id}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => scrollToSection(section.id)}
                    className="relative group transition-all duration-300"
                    aria-label={`Ir a ${section.label}`}
                  >
                    {section.isHome ? (
                      // Ícono de Home
                      <div
                        className="w-5 h-5 flex items-center justify-center transition-all duration-300"
                        style={{
                          color: isActive ? '#E86B2B' : '#FFFFFF',
                        }}
                      >
                        <Home className="w-4 h-4" />
                      </div>
                    ) : (
                      // Punto circular
                      <div
                        className="w-3 h-3 rounded-full transition-all duration-300"
                        style={{
                          backgroundColor: isActive ? '#E86B2B' : '#FFFFFF',
                          transform: isActive ? 'scale(1.4)' : 'scale(1)',
                          boxShadow: isActive
                            ? '0 0 12px rgba(232, 107, 43, 0.6)'
                            : '0 0 0px rgba(255, 255, 255, 0)',
                        }}
                      />
                    )}
                  </button>
                </TooltipTrigger>
                <TooltipContent side="left" className="bg-gray-900 border-gray-700">
                  <p
                    style={{
                      color: '#FFFFFF',
                      fontFamily: 'Inter, Ubuntu, sans-serif',
                      fontSize: '0.875rem',
                    }}
                  >
                    {section.label}
                  </p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </nav>
    </TooltipProvider>
  );
}