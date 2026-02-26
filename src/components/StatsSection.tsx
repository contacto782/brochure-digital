import { motion } from 'motion/react';
import { Calendar, Briefcase, Map, ThumbsUp, TrendingUp } from 'lucide-react';
import { useRef, useEffect, useState } from 'react';
import { Language } from '../App';
import { translations } from '../utils/translations';

interface StatsSectionProps {
  language: Language;
}

export default function StatsSection({ language }: StatsSectionProps) {
  const t = translations[language].metrics;
  
  const statsData = [
    {
      icon: Calendar,
      number: '+14',
      subtitle: t.items[0].label,
      neonColor: '#00E8FF',
      delay: 0.1
    },
    {
      icon: Briefcase,
      number: '+2150',
      subtitle: t.items[1].label,
      neonColor: '#006CFF',
      delay: 0.2
    },
    {
      icon: Map,
      number: '+10',
      subtitle: t.items[2].label,
      neonColor: '#D400FF',
      delay: 0.3
    },
    {
      icon: ThumbsUp,
      number: '98%',
      subtitle: t.items[3].label,
      neonColor: '#00E8FF',
      delay: 0.4
    },
    {
      icon: TrendingUp,
      number: '99%',
      subtitle: t.items[4].label,
      neonColor: '#D400FF',
      delay: 0.5
    }
  ];
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Auto-scroll infinito solo en mobile
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container || !isMobile) return;

    // Pequeño delay para asegurar que el DOM esté listo
    const timeoutId = setTimeout(() => {
      let animationFrameId: number;
      
      const autoScroll = () => {
        if (!container) return;
        
        // Scroll continuo suave
        container.scrollLeft += 1;
        
        // Calcular el punto de reset (cuando llegamos al final del primer set)
        const itemWidth = 130; // w-24 (96px) + gap-6 (24px) + margen extra
        const resetPoint = itemWidth * statsData.length;
        
        // Si pasamos el primer set completo, reseteamos al inicio instantáneamente
        if (container.scrollLeft >= resetPoint) {
          container.scrollLeft = 0;
        }
        
        animationFrameId = requestAnimationFrame(autoScroll);
      };

      animationFrameId = requestAnimationFrame(autoScroll);

      // Cleanup cuando el componente se desmonte o cambie isMobile
      return () => {
        if (animationFrameId) cancelAnimationFrame(animationFrameId);
      };
    }, 500);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [isMobile]);

  // Triplicar el array solo en mobile para efecto infinito
  const displayData = isMobile 
    ? [...statsData, ...statsData, ...statsData] 
    : statsData;

  return (
    <section id="estadisticas" className="relative flex flex-col items-center justify-center w-full px-6 py-16 md:py-20 overflow-hidden">
      <div className="container mx-auto px-0 sm:px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Fila horizontal de círculos tecnológicos */}
          <div 
            ref={scrollContainerRef}
            className="flex md:grid overflow-x-auto md:overflow-x-visible md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-10 lg:gap-12 items-center justify-items-center py-12 md:py-0 md:snap-none -mx-6 md:mx-0"
            style={{
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
              WebkitOverflowScrolling: 'touch'
            }}
          >
            {displayData.map((stat, index) => {
              const Icon = stat.icon;
              const neonColor = stat.neonColor;
              
              // Convertir hex a rgba para el glow
              const hexToRgba = (hex: string, alpha: number) => {
                const r = parseInt(hex.slice(1, 3), 16);
                const g = parseInt(hex.slice(3, 5), 16);
                const b = parseInt(hex.slice(5, 7), 16);
                return `rgba(${r}, ${g}, ${b}, ${alpha})`;
              };
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: stat.delay,
                    ease: "easeOut"
                  }}
                  viewport={{ once: true, margin: "-100px" }}
                  whileHover={{ scale: 1.05, transition: { duration: 0.3 } }}
                  className={`group flex flex-col items-center flex-shrink-0 md:snap-center ${index === 0 ? 'pl-6 md:pl-0' : ''}`}
                >
                  {/* Círculo tecnológico con efecto neón intenso */}
                  <div className="relative w-24 h-24 md:w-44 md:h-44 lg:w-[170px] lg:h-[170px]">
                    {/* Halo/glow exterior expandido intenso */}
                    <div 
                      className="absolute inset-0 rounded-full blur-2xl md:blur-3xl transition-all duration-500 group-hover:blur-[40px] md:group-hover:blur-[50px]"
                      style={{
                        background: `radial-gradient(circle, ${hexToRgba(neonColor, 0.6)} 0%, ${hexToRgba(neonColor, 0.3)} 40%, transparent 70%)`,
                        transform: 'scale(1.6)',
                        opacity: 0.8
                      }}
                    />
                    
                    {/* Borde exterior difuminado */}
                    <div 
                      className="absolute inset-0 rounded-full blur-md transition-all duration-500"
                      style={{
                        background: `conic-gradient(from 0deg, ${neonColor}, ${hexToRgba(neonColor, 0.5)}, ${neonColor})`,
                        transform: 'scale(1.08)',
                        opacity: 0.6
                      }}
                    />
                    
                    {/* Anillo neón exterior con efecto de rotación visual */}
                    <div 
                      className="absolute inset-0 rounded-full p-[2px] md:p-[2.5px] transition-all duration-500 group-hover:p-[2.5px] md:group-hover:p-[3px]"
                      style={{
                        background: `conic-gradient(from 0deg, ${neonColor}, ${hexToRgba(neonColor, 0.6)}, ${neonColor}, ${hexToRgba(neonColor, 0.6)}, ${neonColor})`,
                        opacity: 1
                      }}
                    >
                      {/* Borde interior brillante */}
                      <div className="w-full h-full rounded-full p-[1px] md:p-[1.5px]" style={{ background: neonColor }}>
                        {/* Círculo interior muy oscuro con textura luminosa */}
                        <div 
                          className="w-full h-full rounded-full backdrop-blur-xl border border-white/5 relative overflow-hidden"
                          style={{ 
                            backgroundColor: '#050B12'
                          }}
                        >
                          {/* Textura luminosa sutil */}
                          <div 
                            className="absolute inset-0 opacity-10"
                            style={{
                              background: `radial-gradient(circle at 30% 30%, ${hexToRgba(neonColor, 0.4)} 0%, transparent 50%)`
                            }}
                          />
                          
                          {/* Contenido del círculo */}
                          <div className="relative h-full flex flex-col items-center justify-center">
                            {/* Ícono pequeño arriba - versión neon lineal */}
                            <motion.div
                              whileHover={{ scale: 1.15 }}
                              transition={{ duration: 0.3 }}
                              className="mb-1 md:mb-2"
                              style={{
                                filter: `drop-shadow(0 0 8px ${hexToRgba(neonColor, 0.8)})`
                              }}
                            >
                              <Icon 
                                className="w-5 h-5 md:w-7 md:h-7"
                                strokeWidth={1.8}
                                style={{ color: neonColor }}
                              />
                            </motion.div>

                            {/* Número grande al centro - blanco puro */}
                            <div 
                              className="text-xl md:text-4xl tracking-tight"
                              style={{
                                fontFamily: "'Inter', 'Helvetica Neue', 'Henderson BCG Sans', sans-serif",
                                fontWeight: 700,
                                color: '#FFFFFF',
                                textShadow: `0 0 20px ${hexToRgba(neonColor, 0.5)}, 0 0 10px ${hexToRgba(neonColor, 0.3)}`
                              }}
                            >
                              {stat.number}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Texto descriptivo debajo - gris claro */}
                  <div 
                    className="text-center text-xs md:text-base leading-tight mt-3 md:mt-4 max-w-[100px] md:max-w-[140px]"
                    style={{
                      fontFamily: "'Inter', 'Helvetica Neue', 'Henderson BCG Sans', sans-serif",
                      fontWeight: 400,
                      color: '#CCCCCC'
                    }}
                  >
                    {stat.subtitle}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}