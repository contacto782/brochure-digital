import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Language } from '../App';

interface PrivacyPolicyPageProps {
  language: Language;
  onBack: () => void;
}

export default function PrivacyPolicyPage({ language, onBack }: PrivacyPolicyPageProps) {
  const content = {
    es: {
      title: 'Política de Privacidad – eHunting LATAM',
      lastUpdate: 'Última actualización: enero 2025',
      intro: 'En eHunting LATAM respetamos y protegemos tu información personal. Esta Política de Privacidad explica qué datos recopilamos, cómo los utilizamos, para qué finalidades y cuáles son tus derechos como titular de la información.',
      acceptance: 'Al utilizar nuestro sitio web, enviar un formulario o comunicarte con nosotros, aceptas las prácticas descritas en esta Política.',
      sections: [
        {
          title: '1. Información que recopilamos',
          content: 'Recopilamos únicamente la información necesaria para brindar nuestros servicios de consultoría, selección de talento y atención al usuario.',
          subsections: [
            {
              subtitle: '1.1. Datos proporcionados voluntariamente',
              text: 'Cuando completas el formulario de contacto, podemos solicitar:',
              list: [
                'Nombre y apellido',
                'Empresa',
                'Email',
                'Teléfono',
                'Mensaje o motivo de la consulta',
                'Aceptación de términos y políticas'
              ]
            },
            {
              subtitle: '1.2. Datos de navegación (automáticos)',
              text: 'De forma automática podemos recopilar:',
              list: [
                'Dirección IP (anonimizada)',
                'Tipo de dispositivo y navegador',
                'Páginas visitadas',
                'Tiempos de navegación',
                'Cookies necesarias para el funcionamiento del sitio'
              ]
            }
          ]
        },
        {
          title: '2. ¿Para qué utilizamos tu información?',
          content: 'Tus datos son utilizados exclusivamente para:',
          list: [
            'Responder consultas enviadas mediante el formulario',
            'Enviar información sobre nuestros servicios cuando lo solicitas',
            'Ofrecer asesoría personalizada en procesos de selección',
            'Dar seguimiento a solicitudes comerciales',
            'Mejorar la experiencia de navegación en nuestro sitio'
          ],
          footer: 'Nunca vendemos, alquilamos ni transferimos tu información a terceros para fines comerciales.'
        },
        {
          title: '3. Base legal para el tratamiento de datos',
          content: 'Tratamos tus datos bajo los principios de:',
          list: [
            'Consentimiento informado',
            'Finalidad legítima (contacto, información o servicio solicitado)',
            'Minimización de datos (solo lo estrictamente necesario)',
            'Transparencia',
            'Seguridad y confidencialidad'
          ]
        },
        {
          title: '4. Conservación de la información',
          content: 'La información enviada mediante el formulario se conserva durante el tiempo necesario para responder y gestionar la solicitud, y posteriormente se almacena acorde a obligaciones internas de seguridad, por un periodo máximo de 24 meses, salvo que exista relación comercial activa.'
        },
        {
          title: '5. Derechos del titular de la información',
          content: 'Como titular de tus datos personales, puedes solicitar en cualquier momento:',
          list: [
            'Acceso a tu información',
            'Rectificación o actualización',
            'Eliminación de datos',
            'Revocación de consentimiento',
            'Conocer el uso que se le está dando a tu información'
          ],
          footer: 'Para ejercer tus derechos, escríbenos a:',
          contact: '📩 contacto@ehlatam.com'
        },
        {
          title: '6. Transferencia y protección de datos',
          content: 'Implementamos medidas razonables de seguridad para proteger la información contra accesos no autorizados, alteraciones, pérdida o destrucción.',
          additional: 'Tus datos no se transfieren a terceros, salvo obligaciones legales o solicitudes explícitas relacionadas con servicios que tú decidas contratar.'
        },
        {
          title: '7. Cookies',
          content: 'Utilizamos cookies estrictamente necesarias para:',
          list: [
            'Mantener el funcionamiento del sitio',
            'Mejorar el rendimiento',
            'Analizar navegación para experiencia de usuario'
          ],
          footer: 'No utilizamos cookies invasivas ni publicidad de terceros.',
          additional: 'Puedes desactivarlas desde tu navegador en cualquier momento.'
        },
        {
          title: '8. Actualizaciones a esta Política',
          content: 'Podemos modificar esta Política para adaptarla a nuevas regulaciones, mejoras del servicio o cambios internos. Cualquier actualización será publicada en esta página, con su fecha de vigencia correspondiente.'
        },
        {
          title: '9. Cómo contactarnos',
          content: 'Si tienes dudas sobre esta Política o sobre el tratamiento de tus datos, puedes escribirnos a:',
          contacts: [
            '📧 contacto@ehlatam.com',
            '🌐 www.ehuntinglatam.com'
          ]
        }
      ],
      backButton: 'Volver al inicio'
    },
    en: {
      title: 'Privacy Policy – eHunting LATAM',
      lastUpdate: 'Last updated: January 2025',
      intro: 'At eHunting LATAM we respect and protect your personal information. This Privacy Policy explains what data we collect, how we use it, for what purposes, and what your rights are as the data subject.',
      acceptance: 'By using our website, submitting a form, or communicating with us, you accept the practices described in this Policy.',
      sections: [
        {
          title: '1. Information we collect',
          content: 'We collect only the information necessary to provide our consulting, talent selection, and customer service.',
          subsections: [
            {
              subtitle: '1.1. Voluntarily provided data',
              text: 'When you complete the contact form, we may request:',
              list: [
                'Full name',
                'Company',
                'Email',
                'Phone',
                'Message or inquiry reason',
                'Acceptance of terms and policies'
              ]
            },
            {
              subtitle: '1.2. Browsing data (automatic)',
              text: 'Automatically we may collect:',
              list: [
                'IP address (anonymized)',
                'Device type and browser',
                'Pages visited',
                'Browsing times',
                'Cookies necessary for site functionality'
              ]
            }
          ]
        },
        {
          title: '2. How we use your information',
          content: 'Your data is used exclusively to:',
          list: [
            'Respond to inquiries submitted via the form',
            'Send information about our services when you request it',
            'Offer personalized advice in selection processes',
            'Follow up on commercial requests',
            'Improve the browsing experience on our site'
          ],
          footer: 'We never sell, rent, or transfer your information to third parties for commercial purposes.'
        },
        {
          title: '3. Legal basis for data processing',
          content: 'We process your data under the principles of:',
          list: [
            'Informed consent',
            'Legitimate purpose (contact, information, or requested service)',
            'Data minimization (only what is strictly necessary)',
            'Transparency',
            'Security and confidentiality'
          ]
        },
        {
          title: '4. Information retention',
          content: 'Information submitted via the form is retained for the time necessary to respond and manage the request, and subsequently stored according to internal security obligations, for a maximum period of 24 months, unless there is an active commercial relationship.'
        },
        {
          title: '5. Data subject rights',
          content: 'As the owner of your personal data, you can request at any time:',
          list: [
            'Access to your information',
            'Rectification or update',
            'Data deletion',
            'Withdrawal of consent',
            'Knowledge of how your information is being used'
          ],
          footer: 'To exercise your rights, write to us at:',
          contact: '📩 contacto@ehlatam.com'
        },
        {
          title: '6. Data transfer and protection',
          content: 'We implement reasonable security measures to protect information against unauthorized access, alteration, loss, or destruction.',
          additional: 'Your data is not transferred to third parties, except for legal obligations or explicit requests related to services you decide to hire.'
        },
        {
          title: '7. Cookies',
          content: 'We use cookies strictly necessary to:',
          list: [
            'Maintain site functionality',
            'Improve performance',
            'Analyze browsing for user experience'
          ],
          footer: 'We do not use invasive cookies or third-party advertising.',
          additional: 'You can disable them from your browser at any time.'
        },
        {
          title: '8. Updates to this Policy',
          content: 'We may modify this Policy to adapt it to new regulations, service improvements, or internal changes. Any update will be published on this page, with its corresponding effective date.'
        },
        {
          title: '9. How to contact us',
          content: 'If you have questions about this Policy or about the processing of your data, you can write to us at:',
          contacts: [
            '📧 contacto@ehlatam.com',
            '🌐 www.ehuntinglatam.com'
          ]
        }
      ],
      backButton: 'Back to home'
    }
  };

  const data = content[language];

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-[#0a0a0a] to-black">
      {/* Fondo con efectos */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bg-[rgba(0,230,255,0.04)] blur-3xl filter left-[20%] opacity-30 rounded-full w-[500px] h-[500px] top-[10%]" />
        <div className="absolute bg-[rgba(173,70,255,0.04)] blur-3xl filter right-[20%] opacity-25 rounded-full w-[500px] h-[500px] top-[40%]" />
      </div>

      {/* Contenido */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 md:py-28">
        
        {/* Botón de regreso */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onClick={onBack}
          className="group flex items-center gap-2 mb-8 text-cyan-400 hover:text-cyan-300 transition-colors duration-300"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
          <span className="text-sm">{data.backButton}</span>
        </motion.button>

        {/* Encabezado */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <h1 className="text-3xl md:text-4xl text-white mb-3">
            {data.title}
          </h1>
          <p className="text-sm text-cyan-400/70 mb-6">
            {data.lastUpdate}
          </p>
          <p className="text-lg text-white/80 leading-relaxed mb-4">
            {data.intro}
          </p>
          <p className="text-lg text-white/80 leading-relaxed">
            {data.acceptance}
          </p>
        </motion.div>

        {/* Secciones */}
        <div className="space-y-10">
          {data.sections.map((section, index) => (
            <motion.section
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.05 }}
              className="space-y-4"
            >
              <h2 className="text-xl md:text-2xl text-white">
                {section.title}
              </h2>
              
              {section.content && (
                <p className="text-white/70 leading-relaxed">
                  {section.content}
                </p>
              )}

              {section.subsections && section.subsections.map((sub, subIndex) => (
                <div key={subIndex} className="ml-4 space-y-2">
                  <h3 className="text-lg text-cyan-400/90">
                    {sub.subtitle}
                  </h3>
                  {sub.text && (
                    <p className="text-white/70 leading-relaxed">
                      {sub.text}
                    </p>
                  )}
                  {sub.list && (
                    <ul className="list-disc list-inside space-y-1 text-white/60 ml-4">
                      {sub.list.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}

              {section.list && (
                <ul className="list-disc list-inside space-y-1 text-white/60 ml-4">
                  {section.list.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              )}

              {section.footer && (
                <p className="text-white/70 leading-relaxed mt-3">
                  {section.footer}
                </p>
              )}

              {section.contact && (
                <p className="text-cyan-400/90 mt-2">
                  {section.contact}
                </p>
              )}

              {section.additional && (
                <p className="text-white/70 leading-relaxed mt-2">
                  {section.additional}
                </p>
              )}

              {section.contacts && (
                <div className="space-y-1 mt-2">
                  {section.contacts.map((contact, i) => (
                    <p key={i} className="text-cyan-400/90">
                      {contact}
                    </p>
                  ))}
                </div>
              )}
            </motion.section>
          ))}
        </div>

        {/* Botón de regreso al final */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-16 pt-8 border-t border-white/10 flex justify-center"
        >
          <button
            onClick={onBack}
            className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full transition-all duration-300 hover:scale-105 shadow-lg shadow-orange-500/50"
          >
            {data.backButton}
          </button>
        </motion.div>

      </div>
    </div>
  );
}