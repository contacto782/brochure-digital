import { motion, AnimatePresence } from 'motion/react';
import { Building2, Calendar, Target, Award, Network, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import svgPaths from '../imports/svg-dztk5bozdt';
import { Language } from '../App';
import { translations } from '../utils/translations';

interface AboutSectionProps {
  language: Language;
}

export default function AboutSection({ language }: AboutSectionProps) {
  const t = translations[language].about;
  
  const aboutBlocks = [
    {
      icon: Building2,
      title: t.cards[0].title,
      description: t.cards[0].description,
      gradient: 'from-cyan-400 to-blue-500',
      bgColor: 'bg-gradient-to-br from-cyan-400 to-blue-500',
      angle: -90 // TOP
    },
    {
      icon: Calendar,
      title: t.cards[1].title,
      description: language === 'es' ? 'Apoyamos a grandes empresas de la región, atrayendo y seleccionando a los mejores talentos del mercado para ellos.' : t.cards[1].description,
      gradient: 'from-blue-500 to-indigo-600',
      bgColor: 'bg-gradient-to-br from-blue-500 to-indigo-600',
      angle: -30 // TOP-RIGHT
    },
    {
      icon: Target,
      title: t.cards[2].title,
      description: language === 'es' ? 'Identificamos y atraemos talentos sobresalientes con alta precisión y agilidad. Nos apasiona la transformación digital.' : t.cards[2].description,
      gradient: 'from-pink-500 to-fuchsia-600',
      bgColor: 'bg-gradient-to-br from-pink-500 to-fuchsia-600',
      angle: 30 // BOTTOM-RIGHT
    },
    {
      icon: Award,
      title: t.cards[3].title,
      description: t.cards[3].description,
      gradient: 'from-pink-600 to-rose-600',
      bgColor: 'bg-gradient-to-br from-pink-600 to-rose-600',
      angle: 90 // BOTTOM
    },
    {
      icon: Network,
      title: t.cards[4].title,
      description: t.cards[4].description,
      gradient: 'from-red-500 to-orange-600',
      bgColor: 'bg-gradient-to-br from-red-500 to-orange-600',
      angle: 150 // BOTTOM-LEFT
    },
    {
      icon: Sparkles,
      title: t.cards[5].title,
      description: language === 'es' ? 'Somos aliados estratégicos en la transformación de organizaciones con soluciones de atracción de talento basadas en tecnología, metodologías y verificación de experiencia real.' : t.cards[5].description,
      gradient: 'from-orange-500 to-amber-600',
      bgColor: 'bg-gradient-to-br from-orange-500 to-amber-600',
      angle: -150 // TOP-LEFT
    }
  ];
  const [selectedBlock, setSelectedBlock] = useState<number | null>(null);

  return (
    <section id="sobre-nosotros" className="relative pt-8 pb-12 overflow-visible md:pt-30 md:pb-16 md:min-h-0 flex items-center justify-center">
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        <div className="max-w-7xl mx-auto w-full">
          {/* Header de la sección */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12 md:mb-16 lg:mb-20"
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-cyan-400 tracking-wider uppercase text-2xl md:text-3xl mb-2"
            >
              {t.title}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-white text-lg max-w-4xl mx-auto"
            >
              {t.subtitle}
            </motion.h2>
          </motion.div>

          {/* Layout escalera - Desktop */}
          <div className="hidden lg:block relative w-full max-w-[1200px] mx-auto flex items-center justify-center" style={{ height: '600px' }}>
            <div className="relative" style={{ width: '1150px', height: '550px' }}>
              {aboutBlocks.map((block, index) => {
                const Icon = block.icon;
                // Escalera BAJANDO: de arriba-izquierda a abajo-derecha
                // Cada escalón: 185px a la derecha y 70px hacia ABAJO (más juntas)
                const leftOffset = index * 185;
                const topOffset = index * 70;
                
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8, y: 50 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    whileHover={{ scale: 1.06, y: -8 }}
                    onClick={() => setSelectedBlock(index)}
                    className="absolute group cursor-pointer"
                    style={{
                      left: `${leftOffset}px`,
                      top: `${topOffset}px`,
                      width: '240px',
                      height: '180px'
                    }}
                  >
                    {/* Glow effect de fondo */}
                    <div className={`absolute inset-0 ${block.bgColor} opacity-20 blur-3xl rounded-xl group-hover:opacity-50 transition-opacity duration-500`} />
                    
                    {/* Escalón - Bloque sólido */}
                    <div className="relative h-full bg-gradient-to-br from-gray-900/95 to-gray-800/80 backdrop-blur-xl rounded-xl border-2 border-cyan-500/30 shadow-2xl group-hover:border-cyan-500/70 group-hover:shadow-[0_25px_50px_-12px_rgba(0,217,242,0.4)] transition-all duration-300 overflow-hidden">
                      {/* Borde superior brillante del escalón */}
                      <div className={`absolute top-0 left-0 right-0 h-1 ${block.bgColor}`} />
                      
                      {/* Contenido del escalón */}
                      <div className="relative h-full p-4 flex flex-col justify-between">
                        {/* Header con icono */}
                        <div className="flex items-start gap-3">
                          <div className={`w-10 h-10 rounded-lg ${block.bgColor} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300 flex-shrink-0`}>
                            <Icon className="w-5 h-5 text-white" strokeWidth={2.5} />
                          </div>
                          <h3 className="text-white text-sm leading-tight group-hover:text-cyan-400 transition-colors duration-300">
                            {block.title}
                          </h3>
                        </div>

                        {/* Descripción */}
                        <p className="text-gray-300 text-xs leading-relaxed line-clamp-4">
                          {block.description}
                        </p>

                        {/* Número del escalón */}
                        <div className="absolute bottom-2 right-3 opacity-10 group-hover:opacity-30 transition-opacity">
                          <span className="text-white text-4xl font-bold">
                            {index + 1}
                          </span>
                        </div>
                      </div>

                      {/* Efecto de profundidad - lado del escalón */}
                      <div className="absolute -bottom-1 -right-1 w-full h-1 bg-gradient-to-r from-black/60 to-black/40 rounded-b-xl blur-sm" />
                      <div className="absolute -right-1 bottom-0 w-1 h-full bg-gradient-to-b from-black/60 to-black/40 rounded-r-xl blur-sm" />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Layout mobile - Grid simple */}
          <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
            {aboutBlocks.map((block, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                onClick={() => setSelectedBlock(index)}
              >
                <CardBlock block={block} />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal expandido cinematográfico */}
      <AnimatePresence>
        {selectedBlock !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedBlock(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full"
            >
              {(() => {
                const block = aboutBlocks[selectedBlock];
                const Icon = block.icon;
                
                return (
                  <>
                    {/* Glow effect de fondo del modal */}
                    <div className={`absolute inset-0 ${block.bgColor} opacity-30 blur-3xl rounded-3xl`} />
                    
                    {/* Contenedor del modal */}
                    <div className="relative bg-gradient-to-br from-gray-900/98 to-gray-800/95 backdrop-blur-2xl rounded-3xl border-2 border-cyan-500/40 shadow-2xl overflow-hidden">
                      {/* Borde superior con gradiente del color del bloque */}
                      <div className={`h-2 ${block.bgColor}`} />
                      
                      {/* Contenido del modal */}
                      <div className="p-8 md:p-12">
                        {/* Header con icono y título */}
                        <div className="flex items-start gap-4 mb-6">
                          <div className={`w-16 h-16 rounded-2xl ${block.bgColor} flex items-center justify-center shadow-2xl flex-shrink-0`}>
                            <Icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-white text-3xl mb-2">
                              {block.title}
                            </h3>
                            <div className={`h-1 w-20 ${block.bgColor} rounded-full`} />
                          </div>
                        </div>

                        {/* Descripción completa */}
                        <p className="text-gray-300 text-xl leading-relaxed mb-8">
                          {block.description}
                        </p>

                        {/* Número decorativo grande */}
                        <div className="absolute bottom-8 right-8 opacity-5">
                          <span className="text-white text-9xl font-bold">
                            {selectedBlock + 1}
                          </span>
                        </div>
                      </div>

                      {/* Botón de cerrar */}
                      <button
                        onClick={() => setSelectedBlock(null)}
                        className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                      >
                        <X className="w-5 h-5 text-white group-hover:text-cyan-400 transition-colors" />
                      </button>

                      {/* Efectos de profundidad */}
                      <div className="absolute -bottom-2 -right-2 w-full h-2 bg-gradient-to-r from-black/60 to-black/40 rounded-b-3xl blur-sm" />
                      <div className="absolute -right-2 bottom-0 w-2 h-full bg-gradient-to-b from-black/60 to-black/40 rounded-r-3xl blur-sm" />
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

// Componente para las cards en mobile
function CardBlock({ block }: { block: typeof aboutBlocks[0] }) {
  return (
    <div className="group relative">
      {/* Glow effect */}
      <div className={`absolute inset-0 ${block.bgColor} opacity-30 blur-2xl rounded-2xl group-hover:opacity-50 transition-opacity duration-500`} />

      {/* Card */}
      <div className={`relative ${block.bgColor} p-[1px] rounded-2xl`}>
        <div className="relative h-full bg-black/90 backdrop-blur-xl rounded-2xl p-6">
          {/* Icon y título */}
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center flex-shrink-0">
              <block.icon className="w-5 h-5 text-cyan-400" />
            </div>
            <h3 className="text-white group-hover:text-cyan-400 transition-colors duration-300">
              {block.title}
            </h3>
          </div>

          {/* Descripción */}
          <p className="text-gray-400 leading-relaxed text-sm">
            {block.description}
          </p>
        </div>
      </div>
    </div>
  );
}