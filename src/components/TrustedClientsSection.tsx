import { motion } from "motion/react";
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Language } from '../App';
import { translations } from '../utils/translations';
import nestleLogo from 'figma:asset/238c0a9772b46125717f41e760ff7f26552e46eb.png';
import ashleyLogo from 'figma:asset/976b31309b2eaa5262b359de8e322513a194c2b2.png';
import colgateLogo from 'figma:asset/a36b780c254a00fd618b3155604d109f50a42dcd.png';
import cruzVerdeLogo from 'figma:asset/601d85d2210cee73a2c78f880fb5a2c6d49872f3.png';
import entelLogo from 'figma:asset/5512d074a33b78f004e670806872104e9236a637.png';
import femsaLogo from 'figma:asset/2d8f8187623034a82783d83c70124ceb510152a5.png';
import indumotoraLogo from 'figma:asset/4a608e2a291837b35e59e2c655f87c437fc390b7.png';
import jumboLogo from 'figma:asset/c062decd1e150aac622e2822004601f015b341f7.png';
import libertyLogo from 'figma:asset/e63ef12b74f7c4cc48071ad25802deaf64a0ffa9.png';
import mccannLogo from 'figma:asset/f8d007e233f399dbf50f49d14f245961be6cff1a.png';
import mrmLogo from 'figma:asset/11478a31c4b9f4c3cab646d562af8495bd43cbb5.png';
import ripleyLogo from 'figma:asset/4684bedf0a65104c63136608a26b144b8dbd5c49.png';
import subaruLogo from 'figma:asset/a3c332e38ff091be51275992cd7e5b1a38480d1b.png';
import vtrLogo from 'figma:asset/e65b11c16b0e62f12b62c103598e4eec4a5ef271.png';
import bancoRipleyLogo from 'figma:asset/62503876dc67c5e6cc1e3f83dcc6f089b94acd85.png';
import lorealLogo from 'figma:asset/da158e4c236449c65c335e0720bca529ea6824ca.png';

interface TrustedClientsSectionProps {
  language: Language;
}

export default function TrustedClientsSection({ language }: TrustedClientsSectionProps) {
  const t = translations[language].clients;
  
  const clients = [
    {
      name: "Nestlé",
      logo: nestleLogo
    },
    {
      name: "Ashley",
      logo: ashleyLogo
    },
    {
      name: "L'Oréal Paris",
      logo: lorealLogo
    },
    {
      name: "Colgate",
      logo: colgateLogo
    },
    {
      name: "Cruz Verde",
      logo: cruzVerdeLogo
    },
    {
      name: "Entel",
      logo: entelLogo
    },
    {
      name: "FEMSA",
      logo: femsaLogo
    },
    {
      name: "Indumotora",
      logo: indumotoraLogo
    },
    {
      name: "Jumbo",
      logo: jumboLogo
    },
    {
      name: "Liberty Latin America",
      logo: libertyLogo
    },
    {
      name: "McCann",
      logo: mccannLogo
    },
    {
      name: "MRM",
      logo: mrmLogo
    },
    {
      name: "Ripley",
      logo: ripleyLogo
    },
    {
      name: "Subaru",
      logo: subaruLogo
    },
    {
      name: "VTR",
      logo: vtrLogo
    },
    {
      name: "Banco Ripley",
      logo: bancoRipleyLogo
    }
  ];

  return (
    <section id="clientes" className="relative w-full flex flex-col items-center px-6 pt-20 pb-16 md:pt-30 md:pb-30 justify-center bg-gradient-to-b from-black to-gray-900 overflow-x-hidden">
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="flex flex-col items-center justify-center text-center space-y-6">
          
          {/* Label Superior */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-cyan-400 tracking-wider uppercase text-2xl md:text-3xl"
          >
            <span className="md:hidden">{t.title.toUpperCase()}</span>
            <span className="hidden md:inline">{t.title}</span>
          </motion.p>

          {/* Título Principal */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="text-lg text-white max-w-4xl -mt-2"
          >
            {t.subtitle}
          </motion.h2>

          {/* Grid de logos flotantes - 4 columnas */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="w-full max-w-5xl mx-auto grid grid-cols-4 gap-x-8 gap-y-12 mt-6 items-center justify-items-center"
          >
            {clients.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ 
                  scale: 1.15,
                  filter: 'drop-shadow(0 0 12px rgba(0, 224, 255, 0.25))',
                  transition: { duration: 0.15 }
                }}
                transition={{ 
                  duration: 0.3,
                  delay: 0.6 + (index * 0.05)
                }}
                viewport={{ once: true }}
                className="flex items-center justify-center cursor-pointer h-[80px]"
              >
                <ImageWithFallback
                  src={client.logo}
                  alt={client.name}
                  className={
                    client.name === "L'Oréal Paris" ? "max-w-[320px] md:max-w-[200px] max-h-[130px] md:max-h-[80px] w-full h-auto object-contain" : 
                    client.name === "Cruz Verde" ? "max-w-[240px] max-h-[100px] w-full h-auto object-contain" : 
                    client.name === "Indumotora" ? "max-w-[240px] max-h-[100px] w-full h-auto object-contain" : 
                    client.name === "Jumbo" ? "max-w-[240px] max-h-[100px] w-full h-auto object-contain" : 
                    client.name === "Liberty Latin America" ? "max-w-[220px] max-h-[95px] w-full h-auto object-contain" : 
                    client.name === "McCann" ? "max-w-[220px] max-h-[95px] w-full h-auto object-contain" : 
                    client.name === "Ripley" ? "max-w-[450px] md:max-w-[280px] max-h-[200px] md:max-h-[120px] w-full h-auto object-contain" : 
                    "max-w-[170px] max-h-[60px] w-full h-auto object-contain"
                  }
                  style={{ filter: 'none' }}
                />
              </motion.div>
            ))}
          </motion.div>

          {/* Texto Final */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            viewport={{ once: true }}
            className="text-lg text-gray-300 max-w-2xl leading-relaxed mt-8 md:mt-4"
          >
            {t.cta}
          </motion.p>

        </div>
      </div>
    </section>
  );
}