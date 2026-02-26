import { motion, AnimatePresence } from 'motion/react';
import { Target, Users, FileCheck, BarChart3, Zap, ChevronDown } from 'lucide-react';
import { useState, useEffect } from 'react';
import svgPaths from "../imports/svg-lq7es83r26";
import { Language } from '../App';
import { translations } from '../utils/translations';
import { MethodologyCard } from './MethodologyCard';

function getMethodologySteps(language: 'es' | 'en') {
  const t = translations[language].methodology;
  return [
    {
      id: 1,
      icon: Target,
      front: {
        title: t.steps[0].title,
        description: t.steps[0].subtitle
      },
      back: {
        content: language === 'es' ? 'Detectamos las competencias clave y el perfil profesional que tu organización necesita para crecer. Analizamos el contexto del negocio, cultura, objetivos y estructura interna para definir con precisión el talento ideal. Alineamos el perfil profesional con la visión, cultura y proyección de tu empresa.' : 'We detect the key competencies and professional profile your organization needs to grow. We analyze business context, culture, objectives and internal structure to precisely define the ideal talent. We align the professional profile with your company\'s vision, culture and projection.'
      }
    },
    {
      id: 2,
      icon: Users,
      front: {
        title: t.steps[1].title,
        description: t.steps[1].subtitle
      },
      back: {
        content: language === 'es' ? 'Nunca esperamos a que los candidatos lleguen: los buscamos proactivamente. Llegamos a perfiles de alto impacto a través de bases especializadas, networking y plataformas digitales. Talento digital de alto nivel, detectado y contactado antes que la competencia.' : 'We never wait for candidates to come: we search for them proactively. We reach high-impact profiles through specialized databases, networking and digital platforms. High-level digital talent, detected and contacted before the competition.'
      }
    },
    {
      id: 3,
      icon: FileCheck,
      front: {
        title: t.steps[2].title,
        description: t.steps[2].subtitle
      },
      back: {
        content: language === 'es' ? 'Aplicamos pruebas técnicas, assessments de comportamiento, entrevistas por competencias y evaluaciones psicolaborales. Solo presentamos candidatos que cumplan con la excelencia técnica y el ajuste cultural que necesitas. El candidato correcto, comprobado en su dimensión técnica, humana y estratégica.' : 'We apply technical tests, behavioral assessments, competency interviews and psycholabor evaluations. We only present candidates who meet the technical excellence and cultural fit you need. The right candidate, proven in their technical, human and strategic dimension.'
      }
    },
    {
      id: 4,
      icon: BarChart3,
      front: {
        title: t.steps[3].title,
        description: t.steps[3].subtitle
      },
      back: {
        content: language === 'es' ? 'Utilizamos herramientas de data talent y analítica avanzada para predecir desempeño, retención y compatibilidad profesional. Cruzamos métricas de experiencia, habilidades y comportamientos para tomar decisiones más precisas. Contrataciones basadas en datos, no en intuición.' : 'We use talent data tools and advanced analytics to predict performance, retention and professional compatibility. We cross-reference experience metrics, skills and behaviors to make more precise decisions. Hirings based on data, not intuition.'
      }
    },
    {
      id: 5,
      icon: Zap,
      front: {
        title: t.steps[4].title,
        description: t.steps[4].subtitle
      },
      back: {
        content: language === 'es' ? 'Integramos juegos estratégicos, simulaciones virtuales y modelos de inteligencia artificial para identificar habilidades reales bajo presión, toma de decisiones y liderazgo digital. Evaluación moderna y objetiva, diseñada para el talento del futuro.' : 'We integrate strategic games, virtual simulations and artificial intelligence models to identify real skills under pressure, decision-making and digital leadership. Modern and objective evaluation, designed for the talent of the future.'
      }
    }
  ];
}

function Container() {
  return <div className="absolute bg-gradient-to-r from-[#0b1221] h-[1018.66px] left-0 to-[#0b1221] top-0 w-[1532px]" data-name="Container" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 1532 1018.7\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(0 -80 -60 0 766 509.33)\\'><stop stop-color=\\'rgba(255,255,255,0.06)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(255,255,255,0.04)\\' offset=\\'0.25\\'/><stop stop-color=\\'rgba(255,255,255,0.02)\\' offset=\\'0.45\\'/><stop stop-color=\\'rgba(0,0,0,0)\\' offset=\\'0.7\\'/></radialGradient></defs></svg>')" }} />;
}

function Container1() {
  return <div className="blur-[120px] filter h-[600px] opacity-60 shrink-0 w-full" data-name="Container" style={{ backgroundImage: "url('data:image/svg+xml;utf8,<svg viewBox=\\'0 0 800 600\\' xmlns=\\'http://www.w3.org/2000/svg\\' preserveAspectRatio=\\'none\\'><rect x=\\'0\\' y=\\'0\\' height=\\'100%\\' width=\\'100%\\' fill=\\'url(%23grad)\\' opacity=\\'1\\'/><defs><radialGradient id=\\'grad\\' gradientUnits=\\'userSpaceOnUse\\' cx=\\'0\\' cy=\\'0\\' r=\\'10\\' gradientTransform=\\'matrix(0 -42.426 -56.569 0 400 300)\\'><stop stop-color=\\'rgba(142,197,255,0.08)\\' offset=\\'0\\'/><stop stop-color=\\'rgba(0,0,0,0)\\' offset=\\'1\\'/></radialGradient></defs></svg>')" }} />;
}

function RadialGlow() {
  return (
    <div className="absolute content-stretch flex flex-col h-[1018.66px] items-start left-0 overflow-clip top-0 w-[1532px] hidden" data-name="RadialGlow">
      <Container1 />
    </div>
  );
}

function Container2({ title }: { title: string }) {
  return (
    <div className="absolute left-0 top-0 w-full px-4" data-name="Container">
      <p className="text-center text-2xl md:text-3xl tracking-[3px] sm:tracking-[4.8px] uppercase" style={{ color: '#00e6ff' }}>{title}</p>
    </div>
  );
}

function Heading() {
  return (
    <div className="absolute left-0 top-[50px] w-[1008px]" data-name="Heading 2">

    </div>
  );
}

function Paragraph({ subtitle }: { subtitle: string }) {
  return (
    <div className="absolute left-[50%] translate-x-[-50%] top-[50px] sm:top-[60px] w-full max-w-[900px] px-4" data-name="Paragraph">
      <p className="text-lg text-white text-center leading-tight max-w-4xl mx-auto">
        {subtitle}
      </p>
    </div>
  );
}

function Container3({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="h-[272.656px] relative shrink-0 w-full pt-12" data-name="Container">
      <Container2 title={title} />
      <Heading />
      <Paragraph subtitle={subtitle} />
    </div>
  );
}

function Container25({ activeStep, setActiveStep, methodologySteps, language }: { activeStep: number; setActiveStep: (n: number) => void; methodologySteps: any[]; language: 'es' | 'en' }) {
  const totalSteps = methodologySteps.length;
  
  // Función para calcular offset circular
  const getCircularOffset = (index: number) => {
    let offset = index - activeStep;
    
    // Wrap around para hacer el carrusel circular
    if (offset > totalSteps / 2) {
      offset -= totalSteps;
    } else if (offset < -totalSteps / 2) {
      offset += totalSteps;
    }
    
    return offset;
  };
  
  return (
    <div className="h-[315px] relative shrink-0 w-full -mt-24" data-name="Container">
      {methodologySteps.map((step, index) => {
        const offset = getCircularOffset(index);
        const isActive = index === activeStep;
        
        // Solo mostrar cards con offset entre -2 y 2
        if (Math.abs(offset) > 2) return null;
        
        return (
          <MethodologyCard
            key={step.id}
            step={step}
            isActive={isActive}
            offset={offset}
            language={language}
            onClick={() => {
              if (!isActive) {
                setActiveStep(index);
              }
            }}
          />
        );
      })}
    </div>
  );
}

function Button({ active }: { active: boolean }) {
  return (
    <div className={active ? "bg-[#e8682b] h-[8px] relative rounded-[3.35544e+07px] shrink-0 w-[24px]" : "bg-[rgba(255,255,255,0.3)] relative rounded-[3.35544e+07px] shrink-0 size-[8px]"} data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border" style={{ height: '8px', width: active ? '24px' : '8px' }} />
    </div>
  );
}

function Container26({ activeStep, setActiveStep, methodologySteps }: { activeStep: number; setActiveStep: (n: number) => void; methodologySteps: any[] }) {
  return (
    <div className="content-stretch flex gap-[12px] h-[8px] items-start justify-center relative shrink-0 w-full hidden" data-name="Container">
      {methodologySteps.map((_, index) => (
        <button key={index} onClick={() => setActiveStep(index)}>
          <Button active={index === activeStep} />
        </button>
      ))}
    </div>
  );
}

function Container27({ activeStep, setActiveStep, methodologySteps, language }: { activeStep: number; setActiveStep: (n: number) => void; methodologySteps: any[]; language: 'es' | 'en' }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-0 h-[490px] items-start left-1/2 -translate-x-1/2 top-0 w-[896px]" data-name="Container">
      <Container25 activeStep={activeStep} setActiveStep={setActiveStep} methodologySteps={methodologySteps} language={language} />
      <Container26 activeStep={activeStep} setActiveStep={setActiveStep} methodologySteps={methodologySteps} />
    </div>
  );
}

function Button2({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="bg-[rgba(255,255,255,0.1)] relative rounded-[3.35544e+07px] shrink-0 size-[40px] hover:bg-[rgba(255,255,255,0.15)] transition-all" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[3.35544e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center p-px relative size-[40px]">
        <p className="font-['Ubuntu:Regular','Noto_Sans_Symbols:Regular',sans-serif] leading-[24px] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'wght' 400" }}>
          ←
        </p>
      </div>
    </button>
  );
}

function Button3({ onClick }: { onClick: () => void }) {
  return (
    <button onClick={onClick} className="bg-[rgba(255,255,255,0.1)] relative rounded-[3.35544e+07px] shrink-0 size-[40px] hover:bg-[rgba(255,255,255,0.15)] transition-all" data-name="Button">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[3.35544e+07px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid box-border content-stretch flex items-center justify-center p-px relative size-[40px]">
        <p className="font-['Ubuntu:Regular','Noto_Sans_Symbols:Regular',sans-serif] leading-[24px] relative shrink-0 text-[16px] text-nowrap text-white whitespace-pre" style={{ fontVariationSettings: "'wght' 400" }}>
          →
        </p>
      </div>
    </button>
  );
}

function Container28({ prevStep, nextStep }: { prevStep: () => void; nextStep: () => void }) {
  return (
    <div className="absolute box-border content-stretch flex h-[40px] items-center justify-between left-1/2 -translate-x-1/2 px-[16px] py-0 top-[225px] w-[896px]" data-name="Container">
      <Button2 onClick={prevStep} />
      <Button3 onClick={nextStep} />
    </div>
  );
}

function Container29({ activeStep, setActiveStep, prevStep, nextStep, methodologySteps, language }: { activeStep: number; setActiveStep: (n: number) => void; prevStep: () => void; nextStep: () => void; methodologySteps: any[]; language: 'es' | 'en' }) {
  return (
    <div className="h-[490px] relative shrink-0 w-full" data-name="Container">
      <Container27 activeStep={activeStep} setActiveStep={setActiveStep} methodologySteps={methodologySteps} language={language} />
      <Container28 prevStep={prevStep} nextStep={nextStep} />
    </div>
  );
}

function Container30({ activeStep, setActiveStep, prevStep, nextStep, methodologySteps, title, subtitle, language }: { activeStep: number; setActiveStep: (n: number) => void; prevStep: () => void; nextStep: () => void; methodologySteps: any[]; title: string; subtitle: string; language: 'es' | 'en' }) {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[48px] h-[750px] items-start left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 px-[96px] py-0 w-[1000px]" data-name="Container">
      <Container3 title={title} subtitle={subtitle} />
      <Container29 activeStep={activeStep} setActiveStep={setActiveStep} prevStep={prevStep} nextStep={nextStep} methodologySteps={methodologySteps} language={language} />
    </div>
  );
}

// Componente Mobile Accordion Card
function MobileAccordionCard({ step, index, isExpanded, onToggle }: { 
  step: any; 
  index: number;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const Icon = step.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative w-full group"
    >
      {/* Card glass con backdrop-blur */}
      <div 
        className="relative bg-black/40 backdrop-blur-xl rounded-2xl overflow-hidden transition-all duration-300"
      >
        {/* Borde degradado cyan-blue-magenta-orange */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            padding: '2px',
            background: isExpanded
              ? 'linear-gradient(135deg, #00E0FF 0%, #0EA5E9 25%, #AD46FF 50%, #E8682B 75%, #00E0FF 100%)'
              : 'linear-gradient(135deg, rgba(0,224,255,0.8) 0%, rgba(14,165,233,0.7) 25%, rgba(173,70,255,0.7) 50%, rgba(232,104,43,0.8) 75%, rgba(0,224,255,0.8) 100%)',
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            maskComposite: 'exclude'
          }}
        />

        {/* Gradiente superior glass sutil */}
        <div
          className="absolute top-0 left-0 right-0 h-20 rounded-t-2xl pointer-events-none"
          style={{
            background: 'linear-gradient(to bottom, rgba(0, 230, 255, 0.12), rgba(173, 70, 255, 0.06), rgba(0, 0, 0, 0))',
          }}
        />

        {/* Header clickeable */}
        <button
          onClick={onToggle}
          className="relative w-full px-5 py-5 flex items-center gap-4 text-left"
        >
          {/* Número del paso - círculo cyan brillante */}
          <div
            className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
            style={{
              background: 'linear-gradient(135deg, #00E0FF, #0EA5E9)'
            }}
          >
            <span
              style={{
                fontSize: '18px',
                fontWeight: 700,
                color: '#ffffff',
                textShadow: '0 0 10px rgba(0, 0, 0, 0.5)'
              }}
            >
              {index + 1}
            </span>
          </div>

          {/* Ícono - círculo glass oscuro */}
          <div
            className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm transition-all duration-300"
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              border: '1px solid rgba(0, 230, 255, 0.3)'
            }}
          >
            <Icon
              style={{
                width: '24px',
                height: '24px',
                strokeWidth: 2,
                color: '#00e6ff'
              }}
            />
          </div>

          {/* Título */}
          <div className="flex-1">
            <p
              className="group-hover:text-cyan-300 transition-colors duration-300"
              style={{
                fontSize: '16px',
                fontWeight: 700,
                lineHeight: '20px',
                color: '#ffffff'
              }}
            >
              {step.front.title}
            </p>
          </div>

          {/* Indicador chevron - cyan */}
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
            className="flex-shrink-0"
          >
            <ChevronDown
              style={{
                width: '20px',
                height: '20px',
                color: '#00e6ff'
              }}
            />
          </motion.div>
        </button>

        {/* Contenido expandible */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="px-5 pb-5 pt-2">
                {/* Descripción corta */}
                <p
                  style={{
                    fontSize: '14px',
                    fontWeight: 400,
                    lineHeight: '20px',
                    color: '#d1d5db',
                    marginBottom: '12px'
                  }}
                >
                  {step.front.description}
                </p>

                {/* Separador glass con degradado */}
                <div
                  className="w-full h-px my-3"
                  style={{
                    background: 'linear-gradient(to right, transparent, rgba(0, 230, 255, 0.6), rgba(173, 70, 255, 0.5), rgba(232, 104, 43, 0.6), transparent)'
                  }}
                />

                {/* Contenido completo */}
                <p
                  style={{
                    fontSize: '14px',
                    fontWeight: 400,
                    lineHeight: '20px',
                    color: '#9ca3af'
                  }}
                >
                  {step.back.content}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// Componente Mobile Methodology
function MobileMethodology({ methodologySteps, title, subtitle }: { methodologySteps: any[]; title: string; subtitle: string }) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleCard = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="w-full px-4 pt-0 pb-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <p 
          className="text-2xl tracking-[3px] uppercase mb-4" 
          style={{ color: '#00e6ff' }}
        >
          {title}
        </p>
        <p 
          className="text-xl text-white leading-tight"
        >
          {subtitle}
        </p>
      </div>

      {/* Cards accordion */}
      <div className="space-y-4 max-w-2xl mx-auto">
        {methodologySteps.map((step, index) => (
          <MobileAccordionCard
            key={step.id}
            step={step}
            index={index}
            isExpanded={expandedIndex === index}
            onToggle={() => toggleCard(index)}
          />
        ))}
      </div>
    </div>
  );
}

interface MethodologySectionProps {
  language: Language;
}

export default function MethodologySection({ language }: MethodologySectionProps) {
  const t = translations[language].methodology;
  const methodologySteps = getMethodologySteps(language);
  
  const [activeStep, setActiveStep] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const nextStep = () => {
    setActiveStep((prev) => (prev + 1) % methodologySteps.length);
  };

  const prevStep = () => {
    setActiveStep((prev) => (prev - 1 + methodologySteps.length) % methodologySteps.length);
  };

  return (
    <section id="metodologia" className="relative overflow-hidden flex items-center justify-center min-h-screen pt-0 md:pt-32 pb-0">
      {/* Mobile: Accordion vertical */}
      {isMobile ? (
        <MobileMethodology 
          methodologySteps={methodologySteps} 
          title={t.title}
          subtitle={t.subtitle}
        />
      ) : (
        /* Desktop: Carrusel horizontal (sin cambios) */
        <div 
          className="relative w-full flex items-center justify-center"
          style={{
            transform: 'scale(0.35)',
            transformOrigin: 'center center'
          }}
        >
          <style>{`
            @media (min-width: 480px) {
              div[data-name="HeadhuntingDigital"] {
                transform: scale(0.5);
              }
            }
            @media (min-width: 640px) {
              div[data-name="HeadhuntingDigital"] {
                transform: scale(0.6);
              }
            }
            @media (min-width: 768px) {
              div[data-name="HeadhuntingDigital"] {
                transform: scale(0.7);
              }
            }
            @media (min-width: 1024px) {
              div[data-name="HeadhuntingDigital"] {
                transform: scale(2.5);
              }
            }
            @media (min-width: 1280px) {
              div[data-name="HeadhuntingDigital"] {
                transform: scale(3.0);
              }
            }
            @media (min-width: 1536px) {
              div[data-name="HeadhuntingDigital"] {
                transform: scale(3.5);
              }
            }
          `}</style>
          <div className="relative size-full" data-name="HeadhuntingDigital">
            <Container30 
              activeStep={activeStep} 
              setActiveStep={setActiveStep} 
              prevStep={prevStep} 
              nextStep={nextStep} 
              methodologySteps={methodologySteps}
              title={t.title}
              subtitle={t.subtitle}
              language={language}
            />
          </div>
        </div>
      )}
    </section>
  );
}
