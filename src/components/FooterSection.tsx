import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Facebook, Instagram, Linkedin, Mail } from 'lucide-react';
import { Language } from '../App';

// TikTok icon custom (Lucide doesn't have it)
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    className={className}
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

interface FooterSectionProps {
  language: Language;
  onPrivacyClick: () => void;
}

export function FooterSection({ language, onPrivacyClick }: FooterSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const socialLinks = [
    {
      icon: Facebook,
      label: 'eHunting Latam',
      href: 'https://www.facebook.com/ehuntinglatam',
    },
    {
      icon: TikTokIcon,
      label: '@eHuntingLatam',
      href: 'https://www.tiktok.com/@ehuntinglatam',
    },
    {
      icon: Instagram,
      label: '@ehunting.latam',
      href: 'https://www.instagram.com/ehunting.latam',
    },
    {
      icon: Linkedin,
      label: 'eHunting Latam',
      href: 'https://www.linkedin.com/company/ehunting-latam',
    },
    {
      icon: Mail,
      label: 'contacto@ehlatam.com',
      href: 'mailto:contacto@ehlatam.com',
    },
  ];

  return (
    <footer 
      id="contacto"
      ref={ref} 
      className="relative py-16 md:pt-30 md:pb-30 overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #00111C, #041F2B)',
      }}
    >
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center justify-center space-y-10 md:space-y-12">
          
          {/* Botón Principal */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="w-full flex justify-center"
          >
            <a
              href="https://ehlatam.com/contacto/"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center px-10 py-4 md:px-12 md:py-5 bg-orange-500 hover:bg-orange-600 rounded-full text-white transition-all duration-300 hover:scale-105"
            >
              <span className="text-base md:text-lg tracking-wide">
                {language === 'es' ? 'Contáctanos' : 'Contact us'}
              </span>
            </a>
          </motion.div>

          {/* Redes Sociales */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full"
          >
            <div className="flex flex-wrap items-center justify-center gap-6 md:gap-8 lg:gap-10">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                const isEmail = social.href.startsWith('mailto:');
                
                // Para el correo, usar div estático sin enlace
                if (isEmail) {
                  return (
                    <motion.div
                      key={index}
                      className="flex items-center gap-3"
                      initial={{ opacity: 0, y: 20 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    >
                      <Icon 
                        className="w-6 h-6 md:w-7 md:h-7 text-white" 
                        strokeWidth={1.5}
                      />
                      <span 
                        className="text-sm md:text-base text-white"
                        style={{ opacity: 0.7 }}
                      >
                        {social.label}
                      </span>
                    </motion.div>
                  );
                }
                
                // Para redes sociales, mantener el enlace
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 transition-all duration-300"
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                  >
                    <Icon 
                      className="w-6 h-6 md:w-7 md:h-7 text-white transition-all duration-300 group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]" 
                      strokeWidth={1.5}
                    />
                    <span 
                      className="text-sm md:text-base text-white transition-all duration-300 group-hover:text-cyan-300"
                      style={{ opacity: 0.7 }}
                    >
                      {social.label}
                    </span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Separador sutil */}
          <motion.div
            className="w-full max-w-2xl h-px"
            style={{
              background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.1), transparent)',
            }}
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ delay: 0.8, duration: 0.8 }}
          />

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 1, duration: 0.6 }}
            className="text-center"
          >
            <p className="text-white text-xs md:text-sm" style={{ opacity: 0.5 }}>
              © {new Date().getFullYear()} eHunting LATAM. Todos los derechos reservados.
            </p>
            <a
              href="/politica-de-privacidad"
              target="_self"
              aria-label="Ver política de privacidad de eHunting LATAM"
              className="block mt-2 text-[11px] md:text-xs text-white/60 hover:text-white hover:underline transition-colors duration-300"
              onClick={(e) => {
                e.preventDefault();
                onPrivacyClick();
              }}
            >
              Política de privacidad
            </a>
          </motion.div>

        </div>
      </div>
    </footer>
  );
}