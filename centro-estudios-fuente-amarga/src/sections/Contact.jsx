import { useEffect, useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, AlertCircle, MessageCircle } from "lucide-react";
import { Container, Section, SectionHeader } from "../components/ui/Container";
import { Input, Textarea, Select } from "../components/ui/Input";
import Button from "../components/ui/Button";
import { getGoogleMapsUrl, getMailtoLink, getTelLink } from "../lib/utils";

export function ContactSection({ config }) {
  const {
    title = "Hablemos",
    subtitle = "Cuéntanos qué necesitas y te responderemos lo antes posible.",
    contactInfo = {},
    fields = [],
    formFields = fields,
    submitEndpoint = "/api/contact",
    callCTA = { text: "Llamar ahora", href: "" },
    whatsappCTA = { text: "Escribir por WhatsApp", href: "" },
    className = "",
    mapEmbedUrl = "",
    sectionId = "contacto",
    submitLabel = "Enviar consulta",
    successMessage = "Hemos recibido tu mensaje. Te contactaremos lo antes posible.",
    privacyNote = "Al enviar este formulario aceptas nuestra política de privacidad.",
    privacyHref = "#privacidad",
  } = config || {};

  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState("idle");
  const [touched, setTouched] = useState({});

  useEffect(() => {
    const handler = (e) => {
      const value = e?.detail?.value;
      if (!value) return;
      setFormData((prev) => ({ ...prev, service: value }));
    };
    window.addEventListener('select-service', handler);
    return () => window.removeEventListener('select-service', handler);
  }, []);

  const validateField = (name, value) => {
    const field = formFields.find((f) => f.name === name);
    if (!field) return null;
    if (field.required && (!value || String(value).trim() === "")) return `${field.label} es obligatorio`;
    if (field.type === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Introduce un email válido";
    if (field.type === "tel" && value && !/^[+]?[\d\s\-()]{9,}$/.test(value)) return "Introduce un teléfono válido";
    return null;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = {};
    let hasErrors = false;
    formFields.forEach((field) => {
      const error = validateField(field.name, formData[field.name]);
      if (error) { newErrors[field.name] = error; hasErrors = true; }
    });
    setErrors(newErrors);
    setTouched(formFields.reduce((acc, f) => ({ ...acc, [f.name]: true }), {}));
    if (hasErrors) return;

    setSubmitStatus("submitting");
    try {
      const response = await fetch(submitEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (response.ok) {
        setSubmitStatus("success");
        setFormData({});
        setTouched({});
      } else {
        setSubmitStatus("error");
      }
    } catch {
      // Si no hay backend configurado, mostramos error para no simular envíos reales.
      setSubmitStatus("error");
    }
  };

  const resetStatus = () => setSubmitStatus("idle");

  const contactItems = [
    { icon: MapPin, label: "Dirección", value: contactInfo.address, href: contactInfo.address ? getGoogleMapsUrl(contactInfo.address) : null, external: true },
    { icon: Phone, label: "Teléfono", value: contactInfo.phone, href: contactInfo.phone ? getTelLink(contactInfo.phone) : null, external: false },
    { icon: Mail, label: "Email", value: contactInfo.email, href: contactInfo.email ? getMailtoLink(contactInfo.email) : null, external: false },
    { icon: Clock, label: "Horario", value: contactInfo.hours, href: null, external: false },
  ].filter((item) => item.value);
  const telHref = contactInfo.phone ? getTelLink(contactInfo.phone) : null;

  return (
    <Section id={sectionId} className={`bg-[#F7F4EF] ${className}`} aria-labelledby={`${sectionId}-heading`}>
      <Container size="2xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          <div className="w-full min-w-0">
            <SectionHeader eyebrow="Contacto y reserva" title={title} subtitle={subtitle} titleId={`${sectionId}-heading`} align="left" className="mb-8" />
            <div className="space-y-3 mb-8">

              {contactItems.map((item) => {
                const Icon = item.icon;
                const content = (
                  <>
                    <div className="w-11 h-11 rounded-xl bg-primary/[0.06] border border-primary/[0.08] flex items-center justify-center text-primary flex-shrink-0">
                      <Icon className="w-6 h-6" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-medium text-text text-lg md:text-[19px]">{item.label}</h3>
                      <p className="text-text-muted break-words text-lg md:text-[19px]">{item.value}</p>
                    </div>
                  </>
                );
                const classNameCard = "flex items-start gap-4 p-4 rounded-xl bg-white/80 border border-primary/[0.07] hover:border-primary/20 hover:bg-white transition-all duration-200";
                return item.href ? (
                  <a key={item.label} href={item.href} target={item.external ? "_blank" : undefined} rel={item.external ? "noopener noreferrer" : undefined} className={classNameCard}>
                    {content}
                  </a>
                ) : (
                  <div key={item.label} className={classNameCard}>{content}</div>
                );
              })}
            </div>

            {(telHref || contactInfo.whatsappUrl) && (
              <div className="flex flex-wrap gap-3 mb-8">
                {telHref && (
                  <Button variant="outline" href={callCTA.href || telHref} className="bg-white">
                    <Phone className="w-5 h-5" aria-hidden="true" />
                    {callCTA.text}
                  </Button>
                )}
                {contactInfo.whatsappUrl && (
                  <Button
                    variant="primary"
                    href={whatsappCTA.href || contactInfo.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle className="w-5 h-5" aria-hidden="true" />
                    {whatsappCTA.text}
                  </Button>
                )}
              </div>
            )}

            {mapEmbedUrl && (
              <div className="rounded-2xl overflow-hidden border border-primary/[0.08] bg-white shadow-sm">
                <iframe
                  src={mapEmbedUrl}
                  width="100%"
                  height={340}
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Ubicación en Google Maps"
                />
              </div>
            )}
          </div>

          <div className="w-full min-w-0 bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
            <form onSubmit={handleSubmit} className="w-full min-w-0 space-y-5 focus:outline-none" tabIndex={-1} noValidate>
              {submitStatus === "success" && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-200" role="alert">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex-1">
                    <p className="font-medium text-green-800 text-lg md:text-[19px]">Mensaje enviado correctamente</p>
                    <p className="text-base md:text-[17px] text-green-700">{successMessage}</p>
                  </div>
                  <button type="button" onClick={resetStatus} className="text-green-700 hover:text-green-900" aria-label="Cerrar mensaje">
                    <AlertCircle className="w-5 h-5" />
                  </button>
                </div>
              )}

              {submitStatus === "error" && (
                <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200" role="alert">
                  <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="flex-1">
                    <p className="font-medium text-red-800 text-lg md:text-[19px]">No se pudo enviar el mensaje</p>
                    <p className="text-base md:text-[17px] text-red-700">Inténtalo de nuevo o contáctanos por teléfono.</p>
                  </div>
                  <button type="button" onClick={resetStatus} className="text-red-700 hover:text-red-900" aria-label="Cerrar mensaje">
                    <AlertCircle className="w-5 h-5" />
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {formFields.filter((f) => f.type !== "textarea").map((field) => (
                  <div key={field.name} className={`w-full min-w-0 ${field.fullWidth ? "sm:col-span-2" : ""}`}>
                    {field.type === "select" ? (
                      <Select
                        label={field.label}
                        name={field.name}
                        value={formData[field.name] || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched[field.name] ? errors[field.name] : undefined}
                        options={field.options}
                        required={field.required}
                        className="w-full min-w-0"
                      />
                    ) : (
                      <Input
                        label={field.label}
                        name={field.name}
                        type={field.type}
                        value={formData[field.name] || ""}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched[field.name] ? errors[field.name] : undefined}
                        placeholder={field.placeholder}
                        required={field.required}
                        className="w-full min-w-0"
                      />
                    )}
                  </div>
                ))}
              </div>

              {formFields.filter((f) => f.type === "textarea").map((field) => (
                <Textarea
                  key={field.name}
                  label={field.label}
                  name={field.name}
                  value={formData[field.name] || ""}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  error={touched[field.name] ? errors[field.name] : undefined}
                  placeholder={field.placeholder}
                  required={field.required}
                  className="min-h-[120px] w-full resize-y"
                  rows={field.rows || 5}
                />
              ))}

              {formFields.length === 0 && (
                <p className="text-text-muted text-[15px] md:text-base">Configura los campos del formulario en la configuración del negocio.</p>
              )}

              <Button type="submit" variant="primary" size="lg" className="w-full min-w-0" isLoading={submitStatus === "submitting"} leftIcon={submitStatus !== "submitting" ? <Send className="w-5 h-5" aria-hidden="true" /> : undefined}>
                {submitStatus === "submitting" ? "Enviando..." : submitLabel}
              </Button>

              <p className="text-sm md:text-[15px] text-text-muted text-center leading-relaxed">
                {privacyNote}{" "}
                <a href={privacyHref} className="text-primary hover:underline">Más información</a>.
              </p>
            </form>
          </div>
        </div>
      </Container>
    </Section>
  );
}
