import image_24787c4cc53a81081956f47f8694d155f5cef1f2 from 'figma:asset/24787c4cc53a81081956f47f8694d155f5cef1f2.png';
import image_9b2209dfd313e3988d12acf63093dc7d98be532b from 'figma:asset/9b2209dfd313e3988d12acf63093dc7d98be532b.png';
import image_37e2928b76eb99f4220303dc55f30f83f6b76260 from 'figma:asset/37e2928b76eb99f4220303dc55f30f83f6b76260.png';
import image_37e2928b76eb99f4220303dc55f30f83f6b76260 from 'figma:asset/37e2928b76eb99f4220303dc55f30f83f6b76260.png';
import image_d6c439c422b0a948d6da5264415e7d24d779fa21 from 'figma:asset/d6c439c422b0a948d6da5264415e7d24d779fa21.png';
import image_9b2209dfd313e3988d12acf63093dc7d98be532b from 'figma:asset/9b2209dfd313e3988d12acf63093dc7d98be532b.png';
import image_cfc3d986417cead88fb9208bd5495672fab7a3c2 from 'figma:asset/cfc3d986417cead88fb9208bd5495672fab7a3c2.png';
import image_fbb906ecda20e9c241f3bd0e70283444d9e4fae9 from 'figma:asset/fbb906ecda20e9c241f3bd0e70283444d9e4fae9.png';
import image_bea6aea34b370b7997c1fa5f1157a0b6987cf1d2 from 'figma:asset/bea6aea34b370b7997c1fa5f1157a0b6987cf1d2.png';
import image_c873387ffc04fd2ab625e06bda0c8ba27ede4d70 from 'figma:asset/c873387ffc04fd2ab625e06bda0c8ba27ede4d70.png';
import image_24787c4cc53a81081956f47f8694d155f5cef1f2 from 'figma:asset/24787c4cc53a81081956f47f8694d155f5cef1f2.png';
import image_6c0366b1b127d089ee175e4769f73d16d321e68b from 'figma:asset/6c0366b1b127d089ee175e4769f73d16d321e68b.png';
import image_5622785c4a49d27ca8fe2d217092e44d95c3bdbb from 'figma:asset/5622785c4a49d27ca8fe2d217092e44d95c3bdbb.png';
import image_c5e9523b9fb92ec8542c0b599fa2c054703bf858 from 'figma:asset/c5e9523b9fb92ec8542c0b599fa2c054703bf858.png';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';
import { Language } from '../App';
import { translations } from '../utils/translations';

interface TeamMember {
  photo: string;
  name: string;
  position: string;
  description: string;
  keywords: string[];
}

const teamMembers: TeamMember[] = [
  {
    photo: image_c5e9523b9fb92ec8542c0b599fa2c054703bf858,
    name: "Aldo Myrick",
    position: "Ingeniero Civil Industrial",
    description: "Ingeniero Civil Industrial, Diploma en Management de la University of Derby, Reino Unido, apasionado por la innovación y transformación digital. Co-founder del Comité de Comercio Electrónico de Chile, pilar en la creación de iniciativas que han transformado la industria digital en América Latina tales como Cyber Monday y eCommerce Day. Consultor de empresas en procesos de transformación digital, participación en APEC, ONU y FEALAC.",
    keywords: []
  },
  {
    photo: image_5622785c4a49d27ca8fe2d217092e44d95c3bdbb,
    name: "Jaime Cifuentes",
    position: "Ingeniero en Finanzas",
    description: "Ingeniero en Finanzas, Diplomado en Gestión de Negocios. Socio en empresas de consultoría en capacitación y de marketing digital. Participó en programas de emprendimiento e innovación organizados por APEC en Taiwán y Centro de Capacitación Internacional Golda Meir, Israel. Amplia experiencia en asesoría a empresas, evaluación de proyectos, eficiencia operacional.",
    keywords: []
  },
  {
    photo: image_6c0366b1b127d089ee175e4769f73d16d321e68b,
    name: "Jesús Rodríguez",
    position: "Líder del área de tecnologías e integraciones",
    description: "Líder del área de tecnologías, integraciones, desarrollo de software, servicios digitales y datos. Cuenta con experiencia en Data Science, Analytics, Software development, Digital Marketing, Performance, SEM/SEO e innovación.",
    keywords: []
  },
  {
    photo: image_24787c4cc53a81081956f47f8694d155f5cef1f2,
    name: "Lauren Ramírez",
    position: "Psicóloga especializada en selección digital",
    description: "Psicóloga especializada en selección de talentos digitales y gestión del capital humano, con énfasis en process automatization y herramientas de IA aplicadas a la selección. Cuenta con experiencia en proyectos de talent acquisition y transformación digital para grandes organizaciones en la región latinoamericana.",
    keywords: []
  },
  {
    photo: image_c873387ffc04fd2ab625e06bda0c8ba27ede4d70,
    name: "Arantxa Martinez",
    position: "Psicóloga Organizacional",
    description: "Psicóloga especializada en reclutamiento y selección de talento IT, con experiencia en sourcing avanzado, evaluación por competencias y gestión de procesos de selección para roles tecnológicos en empresas de diversos sectores. Enfocada en conectar el talento adecuado con oportunidades estratégicas en transformación digital.",
    keywords: []
  },
  {
    photo: image_bea6aea34b370b7997c1fa5f1157a0b6987cf1d2,
    name: "Ingrids Porto",
    position: "Psicóloga especializada en Career Success",
    description: "Psicóloga especializada en Carrer Success, certificada en IA generativa para ejecutivos y líderes empresariales, IT Recruiter, Gestión del talento humano, Técnicas para optimizar los procesos de selección del talento, nuevas tendencias, Effective problem-solving and decision making. Amplia experiencia en Selección para compañías a nivel Latam.",
    keywords: []
  },
  {
    photo: image_fbb906ecda20e9c241f3bd0e70283444d9e4fae9,
    name: "Liz Dayana Martínez Lora",
    position: "Selección Digital & Automatización",
    description: "Psicóloga experta en selección de talento digital y gestión humana, enfocada en IA y automatización para reclutamiento. Actualmente apoyo proyectos de adquisición de talento IT y transformación digital en LATAM. Conecto perfiles estratégicos con entornos tecnológicos en crecimiento.",
    keywords: []
  },
  {
    photo: image_cfc3d986417cead88fb9208bd5495672fab7a3c2,
    name: "Liceth Katherine Lozano Diaz",
    position: "Psicóloga especializada en reclutamiento IT",
    description: "Psicóloga especializada en reclutamiento IT, experta en sourcing y entrevistas por competencias en LATAM. Apasionada por el talento humano y el reclutamiento digital, enfocada en transformar culturas empresariales.",
    keywords: []
  },
  {
    photo: image_37e2928b76eb99f4220303dc55f30f83f6b76260,
    name: "Marcela Albarracín",
    position: "Tecnóloga en Sistemas en formación",
    description: "Tecnóloga en Sistemas en formación, con experiencia en desarrollo de software intensivo y aprendizaje autodidacta enfocado en herramientas digitales y automatización. Apasionada por la innovación, combina conocimientos en tecnología, bases de datos y automatización con una visión estratégica enfocada en mejorar la eficiencia de los procesos empresariales. Su enfoque está en conectar personas, tecnología e inteligencia artificial para construir soluciones prácticas y escalables.",
    keywords: []
  },
  {
    photo: image_d6c439c422b0a948d6da5264415e7d24d779fa21,
    name: "Wendy Jiménez",
    position: "Marketing Manager Consultant",
    description: "Estratega en SEO y marketing digital con experiencia en posicionamiento orgánico, optimización del rendimiento web y desarrollo de productos digitales. Ha trabajado en proyectos digitales aplicando técnicas de Growth Marketing con impacto exponencial en el spin off del negocio de diversas marcas.",
    keywords: []
  },
  {
    photo: image_9b2209dfd313e3988d12acf63093dc7d98be532b,
    name: "Alexandra Ortegón Uribe",
    position: "Diseñadora Gráfica & Identidad Visual",
    description: "Diseñadora gráfica con experiencia en identidad visual, diseño web y comunicación digital. Desarrolla soluciones visuales alineadas con los objetivos de marca, asegurando coherencia estética en plataformas digitales y redes sociales. Su trabajo combina creatividad, estrategia y enfoque funcional para fortalecer la presencia de marca.",
    keywords: []
  }
];

const TeamCard = ({ member, index, language }: { member: TeamMember; index: number; language: Language }) => {
  const t = translations[language].team;
  const [isExpanded, setIsExpanded] = useState(false);
  
  // Obtener los datos traducidos del miembro
  const memberTranslation = t.members.find(m => m.name === member.name) || {
    name: member.name,
    role: member.position,
    description: member.description,
    expertise: []
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: [0.43, 0.13, 0.23, 0.96]
      }}
      className="relative flex flex-col items-center p-6 rounded-[22px] backdrop-blur-[25px] border w-full max-w-[420px] overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, rgba(0, 230, 255, 0.1) 0%, rgba(217, 70, 239, 0.1) 50%, rgba(251, 146, 60, 0.1) 100%)',
        borderColor: 'rgba(0, 230, 255, 0.3)',
        backdropFilter: 'blur(25px)',
        WebkitBackdropFilter: 'blur(25px)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
      }}
    >
      {/* Degradado decorativo de fondo */}
      <div 
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(circle at top right, rgba(0, 230, 255, 0.15), transparent 50%), radial-gradient(circle at bottom left, rgba(251, 146, 60, 0.15), transparent 50%)',
        }}
      />

      {/* Contenido con z-index superior */}
      <div className="relative z-10 flex flex-col items-center w-full pt-6">
        {/* Foto circular grande centrada */}
        <div className="flex-shrink-0 mb-5">
          <ImageWithFallback
            src={member.photo}
            alt={member.name}
            className="w-32 h-32 sm:w-40 sm:h-40 md:w-[160px] md:h-[160px] rounded-full object-cover"
          />
        </div>

        {!isExpanded ? (
          <>
            {/* Nombre */}
            <h3 className="text-lg sm:text-xl md:text-[22px] text-white text-center mb-2">
              {memberTranslation.name}
            </h3>

            {/* Cargo */}
            <p className="text-sm sm:text-base text-white/70 text-center mb-4">
              {memberTranslation.role}
            </p>

            {/* Keywords/Tags */}
            {member.keywords.length > 0 && (
              <div className="flex flex-wrap gap-[10px] justify-center mb-5">
                {member.keywords.map((keyword, idx) => (
                  <div
                    key={idx}
                    className="px-[14px] py-[6px] rounded-xl border border-[#0BD6F9]"
                    style={{ background: 'transparent' }}
                  >
                    <span className="text-sm text-[#0BD6F9]">
                      {keyword}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* Botón Ver más */}
            <button
              onClick={() => setIsExpanded(true)}
              className="mt-auto px-6 py-2 rounded-xl border border-[#0BD6F9] text-[#0BD6F9] hover:bg-[#0BD6F9] hover:text-white transition-all duration-300 text-sm sm:text-base"
              style={{ background: 'transparent' }}
            >
              {language === 'es' ? 'Ver más' : 'View more'}
            </button>
          </>
        ) : (
          <>
            {/* Texto completo del perfil */}
            <p className="text-sm sm:text-base leading-[140%] text-white/80 text-center mb-5">
              {memberTranslation.description}
            </p>

            {/* Botón Cerrar */}
            <button
              onClick={() => setIsExpanded(false)}
              className="mt-auto px-6 py-2 rounded-xl border border-[#0BD6F9] text-[#0BD6F9] hover:bg-[#0BD6F9] hover:text-white transition-all duration-300 text-sm sm:text-base"
              style={{ background: 'transparent' }}
            >
              {language === 'es' ? 'Cerrar' : 'Close'}
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
};

interface TeamSectionProps {
  language: Language;
}

export default function TeamSection({ language }: TeamSectionProps) {
  const t = translations[language].team;
  
  return (
    <section
      id="equipo"
      className="relative w-full flex flex-col items-center px-6 pt-20 pb-16 md:pt-30 md:pb-30 justify-center"
      style={{
        background: 'linear-gradient(180deg, #000000 0%, #1a1a1a 100%)'
      }}
    >
      {/* Pattern decorativo sutil */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230BD6F9' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '60px 60px'
        }}
      />

      {/* Contenido */}
      <div className="relative z-10 flex flex-col gap-8 md:gap-12 lg:gap-[60px]">
        
        {/* Header */}
        <div className="flex flex-col gap-3 md:gap-5">
          <h2 className="text-2xl md:text-3xl text-cyan-400 tracking-wider uppercase">
            {t.title}
          </h2>
          <p className="text-lg text-white">
            {t.subtitle}
          </p>
        </div>

        {/* Cards de equipo - Grid responsive */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-[40px] items-start justify-items-center">
          {teamMembers.map((member, index) => (
            <TeamCard key={index} member={member} index={index} language={language} />
          ))}
        </div>

      </div>
    </section>
  );
}