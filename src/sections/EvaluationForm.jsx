import { useEffect, useState } from "react";
import { CheckCircle2, Info, ShieldAlert, Sparkles } from "lucide-react";
import { Modal } from "@/components/Modal";
import { useLanguage } from "@/context/useLanguage";
import { PROMOTIONS, TREATMENTS } from "@/data/treatments";
import { enviarSolicitudEvaluacion } from "@/services/emailService";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PERUVIAN_MOBILE_REGEX = /^9\d{8}$/;
const SENSITIVE_MEDICAL_REGEX =
  /\b(alergia|alergias|diagnostico|diagnóstico|receta|medicamento|sintoma|síntoma|enfermedad|cirugia|cirugía|embarazo|tratamiento previo)\b/i;

const PROMO_KEY_PREFIX = "promo:";
const GENERAL_TREATMENT_KEY = "general-orientation";
const WEEKDAY_SLOT_KEYS = ["morning", "early-afternoon", "evening"];
const SATURDAY_SLOT_KEYS = ["saturday"];

const FIELD_ORDER = [
  ["fullName", "eval-fullName"],
  ["phone", "eval-phone"],
  ["email", "eval-email"],
  ["treatment", "eval-treatment"],
  ["preferredDate", "eval-preferredDate"],
  ["timeSlot", "eval-timeSlot"],
  ["privacyAccepted", "eval-privacyAccepted"],
];

function getTodayLocalISO() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function parseLocalDate(isoDate) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return null;
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

function formatDisplayDate(isoDate) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) return isoDate;
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}

function getAvailableSlotKeysForDate(isoDate, todayLocalISO) {
  const parsed = parseLocalDate(isoDate);
  if (!parsed || isoDate < todayLocalISO) return [];
  const day = parsed.getDay();
  if (day === 0) return [];
  if (day === 6) return SATURDAY_SLOT_KEYS;
  return WEEKDAY_SLOT_KEYS;
}

function getLocalizedTreatmentTitle(item, t) {
  return t.treatments.items[item.id]?.title || item.title;
}

function getLocalizedPromoTitle(promo, t) {
  return t.promotions.items[promo.id]?.title || promo.title;
}

function getTreatmentDisplayName(selectionKey, t) {
  if (!selectionKey) return "";
  if (selectionKey === GENERAL_TREATMENT_KEY) {
    return t.evaluationForm.fields.treatment.generalOption;
  }
  if (selectionKey.startsWith(PROMO_KEY_PREFIX)) {
    const promoId = selectionKey.slice(PROMO_KEY_PREFIX.length);
    const promo = PROMOTIONS.find((entry) => entry.id === promoId);
    if (!promo) return selectionKey;
    const title = getLocalizedPromoTitle(promo, t);
    return `${t.promotions.packagePrefix} ${title} (${promo.price})`;
  }
  const item = TREATMENTS.find((entry) => entry.id === selectionKey);
  return item ? getLocalizedTreatmentTitle(item, t) : selectionKey;
}

function getBannerDetails(selectionKey, t) {
  if (!selectionKey) return { isPackage: false, label: "" };
  if (selectionKey.startsWith(PROMO_KEY_PREFIX)) {
    const promoId = selectionKey.slice(PROMO_KEY_PREFIX.length);
    const promo = PROMOTIONS.find((entry) => entry.id === promoId);
    return {
      isPackage: true,
      label: promo ? getLocalizedPromoTitle(promo, t) : promoId,
    };
  }
  return {
    isPackage: false,
    label: getTreatmentDisplayName(selectionKey, t),
  };
}

function resolveFieldError(errorCode, t) {
  const { fields } = t.evaluationForm;
  switch (errorCode) {
    case "fullName.min":
      return fields.fullName.errorMin;
    case "fullName.sensitive":
      return fields.fullName.errorSensitive;
    case "phone.invalid":
      return fields.phone.errorInvalid;
    case "email.invalid":
      return fields.email.errorInvalid;
    case "treatment.required":
      return fields.treatment.errorRequired;
    case "preferredDate.required":
      return fields.preferredDate.errorRequired;
    case "preferredDate.past":
      return fields.preferredDate.errorPast;
    case "preferredDate.sunday":
      return fields.preferredDate.errorSunday;
    case "timeSlot.required":
      return fields.timeSlot.errorRequired;
    case "privacy.required":
      return fields.privacy.errorRequired;
    default:
      return "";
  }
}

/**
 * Formulario de Solicitud de Evaluación conectado a EmailJS (Nivel 2 + Ley N.° 29733).
 * Solicita únicamente datos mínimos de contacto sin recopilar información clínica sensible.
 */
export function EvaluationForm({ preselectedTreatment, preselectionTrigger = 0 }) {
  const { t } = useLanguage();
  const todayLocalISO = getTodayLocalISO();

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    email: "",
    treatment: preselectedTreatment || "",
    preferredDate: "",
    timeSlot: "",
    privacyAccepted: false,
  });

  const [showPreselectedBanner, setShowPreselectedBanner] = useState(
    Boolean(preselectedTreatment),
  );
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasSubmitError, setHasSubmitError] = useState(false);
  const [demoResult, setDemoResult] = useState(null);
  const [privacyModalOpen, setPrivacyModalOpen] = useState(false);

  useEffect(() => {
    if (preselectedTreatment) {
      setFormData((prev) => ({
        ...prev,
        treatment: preselectedTreatment,
      }));
      setShowPreselectedBanner(true);
      setErrors((prev) => {
        if (!prev.treatment) return prev;
        const next = { ...prev };
        delete next.treatment;
        return next;
      });
    }
  }, [preselectedTreatment, preselectionTrigger]);

  const parsedPreferredDate = parseLocalDate(formData.preferredDate);
  const isPastDate = Boolean(
    formData.preferredDate && formData.preferredDate < todayLocalISO,
  );
  const dayOfWeek = parsedPreferredDate ? parsedPreferredDate.getDay() : null;
  const isSunday = dayOfWeek === 0;
  const isSaturday = dayOfWeek === 6;
  const isWeekday = dayOfWeek !== null && dayOfWeek >= 1 && dayOfWeek <= 5;
  const availableSlotKeys = getAvailableSlotKeysForDate(
    formData.preferredDate,
    todayLocalISO,
  );
  const isDateValidForSlots = availableSlotKeys.length > 0;

  let dateHintText = t.evaluationForm.fields.preferredDate.hintDefault;
  if (isPastDate) {
    dateHintText = t.evaluationForm.fields.preferredDate.hintPast;
  } else if (isSunday) {
    dateHintText = t.evaluationForm.fields.preferredDate.hintSunday;
  } else if (isSaturday) {
    dateHintText = t.evaluationForm.fields.preferredDate.hintSaturday;
  } else if (isWeekday) {
    dateHintText = t.evaluationForm.fields.preferredDate.hintWeekday;
  }

  const clearFieldError = (field) => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (hasSubmitError) setHasSubmitError(false);
    if (field === "treatment" && value !== preselectedTreatment) {
      setShowPreselectedBanner(false);
    }
    clearFieldError(field);
  };

  const handleDateChange = (nextDate) => {
    const nextSlotKeys = getAvailableSlotKeysForDate(nextDate, todayLocalISO);
    setFormData((prev) => ({
      ...prev,
      preferredDate: nextDate,
      timeSlot: nextSlotKeys.includes(prev.timeSlot) ? prev.timeSlot : "",
    }));
    if (hasSubmitError) setHasSubmitError(false);
    clearFieldError("preferredDate");
    clearFieldError("timeSlot");
  };

  const handleChangePreselectedTreatment = () => {
    setShowPreselectedBanner(false);
    setFormData((prev) => ({ ...prev, treatment: "" }));
    clearFieldError("treatment");
    const selectElement = document.getElementById("eval-treatment");
    if (selectElement) {
      selectElement.focus();
    }
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      phone: "",
      email: "",
      treatment: "",
      preferredDate: "",
      timeSlot: "",
      privacyAccepted: false,
    });
    setShowPreselectedBanner(false);
    setErrors({});
    setHasSubmitError(false);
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
    const parsedDate = parseLocalDate(formData.preferredDate);

    if (trimmedName.length < 3) {
      nextErrors.fullName = "fullName.min";
    } else if (SENSITIVE_MEDICAL_REGEX.test(trimmedName)) {
      nextErrors.fullName = "fullName.sensitive";
    }

    if (!PERUVIAN_MOBILE_REGEX.test(nationalPhone)) {
      nextErrors.phone = "phone.invalid";
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = "email.invalid";
    }

    if (!formData.treatment) {
      nextErrors.treatment = "treatment.required";
    }

    if (!parsedDate) {
      nextErrors.preferredDate = "preferredDate.required";
    } else if (formData.preferredDate < todayLocalISO) {
      nextErrors.preferredDate = "preferredDate.past";
    } else if (parsedDate.getDay() === 0) {
      nextErrors.preferredDate = "preferredDate.sunday";
    }

    if (!formData.timeSlot || !availableSlotKeys.includes(formData.timeSlot)) {
      nextErrors.timeSlot = "timeSlot.required";
    }

    if (!formData.privacyAccepted) {
      nextErrors.privacyAccepted = "privacy.required";
    }

    return nextErrors;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setHasSubmitError(false);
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

    const formattedDate = formatDisplayDate(formData.preferredDate);
    const treatmentLabel = getTreatmentDisplayName(formData.treatment, t);
    const slotLabel =
      t.evaluationForm.fields.timeSlot.slots[formData.timeSlot] || formData.timeSlot;
    const combinedTimeSlot = `${formattedDate} • ${slotLabel}`;

    try {
      const referenceCode = await enviarSolicitudEvaluacion({
        ...formData,
        treatment: treatmentLabel,
        timeSlot: combinedTimeSlot,
      });
      setDemoResult({
        referenceCode,
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        email: formData.email.trim(),
        treatmentKey: formData.treatment,
        preferredDate: formattedDate,
        slotKey: formData.timeSlot,
      });
    } catch (error) {
      console.error("Error al enviar correo con EmailJS:", error);
      setHasSubmitError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const errorCount = Object.keys(errors).length;
  const bannerInfo = getBannerDetails(formData.treatment, t);
  const { fields } = t.evaluationForm;

  return (
    <section id="evaluacion" className="section">
      <div className="container">
        <div className="eval-layout">
          <div>
            <span className="eyebrow">
              <Info size={14} aria-hidden="true" />
              {t.evaluationForm.eyebrow}
            </span>
            <h2 className="section-title">{t.evaluationForm.title}</h2>
            <p className="section-subtitle" style={{ marginBottom: "1.25rem" }}>
              {t.evaluationForm.subtitle}
            </p>

            <div className="demo-banner" role="note">
              <strong>{t.evaluationForm.demoBannerTitle}</strong>{" "}
              {t.evaluationForm.demoBannerBodyStart}{" "}
              <strong>{t.evaluationForm.demoBannerBodyStrong}</strong>.
            </div>
          </div>

          <div className="eval-card">
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-grid">
                {showPreselectedBanner && formData.treatment ? (
                  <div className="preselected-banner" role="status">
                    <span className="preselected-banner__text">
                      <Sparkles size={15} aria-hidden="true" />
                      <span>
                        {bannerInfo.isPackage
                          ? t.evaluationForm.preselectedPackageLabel
                          : t.evaluationForm.preselectedTreatmentLabel}{" "}
                        <strong>{bannerInfo.label}</strong>
                      </span>
                    </span>
                    <button
                      type="button"
                      className="inline-link-btn"
                      onClick={handleChangePreselectedTreatment}
                      disabled={isSubmitting}
                    >
                      {t.evaluationForm.clearSelectionBtn}
                    </button>
                  </div>
                ) : null}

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
                      ? t.evaluationForm.errorSummarySingular
                      : t.evaluationForm.errorSummaryPlural(errorCount)}
                  </div>
                ) : null}

                {hasSubmitError ? (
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
                    {t.evaluationForm.submitNetworkError}
                  </div>
                ) : null}

                <div className="form-field">
                  <label htmlFor="eval-fullName" className="form-field__label">
                    {fields.fullName.label}
                  </label>
                  <input
                    id="eval-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    placeholder={fields.fullName.placeholder}
                    className={`form-input ${errors.fullName ? "form-input--error" : ""}`}
                    value={formData.fullName}
                    onChange={(event) => handleFieldChange("fullName", event.target.value)}
                    disabled={isSubmitting}
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName ? (
                    <span className="form-error">
                      {resolveFieldError(errors.fullName, t)}
                    </span>
                  ) : null}
                </div>

                <div className="form-grid form-grid--two">
                  <div className="form-field">
                    <label htmlFor="eval-phone" className="form-field__label">
                      {fields.phone.label}
                    </label>
                    <input
                      id="eval-phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder={fields.phone.placeholder}
                      className={`form-input ${errors.phone ? "form-input--error" : ""}`}
                      value={formData.phone}
                      onChange={(event) => handleFieldChange("phone", event.target.value)}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.phone)}
                    />
                    {errors.phone ? (
                      <span className="form-error">
                        {resolveFieldError(errors.phone, t)}
                      </span>
                    ) : null}
                  </div>

                  <div className="form-field">
                    <label htmlFor="eval-email" className="form-field__label">
                      {fields.email.label}
                    </label>
                    <input
                      id="eval-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder={fields.email.placeholder}
                      className={`form-input ${errors.email ? "form-input--error" : ""}`}
                      value={formData.email}
                      onChange={(event) => handleFieldChange("email", event.target.value)}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.email)}
                    />
                    {errors.email ? (
                      <span className="form-error">
                        {resolveFieldError(errors.email, t)}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="eval-treatment" className="form-field__label">
                    {fields.treatment.label}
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
                    <option value="">{fields.treatment.placeholder}</option>
                    <optgroup label={fields.treatment.individualGroup}>
                      {TREATMENTS.map((item) => (
                        <option key={item.id} value={item.id}>
                          {getLocalizedTreatmentTitle(item, t)} (
                          {t.treatments.categories[item.category] || item.category})
                        </option>
                      ))}
                      <option value={GENERAL_TREATMENT_KEY}>
                        {fields.treatment.generalOption}
                      </option>
                    </optgroup>
                    <optgroup label={fields.treatment.packagesGroup}>
                      {PROMOTIONS.map((promo) => (
                        <option key={promo.id} value={`${PROMO_KEY_PREFIX}${promo.id}`}>
                          {getTreatmentDisplayName(`${PROMO_KEY_PREFIX}${promo.id}`, t)}
                        </option>
                      ))}
                    </optgroup>
                  </select>
                  {errors.treatment ? (
                    <span className="form-error">
                      {resolveFieldError(errors.treatment, t)}
                    </span>
                  ) : null}
                </div>

                <div className="form-grid form-grid--two">
                  <div className="form-field">
                    <label htmlFor="eval-preferredDate" className="form-field__label">
                      {fields.preferredDate.label}
                    </label>
                    <input
                      id="eval-preferredDate"
                      name="preferredDate"
                      type="date"
                      min={todayLocalISO}
                      className={`form-input ${
                        errors.preferredDate ? "form-input--error" : ""
                      }`}
                      value={formData.preferredDate}
                      onChange={(event) => handleDateChange(event.target.value)}
                      disabled={isSubmitting}
                      aria-invalid={Boolean(errors.preferredDate)}
                    />
                    <span className="form-hint">{dateHintText}</span>
                    {errors.preferredDate ? (
                      <span className="form-error">
                        {resolveFieldError(errors.preferredDate, t)}
                      </span>
                    ) : null}
                  </div>

                  <div className="form-field">
                    <label htmlFor="eval-timeSlot" className="form-field__label">
                      {fields.timeSlot.label}
                    </label>
                    <select
                      id="eval-timeSlot"
                      name="timeSlot"
                      className={`form-input ${errors.timeSlot ? "form-input--error" : ""}`}
                      value={formData.timeSlot}
                      onChange={(event) =>
                        handleFieldChange("timeSlot", event.target.value)
                      }
                      disabled={isSubmitting || !isDateValidForSlots}
                      aria-invalid={Boolean(errors.timeSlot)}
                    >
                      <option value="">
                        {isDateValidForSlots
                          ? fields.timeSlot.placeholderReady
                          : fields.timeSlot.placeholderNeedDate}
                      </option>
                      {availableSlotKeys.map((slotKey) => (
                        <option key={slotKey} value={slotKey}>
                          {fields.timeSlot.slots[slotKey]}
                        </option>
                      ))}
                    </select>
                    {errors.timeSlot ? (
                      <span className="form-error">
                        {resolveFieldError(errors.timeSlot, t)}
                      </span>
                    ) : null}
                  </div>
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
                      {fields.privacy.prefix}{" "}
                      <button
                        type="button"
                        className="inline-link-btn"
                        onClick={() => setPrivacyModalOpen(true)}
                      >
                        {fields.privacy.link}
                      </button>
                      {fields.privacy.suffix}
                    </span>
                  </label>
                  {errors.privacyAccepted ? (
                    <span className="form-error">
                      {resolveFieldError(errors.privacyAccepted, t)}
                    </span>
                  ) : null}
                </div>

                <div className="form-actions">
                  <button
                    type="submit"
                    className="btn btn--primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting
                      ? t.evaluationForm.submittingBtn
                      : t.evaluationForm.submitBtn}
                  </button>
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={resetForm}
                    disabled={isSubmitting}
                  >
                    {t.evaluationForm.resetBtn}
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
        title={t.evaluationForm.successModal.title}
        footer={
          <>
            <button
              type="button"
              className="btn btn--outline btn--sm"
              onClick={resetForm}
            >
              {t.evaluationForm.resetBtn}
            </button>
            <button
              type="button"
              className="btn btn--primary btn--sm"
              onClick={() => setDemoResult(null)}
            >
              {t.evaluationForm.successModal.closeBtn}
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
              {t.evaluationForm.successModal.alertPrefix}{" "}
              <strong>{demoResult.email}</strong>.{" "}
              {t.evaluationForm.successModal.alertSuffix}
            </div>

            <div className="modal-block">
              <h4 className="modal-block__heading">
                {t.evaluationForm.successModal.summaryHeading}
              </h4>
              <p className="modal-block__text">
                <strong>{t.evaluationForm.successModal.codeLabel}</strong>{" "}
                {demoResult.referenceCode}
                <br />
                <strong>{t.evaluationForm.successModal.nameLabel}</strong>{" "}
                {demoResult.fullName}
                <br />
                <strong>{t.evaluationForm.successModal.treatmentLabel}</strong>{" "}
                {getTreatmentDisplayName(demoResult.treatmentKey, t)}
                <br />
                <strong>{t.evaluationForm.successModal.dateLabel}</strong>{" "}
                {demoResult.preferredDate}
                <br />
                <strong>{t.evaluationForm.successModal.slotLabel}</strong>{" "}
                {fields.timeSlot.slots[demoResult.slotKey] || demoResult.slotKey}
              </p>
            </div>
          </>
        ) : null}
      </Modal>

      <Modal
        isOpen={privacyModalOpen}
        onClose={() => setPrivacyModalOpen(false)}
        title={t.privacyPolicy.title}
        footer={
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => setPrivacyModalOpen(false)}
          >
            {t.privacyPolicy.closeBtn}
          </button>
        }
      >
        <p className="badge">{t.privacyPolicy.updatedLabel}</p>
        {t.privacyPolicy.sections.map((section) => (
          <div key={section.heading} className="modal-block">
            <h4 className="modal-block__heading">{section.heading}</h4>
            <p className="modal-block__text">{section.body}</p>
          </div>
        ))}
      </Modal>
    </section>
  );
}
