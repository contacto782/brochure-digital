import { motion } from 'motion/react';
import { Globe } from 'lucide-react';
import logo from 'figma:asset/9d6e4baee3e27a8284a702df032be9f1292eba8d.png';
import { Language } from '../App';

interface SplashScreenProps {
  onComplete: () => void;
  language: Language;
  toggleLanguage: () => void;
}

export default function SplashScreen({ onComplete, language, toggleLanguage }: SplashScreenProps) {
  const handleLanguageClick = (lang: Language) => {
    if (language !== lang) {
      toggleLanguage();
    }
    // Pequeño delay para que se vea el cambio antes de abrir
    setTimeout(onComplete, 300);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
    >

      <div className="flex flex-col items-center gap-8">
        {/* Logo con animaciones */}
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ 
            scale: [0.5, 1.1, 1],
            opacity: [0, 1, 1]
          }}
          transition={{ 
            duration: 1.5,
            times: [0, 0.6, 1],
            ease: "easeOut"
          }}
          className="relative"
        >
          <img
            src={logo}
            alt="eHunting LATAM"
            className="w-80 h-auto"
          />
          
          {/* Glow effect */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0] }}
            transition={{ 
              duration: 2,
              delay: 0.5,
              repeat: Infinity,
              repeatDelay: 0.5
            }}
            className="absolute inset-0 bg-orange-500 blur-3xl -z-10"
          />
        </motion.div>

        {/* Tagline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-center"
        >
          <p className="text-gray-400 tracking-widest uppercase text-sm">
            Executive Search
          </p>
          <p className="text-gray-400 tracking-widest uppercase text-sm mt-1">
            & Digital Headhunting
          </p>
        </motion.div>
      </div>

      {/* Language Selection Buttons - Bottom Centered */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 2 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <p className="text-white/60 text-sm tracking-wider uppercase">
          {language === 'es' ? 'Selecciona tu idioma para continuar' : 'Select your language to continue'}
        </p>
        <div className="flex items-center gap-4">
          <button
            onClick={() => handleLanguageClick('es')}
            className="group flex items-center gap-2 px-6 py-3 text-white/80 hover:text-white transition-all duration-300 hover:scale-105"
          >
            <Globe className="w-5 h-5" />
            <span className="text-lg font-medium">ESPAÑOL</span>
          </button>
          
          <div className="w-px h-8 bg-white/20" />
          
          <button
            onClick={() => handleLanguageClick('en')}
            className="group flex items-center gap-2 px-6 py-3 text-white/80 hover:text-white transition-all duration-300 hover:scale-105"
          >
            <Globe className="w-5 h-5" />
            <span className="text-lg font-medium">ENGLISH</span>
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}