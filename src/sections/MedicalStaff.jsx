import { useState } from "react";
import { Stethoscope } from "lucide-react";
import { Modal } from "@/components/Modal";
import { useLanguage } from "@/context/useLanguage";
import { STAFF_MEMBERS } from "@/data/staff";

function localizeMember(member, t) {
  const override = t.staff.members[member.id];
  if (!override) return member;
  return {
    ...member,
    specialty: override.specialty || member.specialty,
    cmp: override.cmp || member.cmp,
    focus: override.focus || member.focus,
    profile: {
      ...member.profile,
      ...override.profile,
    },
  };
}

/**
 * Grilla minimalista y responsiva del equipo médico ficticio (2 columnas en móvil).
 */
export function MedicalStaff() {
  const { t } = useLanguage();
  const [selectedDoctorId, setSelectedDoctorId] = useState(null);

  const localizedStaff = STAFF_MEMBERS.map((member) => localizeMember(member, t));
  const selectedDoctor = selectedDoctorId
    ? localizedStaff.find((member) => member.id === selectedDoctorId) || null
    : null;

  return (
    <section id="staff" className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">
            <Stethoscope size={14} aria-hidden="true" />
            {t.staff.eyebrow}
          </span>
          <h2 className="section-title">{t.staff.title}</h2>
          <p className="section-subtitle">{t.staff.subtitle}</p>
        </div>

        <div className="staff-grid">
          {localizedStaff.map((member) => (
            <article key={member.id} className="staff-card">
              <div className="staff-card__avatar-wrap">
                <img
                  src={member.avatar}
                  alt={member.name}
                  className="staff-card__avatar"
                  width="320"
                  height="320"
                  loading="lazy"
                  decoding="async"
                  style={{
                    "--avatar-pos": member.imagePosition,
                    "--avatar-origin": member.imageOrigin,
                    "--avatar-scale": member.imageScale,
                  }}
                />
              </div>

              <h3 className="staff-card__name">{member.name}</h3>
              <p className="staff-card__specialty">{member.specialty}</p>
              <p className="staff-card__cmp">{member.cmp}</p>

              <button
                type="button"
                className="btn btn--outline btn--sm staff-card__btn"
                onClick={() => setSelectedDoctorId(member.id)}
              >
                {t.staff.viewProfileBtn}
              </button>
            </article>
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedDoctor)}
        onClose={() => setSelectedDoctorId(null)}
        title={selectedDoctor?.name || ""}
        footer={
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => setSelectedDoctorId(null)}
          >
            {t.staff.closeProfileBtn}
          </button>
        }
      >
        {selectedDoctor ? (
          <>
            <div className="staff-modal__header">
              <div className="staff-modal__avatar-wrap">
                <img
                  src={selectedDoctor.avatar}
                  alt={selectedDoctor.name}
                  className="staff-modal__avatar"
                  width="320"
                  height="320"
                  loading="lazy"
                  decoding="async"
                  style={{
                    "--avatar-pos": selectedDoctor.imagePosition,
                    "--avatar-origin": selectedDoctor.imageOrigin,
                    "--avatar-scale": selectedDoctor.imageScale,
                  }}
                />
              </div>
              <div className="treatment-card__meta">
                <span className="badge badge--sage">{selectedDoctor.specialty}</span>
                <span className="badge">{selectedDoctor.cmp}</span>
              </div>
            </div>

            <div className="modal-block">
              <h4 className="modal-block__heading">{t.staff.modal.focusHeading}</h4>
              <p className="modal-block__text">{selectedDoctor.focus}</p>
            </div>

            <div className="modal-block">
              <h4 className="modal-block__heading">{t.staff.modal.trainingHeading}</h4>
              <p className="modal-block__text">{selectedDoctor.profile.training}</p>
            </div>

            <div className="modal-block">
              <h4 className="modal-block__heading">{t.staff.modal.approachHeading}</h4>
              <p className="modal-block__text">{selectedDoctor.profile.approach}</p>
            </div>

            <p className="modal-block__text">{selectedDoctor.profile.bio}</p>
          </>
        ) : null}
      </Modal>
    </section>
  );
}
