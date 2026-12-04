import { useState } from "react";
import { Stethoscope } from "lucide-react";
import { Modal } from "@/components/Modal";
import { STAFF_MEMBERS } from "@/data/staff";

/**
 * Grilla minimalista y responsiva del equipo médico ficticio (2 columnas en móvil).
 */
export function MedicalStaff() {
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  return (
    <section id="staff" className="section">
      <div className="container">
        <div className="section-header section-header--center">
          <span className="eyebrow">
            <Stethoscope size={14} aria-hidden="true" />
            Equipo médico (Datos de ejemplo)
          </span>
          <h2 className="section-title">Staff médico especialista</h2>
          <p className="section-subtitle">
            Perfiles ficticios de demostración con formato listo para mostrar nombres,
            especialidades y colegiaturas reales de tu clínica.
          </p>
        </div>

        <div className="staff-grid">
          {STAFF_MEMBERS.map((member) => (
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
                onClick={() => setSelectedDoctor(member)}
              >
                Ver perfil
              </button>
            </article>
          ))}
        </div>
      </div>

      <Modal
        isOpen={Boolean(selectedDoctor)}
        onClose={() => setSelectedDoctor(null)}
        title={selectedDoctor?.name || ""}
        footer={
          <button
            type="button"
            className="btn btn--primary btn--sm"
            onClick={() => setSelectedDoctor(null)}
          >
            Cerrar perfil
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
              <h4 className="modal-block__heading">Área de enfoque</h4>
              <p className="modal-block__text">{selectedDoctor.focus}</p>
            </div>

            <div className="modal-block">
              <h4 className="modal-block__heading">Formación referencial</h4>
              <p className="modal-block__text">{selectedDoctor.profile.training}</p>
            </div>

            <div className="modal-block">
              <h4 className="modal-block__heading">Enfoque clínico</h4>
              <p className="modal-block__text">{selectedDoctor.profile.approach}</p>
            </div>

            <p className="modal-block__text">{selectedDoctor.profile.bio}</p>
          </>
        ) : null}
      </Modal>
    </section>
  );
}
