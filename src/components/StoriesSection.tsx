import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Building2, TrendingUp, Globe, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useLanguage } from '../utils/i18n';

interface Story {
  id: string;
  company: string;
  title: string;
  subtitle: string;
  content: string[];
  icon: typeof Building2;
  glowColor: string;
  accentColor: string;
  rating: number;
}

const storyIcons = [Building2, TrendingUp, Globe];
const storyColors = [
  { glow: 'rgba(232, 107, 43, 0.4)', accent: '#E86B2B' },
  { glow: 'rgba(0, 224, 255, 0.4)', accent: '#00E0FF' },
  { glow: 'rgba(139, 92, 246, 0.4)', accent: '#8B5CF6' }
];

export function StoriesSection() {
  const { t } = useLanguage();
  
  const stories: Story[] = t.stories.items.map((item, index) => ({
    id: item.company.toLowerCase().replace(/\s/g, '-'),
    company: item.company,
    title: item.title,
    subtitle: item.subtitle,
    content: item.content,
    icon: storyIcons[index],
    glowColor: storyColors[index].glow,
    accentColor: storyColors[index].accent,
    rating: 5
  }));

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev === 0 ? stories.length - 1 : prev - 1));
    resetTimer();
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === stories.length - 1 ? 0 : prev + 1));
    resetTimer();
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
    resetTimer();
  };

  const resetTimer = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  // Auto-play effect
  useEffect(() => {
    if (isPaused) return;

    timeoutRef.current = setTimeout(() => {
      setCurrentIndex((prev) => (prev === stories.length - 1 ? 0 : prev + 1));
    }, 5000); // Change slide every 5 seconds

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [currentIndex, isPaused]);

  return (
    <section className="py-16 sm:py-20 md:py-24 px-6 sm:px-8 relative overflow-hidden" style={{
      background: 'linear-gradient(180deg, #0B0E13 0%, #1A1E26 100%)'
    }}>
      {/* Subtle separator line at top */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent"></div>

      {/* Ambient background effects - optimized */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-xl opacity-30"></div>
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-xl opacity-30"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16 md:mb-20"
        >
          <h2 className="text-[rgb(249,138,62)] mb-4 sm:mb-5 uppercase tracking-wider text-3xl sm:text-4xl md:text-[32px] font-bold font-[Ubuntu]">
            {t.stories.title}
          </h2>
          <p 
            className="max-w-3xl mx-auto"
            style={{ 
              fontFamily: 'Inter, Ubuntu, sans-serif',
              color: '#C4C4C4'
            }}
          >
            {t.stories.subtitle}
          </p>
        </motion.div>

        {/* Carousel Container */}
        <div className="relative">
          {/* Navigation Arrows - Desktop (Glassmorphism) */}
          <button
            onClick={handlePrevious}
            className="hidden lg:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-16 z-30 w-12 h-12 items-center justify-center rounded-full transition-all duration-300 group hover:scale-110"
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.4)'
            }}
            aria-label="Previous story"
          >
            <ChevronLeft className="text-white/70 group-hover:text-white transition-colors duration-300" size={24} />
          </button>

          <button
            onClick={handleNext}
            className="hidden lg:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-16 z-30 w-12 h-12 items-center justify-center rounded-full transition-all duration-300 group hover:scale-110"
            style={{
              background: 'rgba(255, 255, 255, 0.08)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.4)'
            }}
            aria-label="Next story"
          >
            <ChevronRight className="text-white/70 group-hover:text-white transition-colors duration-300" size={24} />
          </button>

          {/* Cards Container - Desktop: 3 cards visible */}
          <div 
            className="hidden lg:block relative h-[600px]"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="relative w-full max-w-[1200px] h-full flex items-center justify-center">
                {[-1, 0, 1].map((offset) => {
                  const index = (currentIndex + offset + stories.length) % stories.length;
                  const story = stories[index];
                  const Icon = story.icon;
                  const isCenter = offset === 0;

                  return (
                    <motion.div
                      key={offset}
                      animate={{
                        x: `${offset * 110}%`,
                        opacity: isCenter ? 1 : 0.4,
                        scale: isCenter ? 1 : 0.85,
                        zIndex: isCenter ? 20 : 10
                      }}
                      transition={{ 
                        duration: 0.6, 
                        ease: [0.32, 0.72, 0, 1]
                      }}
                      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                      style={{
                        width: '380px',
                        pointerEvents: isCenter ? 'auto' : 'none'
                      }}
                    >
                      <motion.div
                        whileHover={isCenter ? { 
                          y: -10,
                          scale: 1.02
                        } : {}}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="relative overflow-hidden group"
                        style={{
                          background: 'rgba(255, 255, 255, 0.08)',
                          backdropFilter: 'blur(15px)',
                          WebkitBackdropFilter: 'blur(15px)',
                          border: '1px solid rgba(255, 255, 255, 0.15)',
                          borderRadius: '24px',
                          boxShadow: '0px 6px 24px rgba(0, 0, 0, 0.4)',
                          padding: '32px',
                          height: '550px',
                          display: 'flex',
                          flexDirection: 'column'
                        }}
                      >
                        {/* Decorative top accent */}
                        <div 
                          className="absolute top-0 left-0 w-full h-1 opacity-60"
                          style={{
                            background: `linear-gradient(90deg, ${story.accentColor}, transparent)`
                          }}
                        ></div>

                        {/* Hover glow effect */}
                        {isCenter && (
                          <motion.div 
                            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                            style={{
                              borderRadius: '24px',
                              boxShadow: `0 0 40px ${story.glowColor}`
                            }}
                          ></motion.div>
                        )}

                        {/* Content */}
                        <div className="relative z-10 flex flex-col h-full">
                          {/* Company badge */}
                          <div 
                            className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full self-start"
                            style={{
                              background: 'rgba(255, 255, 255, 0.1)',
                              backdropFilter: 'blur(10px)',
                              WebkitBackdropFilter: 'blur(10px)',
                              border: `1px solid ${story.accentColor}60`
                            }}
                          >
                            <div 
                              className="w-2 h-2 rounded-full animate-pulse"
                              style={{ backgroundColor: story.accentColor }}
                            ></div>
                            <span 
                              className="tracking-wide uppercase text-xs"
                              style={{ 
                                fontFamily: 'Inter, Ubuntu, sans-serif',
                                color: story.accentColor
                              }}
                            >
                              {story.company}
                            </span>
                          </div>

                          {/* Title */}
                          <h3 
                            className="mb-2 pr-12 text-lg"
                            style={{ 
                              fontFamily: 'Inter, Ubuntu, sans-serif',
                              color: '#FFFFFF'
                            }}
                          >
                            {story.title}
                          </h3>

                          {/* Subtitle */}
                          <p 
                            className="mb-4 italic text-sm"
                            style={{ 
                              fontFamily: 'Inter, Ubuntu, sans-serif',
                              color: '#C4C4C4'
                            }}
                          >
                            {story.subtitle}
                          </p>

                          {/* Divider */}
                          <div 
                            className="h-px mb-4"
                            style={{
                              background: `linear-gradient(to right, ${story.accentColor}60, ${story.accentColor}40, transparent)`
                            }}
                          ></div>

                          {/* Content paragraphs - Scrollable */}
                          <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2" style={{
                            scrollbarWidth: 'thin',
                            scrollbarColor: 'rgba(255, 255, 255, 0.2) transparent'
                          }}>
                            {story.content.map((paragraph, idx) => (
                              <p 
                                key={idx}
                                className="leading-relaxed text-sm"
                                style={{ 
                                  fontFamily: 'Inter, Ubuntu, sans-serif',
                                  color: '#D3D3D3'
                                }}
                              >
                                {paragraph}
                              </p>
                            ))}
                          </div>

                          {/* Stars Rating */}
                          <div className="flex items-center justify-center gap-1 pt-4 border-t border-white/10">
                            {Array.from({ length: story.rating }).map((_, idx) => (
                              <Star
                                key={idx}
                                size={18}
                                className="fill-[#FFD700] text-[#FFD700] group-hover:scale-110 transition-transform duration-300"
                                style={{
                                  filter: 'drop-shadow(0 0 4px rgba(255, 215, 0, 0.4))',
                                  transitionDelay: `${idx * 50}ms`
                                }}
                              />
                            ))}
                          </div>
                        </div>

                        {/* 3D depth effect */}
                        <div 
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            borderRadius: '24px',
                            boxShadow: 'inset 0 1px 2px rgba(255, 255, 255, 0.1), inset 0 -1px 2px rgba(0, 0, 0, 0.3)'
                          }}
                        ></div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile/Tablet: Single card view */}
          <div 
            className="lg:hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setIsPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="w-full max-w-md mx-auto"
              >
                {(() => {
                  const story = stories[currentIndex];
                  const Icon = story.icon;

                  return (
                    <motion.div
                      className="relative overflow-hidden"
                      style={{
                        background: 'rgba(255, 255, 255, 0.08)',
                        backdropFilter: 'blur(15px)',
                        WebkitBackdropFilter: 'blur(15px)',
                        border: '1px solid rgba(255, 255, 255, 0.15)',
                        borderRadius: '24px',
                        boxShadow: '0px 6px 24px rgba(0, 0, 0, 0.4)',
                        padding: '32px',
                        minHeight: '500px',
                        display: 'flex',
                        flexDirection: 'column'
                      }}
                    >
                      {/* Decorative top accent */}
                      <div 
                        className="absolute top-0 left-0 w-full h-1 opacity-60"
                        style={{
                          background: `linear-gradient(90deg, ${story.accentColor}, transparent)`
                        }}
                      ></div>

                      {/* Content */}
                      <div className="relative z-10 flex flex-col h-full">
                        {/* Company badge */}
                        <div 
                          className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full self-start"
                          style={{
                            background: 'rgba(255, 255, 255, 0.1)',
                            backdropFilter: 'blur(10px)',
                            WebkitBackdropFilter: 'blur(10px)',
                            border: `1px solid ${story.accentColor}60`
                          }}
                        >
                          <div 
                            className="w-2 h-2 rounded-full animate-pulse"
                            style={{ backgroundColor: story.accentColor }}
                          ></div>
                          <span 
                            className="tracking-wide uppercase text-xs"
                            style={{ 
                              fontFamily: 'Inter, Ubuntu, sans-serif',
                              color: story.accentColor
                            }}
                          >
                            {story.company}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 
                          className="mb-2 pr-12"
                          style={{ 
                            fontFamily: 'Inter, Ubuntu, sans-serif',
                            color: '#FFFFFF'
                          }}
                        >
                          {story.title}
                        </h3>

                        {/* Subtitle */}
                        <p 
                          className="mb-4 italic text-sm"
                          style={{ 
                            fontFamily: 'Inter, Ubuntu, sans-serif',
                            color: '#C4C4C4'
                          }}
                        >
                          {story.subtitle}
                        </p>

                        {/* Divider */}
                        <div 
                          className="h-px mb-4"
                          style={{
                            background: `linear-gradient(to right, ${story.accentColor}60, ${story.accentColor}40, transparent)`
                          }}
                        ></div>

                        {/* Content paragraphs */}
                        <div className="flex-1 space-y-3 mb-4">
                          {story.content.map((paragraph, idx) => (
                            <p 
                              key={idx}
                              className="leading-relaxed text-sm"
                              style={{ 
                                fontFamily: 'Inter, Ubuntu, sans-serif',
                                color: '#D3D3D3'
                              }}
                            >
                              {paragraph}
                            </p>
                          ))}
                        </div>

                        {/* Stars Rating */}
                        <div className="flex items-center justify-center gap-1 pt-4 border-t border-white/10">
                          {Array.from({ length: story.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              size={18}
                              className="fill-[#FFD700] text-[#FFD700]"
                              style={{
                                filter: 'drop-shadow(0 0 4px rgba(255, 215, 0, 0.4))'
                              }}
                            />
                          ))}
                        </div>
                      </div>

                      {/* 3D depth effect */}
                      <div 
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          borderRadius: '24px',
                          boxShadow: 'inset 0 1px 2px rgba(255, 255, 255, 0.1), inset 0 -1px 2px rgba(0, 0, 0, 0.3)'
                        }}
                      ></div>
                    </motion.div>
                  );
                })()}
              </motion.div>
            </AnimatePresence>

            {/* Mobile Navigation Buttons */}
            <div className="flex justify-center gap-4 mt-8">
              <button
                onClick={handlePrevious}
                className="w-12 h-12 flex items-center justify-center rounded-full active:scale-95 transition-transform"
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.4)'
                }}
                aria-label="Previous story"
              >
                <ChevronLeft className="text-white/70" size={24} />
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 flex items-center justify-center rounded-full active:scale-95 transition-transform"
                style={{
                  background: 'rgba(255, 255, 255, 0.08)',
                  backdropFilter: 'blur(12px)',
                  WebkitBackdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 255, 255, 0.15)',
                  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.4)'
                }}
                aria-label="Next story"
              >
                <ChevronRight className="text-white/70" size={24} />
              </button>
            </div>
          </div>
        </div>

        {/* Indicators with Glassmorphism and Progress Animation */}
        <div className="flex justify-center gap-3 mt-12">
          {stories.map((story, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className="group relative transition-all duration-300"
              aria-label={`Go to story ${index + 1}`}
            >
              {/* Background dot */}
              <div
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8'
                    : 'w-2.5 group-hover:w-4'
                }`}
                style={{
                  backgroundColor: index === currentIndex ? story.accentColor : 'rgba(255, 255, 255, 0.3)',
                  boxShadow: index === currentIndex ? `0 0 12px ${story.accentColor}80` : 'none'
                }}
              ></div>
              
              {/* Animated progress bar for active indicator */}
              {index === currentIndex && !isPaused && (
                <motion.div
                  className="absolute top-0 left-0 h-2.5 rounded-full"
                  style={{
                    backgroundColor: story.accentColor,
                    filter: `brightness(1.3)`,
                  }}
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ 
                    duration: 5, 
                    ease: 'linear',
                    repeat: 0
                  }}
                ></motion.div>
              )}
              
              {/* Glow effect on active indicator */}
              {index === currentIndex && (
                <motion.div
                  layoutId="activeIndicator"
                  className="absolute inset-0 rounded-full blur-md"
                  style={{
                    backgroundColor: story.accentColor,
                    opacity: 0.5
                  }}
                ></motion.div>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
