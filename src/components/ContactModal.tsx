import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Language } from '../App';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

const FORM_ENDPOINT = "https://formspree.io/f/MI_ENDPOINT"; 
// Reemplazar MI_ENDPOINT por el de Formspree configurado con contacto@ehlatam.com

export default function ContactModal({ isOpen, onClose, language }: ContactModalProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError(false);
    setSubmitSuccess(false);

    const formData = new FormData(e.currentTarget);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      if (response.ok) {
        setSubmitSuccess(true);
        e.currentTarget.reset();
        setTimeout(() => {
          setSubmitSuccess(false);
          onClose();
        }, 3000);
      } else {
        setSubmitError(true);
      }
    } catch (error) {
      setSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xl px-4"
          onClick={handleOverlayClick}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.43, 0.13, 0.23, 0.96] }}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-[2px]"
            style={{
              background: 'linear-gradient(135deg, rgba(255, 122, 0, 0.4), rgba(255, 0, 168, 0.4), rgba(0, 224, 255, 0.4))',
              boxShadow: '0 0 35px rgba(0, 0, 0, 0.8)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Card interior con glassmorphism */}
            <div className="rounded-[23px] bg-black/80 backdrop-blur-xl p-6 md:p-8">
              
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <h2 className="text-2xl md:text-3xl text-white">
                  {language === 'es' ? 'Formulario' : 'Contact Form'}
                </h2>
                <button
                  onClick={onClose}
                  className="text-white/70 hover:text-white text-xl rounded-full bg-black/40 hover:bg-black/60 w-8 h-8 flex items-center justify-center transition-all duration-300"
                  aria-label={language === 'es' ? 'Cerrar' : 'Close'}
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Formulario */}
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Nombre */}
                <div>
                  <input
                    type="text"
                    name="nombre"
                    placeholder={language === 'es' ? 'Tu nombre y apellido *' : 'Your full name *'}
                    required
                    className="w-full rounded-full bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#00E0FF] focus:ring-2 focus:ring-[#00E0FF]/50 transition-all duration-300"
                  />
                </div>

                {/* Empresa */}
                <div>
                  <input
                    type="text"
                    name="empresa"
                    placeholder={language === 'es' ? 'Tu empresa *' : 'Your company *'}
                    required
                    className="w-full rounded-full bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#00E0FF] focus:ring-2 focus:ring-[#00E0FF]/50 transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Email *"
                    required
                    className="w-full rounded-full bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#00E0FF] focus:ring-2 focus:ring-[#00E0FF]/50 transition-all duration-300"
                  />
                </div>

                {/* Teléfono */}
                <div>
                  <input
                    type="tel"
                    name="telefono"
                    placeholder={language === 'es' ? 'Teléfono *' : 'Phone *'}
                    required
                    className="w-full rounded-full bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#00E0FF] focus:ring-2 focus:ring-[#00E0FF]/50 transition-all duration-300"
                  />
                </div>

                {/* Mensaje */}
                <div>
                  <textarea
                    name="mensaje"
                    rows={4}
                    placeholder={language === 'es' ? '¿En qué podemos ayudarte?' : 'How can we help you?'}
                    className="w-full rounded-2xl bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-[#00E0FF] focus:ring-2 focus:ring-[#00E0FF]/40 transition-all duration-300 resize-none"
                  />
                </div>

                {/* Checkbox de política de privacidad */}
                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    name="privacidad"
                    id="privacidad"
                    required
                    className="mt-0.5 w-4 h-4 rounded border-white/20 bg-white/10 text-[#00E0FF] focus:ring-[#00E0FF]/50"
                  />
                  <label htmlFor="privacidad" className="text-[11px] text-white/70 leading-tight">
                    {language === 'es' 
                      ? 'Acepto la Política de Privacidad completamente detallada en el enlace «Política de privacidad» del pie de esta página.'
                      : 'I accept the Privacy Policy fully detailed in the «Privacy Policy» link at the bottom of this page.'
                    }
                  </label>
                </div>

                {/* Campo oculto para identificar el origen */}
                <input 
                  type="hidden" 
                  name="origen" 
                  value="Formulario enviado desde el portafolio / brochure interactivo eHunting LATAM" 
                />

                {/* Mensajes de estado */}
                {submitSuccess && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-emerald-300 text-xs text-center"
                  >
                    {language === 'es' 
                      ? '¡Gracias! Hemos recibido tu mensaje.'
                      : 'Thank you! We have received your message.'
                    }
                  </motion.p>
                )}

                {submitError && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-red-400 text-xs text-center"
                  >
                    {language === 'es'
                      ? 'Hubo un problema al enviar tu mensaje. Intenta de nuevo en unos minutos.'
                      : 'There was a problem sending your message. Please try again in a few minutes.'
                    }
                  </motion.p>
                )}

                {/* Botón de envío */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full rounded-full py-3 px-6 text-sm text-white bg-[#0C2B57] shadow-[0_0_20px_rgba(12,43,87,0.7)] hover:shadow-[0_0_30px_rgba(12,43,87,0.9)] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting 
                      ? (language === 'es' ? 'Enviando...' : 'Sending...')
                      : (language === 'es' ? 'Enviar mensaje' : 'Send message')
                    }
                  </button>
                </div>

              </form>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}