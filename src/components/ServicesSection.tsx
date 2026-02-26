import { motion, AnimatePresence } from 'motion/react';
import { Target, Users, Brain, TrendingUp, Bot, DollarSign, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { Language } from '../App';
import { translations } from '../utils/translations';

interface ServicesSectionProps {
  language: Language;
}

export default function ServicesSection({ language }: ServicesSectionProps) {
  const t = translations[language].services;
  
  const services = [
    {
      icon: Target,
      title: t.items[0].title,
      description: t.items[0].description,
      gradient: 'from-cyan-500 to-blue-600'
    },
    {
      icon: Users,
      title: language === 'es' ? 'Reclutamiento IT & Digital' : 'IT & Digital Recruitment',
      description: t.items[1].description,
      gradient: 'from-blue-500 to-purple-600'
    },
    {
      icon: Brain,
      title: language === 'es' ? 'AI Training para RRHH' : 'AI Training for HR',
      description: language === 'es' ? 'Capacitamos a tu equipo de Recursos Humanos con entrenamiento práctico en herramientas de Inteligencia Artificial.' : 'We train your Human Resources team with practical training in Artificial Intelligence tools.',
      gradient: 'from-purple-500 to-pink-600'
    },
    {
      icon: TrendingUp,
      title: language === 'es' ? 'Employer Branding Advisory' : 'Employer Branding Advisory',
      description: language === 'es' ? 'Asesoría estratégica para fortalecer tu marca empleadora mediante diagnósticos, planes de posicionamiento y comunicaciones efectivas que elevan tu reputación y atraen talento.' : 'Strategic advisory to strengthen your employer brand through diagnostics, positioning plans and effective communications that elevate your reputation and attract talent.',
      gradient: 'from-pink-500 to-rose-600'
    },
    {
      icon: Bot,
      title: language === 'es' ? 'Desarrollo de Agentes IA para RRHH' : 'AI Agents Development for HR',
      description: language === 'es' ? 'Desarrollamos agentes de IA que optimizan y agilizan tus procesos de selección, elevando la eficiencia y la experiencia del talento.' : 'We develop AI agents that optimize and streamline your selection processes, enhancing efficiency and talent experience.',
      gradient: 'from-rose-500 to-orange-600'
    },
    {
      icon: DollarSign,
      title: t.items[4].title,
      description: t.items[4].description,
      gradient: 'from-orange-500 to-cyan-600'
    }
  ];
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 2; // 6 servicios / 3 por página = 2 páginas

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  // Calcular qué servicios mostrar en el carrusel
  const getVisibleServices = () => {
    const visible = [];
    for (let i = 0; i < 3; i++) {
      visible.push(services[(currentSlide * 3 + i) % services.length]);
    }
    return visible;
  };

  return (
    <section id="servicios" className="relative flex flex-col items-center justify-center w-full px-6 pt-16 pb-8 md:pt-30 md:pb-30 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Header de la sección */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center -mt-4"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-cyan-400 tracking-wider uppercase text-2xl md:text-3xl mb-2"
            >
              {language === 'es' ? 'Nuestros Servicios' : 'Our Services'}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-white text-lg max-w-4xl mx-auto"
            >
              {language === 'es' ? 'Soluciones especializadas para la transformación digital de tu organización' : 'Specialized solutions for your organization\'s digital transformation'}
            </motion.h2>
          </motion.div>

          {/* Carrusel de servicios */}
          <div className="relative px-8 lg:px-12 mt-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
              >
                {getVisibleServices().map((service, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="group relative"
                  >
                    {/* Glow effect behind card */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-40 blur-2xl rounded-3xl group-hover:opacity-60 transition-opacity duration-500`} />
                    
                    {/* Card with gradient border */}
                    <div className={`relative bg-gradient-to-br ${service.gradient} p-[2px] rounded-3xl`}>
                      <div className="relative h-full bg-black rounded-3xl p-4 min-h-[180px] flex flex-col">
                        {/* Icon en esquina superior */}
                        <div className="mb-2">
                          <div className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-sm">
                            <service.icon className="w-4 h-4 text-white" />
                          </div>
                        </div>

                        {/* Content */}
                        <h3 className="text-white text-base md:text-lg mb-1.5">
                          {service.title}
                        </h3>
                        <p className="text-gray-400 leading-relaxed text-xs md:text-sm">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
            
            {/* Custom Navigation Arrows */}
            <button
              className="absolute top-[calc(50%+1.5rem)] -left-2 lg:-left-6 transform -translate-y-1/2 z-20 bg-white/5 hover:bg-white/10 backdrop-blur-md text-white p-3 lg:p-4 rounded-full transition-all duration-300 hover:scale-110 border border-white/10"
              onClick={prevSlide}
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5 lg:w-6 lg:h-6" />
            </button>
            <button
              className="absolute top-[calc(50%+1.5rem)] -right-2 lg:-right-6 transform -translate-y-1/2 z-20 bg-white/5 hover:bg-white/10 backdrop-blur-md text-white p-3 lg:p-4 rounded-full transition-all duration-300 hover:scale-110 border border-white/10"
              onClick={nextSlide}
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5 lg:w-6 lg:h-6" />
            </button>

            {/* Dots indicator */}
            <div className="flex justify-center gap-3 mt-4">
              {[...Array(totalSlides)].map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    index === currentSlide 
                      ? 'w-10 bg-cyan-400 shadow-lg shadow-cyan-400/50' 
                      : 'w-2.5 bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}