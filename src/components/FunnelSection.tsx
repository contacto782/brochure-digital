import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, FileSearch, ClipboardCheck, MessageSquare, Handshake } from 'lucide-react';
import { useLanguage } from '../utils/i18n';

interface FunnelLevel {
  number: number;
  title: string;
  description: string;
  color: string;
  icon: any;
  width: string;
}

const funnelIcons = [Users, FileSearch, ClipboardCheck, MessageSquare, Handshake];
const funnelColors = ['#C600A1', '#7A2BBE', '#5332C9', '#23408E', '#0E2235'];
const funnelWidths = ['100%', '85%', '70%', '55%', '40%'];

export function FunnelSection() {
  const { t } = useLanguage();
  const [activeStep, setActiveStep] = useState<number | null>(1); // Currently active step - start with step 1
  
  const funnelLevels: FunnelLevel[] = t.funnel.levels.map((level, index) => ({
    number: index + 1,
    title: level.title,
    description: level.description,
    color: funnelColors[index],
    icon: funnelIcons[index],
    width: funnelWidths[index],
  }));

  const handleStepClick = (stepNumber: number) => {
    // Toggle active step - any step can be clicked
    if (activeStep === stepNumber) {
      setActiveStep(null);
    } else {
      setActiveStep(stepNumber);
    }
  };

  return (
    <section 
      className="relative w-full py-16 sm:py-20 md:py-24 overflow-hidden"
      style={{ 
        background: 'linear-gradient(180deg, #0E1B29 0%, #0A0A0A 100%)',
      }}
    >
      <div className="container mx-auto px-6 sm:px-8 md:px-12 max-w-7xl">
        {/* Header */}
        <motion.div
          className="text-center mb-12 sm:mb-16 md:mb-20"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-[rgb(249,138,62)] mb-4 sm:mb-5 uppercase tracking-wider text-3xl sm:text-4xl md:text-[32px] font-bold font-[Ubuntu]">
            {t.funnel.title}
          </h2>
          <p 
            className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto"
            style={{
              fontFamily: 'Inter, Ubuntu, sans-serif',
              color: 'rgba(255, 255, 255, 0.7)',
            }}
          >
            {t.funnel.subtitle}
          </p>
        </motion.div>

        {/* Horizontal Timeline */}
        <div className="relative">
          {/* Steps Row - Desktop */}
          <div className="hidden md:block">
            <div className="relative flex items-center justify-between max-w-5xl mx-auto mb-12">
              {/* Horizontal Line */}
              <div 
                className="absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2"
                style={{
                  background: 'linear-gradient(90deg, #C600A1 0%, #7A2BBE 25%, #5332C9 50%, #23408E 75%, #0E2235 100%)',
                  zIndex: 0,
                }}
              />

              {/* Step Circles */}
              {funnelLevels.map((level, index) => {
                const isActive = activeStep === level.number;
                
                // Parse hex color to RGB for glass effect
                const hexToRgb = (hex: string) => {
                  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
                  return result ? {
                    r: parseInt(result[1], 16),
                    g: parseInt(result[2], 16),
                    b: parseInt(result[3], 16)
                  } : { r: 198, g: 0, b: 161 };
                };
                
                const rgb = hexToRgb(level.color);
                
                return (
                  <motion.div
                    key={level.number}
                    className="relative z-10"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <button
                      onClick={() => handleStepClick(level.number)}
                      className="w-20 h-20 rounded-full flex items-center justify-center timeline-checkpoint transition-all duration-500 relative"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.25), rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.1))`,
                        backdropFilter: 'blur(10px)',
                        border: `1px solid rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.3)`,
                        boxShadow: isActive 
                          ? `0 0 15px ${level.color}60, 0 0 8px ${level.color}40, inset 0 0 12px ${level.color}20`
                          : `0 0 8px ${level.color}50, 0 0 4px ${level.color}30, inset 0 0 8px ${level.color}15`,
                        transform: isActive ? 'scale(1.15)' : 'scale(1)',
                        cursor: 'pointer',
                        opacity: 1,
                      }}
                    >
                      <span
                        className="text-2xl"
                        style={{
                          fontFamily: 'Inter, Ubuntu, sans-serif',
                          color: '#FFFFFF',
                          textShadow: `0 0 6px ${level.color}80`,
                        }}
                      >
                        {level.number}
                      </span>
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Steps Row - Mobile (Vertical) */}
          <div className="md:hidden mb-12">
            <div className="relative flex flex-col items-center gap-8">
              {/* Vertical Line */}
              <div 
                className="absolute left-10 top-0 bottom-0 w-0.5"
                style={{
                  background: 'linear-gradient(180deg, #C600A1 0%, #7A2BBE 25%, #5332C9 50%, #23408E 75%, #0E2235 100%)',
                  zIndex: 0,
                }}
              />

              {funnelLevels.map((level, index) => {
                const isActive = activeStep === level.number;
                
                const hexToRgb = (hex: string) => {
                  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
                  return result ? {
                    r: parseInt(result[1], 16),
                    g: parseInt(result[2], 16),
                    b: parseInt(result[3], 16)
                  } : { r: 198, g: 0, b: 161 };
                };
                
                const rgb = hexToRgb(level.color);
                
                return (
                  <motion.div
                    key={level.number}
                    className="relative z-10 w-full flex items-center gap-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <button
                      onClick={() => handleStepClick(level.number)}
                      className="w-16 h-16 rounded-full flex items-center justify-center timeline-checkpoint transition-all duration-500 flex-shrink-0"
                      style={{
                        background: `radial-gradient(circle at 30% 30%, rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.25), rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.1))`,
                        backdropFilter: 'blur(10px)',
                        border: `1px solid rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.3)`,
                        boxShadow: isActive 
                          ? `0 0 12px ${level.color}60, 0 0 6px ${level.color}40, inset 0 0 10px ${level.color}20`
                          : `0 0 6px ${level.color}50, 0 0 3px ${level.color}30, inset 0 0 6px ${level.color}15`,
                        transform: isActive ? 'scale(1.1)' : 'scale(1)',
                        cursor: 'pointer',
                        opacity: 1,
                      }}
                    >
                      <span
                        className="text-xl"
                        style={{
                          fontFamily: 'Inter, Ubuntu, sans-serif',
                          color: '#FFFFFF',
                          textShadow: `0 0 6px ${level.color}80`,
                        }}
                      >
                        {level.number}
                      </span>
                    </button>
                    
                    <span 
                      className="text-sm"
                      style={{
                        fontFamily: 'Inter, Ubuntu, sans-serif',
                        color: 'rgba(255, 255, 255, 0.7)',
                      }}
                    >
                      {level.title}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Content Area - Fixed Height */}
          <div className="relative min-h-[200px] max-w-3xl mx-auto">
            <AnimatePresence mode="wait">
              {activeStep && (
                <motion.div
                  key={activeStep}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="w-full"
                >
                  {funnelLevels.map((level) => {
                    if (level.number !== activeStep) return null;
                    
                    const hexToRgb = (hex: string) => {
                      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
                      return result ? {
                        r: parseInt(result[1], 16),
                        g: parseInt(result[2], 16),
                        b: parseInt(result[3], 16)
                      } : { r: 198, g: 0, b: 161 };
                    };
                    
                    const rgb = hexToRgb(level.color);
                    
                    return (
                      <div 
                        key={level.number}
                        className="rounded-xl p-5 md:p-6 relative overflow-hidden"
                        style={{
                          background: `linear-gradient(135deg, rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.08) 0%, rgba(255, 255, 255, 0.02) 100%)`,
                          backdropFilter: 'blur(20px)',
                          border: `1px solid rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.2)`,
                          boxShadow: `0 8px 32px rgba(0, 0, 0, 0.3), 0 0 0 1px rgba(255, 255, 255, 0.05) inset, 0 1px 2px rgba(255, 255, 255, 0.1) inset`,
                        }}
                      >
                        {/* Glass reflection overlay */}
                        <div 
                          className="absolute top-0 left-0 right-0 h-16 pointer-events-none"
                          style={{
                            background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.06) 0%, transparent 100%)',
                          }}
                        />
                        
                        {/* Step number badge */}
                        <div className="flex items-start gap-4 mb-3 relative">
                          <div 
                            className="flex-shrink-0 w-11 h-11 rounded-lg flex items-center justify-center"
                            style={{
                              background: `radial-gradient(circle at 30% 30%, rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.3), rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.1))`,
                              border: `1px solid rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.4)`,
                              boxShadow: `0 0 12px ${level.color}30, inset 0 0 10px ${level.color}15`,
                            }}
                          >
                            <span
                              className="text-lg"
                              style={{
                                fontFamily: 'Inter, Ubuntu, sans-serif',
                                color: level.color,
                                textShadow: `0 0 8px ${level.color}60`,
                              }}
                            >
                              {level.number}
                            </span>
                          </div>
                          
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <level.icon
                                className="w-5 h-5 flex-shrink-0"
                                style={{ color: level.color, strokeWidth: 2 }}
                              />
                              <h3
                                className="text-lg md:text-xl"
                                style={{
                                  fontFamily: 'Inter, Ubuntu, sans-serif',
                                  color: '#FFFFFF',
                                }}
                              >
                                {level.title}
                              </h3>
                            </div>
                            <p
                              className="text-sm leading-relaxed"
                              style={{
                                fontFamily: 'Inter, Ubuntu, sans-serif',
                                color: 'rgba(255, 255, 255, 0.75)',
                              }}
                            >
                              {level.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-12 md:mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <p 
            className="text-sm md:text-base"
            style={{
              fontFamily: 'Inter, Ubuntu, sans-serif',
              color: 'rgba(255, 255, 255, 0.65)',
            }}
          >
            {t.funnel.cta}
          </p>
        </motion.div>
      </div>

      <style>{`
        .timeline-checkpoint:hover {
          transform: scale(1.05) !important;
          box-shadow: 0 0 0 4px rgba(0, 0, 0, 0.8), 0 0 30px #00E0FF !important;
        }
        
        .timeline-checkpoint:hover ~ .timeline-icon {
          transform: scale(1.05);
        }
        
        .timeline-line {
          box-shadow: 0 0 10px rgba(198, 0, 161, 0.3);
        }

        .timeline-checkpoint {
          border: none;
          outline: none;
        }
        
        .timeline-checkpoint:focus {
          outline: 2px solid #00E0FF;
          outline-offset: 2px;
        }
      `}</style>
    </section>
  );
}

// Helper function to adjust color brightness
function adjustBrightness(color: string, percent: number): string {
  const num = parseInt(color.replace('#', ''), 16);
  const amt = Math.round(2.55 * percent);
  const R = (num >> 16) + amt;
  const G = (num >> 8 & 0x00FF) + amt;
  const B = (num & 0x0000FF) + amt;
  return '#' + (
    0x1000000 +
    (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 +
    (G < 255 ? G < 1 ? 0 : G : 255) * 0x100 +
    (B < 255 ? B < 1 ? 0 : B : 255)
  ).toString(16).slice(1);
}
