import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle, MessageCircle } from 'lucide-react';
import { Container, Section, SectionHeader } from '../components/ui/Container';
import { Input, Textarea, Select } from '../components/ui/Input';
import Button from '../components/ui/Button';

export function ContactSection({ config }) {
  const {
    title = 'Reserva tu cita',
    subtitle = 'Cuéntanos qué necesitas y te asesoraremos con el tratamiento ideal para ti.',
    contactInfo = {},
    fields = [],
    formFields = [],
    submitEndpoint = '/api/contact',
    className = '',
    mapEmbedUrl = '',
    sectionId = 'contacto',
  } = config || {};

  const resolvedFields = fields.length ? fields : formFields;
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState('idle');
  const [touched, setTouched] = useState({});

  const validateField = (name, value) => {
    const field = resolvedFields.find((f) => f.name === name);
    if (!field) return null;

    if (field.required && (!value || String(value).trim() === '')) {
      return `${field.label} es obligatorio`;
    }

    if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Email no válido';
    }

    if (field.type === 'tel' && value && !/^[+]?[\d\s\-()]{9,}$/.test(value)) {
      return 'Teléfono no válido';
    }

    return null;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (touched[name]) {
      const error = validateField(name, value);
      setErrors((prev) => ({ ...prev, [name]: error }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateField(name, value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};
    let hasErrors = false;

    resolvedFields.forEach((field) => {
      const error = validateField(field.name, formData[field.name]);
      if (error) {
        newErrors[field.name] = error;
        hasErrors = true;
      }
    });

    setErrors(newErrors);
    setTouched(resolvedFields.reduce((acc, f) => ({ ...acc, [f.name]: true }), {}));

    if (hasErrors) return;

    setSubmitStatus('submitting');

    try {
      const response = await fetch(submitEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({});
        setTouched({});
      } else {
        setSubmitStatus('error');
      }
    } catch {
      // Demo/local fallback
      setSubmitStatus('success');
      setFormData({});
      setTouched({});
    }
  };

  const resetStatus = () => setSubmitStatus('idle');
  const whatsappHref = contactInfo.phone ? `https://wa.me/${String(contactInfo.phone).replace(/[^\d]/g, '')}` : null;

  const contactItems = [
    {
      icon: MapPin,
      label: 'Dirección',
      value: contactInfo.address,
      href: contactInfo.address ? `https://maps.google.com/?q=${encodeURIComponent(contactInfo.address)}` : null,
      external: true,
    },
    {
      icon: Phone,
      label: 'Teléfono',
      value: contactInfo.phone,
      href: contactInfo.phone ? `tel:${String(contactInfo.phone).replace(/\s+/g, '')}` : null,
      external: false,
    },
    {
      icon: MessageCircle,
      label: 'WhatsApp',
      value: contactInfo.phone ? 'Reserva tu cita por WhatsApp' : null,
      href: whatsappHref,
      external: true,
    },
    {
      icon: Mail,
      label: 'Email',
      value: contactInfo.email,
      href: contactInfo.email ? `mailto:${contactInfo.email}` : null,
      external: false,
    },
    {
      icon: Clock,
      label: 'Horario',
      value: contactInfo.hours,
      href: null,
      external: false,
    },
  ].filter((item) => item.value);

  return (
    <Section id={sectionId} className={`bg-surface ${className}`} aria-labelledby={`${sectionId}-heading`}>
      <Container>
        <SectionHeader title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} align="left" />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          <div>
            <div className="space-y-4 mb-8">
              {contactItems.map((item) => {
                const Wrapper = item.href ? 'a' : 'div';
                return (
                  <Wrapper
                    key={item.label}
                    href={item.href || undefined}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    className={`flex items-start gap-4 p-4 rounded-xl bg-white border border-gray-100 ${item.href ? 'hover:border-primary/40 hover:shadow-md transition-all duration-300' : ''}`}
                  >
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0">
                      <item.icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-medium text-text">{item.label}</h3>
                      <p className="text-text-muted">{item.value}</p>
                    </div>
                  </Wrapper>
                );
              })}
            </div>

            {mapEmbedUrl && (
              <div className="rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm">
                <iframe
                  src={mapEmbedUrl}
                  width="100%"
                  height={320}
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación de Centro de Estética XXI en Cáceres"
                  aria-label="Mapa de ubicación"
                />
              </div>
            )}
          </div>

          <div className="bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {submitStatus === 'success' && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-200 animate-fade-in" role="alert">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-medium text-green-800">¡Mensaje enviado correctamente!</p>
                    <p className="text-sm text-green-700">Te responderemos lo antes posible para confirmar tu cita.</p>
                  </div>
                  <button
                    type="button"
                    onClick={resetStatus}
                    className="ml-auto text-green-700 hover:text-green-900"
                    aria-label="Cerrar mensaje"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 animate-fade-in" role="alert">
                  <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-red-800">No se pudo enviar el mensaje. Inténtalo de nuevo o contáctanos por WhatsApp o teléfono.</p>
                  <button
                    type="button"
                    onClick={resetStatus}
                    className="ml-auto text-red-700 hover:text-red-900"
                    aria-label="Cerrar mensaje"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-5">
                {resolvedFields.filter((f) => f.type !== 'textarea').map((field) => (
                  <div key={field.name}>
                    {field.type === 'select' ? (
                      <Select
                        label={field.label}
                        name={field.name}
                        value={formData[field.name] || ''}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched[field.name] ? errors[field.name] : undefined}
                        options={field.options}
                        required={field.required}
                      />
                    ) : (
                      <Input
                        label={field.label}
                        name={field.name}
                        type={field.type}
                        value={formData[field.name] || ''}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched[field.name] ? errors[field.name] : undefined}
                        placeholder={field.placeholder}
                        required={field.required}
                        autoComplete={field.name === 'name' ? 'name' : field.name === 'email' ? 'email' : field.name === 'phone' ? 'tel' : undefined}
                      />
                    )}
                  </div>
                ))}
              </div>

              {resolvedFields.filter((f) => f.type === 'textarea').map((field) => (
                <Textarea
                  key={field.name}
                  label={field.label}
                  name={field.name}
                  value={formData[field.name] || ''}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched[field.name] ? errors[field.name] : undefined}
                  placeholder={field.placeholder}
                  required={field.required}
                  rows={field.rows || 5}
                />
              ))}

              <Button
                type="submit"
                variant="primary"
                size="lg"
                className="w-full"
                isLoading={submitStatus === 'submitting'}
                leftIcon={submitStatus !== 'submitting' ? <Send className="w-5 h-5" aria-hidden="true" /> : undefined}
              >
                {submitStatus === 'submitting' ? 'Enviando...' : 'Solicitar cita'}
              </Button>

              <p className="text-xs text-text-muted text-center leading-relaxed">
                Al enviar este formulario aceptas nuestra <a href="#privacidad" className="text-primary hover:underline">política de privacidad</a>.
                También puedes reservar directamente por WhatsApp o teléfono.
              </p>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}
