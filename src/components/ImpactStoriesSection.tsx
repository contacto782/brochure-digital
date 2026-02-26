import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Language } from '../App';
import { translations } from '../utils/translations';
import mccannLogo from 'figma:asset/f8d007e233f399dbf50f49d14f245961be6cff1a.png';
import femsaLogo from 'figma:asset/2d8f8187623034a82783d83c70124ceb510152a5.png';
import nestleLogo from 'figma:asset/10268ff125c9a18fcece344dec836568cec2b6ca.png';

interface Story {
  avatar: string;
  logo?: string;
  glowColor: string;
  gradientFrom: string;
  gradientTo: string;
  company: string;
  project: string;
  projectDescription: string[];
  results: string[];
  content: string[];
}

function getStories(language: 'es' | 'en'): Story[] {
  const t = translations[language].stories.items;
  const logos = [mccannLogo, femsaLogo, nestleLogo];
  const avatars = ['GM', 'FE', 'NE'];
  const glowColors = [
    'rgba(0, 224, 255, 0.3)',
    'rgba(249, 115, 22, 0.3)',
    'rgba(0, 224, 255, 0.3)'
  ];
  const gradients = [
    { from: 'rgba(6, 182, 212, 0.75)', to: 'rgba(249, 115, 22, 0.75)' },
    { from: 'rgba(249, 115, 22, 0.75)', to: 'rgba(6, 182, 212, 0.75)' },
    { from: 'rgba(6, 182, 212, 0.75)', to: 'rgba(249, 115, 22, 0.75)' }
  ];

  return t.map((item, index) => ({
    avatar: avatars[index],
    logo: logos[index],
    glowColor: glowColors[index],
    gradientFrom: gradients[index].from,
    gradientTo: gradients[index].to,
    company: item.title,
    project: item.subtitle,
    projectDescription: item.projectDescription,
    results: item.results,
    content: item.content
  }));
}

interface ImpactStoriesSectionProps {
  language: Language;
}

export default function ImpactStoriesSection({ language }: ImpactStoriesSectionProps) {
  const t = translations[language].stories;
  const stories = getStories(language);
  
  const [activeIndex, setActiveIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);



  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % stories.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + stories.length) % stories.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      // Swipe left - next slide
      nextSlide();
    }
    if (touchEnd - touchStart > 75) {
      // Swipe right - prev slide
      prevSlide();
    }
  };

  return (
    <section id="historias-impacto" className="relative w-full flex flex-col items-center px-6 pt-20 pb-16 md:pt-30 md:pb-30 justify-center bg-gradient-to-b from-black via-[#0a0a0a] to-[#1a1a1a] overflow-hidden">
      
      {/* Contenedor principal */}
      <div className="max-w-6xl mx-auto w-full flex flex-col items-center">
        
        {/* Encabezado */}
        <div className="text-center mb-8 md:mb-16 space-y-4">
          {/* Label Superior */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-cyan-400 tracking-wider uppercase text-2xl md:text-3xl"
          >
            {t.title.toUpperCase()}
          </motion.p>

          {/* Subtítulo */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="text-white text-lg max-w-2xl mx-auto"
          >
            {t.subtitle}
          </motion.p>
        </div>

        {/* Carrusel Container */}
        <div className="relative w-full max-w-5xl">
          
          {/* Botón Anterior */}
          <button
            onClick={prevSlide}
            className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-20 bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 rounded-full p-3 transition-all duration-300 hover:scale-110"
            aria-label="Anterior"
          >
            <ChevronLeft className="w-6 h-6 text-cyan-400" />
          </button>

          {/* Botón Siguiente */}
          <button
            onClick={nextSlide}
            className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-20 bg-white/5 hover:bg-white/10 backdrop-blur-sm border border-white/10 rounded-full p-3 transition-all duration-300 hover:scale-110"
            aria-label="Siguiente"
          >
            <ChevronRight className="w-6 h-6 text-cyan-400" />
          </button>

          {/* Cards del Carrusel */}
          <div 
            className="relative min-h-[500px] md:min-h-[500px] flex items-start md:items-center justify-center"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Indicador visual de swipe en mobile - card siguiente preview */}
            <div className="md:hidden absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-0 pointer-events-none">
              <motion.div
                animate={{
                  x: [0, 10, 0],
                  opacity: [0.3, 0.5, 0.3]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="w-8 h-24 rounded-l-lg"
                style={{
                  background: `linear-gradient(90deg, transparent, ${stories[(activeIndex + 1) % stories.length].glowColor.replace('0.3', '0.2')})`,
                  boxShadow: `0 0 20px ${stories[(activeIndex + 1) % stories.length].glowColor}`
                }}
              />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ 
                  duration: 0.5,
                  ease: [0.43, 0.13, 0.23, 0.96]
                }}
                className="relative w-full overflow-hidden"
              >
                {/* Contenedor con borde gradiente */}
                <div className="relative p-[1px] rounded-[24px]"
                  style={{
                    background: `linear-gradient(135deg, ${stories[activeIndex].glowColor.replace('0.3', '0.5')}, ${stories[activeIndex].glowColor.replace('0.3', '0.2')})`
                  }}
                >
                  {/* Card interior */}
                  <div 
                    className="relative rounded-[23px] p-6 md:p-10 overflow-hidden"
                    style={{
                      background: 'linear-gradient(135deg, rgba(10, 10, 10, 0.95) 0%, rgba(20, 20, 20, 0.95) 100%)',
                      boxShadow: `0 20px 60px rgba(0, 0, 0, 0.6), 0 0 40px ${stories[activeIndex].glowColor}`
                    }}
                  >
                    {/* Degradado de fondo decorativo */}
                    <div 
                      className="absolute top-0 right-0 w-[400px] h-[400px] opacity-20 blur-[100px] pointer-events-none"
                      style={{
                        background: `radial-gradient(circle, ${stories[activeIndex].gradientFrom} 0%, transparent 70%)`
                      }}
                    />
                    <div 
                      className="absolute bottom-0 left-0 w-[350px] h-[350px] opacity-15 blur-[100px] pointer-events-none"
                      style={{
                        background: `radial-gradient(circle, ${stories[activeIndex].gradientTo} 0%, transparent 70%)`
                      }}
                    />

                    {/* Contenido */}
                    <div className="relative z-10 space-y-6">
                      
                      {/* Fila superior: Logo y Chip */}
                      <div className="flex items-center justify-between gap-4">
                        {/* Círculo para foto de perfil de la empresa */}
                        <div 
                          className="w-20 h-20 rounded-full overflow-hidden flex items-center justify-center flex-shrink-0"
                          style={{
                            background: 'linear-gradient(135deg, rgba(30, 30, 30, 0.9), rgba(50, 50, 50, 0.9))',
                            border: `3px solid ${stories[activeIndex].glowColor.replace('0.3', '0.6')}`,
                            boxShadow: `0 0 20px ${stories[activeIndex].glowColor}, inset 0 0 20px rgba(0, 0, 0, 0.5)`
                          }}
                        >
                          {/* Aquí va la imagen de la empresa - por ahora placeholder */}
                          {stories[activeIndex].logo ? (
                            <ImageWithFallback
                              src={stories[activeIndex].logo!}
                              alt={`${stories[activeIndex].company} logo`}
                              className="w-3/4 h-3/4 object-contain"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                              <span className="text-white/40 text-xs">Logo</span>
                            </div>
                          )}
                        </div>
                        
                        {/* Badge superior */}
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border flex-shrink-0"
                          style={{
                            backgroundColor: 'rgba(0, 0, 0, 0.4)',
                            borderColor: stories[activeIndex].glowColor.replace('0.3', '0.3'),
                            boxShadow: `0 0 20px ${stories[activeIndex].glowColor}`
                          }}
                        >
                          <div className="w-2 h-2 rounded-full"
                            style={{
                              backgroundColor: stories[activeIndex].glowColor.replace('0.3', '1'),
                              boxShadow: `0 0 8px ${stories[activeIndex].glowColor}`
                            }}
                          />
                          <span className="text-white/90 tracking-wider uppercase text-sm">{language === 'es' ? 'Casos de éxito' : 'Case Study'}</span>
                        </div>
                      </div>

                      {/* Nombre de la empresa */}
                      <h3 className="text-white text-3xl leading-tight">
                        {stories[activeIndex].company}
                      </h3>

                      {/* Bloque Proyecto */}
                      <div className="space-y-3">
                        <h4 className="text-white tracking-wider text-sm">
                          <strong>{language === 'es' ? 'Proyecto' : 'Project'}</strong>
                        </h4>
                        <div className="space-y-2 text-gray-300 text-base leading-relaxed">
                          {stories[activeIndex].projectDescription.map((paragraph, pIndex) => (
                            <p key={pIndex}>{paragraph}</p>
                          ))}
                        </div>
                      </div>

                      {/* Bloque Resultados */}
                      <div className="space-y-3">
                        <h4 className="text-white tracking-wider text-sm">
                          <strong>{language === 'es' ? 'Resultados' : 'Results'}</strong>
                        </h4>
                        <div className="space-y-2 text-gray-300 text-base leading-relaxed">
                          {stories[activeIndex].results.map((result, rIndex) => (
                            <p key={rIndex} className="flex gap-2">
                              <span className="text-cyan-400 flex-shrink-0">•</span>
                              <span>{result}</span>
                            </p>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Indicadores de progreso */}
          <div className="flex justify-center gap-3 mt-8 md:mt-12">
            {stories.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className="group relative"
                aria-label={`Ir a historia ${index + 1}`}
              >
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${
                    index === activeIndex 
                      ? 'w-12 bg-cyan-400' 
                      : 'w-2 bg-white/20 group-hover:bg-white/40'
                  }`}
                  style={{
                    boxShadow: index === activeIndex 
                      ? '0 0 12px rgba(0, 224, 255, 0.6)' 
                      : 'none'
                  }}
                />
              </button>
            ))}
          </div>

        </div>

      </div>

      {/* Elementos decorativos de fondo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ duration: 2 }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-400 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.05 }}
        transition={{ duration: 2, delay: 0.3 }}
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[120px] pointer-events-none"
      />

    </section>
  );
}