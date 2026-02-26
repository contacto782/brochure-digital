import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Language } from '../App';
import { translations } from '../utils/translations';

interface AboutWhatWeDoProps {
  language: Language;
}

export default function AboutWhatWeDo({ language }: AboutWhatWeDoProps) {
  const [showModal, setShowModal] = useState(false);
  const t = translations[language].whatWeDo;

  return (
    <section id="que-hacemos" className="relative w-full h-auto overflow-hidden">
      {/* Video de fondo */}
      <div className="relative w-full h-auto md:h-[100vh] overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="w-full h-auto object-cover scale-150 md:absolute md:top-0 md:left-0 md:w-full md:h-full md:scale-100"
        >
          <source src="./mundo.mp4" type="video/mp4" />
        </video>
        
        {/* Overlay oscuro para mejorar legibilidad del texto */}
        <div className="absolute inset-0 bg-black/30 pointer-events-none" />
      </div>
      
      {/* Contenido del texto - Posicionado en la parte inferior */}
      <div className="absolute bottom-0 left-0 w-full px-6 pb-16 sm:pb-24 md:pb-32 z-10">
        <div className="max-w-7xl mx-auto">
          {/* MOBILE: CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="sm:hidden"
          >
            <button 
              onClick={() => setShowModal(true)}
              className="group bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-full inline-flex items-center gap-2 transition-all duration-300 hover:scale-105 text-sm"
            >
              {t.preheading}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          {/* DESKTOP: Contenido completo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="max-w-2xl hidden sm:block"
          >
            {/* Label superior */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-cyan-400 mb-2 sm:mb-4 tracking-wider uppercase text-base sm:text-xl md:text-2xl lg:text-3xl"
            >
              {t.preheading}
            </motion.p>

            {/* Título */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-white mb-4 sm:mb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight"
            >
              {t.title}
            </motion.h2>

            {/* Descripción */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="space-y-3 sm:space-y-4 mb-6 sm:mb-8"
            >
              <p className="text-gray-200 text-sm sm:text-base md:text-lg">
                {t.paragraph1}
              </p>
              <p className="text-gray-200 text-sm sm:text-base md:text-lg">
                {t.paragraph2}
              </p>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              viewport={{ once: true }}
            >
              <button 
                onClick={() => {
                  // Solo hacer scroll en desktop (md y superiores)
                  if (window.innerWidth >= 768) {
                    document.getElementById('servicios')?.scrollIntoView({ 
                      behavior: 'smooth',
                      block: 'start'
                    });
                  }
                }}
                className="group bg-cyan-500 hover:bg-cyan-600 text-white px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 md:py-4 rounded-full inline-flex items-center gap-2 transition-all duration-300 hover:scale-105 text-xs sm:text-sm md:text-base"
              >
                {t.cta}
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* MOBILE MODAL */}
      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 sm:hidden"
          onClick={() => setShowModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="bg-gradient-to-br from-gray-900 to-black border border-cyan-500/30 rounded-2xl p-6 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4">
              <p className="text-cyan-400 text-sm tracking-wider uppercase mb-3">
                {t.preheading}
              </p>
              <h2 className="text-white text-xl mb-4 leading-tight">
                {t.title}
              </h2>
              <div className="space-y-3 mb-6">
                <p className="text-gray-200 text-sm">
                  {t.paragraph1}
                </p>
                <p className="text-gray-200 text-sm">
                  {t.paragraph2}
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowModal(false)}
              className="w-full bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded-full transition-all duration-300"
            >
              {t.close}
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}