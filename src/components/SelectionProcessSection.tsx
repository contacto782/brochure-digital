import { motion } from "motion/react";
import { Search, CheckCircle, ClipboardCheck, Users, FileCheck } from "lucide-react";
import { useState } from "react";
import { Language } from '../App';
import { translations } from '../utils/translations';

function getStages(language: 'es' | 'en') {
  const t = translations[language].funnel;
  const icons = [Search, CheckCircle, ClipboardCheck, Users, FileCheck];
  const gradients = [
    "linear-gradient(135deg, #00e6ff 0%, #0099cc 100%)",
    "linear-gradient(135deg, #fb923c 0%, #f97316 100%)",
    "linear-gradient(135deg, #00e6ff 0%, #0099cc 100%)",
    "linear-gradient(135deg, #fb923c 0%, #f97316 100%)",
    "linear-gradient(135deg, #00e6ff 0%, #0099cc 100%)"
  ];
  
  return t.levels.map((level, index) => ({
    number: String(index + 1),
    title: level.title,
    description: level.description,
    icon: icons[index],
    gradient: gradients[index],
    delay: 0.4 + (index * 0.1)
  }));
}

const stages_unused = [
  {
    number: "1",
    title: "Búsqueda y mapeo de candidatos",
    description: "Identificamos talento digital en mercados relevantes usando nuestra red y herramientas avanzadas de reclutamiento.",
    icon: Search,
    gradient: "linear-gradient(135deg, #00e6ff 0%, #0099cc 100%)",
    delay: 0.4
  },
  {
    number: "2", 
    title: "Preselección y evaluación inicial",
    description: "Filtramos candidatos según competencias técnicas, culturales y experiencia en transformación digital.",
    icon: CheckCircle,
    gradient: "linear-gradient(135deg, #fb923c 0%, #f97316 100%)",
    delay: 0.5
  },
  {
    number: "3",
    title: "Entrevistas en profundidad",
    description: "Realizamos entrevistas estructuradas evaluando habilidades técnicas, liderazgo y adaptación cultural.",
    icon: ClipboardCheck,
    gradient: "linear-gradient(135deg, #00e6ff 0%, #0099cc 100%)",
    delay: 0.6
  },
  {
    number: "4",
    title: "Presentación de finalistas",
    description: "Presentamos una terna de candidatos con informes detallados de evaluación y referencias verificadas.",
    icon: Users,
    gradient: "linear-gradient(135deg, #fb923c 0%, #f97316 100%)",
    delay: 0.7
  },
  {
    number: "5",
    title: "Cierre y onboarding",
    description: "Acompañamos en la negociación y facilitamos la integración del candidato a la organización.",
    icon: FileCheck,
    gradient: "linear-gradient(135deg, #00e6ff 0%, #0099cc 100%)",
    delay: 0.8
  }
];

interface SelectionProcessSectionProps {
  language: Language;
}

export default function SelectionProcessSection({ language }: SelectionProcessSectionProps) {
  const t = translations[language].funnel;
  const stages = getStages(language);
  const [expandedCard, setExpandedCard] = useState<number | null>(null);

  return (
    <section id="proceso-seleccion" className="relative w-full flex flex-col items-center px-6 pt-20 pb-16 md:pt-30 md:pb-30 justify-center">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col items-center justify-center text-center space-y-6">
          
          {/* Label Superior */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-cyan-400 tracking-wider uppercase text-2xl md:text-3xl px-4"
          >
            {t.title}
          </motion.p>

          {/* Título Principal */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-lg text-white max-w-4xl px-4"
          >
            {t.subtitle}
          </motion.h2>

          {/* Etapas - Cards Horizontales */}
          <div className="w-full space-y-4 mt-8">
            {stages.map((stage, index) => {
              const Icon = stage.icon;
              const isExpanded = expandedCard === index;
              const glowColor = index % 2 === 0 
                ? 'rgba(0, 224, 255, 0.6)' 
                : 'rgba(251, 146, 60, 0.6)';
              
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 45 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  animate={{
                    scale: isExpanded ? 1.08 : 1,
                    boxShadow: isExpanded 
                      ? `0 0 60px ${glowColor}, 0 20px 60px rgba(0, 0, 0, 0.6)`
                      : '0 8px 32px rgba(0, 0, 0, 0.3)',
                    borderColor: isExpanded 
                      ? (index % 2 === 0 ? 'rgba(0, 224, 255, 0.5)' : 'rgba(251, 146, 60, 0.5)')
                      : 'rgba(255, 255, 255, 0.1)'
                  }}
                  whileHover={!isExpanded ? { 
                    scale: 1.02,
                    boxShadow: `0 12px 48px rgba(0, 0, 0, 0.5)`,
                    borderColor: index % 2 === 0 ? 'rgba(0, 224, 255, 0.3)' : 'rgba(251, 146, 60, 0.3)'
                  } : {}}
                  onClick={() => setExpandedCard(isExpanded ? null : index)}
                  transition={{ 
                    type: "spring", 
                    stiffness: 260, 
                    damping: 20,
                    delay: isExpanded ? 0 : stage.delay 
                  }}
                  viewport={{ once: true }}
                  className="relative w-full min-h-[130px] rounded-[24px] sm:rounded-[40px] overflow-visible cursor-pointer"
                  style={{
                    background: 'rgba(255, 255, 255, 0.03)',
                    backdropFilter: 'blur(10px)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                    zIndex: isExpanded ? 50 : 1
                  }}
                >
                  {/* Layout horizontal con 3 columnas */}
                  <div className="flex items-center h-full px-3 sm:px-6 py-4 sm:py-0 gap-2 sm:gap-6">
                    
                    {/* Columna 1: Número */}
                    <div className="flex-shrink-0 w-8 sm:w-16 flex items-center justify-center">
                      <span className="text-3xl sm:text-6xl text-white/20" style={{ fontWeight: 200 }}>
                        {stage.number}
                      </span>
                    </div>

                    {/* Columna 2: Barra vertical con gradiente */}
                    <div 
                      className="flex-shrink-0 w-0.5 sm:w-1 h-16 sm:h-24 rounded-full"
                      style={{
                        background: stage.gradient,
                        boxShadow: `0 0 20px ${index % 2 === 0 ? 'rgba(0, 224, 255, 0.4)' : 'rgba(251, 146, 60, 0.4)'}`
                      }}
                    />

                    {/* Columna 3: Icono + Título + Descripción */}
                    <div className="flex-1 flex items-center gap-2 sm:gap-5 text-left min-w-0">
                      {/* Icono */}
                      <div className="flex-shrink-0">
                        <Icon 
                          size={28} 
                          className="sm:w-10 sm:h-10 text-white/80"
                          strokeWidth={1.5}
                        />
                      </div>

                      {/* Texto */}
                      <div className="flex-1 space-y-2 sm:space-y-1.5 min-w-0">
                        <h3 className="text-sm sm:text-lg md:text-xl text-white leading-tight">
                          {stage.title}
                        </h3>
                        <p className="text-xs md:text-sm text-white/70 leading-relaxed sm:leading-relaxed">
                          {stage.description}
                        </p>
                      </div>
                    </div>

                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Texto Final Destacado */}
          <motion.p
            initial={{ opacity: 0, y: 45, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1.0 }}
            transition={{ duration: 0.4, delay: 1.4 }}
            viewport={{ once: true }}
            className="text-base md:text-xl text-white max-w-3xl leading-relaxed mt-12"
            style={{
              textShadow: '0 0 20px rgba(0, 224, 255, 0.3)'
            }}
          >
            {t.cta}
          </motion.p>

        </div>
      </div>
    </section>
  );
}