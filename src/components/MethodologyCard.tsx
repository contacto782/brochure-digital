import { motion } from 'motion/react';

interface CardProps {
  step: any;
  isActive: boolean;
  offset: number;
  onClick: () => void;
  language: 'es' | 'en';
}

export function MethodologyCard({ step, isActive, offset, onClick }: CardProps) {
  const Icon = step.icon;
  
  // Configuración según posición
  let config;
  
  if (offset === 0) {
    // Card central activa - altura libre según contenido
    config = {
      left: 308,
      width: 280,
      height: 'auto',
      top: 0,
      bg: 'rgba(12,27,54,0.7)',
      border: 'rgba(255,255,255,0.18)',
      opacity: 1,
      zIndex: 30,
      blur: 0,
      gradTopH: 22,
      gradTopLeft: 0,
      gradTopOp: 0.9,
      gradTopWidth: 280,
      gradFullH: '100%',
      gradFullLeft: 0,
      gradFullOp: 0.7,
      gradFullWidth: 280,
      iconSize: 45,
      iconOpacity: 1,
      titleSize: 16,
      titleBlur: 0,
      showContent: true
    };
  } else if (offset === -1) {
    // Card izquierda cercana
    config = {
      left: 195,
      width: 202,
      height: 176,
      top: 52,
      bg: 'rgba(12,27,54,0.46)',
      border: 'rgba(255,255,255,0.16)',
      opacity: 0.8,
      zIndex: 20,
      blur: 2,
      gradTopH: 18,
      gradTopLeft: -0.1,
      gradTopOp: 0.857,
      gradTopWidth: 200,
      gradFullH: 175,
      gradFullLeft: -0.1,
      gradFullOp: 0.629,
      gradFullWidth: 200,
      iconSize: 35,
      iconOpacity: 1,
      titleSize: 13,
      titleBlur: 2,
      showContent: false
    };
  } else if (offset === 1) {
    // Card derecha cercana
    config = {
      left: 499,
      width: 202,
      height: 176,
      top: 52,
      bg: 'rgba(12,27,54,0.46)',
      border: 'rgba(255,255,255,0.16)',
      opacity: 0.8,
      zIndex: 20,
      blur: 2,
      gradTopH: 18,
      gradTopLeft: -0.1,
      gradTopOp: 0.857,
      gradTopWidth: 200,
      gradFullH: 175,
      gradFullLeft: -0.1,
      gradFullOp: 0.629,
      gradFullWidth: 200,
      iconSize: 35,
      iconOpacity: 1,
      titleSize: 13,
      titleBlur: 2,
      showContent: false
    };
  } else if (offset === -2) {
    // Card izquierda lejana
    config = {
      left: 88,
      width: 179,
      height: 157,
      top: 62,
      bg: 'rgba(12,27,54,0.34)',
      border: 'rgba(255,255,255,0.12)',
      opacity: 0.6,
      zIndex: 10,
      blur: 5,
      gradTopH: 16,
      gradTopLeft: -0.2,
      gradTopOp: 0.643,
      gradTopWidth: 178,
      gradFullH: 156,
      gradFullLeft: -0.2,
      gradFullOp: 0.471,
      gradFullWidth: 178,
      iconSize: 31,
      iconOpacity: 0.814,
      titleSize: 13,
      titleBlur: 5,
      showContent: false
    };
  } else if (offset === 2) {
    // Card derecha lejana
    config = {
      left: 629,
      width: 179,
      height: 157,
      top: 62,
      bg: 'rgba(12,27,54,0.34)',
      border: 'rgba(255,255,255,0.12)',
      opacity: 0.6,
      zIndex: 10,
      blur: 5,
      gradTopH: 16,
      gradTopLeft: -0.2,
      gradTopOp: 0.643,
      gradTopWidth: 178,
      gradFullH: 156,
      gradFullLeft: -0.2,
      gradFullOp: 0.471,
      gradFullWidth: 178,
      iconSize: 31,
      iconOpacity: 0.814,
      titleSize: 13,
      titleBlur: 5,
      showContent: false
    };
  } else {
    return null;
  }

  const handleCardClick = () => {
    if (!isActive) {
      onClick();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: config.opacity, filter: `blur(${config.blur}px)` }}
      transition={{ duration: 0.5 }}
      className="absolute"
      style={{
        left: `${config.left}px`,
        top: `${config.top}px`,
        width: `${config.width}px`,
        height: config.height === 'auto' ? 'auto' : `${config.height}px`,
        background: config.bg,
        borderRadius: '20px',
        zIndex: config.zIndex,
        boxShadow: isActive 
          ? '0 0 20px rgba(0, 230, 255, 0.4), 0 0 40px rgba(173, 70, 255, 0.3), 0 0 60px rgba(0, 230, 255, 0.2)'
          : '0 0 12px rgba(0, 230, 255, 0.25), 0 0 24px rgba(173, 70, 255, 0.2), 0 0 36px rgba(0, 230, 255, 0.1)',
        cursor: isActive ? 'default' : 'pointer'
      }}
    >
      {/* Overlay clickeable SOLO cuando NO está activa */}
      {!isActive && (
        <div
          onClick={handleCardClick}
          className="absolute inset-0 z-[5] cursor-pointer"
          style={{ borderRadius: '20px' }}
        />
      )}
      
      {/* Borde neón metálico */}
      <div
        className="absolute inset-0 rounded-[20px] pointer-events-none"
        style={{
          border: isActive ? '2px solid transparent' : '1px solid transparent',
          borderRadius: '20px',
          backgroundImage: isActive
            ? 'linear-gradient(135deg, #00E0FF 0%, #AD46FF 50%, #00E0FF 100%)'
            : 'linear-gradient(135deg, rgba(0,224,255,0.5) 0%, rgba(173,70,255,0.4) 50%, rgba(0,224,255,0.5) 100%)',
          WebkitMask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          mask: 'linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          boxShadow: isActive 
            ? '0 0 15px rgba(0, 230, 255, 0.5), 0 0 25px rgba(173, 70, 255, 0.3)'
            : '0 0 8px rgba(0, 230, 255, 0.3), 0 0 12px rgba(173, 70, 255, 0.2)'
        }}
      />
      
      {/* Gradiente superior blanco */}
      <div
        className="absolute rounded-tl-[20px] rounded-tr-[20px] pointer-events-none"
        style={{
          height: `${config.gradTopH}px`,
          left: `${config.gradTopLeft}px`,
          opacity: config.gradTopOp,
          top: `${config.gradTopLeft}px`,
          width: `${config.gradTopWidth}px`,
          background: 'linear-gradient(to bottom, rgba(255,255,255,0.2), rgba(0,0,0,0))'
        }}
      />

      {/* Gradiente azulado completo */}
      <div
        className="absolute rounded-[20px] pointer-events-none"
        style={{
          height: config.gradFullH === '100%' ? '100%' : `${config.gradFullH}px`,
          left: `${config.gradFullLeft}px`,
          opacity: config.gradFullOp,
          top: `${config.gradFullLeft}px`,
          width: `${config.gradFullWidth}px`,
          background: 'linear-gradient(to bottom, rgba(168,192,255,0.3), rgba(0,0,0,0))'
        }}
      />

      {/* Contenido - Siempre visible, sin flip */}
      <div className="flex flex-col items-center text-center px-6 py-8 gap-4 pointer-events-none">
        {/* Ícono */}
        <div
          className="rounded-full pointer-events-none shrink-0"
          style={{
            width: `${config.iconSize}px`,
            height: `${config.iconSize}px`,
            background: 'linear-gradient(135deg, rgba(0, 230, 255, 0.1), rgba(14, 165, 233, 0.05))',
            border: '1px solid rgba(0, 230, 255, 0.3)',
            boxShadow: isActive 
              ? '0 0 30px rgba(0, 230, 255, 0.4), 0 0 15px rgba(0, 230, 255, 0.2), inset 0 0 20px rgba(0, 230, 255, 0.1)'
              : '0 0 15px rgba(0, 230, 255, 0.2), inset 0 0 10px rgba(0, 230, 255, 0.05)',
            opacity: config.iconOpacity,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.4s ease'
          }}
        >
          <Icon
            style={{
              width: `${config.iconSize * 0.5}px`,
              height: `${config.iconSize * 0.5}px`,
              strokeWidth: isActive ? 2 : 1.5,
              color: isActive ? '#00e6ff' : '#60a5fa'
            }}
          />
        </div>

        {/* Título */}
        {config.showContent && (
          <p
            className="not-italic"
            style={{
              fontSize: `${config.titleSize}px`,
              fontWeight: 700,
              lineHeight: '20px',
              color: '#f0f0f0',
              filter: `blur(${config.titleBlur}px)`,
              opacity: isActive ? 1 : 0
            }}
          >
            {step.front.title}
          </p>
        )}

        {/* Título solo (para cards no activas) */}
        {!config.showContent && (
          <p
            className="text-center not-italic"
            style={{
              fontSize: `${config.titleSize}px`,
              fontWeight: 700,
              lineHeight: '20px',
              color: '#f0f0f0',
              filter: `blur(${config.titleBlur}px)`,
              opacity: isActive ? 1 : 0
            }}
          >
            {step.front.title}
          </p>
        )}

        {/* Descripción completa - siempre visible en card activa */}
        {config.showContent && (
          <p 
            className="text-sm leading-relaxed text-center not-italic" 
            style={{ 
              color: '#d9d9d9', 
              opacity: isActive ? 1 : 0 
            }}
          >
            {step.front.description}
          </p>
        )}
      </div>
    </motion.div>
  );
}