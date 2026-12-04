import { useEffect, useState } from "react";
import { CheckCircle2, Info, ShieldAlert } from "lucide-react";
import { Modal } from "@/components/Modal";
import { SITE_CONFIG } from "@/data/siteConfig";
import { TREATMENTS } from "@/data/treatments";
import { enviarSolicitudEvaluacion } from "@/services/emailService";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PERUVIAN_MOBILE_REGEX = /^9\d{8}$/;
const SENSITIVE_MEDICAL_REGEX =
  /\b(alergia|alergias|diagnostico|diagnóstico|receta|medicamento|sintoma|síntoma|enfermedad|cirugia|cirugía|embarazo|tratamiento previo)\b/i;

const FIELD_ORDER = [
  ["fullName", "eval-fullName"],
  ["phone", "eval-phone"],
  ["email", "eval-email"],
  ["treatment", "eval-treatment"],
  ["timeSlot", "eval-timeSlot"],
  ["privacyAccepted", "eval-privacyAccepted"],
];

const TREATMENT_GROUPS = ["Facial", "Corporal", "Láser"].map((category) => ({
  category,
  items: TREATMENTS.filter((item) => item.category === category),
}));

/**
 * Formulario de Solicitud de Evaluación conectado a EmailJS (Nivel 2 + Ley N.° 29733).
 * Solicita únicamente datos mínimos de contacto sin recopilar información clínica sensible.
 */
export function EvaluationForm({ preselectedTreatment }) {
  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    treatment: preselectedTreatment || "",
    timeSlot: "",
    privacyAccepted: false,
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [demoResult, setDemoResult] = useState(null);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  useEffect(() => {
    if (preselectedTreatment) {
      setFormData((prev) => ({
        ...prev,
        treatment: preselectedTreatment,
      }));
      setErrors((prev) => {
        if (!prev.treatment) return prev;
        const next = { ...prev };
        delete next.treatment;
        return next;
      });
    }
  }, [preselectedTreatment]);

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (submitError) setSubmitError("");
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      treatment: "",
      timeSlot: "",
      privacyAccepted: false,
    });
    setErrors({});
    setSubmitError("");
    setDemoResult(null);
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedName = formData.fullName.trim();
    const compactPhone = formData.phone.replace(/[\s-]/g, "");
    const nationalPhone = compactPhone.startsWith("+51")
      ? compactPhone.slice(3)
      : compactPhone;
    const trimmedEmail = formData.email.trim();

    if (trimmedName.length < 3) {
      nextErrors.fullName = "Ingresa tu nombre completo (mínimo 3 caracteres).";
    } else if (SENSITIVE_MEDICAL_REGEX.test(trimmedName)) {
      nextErrors.fullName =
        "Por seguridad (Ley N.° 29733), no incluyas información clínica o médica en este campo.";
    }

    if (!PERUVIAN_MOBILE_REGEX.test(nationalPhone)) {
      nextErrors.phone =
        "Ingresa un número celular válido de 9 dígitos, ej. 987 654 321";
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = "Ingresa un correo electrónico válido.";
    }

    if (!formData.treatment) {
      nextErrors.treatment = "Selecciona un tratamiento de interés.";
    }

    if (!formData.timeSlot) {
      nextErrors.timeSlot = "Selecciona una franja horaria preferida.";
    }

    if (!formData.privacyAccepted) {
      nextErrors.privacyAccepted =
        "Debes aceptar la Política de Privacidad demo para continuar.";
    }

    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitError("");
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setDemoResult(null);

      const firstErrorEntry = FIELD_ORDER.find(([field]) =>
        Boolean(validationErrors[field]),
      );
      if (firstErrorEntry) {
        const targetElement = document.getElementById(firstErrorEntry[1]);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth", block: "center" });
          targetElement.focus({ preventScroll: true });
        }
      }
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const referenceCode = await enviarSolicitudEvaluacion(formData);
      setDemoResult({
        referenceCode,
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        treatment: formData.treatment,
        timeSlot: formData.timeSlot,
      });
    } catch (error) {
      console.error("Error al enviar correo con EmailJS:", error);
      setSubmitError(
        "No se pudo enviar la solicitud en este momento. Verifica tu conexión o las credenciales de EmailJS e intenta nuevamente.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const errorCount = Object.keys(errors).length;

  return (
    <section id="evaluacion" className="section">
      <div className="container">
        <div className="eval-layout">
          <div>
            <span className="eyebrow">
              <Info size={14} aria-hidden="true" />
              Modo Demostración • Nivel 2
            </span>
            <h2 className="section-title">Solicitar evaluación médica</h2>
            <p className="section-subtitle" style={{ marginBottom: "1.25rem" }}>
              Completa este formulario referencial para recibir una confirmación de
              seguimiento por correo. Por seguridad y cumplimiento de la Ley N.° 29733,
              no solicitamos historial clínico, alergias ni fotografías médicas por este
              medio.
            </p>

            <div className="demo-banner" role="note">
              <strong>Aviso de Modo Demostración:</strong> El envío de correo electrónico
              funciona de forma real mediante EmailJS para fines académicos, pero esta
              plantilla no está conectada a una agenda médica real ni{" "}
              <strong>confirma una cita clínica</strong>.
            </div>
          </div>

          <div className="eval-card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                {errorCount > 0 ? (
                  <div className="alert-box alert-box--error" role="alert">
                    <ShieldAlert
                      size={16}
                      style={{
                        display: "inline",
                        verticalAlign: "text-bottom",
                        marginRight: "0.4rem",
                      }}
                      aria-hidden="true"
                    />
                    {errorCount === 1
                      ? "Revisa el campo marcado abajo antes de enviar la solicitud. Tus datos ingresados se han conservado."
                      : `Revisa los ${errorCount} campos marcados abajo antes de enviar la solicitud. Tus datos ingresados se han conservado.`}
                  </div>
                ) : null}

                {submitError ? (
                  <div className="alert-box alert-box--error" role="alert">
                    <ShieldAlert
                      size={16}
                      style={{
                        display: "inline",
                        verticalAlign: "text-bottom",
                        marginRight: "0.4rem",
                      }}
                      aria-hidden="true"
                    />
                    {submitError}
                  </div>
                ) : null}

                <div className="form-field">
                  <label htmlFor="eval-fullName" className="form-field__label">
                    Nombre completo *
                  </label>
                  <input
                    id="eval-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder="Ej. María Fernanda Torres"
                    className={`form-input ${errors.fullName ? "form-input--error" : ""}`}
                    value={formData.fullName}
                    onChange={(event) => handleFieldChange("fullName", event.target.value)}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName ? (
                    <span className="form-error">{errors.fullName}</span>
                  ) : null}
                </div>

                <div className="form-grid form-grid--two">
                  <div className="form-field">
                    <label htmlFor="eval-phone" className="form-field__label">
                      Celular (Perú) *
                    </label>
                    <input
                      id="eval-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="Ej. 987 654 321 o +51 987 654 321"
                      className={`form-input ${errors.phone ? "form-input--error" : ""}`}
                      value={formData.phone}
                      onChange={(event) => handleFieldChange("phone", event.target.value)}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone ? (
                      <span className="form-error">{errors.phone}</span>
                    ) : null}
                  </div>

                  <div className="form-field">
                    <label htmlFor="eval-email" className="form-field__label">
                      Correo electrónico *
                    </label>
                    <input
                      id="eval-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="nombre@ejemplo.pe"
                      className={`form-input ${errors.email ? "form-input--error" : ""}`}
                      value={formData.email}
                      onChange={(event) => handleFieldChange("email", event.target.value)}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email ? (
                      <span className="form-error">{errors.email}</span>
                    ) : null}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="eval-treatment" className="form-field__label">
                    Tratamiento de interés *
                  </label>
                  <select
                    id="eval-treatment"
                    name="treatment"
                    className={`form-input ${errors.treatment ? "form-input--error" : ""}`}
                    value={formData.treatment}
                    onChange={(event) =>
                      handleFieldChange("treatment", event.target.value)
                    }
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.treatment)}
                  >
                    <option value="">Selecciona una opción</option>
                    {TREATMENT_GROUPS.map((group) => (
                      <optgroup key={group.category} label={group.category}>
                        {group.items.map((item) => (
                          <option key={item.id} value={item.title}>
                            {item.title}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                    <optgroup label="General">
                      <option value="Orientación médica general">
                        Orientación médica general
                      </option>
                    </optgroup>
                  </select>
                  {errors.treatment ? (
                    <span className="form-error">{errors.treatment}</span>
                  ) : null}
                </div>

                <div className="form-field">
                  <label htmlFor="eval-timeSlot" className="form-field__label">
                    Franja horaria preferida *
                  </label>
                  <select
                    id="eval-timeSlot"
                    name="timeSlot"
                    className={`form-input ${errors.timeSlot ? "form-input--error" : ""}`}
                    value={formData.timeSlot}
                    onChange={(event) =>
                      handleFieldChange("timeSlot", event.target.value)
                    }
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.timeSlot)}
                  >
                    <option value="">Selecciona una franja</option>
                    {SITE_CONFIG.timeSlots.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                  {errors.timeSlot ? (
                    <span className="form-error">{errors.timeSlot}</span>
                  ) : null}
                </div>

                <div className="form-field">
                  <label className="form-checkbox-wrap">
                    <input
                      id="eval-privacyAccepted"
                      type="checkbox"
                      className="form-checkbox"
                      checked={formData.privacyAccepted}
                      onChange={(event) =>
                        handleFieldChange("privacyAccepted", event.target.checked)
                      }
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.privacyAccepted)}
                    />
                    <span>
                      He leído y acepto la{" "}
                      <button
                        type="button"
                        className="inline-link-btn"
                        onClick={() => setPrivacyModalOpen(true)}
                      >
                        Política de Privacidad (Demo — Ley N.° 29733)
                      </button>{" "}
                      para fines informativos de demostración. *
                    </span>
                  </label>
                  {errors.privacyAccepted ? (
                    <span className="form-error">{errors.privacyAccepted}</span>
                  ) : null}
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn--primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? "Enviando solicitud..."
                      : "Enviar solicitud de evaluación"}
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={resetForm}
                    disabled={isSubmitting}
                  >
                    Limpiar formulario
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Modal
        isOpen={Boolean(demoResult)}
        onClose={() => setDemoResult(null)}
        title="Solicitud enviada (Modo Demostración)"
        footer={
          <>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={resetForm}
            >
              Limpiar formulario
            </button>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => setDemoResult(null)}
            >
              Entendido
            </button>
          </>
        }
      >
        {demoResult ? (
          <>
            <div className="alert-box alert-box--success" role="status">
              <CheckCircle2
                size={16}
                style={{
                  display: "inline",
                  verticalAlign: "text-bottom",
                  marginRight: "0.4rem",
                }}
                aria-hidden="true"
              />
              Confirmación enviada a <strong>{demoResult.email}</strong>. Esta
              demostración no confirma una cita médica real.
            </div>

            <div className="modal-block">
              <h4 className="modal-block__heading">Resumen de la solicitud</h4>
              <p className="modal-block__text">
                <strong>Código de seguimiento:</strong> {demoResult.referenceCode}
                <br />
                <strong>Nombre:</strong> {demoResult.fullName}
                <br />
                <strong>Tratamiento de interés:</strong> {demoResult.treatment}
                <br />
                <strong>Franja horaria preferida:</strong> {demoResult.timeSlot}
              </p>
            </div>
          </>
        ) : null}
      </Modal>

      <Modal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
        title={SITE_CONFIG.privacyPolicy.title}
        footer={
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => setPrivacyModalOpen(false)}
          >
            Entendido
          </button>
        }
      >
        <p className="badge">{SITE_CONFIG.privacyPolicy.updatedLabel}</p>
        {SITE_CONFIG.privacyPolicy.sections.map((section) => (
          <div key={section.heading} className="modal-block">
            <h4 className="modal-block__heading">{section.heading}</h4>
            <p className="modal-block__text">{section.body}</p>
          </div>
        ))}
      </Modal>
    </section>
  );
}
