import { useEffect, useState } from 'react';
import { MapPin, Phone, Clock, MessageCircle, Send, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { Container, Section } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';

const FIELD_BASE =
  'w-full min-w-0 rounded-lg border border-border bg-white px-4 py-3 text-[15px] text-text placeholder:text-text-muted/60 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20';
const LABEL_BASE = 'mb-2 block text-sm font-medium text-text';

export function ContactSection({ config }) {
  const {
    sectionId = 'contacto',
    eyebrow,
    title,
    subtitle,
    contact = {},
    fields = [],
    submitEndpoint = '/api/contact',
    submitLabel = 'Enviar solicitud',
    demoNote,
    successMessage,
    privacyNote,
    privacyHref = '#privacidad',
    callCTA = {},
    whatsappCTA = {},
    mapEmbedUrl = '',
  } = config || {};

  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    const onSelect = (e) => {
      const value = e?.detail?.value;
      if (value) setFormData((prev) => ({ ...prev, reason: value }));
    };
    window.addEventListener('select-service', onSelect);
    return () => window.removeEventListener('select-service', onSelect);
  }, []);

  const validateField = (field, value) => {
    if (field.required && (!value || String(value).trim() === '')) {
      return `${field.label.replace(' (opcional)', '')} es obligatorio`;
    }
    if (field.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return 'Introduce un email válido';
    }
    if (field.type === 'tel' && value && !/^[+]?[\d\s()-]{9,}$/.test(value)) {
      return 'Introduce un teléfono válido';
    }
    return null;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const field = fields.find((f) => f.name === name);
      if (field) setErrors((prev) => ({ ...prev, [name]: validateField(field, value) }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const field = fields.find((f) => f.name === name);
    if (!field) return;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(field, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = {};
    let hasErrors = false;
    fields.forEach((field) => {
      const error = validateField(field, formData[field.name]);
      if (error) { nextErrors[field.name] = error; hasErrors = true; }
    });
    setErrors(nextErrors);
    setTouched(fields.reduce((acc, f) => ({ ...acc, [f.name]: true }), {}));
    if (hasErrors) return;

    setStatus('submitting');
    try {
      const response = await fetch(submitEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setStatus('success');
        setFormData({});
        setTouched({});
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <Section id={sectionId} className="bg-surface/75 border-t border-border" containerSize="xl">
      <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} />

      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="min-w-0 lg:col-span-5">
          <div className="space-y-3">
            <a
              href={contact.googleMapsUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 rounded-xl border border-border bg-white p-4 transition-colors hover:border-primary/25"
            >
              <MapPin className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="font-sans text-sm font-semibold text-primary">Dirección</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-text-muted">{contact.address}</p>
                <p className="mt-1 text-xs text-text-muted tabular-nums">Plus Code: {contact.plusCode}</p>
              </div>
            </a>

            <div className="flex items-start gap-4 rounded-xl border border-border bg-white p-4">
              <Clock className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="font-sans text-sm font-semibold text-primary">{contact.hoursShort}</h3>
                <p className="mt-0.5 text-sm leading-relaxed text-text-muted">{contact.hoursNote}</p>
              </div>
            </div>

            <a
              href={contact.telHref}
              className="flex items-start gap-4 rounded-xl border border-border bg-white p-4 transition-colors hover:border-primary/25"
            >
              <Phone className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" aria-hidden="true" />
              <div className="min-w-0">
                <h3 className="font-sans text-sm font-semibold text-primary">Teléfono / WhatsApp</h3>
                <p className="mt-0.5 text-sm font-medium text-text tabular-nums">{contact.phone}</p>
              </div>
            </a>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            {whatsappCTA.href && (
              <a
                href={whatsappCTA.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-primary-light"
              >
                <MessageCircle className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                {whatsappCTA.text}
              </a>
            )}
            {callCTA.href && (
              <a
                href={callCTA.href}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-lg border border-primary/25 bg-white px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-primary/45"
              >
                <Phone className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                {callCTA.text}
              </a>
            )}
          </div>

          {mapEmbedUrl && (
            <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-white">
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="320"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mapa de Centro De Educación Infantil Angélica en Chiclana de la Frontera"
                className="block w-full"
              />
            </div>
          )}
        </div>

        <div className="min-w-0 lg:col-span-7">
          <div className="w-full min-w-0 rounded-2xl border border-border bg-white p-6 sm:p-8 shadow-[0_18px_42px_-30px_rgba(35,70,63,0.25)]">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-heading text-2xl font-semibold text-primary">Solicitar plaza o visita</h3>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-text-muted">
                <Info className="h-3.5 w-3.5 text-accent-dark" aria-hidden="true" />
                Demo
              </span>
            </div>

            {demoNote && (
              <p className="mb-6 rounded-lg border border-border bg-surface/80 px-4 py-3 text-xs leading-relaxed text-text-muted">
                {demoNote}
              </p>
            )}

            <form onSubmit={handleSubmit} noValidate className="w-full min-w-0 space-y-5">
              {status === 'success' && (
                <div className="flex items-start gap-3 rounded-xl border border-success/30 bg-success/10 p-4" role="status">
                  <CheckCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-success" aria-hidden="true" />
                  <div>
                    <p className="text-sm font-semibold text-primary">Solicitud registrada</p>
                    <p className="text-sm text-text-light">{successMessage}</p>
                  </div>
                  <button type="button" onClick={() => setStatus('idle')} className="ml-auto text-xs font-medium text-primary underline" aria-label="Cerrar mensaje">
                    Cerrar
                  </button>
                </div>
              )}

              {status === 'error' && (
                <div className="flex items-start gap-3 rounded-xl border border-error/30 bg-error/10 p-4" role="alert">
                  <AlertCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-error" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-primary">No se pudo enviar el formulario</p>
                    <p className="mt-1 text-sm text-text-light">
                      Escríbenos por{' '}
                      <a href={whatsappCTA.href || contact.whatsappUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary underline">
                        WhatsApp
                      </a>{' '}
                      o llámanos al{' '}
                      <a href={contact.telHref} className="font-semibold tabular-nums text-primary underline">
                        {contact.phone}
                      </a>{' '}
                      para gestionar tu solicitud.
                    </p>
                  </div>
                  <button type="button" onClick={() => setStatus('idle')} className="ml-auto text-xs font-medium text-primary underline" aria-label="Cerrar mensaje">
                    Cerrar
                  </button>
                </div>
              )}

              <div className="grid w-full min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
                {fields.filter((f) => f.type !== 'textarea').map((field) => {
                  const error = touched[field.name] ? errors[field.name] : undefined;
                  const id = `contact-${field.name}`;
                  return (
                    <div key={field.name} className={`w-full min-w-0 ${field.fullWidth ? 'sm:col-span-2' : ''}`}>
                      <label htmlFor={id} className={LABEL_BASE}>
                        {field.label}
                      </label>
                      {field.type === 'select' ? (
                        <select
                          id={id}
                          name={field.name}
                          value={formData[field.name] || ''}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={error ? 'true' : 'false'}
                          aria-describedby={error ? `${id}-error` : undefined}
                          className={`${FIELD_BASE} ${error ? 'border-error' : ''}`}
                        >
                          {(field.options || []).map((opt) => (
                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                          ))}
                        </select>
                      ) : (
                        <input
                          id={id}
                          name={field.name}
                          type={field.type}
                          value={formData[field.name] || ''}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          autoComplete={field.autoComplete}
                          placeholder={field.placeholder}
                          required={field.required}
                          aria-invalid={error ? 'true' : 'false'}
                          aria-describedby={error ? `${id}-error` : undefined}
                          className={`${FIELD_BASE} ${error ? 'border-error' : ''}`}
                        />
                      )}
                      {error && (
                        <p id={`${id}-error`} className="mt-1.5 text-xs text-error" role="alert">
                          {error}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {fields.filter((f) => f.type === 'textarea').map((field) => {
                const error = touched[field.name] ? errors[field.name] : undefined;
                const id = `contact-${field.name}`;
                return (
                  <div key={field.name} className="w-full min-w-0">
                    <label htmlFor={id} className={LABEL_BASE}>{field.label}</label>
                    <textarea
                      id={id}
                      name={field.name}
                      rows={field.rows || 4}
                      value={formData[field.name] || ''}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder={field.placeholder}
                      required={field.required}
                      aria-invalid={error ? 'true' : 'false'}
                      aria-describedby={error ? `${id}-error` : undefined}
                      className={`${FIELD_BASE} min-h-[110px] resize-y ${error ? 'border-error' : ''}`}
                    />
                    {error && (
                      <p id={`${id}-error`} className="mt-1.5 text-xs text-error" role="alert">
                        {error}
                      </p>
                    )}
                  </div>
                );
              })}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="inline-flex min-h-[50px] w-full min-w-0 items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-primary-light disabled:cursor-not-allowed disabled:opacity-60 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
              >
                <Send className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
                {status === 'submitting' ? 'Enviando...' : submitLabel}
              </button>

              {privacyNote && (
                <p className="text-center text-xs leading-relaxed text-text-muted">
                  {privacyNote}{' '}
                  <a href={privacyHref} className="text-primary underline underline-offset-2 hover:text-primary-light">
                    Ver política
                  </a>
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </Section>
  );
}
