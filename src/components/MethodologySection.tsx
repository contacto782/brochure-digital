import { motion, AnimatePresence } from 'motion/react';
import { Bot, Globe, Users, BarChart3, Brain, ChevronDown } from 'lucide-react';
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
      icon: Bot,
      front: {
        title: t.steps[0].title,
        description: t.steps[0].subtitle
      }
    },
    {
      id: 2,
      icon: Globe,
      front: {
        title: t.steps[1].title,
        description: t.steps[1].subtitle
      }
    },
    {
      id: 3,
      icon: Users,
      front: {
        title: t.steps[2].title,
        description: t.steps[2].subtitle
      }
    },
    {
      id: 4,
      icon: BarChart3,
      front: {
        title: t.steps[3].title,
        description: t.steps[3].subtitle
      }
    },
    {
      id: 5,
      icon: Brain,
      front: {
        title: t.steps[4].title,
        description: t.steps[4].subtitle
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
    <div className="h-[180px] relative shrink-0 w-full pt-4" data-name="Container">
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
    <div className="h-auto relative shrink-0 w-full" data-name="Container">
      {methodologySteps.map((step, index) => {
        const offset = getCircularOffset(index);
        const isActive = index === activeStep;
        
        return (
          <MethodologyCard
            key={step.id}
            step={step}
            isActive={isActive}
            offset={offset}
            language={language}
            onClick={() => {
              if (index !== activeStep) {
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
    <div className="absolute flex flex-col gap-0 h-auto items-start left-1/2 -translate-x-1/2 top-0 w-[896px]" data-name="Container">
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
    <div className="h-auto relative shrink-0 w-full" data-name="Container">
      <Container27 activeStep={activeStep} setActiveStep={setActiveStep} methodologySteps={methodologySteps} language={language} />
      <Container28 prevStep={prevStep} nextStep={nextStep} />
    </div>
  );
}

function Container30({ activeStep, setActiveStep, prevStep, nextStep, methodologySteps, title, subtitle, language }: { activeStep: number; setActiveStep: (n: number) => void; prevStep: () => void; nextStep: () => void; methodologySteps: any[]; title: string; subtitle: string; language: 'es' | 'en' }) {
  return (
    <div className="absolute box-border flex flex-col gap-[24px] h-auto items-start left-1/2 -translate-x-1/2 top-0 px-[96px] py-0 w-[1000px]" data-name="Container">
      <Container3 title={title} subtitle={subtitle} />
      <Container29 activeStep={activeStep} setActiveStep={setActiveStep} prevStep={prevStep} nextStep={nextStep} methodologySteps={methodologySteps} language={language} />
    </div>
  );
}

// Componente Mobile Card - SIN accordion, todo visible
function MobileCard({ step, index }: { 
  step: any; 
  index: number;
}) {
  const Icon = step.icon;
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative w-full"
    >
      {/* Card glass con backdrop-blur */}
      <div 
        className="relative bg-black/40 backdrop-blur-xl rounded-2xl overflow-hidden"
      >
        {/* Borde degradado cyan-blue-magenta-orange */}
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{
            padding: '2px',
            background: 'linear-gradient(135deg, #00E0FF 0%, #0EA5E9 25%, #AD46FF 50%, #E8682B 75%, #00E0FF 100%)',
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

        {/* Header */}
        <div className="relative w-full px-5 py-5 flex items-center gap-4">
          {/* Número del paso - círculo cyan brillante */}
          <div
            className="flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center"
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
            className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center backdrop-blur-sm"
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
        </div>

        {/* Contenido - siempre visible */}
        <div className="px-5 pb-5">
          {/* Descripción completa */}
          <p
            style={{
              fontSize: '14px',
              fontWeight: 400,
              lineHeight: '20px',
              color: '#d1d5db'
            }}
          >
            {step.front.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
}

// Componente Mobile Methodology - SIN accordion
function MobileMethodology({ methodologySteps, title, subtitle }: { methodologySteps: any[]; title: string; subtitle: string }) {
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

      {/* Cards - todas expandidas siempre */}
      <div className="space-y-4 max-w-2xl mx-auto">
        {methodologySteps.map((step, index) => (
          <MobileCard
            key={step.id}
            step={step}
            index={index}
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
    <section id="metodologia" className="relative flex flex-col items-center px-6 min-h-screen justify-center py-20 md:py-24">
      {/* Mobile: Accordion vertical */}
      {isMobile ? (
        <MobileMethodology 
          methodologySteps={methodologySteps} 
          title={t.title}
          subtitle={t.subtitle}
        />
      ) : (
        /* Desktop: Carrusel horizontal */
        <div 
          className="relative w-full flex items-center justify-center"
          style={{
            height: '700px'
          }}
        >
          <div 
            className="absolute"
            style={{
              top: '400px',
              left: '50%',
              transform: 'translate(-50%, 0) scale(0.35)',
              transformOrigin: 'top center',
              width: '1532px',
              height: '1000px'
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
            <div className="relative size-full pt-[40px]" data-name="HeadhuntingDigital">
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
        </div>
      )}
    </section>
  );
}