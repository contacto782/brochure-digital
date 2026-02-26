import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

// Logos de clientes simulados (nombres de empresas reconocidas en LATAM)
const clients = [
  { name: 'Mercado Libre', color: '#FFE600' },
  { name: 'Globant', color: '#9FD62E' },
  { name: 'Rappi', color: '#FF5A00' },
  { name: 'VTEX', color: '#F71963' },
  { name: 'Nubank', color: '#820AD1' },
  { name: 'Kavak', color: '#00DC8C' },
  { name: 'Clip', color: '#00D4C8' },
  { name: 'Cornershop', color: '#00A650' },
  { name: 'Ualá', color: '#FF4444' },
  { name: 'dLocal', color: '#FF3366' },
  { name: 'Auth0', color: '#EB5424' },
  { name: 'Bitso', color: '#00D395' },
];

// Duplicamos el array para el efecto infinito
const infiniteClients = [...clients, ...clients];

export function ClientsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="clients" ref={ref} className="relative py-24 bg-gradient-to-b from-black via-gray-900 to-black overflow-hidden">
      {/* Fondo decorativo */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-cyan-500 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Título de sección */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.span
            className="text-cyan-400 tracking-widest text-sm uppercase mb-4 block"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Nuestros Clientes
          </motion.span>
          <motion.h2
            className="text-5xl md:text-6xl text-white mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            Empresas que Confían en Nosotros
          </motion.h2>
          <motion.p
            className="text-xl text-gray-400 max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Trabajamos con las organizaciones más innovadoras y disruptivas de Latinoamérica
          </motion.p>
        </motion.div>

        {/* Slider infinito */}
        <div className="relative">
          {/* Gradientes laterales para efecto fade */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10" />

          {/* Contenedor del slider */}
          <motion.div
            className="flex gap-8 py-8"
            animate={{
              x: [0, -50 * clients.length],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: 'loop',
                duration: 30,
                ease: 'linear',
              },
            }}
          >
            {infiniteClients.map((client, index) => (
              <motion.div
                key={`${client.name}-${index}`}
                className="flex-shrink-0 w-64 h-32 bg-gradient-to-br from-gray-900 to-black border border-gray-800 rounded-2xl flex items-center justify-center group hover:border-orange-500/50 transition-all duration-300"
                whileHover={{ y: -8, scale: 1.05 }}
              >
                <div className="text-center">
                  {/* Logo simulado */}
                  <motion.div
                    className="w-16 h-16 mx-auto mb-3 rounded-xl flex items-center justify-center"
                    style={{
                      background: `linear-gradient(135deg, ${client.color}20 0%, ${client.color}10 100%)`,
                      border: `1px solid ${client.color}30`,
                    }}
                    whileHover={{ rotate: 5 }}
                    transition={{ duration: 0.3 }}
                  >
                    <span
                      className="text-2xl font-bold"
                      style={{ color: client.color }}
                    >
                      {client.name.charAt(0)}
                    </span>
                  </motion.div>
                  
                  {/* Nombre */}
                  <p className="text-white text-lg group-hover:text-orange-400 transition-colors duration-300">
                    {client.name}
                  </p>
                </div>

                {/* Efecto hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-500/0 to-cyan-500/0 group-hover:from-orange-500/5 group-hover:to-cyan-500/5 rounded-2xl transition-all duration-300" />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Estadísticas de clientes */}
        <motion.div
          className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {[
            { value: '150+', label: 'Empresas Atendidas' },
            { value: '12', label: 'Países' },
            { value: '8+', label: 'Años de Experiencia' },
            { value: '98%', label: 'Satisfacción' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center p-6 bg-black/50 border border-gray-800 rounded-xl hover:border-orange-500/50 transition-all duration-300"
              whileHover={{ y: -4 }}
              transition={{ delay: 1 + index * 0.1 }}
            >
              <div className="text-4xl md:text-5xl bg-gradient-to-r from-orange-500 to-cyan-400 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
