import { motion } from 'motion/react';
import logoImage from 'figma:asset/9d6e4baee3e27a8284a702df032be9f1292eba8d.png';

export function LogoBrand() {
  return (
    <motion.a
      href="https://ehlatam.com/"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed top-6 left-6 z-50 cursor-pointer"
      initial={{ opacity: 0, y: -20 }}
      animate={{ 
        opacity: 1, 
        y: 0,
      }}
      transition={{ 
        duration: 0.8,
        delay: 0.3,
      }}
      whileHover={{ 
        scale: 1.05,
        transition: { duration: 0.3 }
      }}
      whileTap={{ scale: 0.95 }}
      aria-label="Ir a eHunting LATAM"
    >
      {/* Logo Container with glow effect */}
      <div className="relative">
        <img 
          src={logoImage}
          alt="eHunting LATAM Logo" 
          className="h-10 w-auto sm:h-12 md:h-14 object-contain"
        />
      </div>
    </motion.a>
  );
}
