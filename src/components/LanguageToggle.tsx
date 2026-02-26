import { motion } from 'motion/react';
import { useLanguage } from '../utils/i18n';
import { Globe } from 'lucide-react';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="fixed top-6 right-6 z-[60] flex items-center gap-2"
    >
      {/* Globe Icon */}
      <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20">
        <Globe className="w-5 h-5 text-white/70" />
      </div>

      {/* Language Buttons */}
      <div 
        className="flex items-center gap-1 p-1 rounded-full backdrop-blur-md"
        style={{
          background: 'rgba(255, 255, 255, 0.08)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.3)'
        }}
      >
        <button
          onClick={() => setLanguage('es')}
          className={`
            px-4 py-2 rounded-full text-sm transition-all duration-300
            ${language === 'es' 
              ? 'bg-[#E86B2B] text-white shadow-lg shadow-[#E86B2B]/30' 
              : 'text-white/70 hover:text-white hover:bg-white/5'
            }
          `}
          style={{
            fontFamily: 'Inter, Ubuntu, sans-serif',
            fontWeight: language === 'es' ? 600 : 400
          }}
        >
          ES
        </button>
        <button
          onClick={() => setLanguage('en')}
          className={`
            px-4 py-2 rounded-full text-sm transition-all duration-300
            ${language === 'en' 
              ? 'bg-[#E86B2B] text-white shadow-lg shadow-[#E86B2B]/30' 
              : 'text-white/70 hover:text-white hover:bg-white/5'
            }
          `}
          style={{
            fontFamily: 'Inter, Ubuntu, sans-serif',
            fontWeight: language === 'en' ? 600 : 400
          }}
        >
          EN
        </button>
      </div>
    </motion.div>
  );
}
