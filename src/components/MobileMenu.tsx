import { useState } from 'react';
import { Menu, X, Home } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { smoothScrollTo } from '../utils/smoothScroll';

interface NavSection {
  id: string;
  label: string;
}

const sections: NavSection[] = [
  { id: 'hero', label: 'Inicio' },
  { id: 'services', label: 'Nuestros Servicios' },
  { id: 'about', label: 'Sobre Nosotros' },
  { id: 'methodology', label: 'Metodología' },
  { id: 'funnel', label: 'Nuestro Proceso' },
  { id: 'clients', label: 'Clientes' },
  { id: 'stories', label: 'Historias de Impacto' },
  { id: 'team', label: 'Equipo' },
  { id: 'footer', label: 'Contacto' },
];

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    smoothScrollTo(sectionId, 1000);
    setIsOpen(false);
  };

  return (
    <>
      {/* Hamburger Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        onClick={() => setIsOpen(true)}
        className="fixed top-6 right-4 sm:right-6 z-50 lg:hidden w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md"
        style={{
          background: 'rgba(14, 27, 41, 0.9)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
        }}
        aria-label="Abrir menú"
      >
        <Menu className="w-6 h-6 text-white" />
      </motion.button>

      {/* Fullscreen Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[100] lg:hidden"
            style={{
              background: 'linear-gradient(135deg, #0E1B29 0%, #000000 100%)',
            }}
          >
            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-md"
              style={{
                background: 'rgba(232, 107, 43, 0.2)',
                border: '1px solid rgba(232, 107, 43, 0.3)',
              }}
              aria-label="Cerrar menú"
            >
              <X className="w-6 h-6 text-white" />
            </button>

            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="absolute top-6 left-6"
            >
              <ImageWithFallback 
                src="figma:asset/13e24ae9e68e876e0d5e09ec57f524cca067b95e.png"
                alt="eHunting LATAM Logo" 
                className="h-8"
              />
            </motion.div>

            {/* Navigation Menu */}
            <div className="flex flex-col items-center justify-center h-full px-6">
              <motion.nav
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="flex flex-col items-center gap-2 w-full max-w-sm"
              >
                {sections.map((section, index) => (
                  <motion.button
                    key={section.id}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                    onClick={() => scrollToSection(section.id)}
                    className="w-full py-4 px-6 rounded-xl transition-all duration-300 flex items-center gap-3"
                    style={{
                      background: 'rgba(255, 255, 255, 0.03)',
                      border: '1px solid rgba(255, 255, 255, 0.05)',
                      color: '#FFFFFF',
                      fontFamily: 'Inter, Ubuntu, sans-serif',
                      fontSize: section.id === 'hero' ? '1rem' : '0.95rem',
                      fontWeight: section.id === 'hero' ? 600 : 400,
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(232, 107, 43, 0.1)';
                      e.currentTarget.style.borderColor = 'rgba(232, 107, 43, 0.3)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'rgba(255, 255, 255, 0.03)';
                      e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.05)';
                    }}
                  >
                    {section.id === 'hero' && (
                      <Home className="w-4 h-4" style={{ color: '#E86B2B' }} />
                    )}
                    <span className="flex-1 text-left">{section.label}</span>
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        backgroundColor: section.id === 'hero' ? '#E86B2B' : 'rgba(255, 255, 255, 0.2)',
                      }}
                    />
                  </motion.button>
                ))}
              </motion.nav>

              {/* CTA Button */}
              <motion.a
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                href="https://ehlatam.com/contacto/"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 px-10 py-4 rounded-full transition-all duration-300"
                style={{
                  background: '#E86B2B',
                  color: '#FFFFFF',
                  fontFamily: 'Inter, Ubuntu, sans-serif',
                  fontWeight: 600,
                  fontSize: '1rem',
                  boxShadow: '0 0 0px rgba(232, 107, 43, 0)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#F07E41';
                  e.currentTarget.style.boxShadow = '0 0 20px rgba(240, 126, 65, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = '#E86B2B';
                  e.currentTarget.style.boxShadow = '0 0 0px rgba(232, 107, 43, 0)';
                }}
              >
                Contáctanos
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
