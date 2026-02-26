import { motion, useInView } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { Calendar, Briefcase, Globe2, ThumbsUp, TrendingUp } from 'lucide-react';
import { useLanguage } from '../utils/i18n';

interface MetricData {
  icon: any;
  value: string;
  suffix: string;
  label: string;
  color: string;
  endValue: number;
}

const metricIcons = [Calendar, Briefcase, Globe2, ThumbsUp, TrendingUp];
const metricValues = [
  { value: '14', suffix: '+', color: '#E86B2B', endValue: 14 },
  { value: '1000', suffix: '+', color: '#00E0FF', endValue: 1000 },
  { value: '5', suffix: '+', color: '#E86B2B', endValue: 5 },
  { value: '95', suffix: '%', color: '#00E0FF', endValue: 95 },
  { value: '87', suffix: '%', color: '#E86B2B', endValue: 87 }
];

function CounterAnimation({ endValue, suffix, inView }: { endValue: number; suffix: string; inView: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let startTime: number | null = null;
    const duration = 2000; // 2 seconds animation

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * endValue));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [endValue, inView]);

  return (
    <span className="text-white text-3xl sm:text-4xl md:text-5xl drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">
      {suffix === '+' && suffix}
      {count}
      {suffix !== '+' && suffix}
    </span>
  );
}

export function MetricsSection() {
  const { t } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const metrics: MetricData[] = t.metrics.items.map((item, index) => ({
    icon: metricIcons[index],
    label: item.label,
    ...metricValues[index]
  }));

  return (
    <section 
      ref={ref}
      className="py-16 sm:py-20 md:py-24 px-6 sm:px-8 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #000000 0%, #0a0f1a 50%, #000000 100%)'
      }}
    >
      {/* Background subtle glow effects - optimized */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
        <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-xl"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Metrics Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6"
        >
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ 
                  duration: 0.6,
                  delay: index * 0.1,
                  ease: 'easeOut'
                }}
                whileHover={{ 
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
                className="group relative"
              >
                {/* Card with glassmorphism */}
                <div className="bg-gradient-to-b from-gray-900/40 to-gray-950/40 backdrop-blur-sm rounded-2xl p-6 sm:p-8 border border-gray-800/50 hover:border-gray-700/70 transition-all duration-300 flex flex-col items-center text-center h-full">
                  
                  {/* Icon with glow effect */}
                  <div 
                    className="mb-4 sm:mb-6 relative"
                    style={{
                      filter: `drop-shadow(0 0 0px ${metric.color})`
                    }}
                  >
                    <div className="relative">
                      <Icon 
                        className="w-12 h-12 sm:w-14 sm:h-14 stroke-[1.5] transition-all duration-300 group-hover:scale-110"
                        style={{ 
                          color: metric.color,
                          filter: `drop-shadow(0 0 8px ${metric.color}40)`
                        }}
                      />
                      {/* Glow ring on hover */}
                      <div 
                        className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl"
                        style={{
                          background: `radial-gradient(circle, ${metric.color}40 0%, transparent 70%)`
                        }}
                      ></div>
                    </div>
                  </div>

                  {/* Counter Number */}
                  <div className="mb-3 sm:mb-4">
                    <CounterAnimation 
                      endValue={metric.endValue} 
                      suffix={metric.suffix}
                      inView={isInView}
                    />
                  </div>

                  {/* Label */}
                  <p 
                    className="text-gray-400 text-sm sm:text-base leading-relaxed"
                    style={{ fontFamily: 'Inter, Ubuntu, sans-serif' }}
                  >
                    {metric.label}
                  </p>
                </div>

                {/* Hover glow effect */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-2xl"
                  style={{
                    background: `radial-gradient(circle at center, ${metric.color}20 0%, transparent 70%)`
                  }}
                ></div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
