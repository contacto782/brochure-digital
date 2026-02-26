import { motion, useInView } from 'motion/react';
import { useRef } from 'react';
import { smoothScrollTo } from '../utils/smoothScroll';
import { useLanguage } from '../utils/i18n';
import { ImageWithFallback } from './figma/ImageWithFallback';
import globeImage from 'figma:asset/7d5d7b1d0e79cbf53680ffda57733c55249da209.png';

interface PurposeSectionProps {
  onCTAClick?: () => void;
}

// Fallback SVG Component
function FallbackVisual() {
  return (
    <motion.div
      animate={{
        y: [0, -20, 0],
        rotateZ: [0, 5, 0],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      className="relative w-full h-full"
    >
    </motion.div>
  );
}

export function PurposeSection({ onCTAClick }: PurposeSectionProps) {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const scrollToServices = () => {
    smoothScrollTo('services', 1000);
  };

  const handleCTAClick = () => {
    if (onCTAClick) {
      onCTAClick();
    } else {
      scrollToServices();
    }
  };

  return (
    <section 
      ref={ref}
      className="relative min-h-screen flex items-center px-6 sm:px-8 lg:px-12 overflow-hidden"
      style={{
        background: 'radial-gradient(circle at 30% 50%, #0E1B29 0%, #000000 70%)'
      }}
    >
      {/* Radial glow effects - optimized */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#667EEA]/20 rounded-full blur-2xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-[#E86B2B]/10 rounded-full blur-2xl"></div>
      </div>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto w-full relative z-10 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center py-16 sm:py-20">
        
        {/* Left Column - Text Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="space-y-6 md:space-y-8"
        >
          {/* Preheading */}
          <p 
            className="text-white uppercase tracking-[0.2em] opacity-80"
            style={{ fontFamily: 'Inter, Ubuntu, sans-serif' }}
          >
            {t.purpose.preheading}
          </p>

          {/* Hero Title */}
          <h2 className="text-[rgb(249,138,62)] uppercase tracking-wider text-3xl sm:text-4xl md:text-[32px] font-bold font-[Ubuntu]">
            {t.purpose.title}
          </h2>

          {/* Subtext */}
          <div className="space-y-4 max-w-xl">
            <p 
              className="text-white text-base sm:text-lg md:text-xl opacity-90 leading-relaxed"
              style={{ fontFamily: 'Inter, Ubuntu, sans-serif' }}
            >
              {t.purpose.paragraph1}
            </p>
            <p 
              className="text-white text-base sm:text-lg md:text-xl opacity-90 leading-relaxed"
              style={{ fontFamily: 'Inter, Ubuntu, sans-serif' }}
            >
              {t.purpose.paragraph2}
            </p>
          </div>

          {/* CTA Button */}
          <div className="pt-4">
            <button
              onClick={handleCTAClick}
              className="group relative bg-[#E86B2B] text-white px-10 sm:px-12 py-4 sm:py-5 text-base sm:text-lg rounded-xl overflow-hidden transition-all duration-300 hover:bg-[#FF7A3D] hover:shadow-[0_0_30px_rgba(232,107,43,0.4)]"
              style={{ fontFamily: 'Inter, Ubuntu, sans-serif' }}
            >
              <span className="relative z-10">
                {t.purpose.cta}
              </span>
              
              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-700"></div>
            </button>
          </div>
        </motion.div>

        {/* Right Column - 3D Visual Element */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="relative flex items-center justify-center lg:justify-end mt-8 lg:mt-0"
        >
          {/* 3D Visual Element */}
          <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] md:w-[500px] md:h-[500px] lg:w-[600px] lg:h-[600px]">
            <motion.div
              animate={{
                y: [0, -20, 0],
                rotateZ: [0, 5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="relative w-full h-full"
            >
              <img
                src={globeImage}
                alt="Globo terráqueo representando conexiones globales de LATAM"
                className="w-full h-full object-contain"
                style={{
                  filter: 'drop-shadow(0 0 40px rgba(102, 126, 234, 0.4))',
                }}
              />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <p className="text-white/50 text-xs uppercase tracking-wider" style={{ fontFamily: 'Inter, Ubuntu, sans-serif' }}>
          {t.purpose.scroll}
        </p>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent"
        ></motion.div>
      </motion.div>

      {/* Bottom fade effect */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </section>
  );
}
