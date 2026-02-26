import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Language } from '../App';
import { translations } from '../utils/translations';

interface HeroSectionProps {
  language: Language;
}

export default function HeroSection({ language }: HeroSectionProps) {
  const t = translations[language].hero;

  return (
    <section className="relative w-full px-6 pt-20 pb-16 min-h-[700px] md:min-h-screen flex flex-col items-center justify-start md:justify-center overflow-hidden bg-black">
      {/* Video de fondo */}
      <video
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/header.mp4" type="video/mp4" />
      </video>

      {/* Overlay oscuro para legibilidad del texto */}
      <div className="absolute inset-0 bg-black/50" />
      
      {/* Overlay decorativo */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-transparent to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-5xl mx-auto text-center mt-20 md:mt-16">
          {/* Título principal */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-white mb-6 text-2xl md:text-4xl lg:text-5xl leading-tight"
            style={{ textShadow: '0 4px 20px rgba(0, 0, 0, 0.8), 0 2px 8px rgba(0, 0, 0, 0.6)' }}
          >
            {language === 'es' ? (
              <>
                Impulsamos el éxito de tu empresa conectándote con{' '}
                <span className="text-cyan-400" style={{ textShadow: '0 4px 20px rgba(0, 224, 255, 0.5), 0 2px 8px rgba(0, 0, 0, 0.6)' }}>líderes y profesionales excepcionales</span>{' '}
                en IT & Digital
              </>
            ) : (
              <>
                We boost your company's success by connecting you with{' '}
                <span className="text-cyan-400" style={{ textShadow: '0 4px 20px rgba(0, 224, 255, 0.5), 0 2px 8px rgba(0, 0, 0, 0.6)' }}>exceptional leaders and professionals</span>{' '}
                in IT & Digital
              </>
            )}
          </motion.h1>

          {/* Subtítulo */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-cyan-400 mb-12 max-w-3xl mx-auto text-xl md:text-2xl"
            style={{ textShadow: '0 4px 20px rgba(0, 224, 255, 0.5), 0 2px 8px rgba(0, 0, 0, 0.6)' }}
          >
            {t.subtitle}
          </motion.p>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="relative z-50"
          >
            <button 
              onClick={() => {
                const isMobile = window.innerWidth < 768;
                const targetId = isMobile ? 'metodologia' : 'que-hacemos';
                const element = document.getElementById(targetId);
                
                if (element) {
                  window.scrollTo({
                    top: element.offsetTop,
                    behavior: 'smooth'
                  });
                }
              }}
              className="group bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 md:px-8 md:py-4 rounded-full inline-flex items-center gap-2 transition-all duration-300 hover:scale-105 text-base shadow-lg shadow-orange-500/50 touch-manipulation cursor-pointer relative z-50"
            >
              <span className="sm:hidden">
                {language === 'es' ? 'Descubre cómo lo hacemos' : 'Discover how we do it'}
              </span>
              <span className="hidden sm:inline">
                {t.cta}
              </span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* Elementos decorativos */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.1, scale: 1 }}
            transition={{ duration: 2, delay: 1 }}
            className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500 rounded-full blur-[120px] pointer-events-none"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 0.05, scale: 1 }}
            transition={{ duration: 2, delay: 1.2 }}
            className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-600 rounded-full blur-[120px] pointer-events-none"
          />
        </div>
      </div>

      {/* Indicador scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-orange-500/50 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-orange-500 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}