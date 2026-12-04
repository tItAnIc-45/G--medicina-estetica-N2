import { useState } from "react";
import { Clock, Eye, Sparkles } from "lucide-react";
import { Modal } from "@/components/Modal";
import {
  AESTHETIC_OBJECTIVES,
  TREATMENT_CATEGORIES,
  TREATMENTS,
} from "@/data/treatments";

/**
 * Catálogo filtrable por categoría y objetivo estético con modal "Ver detalles".
 */
export function TreatmentsCatalog({
  selectedCategory,
  onSelectCategory,
  selectedObjective,
  onSelectObjective,
  onRequestEvaluation,
}) {
  const [activeTreatment, setActiveTreatment] = useState(null);

  const filteredTreatments = TREATMENTS.filter((item) => {
    const matchCategory =
      selectedCategory === "Todas" || item.category === selectedCategory;
    const matchObjective =
      selectedObjective === "Todos" || item.objective === selectedObjective;
    return matchCategory && matchObjective;
  });

  const handleResetFilters = () => {
    onSelectCategory("Todas");
    onSelectObjective("Todos");
  };

  const hasActiveFilter =
    selectedCategory !== "Todas" || selectedObjective !== "Todos";

  return (
    <section id="tratamientos" className="section section--sand">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow">
            <Sparkles size={14} aria-hidden="true" />
            Catálogo de tratamientos
          </span>
          <h2 className="section-title">
            Procedimientos médicos organizados según tu objetivo
          </h2>
          <p className="section-subtitle">
            Filtra por área clínica u objetivo estético y revisa en qué consiste cada
            protocolo y sus cuidados esenciales.
          </p>
        </div>

        <div className="filters-panel" aria-label="Filtros de tratamientos">
          <div className="filter-group">
            <span className="filter-group__label">Categoría</span>
            <div className="filter-pills" role="group" aria-label="Filtrar por categoría">
              {TREATMENT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-pill ${
                    selectedCategory === category ? "filter-pill--active" : ""
                  }`}
                  aria-pressed={selectedCategory === category}
                  onClick={() => onSelectCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-group__label">Objetivo estético</span>
            <div
              className="filter-pills"
              role="group"
              aria-label="Filtrar por objetivo estético"
            >
              {AESTHETIC_OBJECTIVES.map((objective) => (
                <button
                  key={objective}
                  type="button"
                  className={`filter-pill ${
                    selectedObjective === objective ? "filter-pill--active" : ""
                  }`}
                  aria-pressed={selectedObjective === objective}
                  onClick={() => onSelectObjective(objective)}
                >
                  {objective}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div id="lista-tratamientos" className="treatments-results">
          <div className="results-bar" aria-live="polite">
            <span className="results-bar__text">
              Mostrando <strong>{filteredTreatments.length}</strong>{" "}
              {filteredTreatments.length === 1 ? "tratamiento" : "tratamientos"}
              {selectedCategory !== "Todas" ? ` • ${selectedCategory}` : ""}
              {selectedObjective !== "Todos" ? ` • ${selectedObjective}` : ""}
            </span>

            {hasActiveFilter ? (
              <button
                type="button"
                className="results-bar__reset"
                onClick={handleResetFilters}
              >
                Ver todos
              </button>
            ) : null}
          </div>

          {filteredTreatments.length === 0 ? (
            <div className="empty-state">
              <p>
                No hay tratamientos de ejemplo que combinen{" "}
                <strong>{selectedCategory}</strong> con{" "}
                <strong>{selectedObjective}</strong>.
              </p>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={handleResetFilters}
              >
                Ver todos los tratamientos
              </button>
            </div>
          ) : (
            <div className="treatments-grid">
              {filteredTreatments.map((item) => (
                <article key={item.id} className="treatment-card">
                  <div className="treatment-card__media">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="treatment-card__img"
                      width="640"
                      height="420"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="treatment-card__body">
                    <div className="treatment-card__meta">
                      <span className="badge badge--sage">{item.category}</span>
                      <span className="badge">{item.objective}</span>
                    </div>

                    <h3 className="treatment-card__title">{item.title}</h3>
                    <p className="treatment-card__summary">{item.summary}</p>

                    <div className="treatment-card__footer">
                      <span className="treatment-card__duration">
                        <Clock size={14} aria-hidden="true" />
                        {item.duration}
                      </span>
                      <button
                        type="button"
                        className="btn btn--outline btn--sm"
                        onClick={() => setActiveTreatment(item)}
                      >
                        <Eye size={14} aria-hidden="true" />
                        Ver detalles
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>

      <Modal
        isOpen={Boolean(activeTreatment)}
        onClose={() => setActiveTreatment(null)}
        title={activeTreatment?.title || ""}
        footer={
          activeTreatment ? (
            <>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => setActiveTreatment(null)}
              >
                Cerrar
              </button>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => {
                  const chosen = activeTreatment.title;
                  setActiveTreatment(null);
                  onRequestEvaluation(chosen);
                }}
              >
                Solicitar evaluación (Demo)
              </button>
            </>
          ) : null
        }
      >
        {activeTreatment ? (
          <>
            <div className="treatment-card__meta">
              <span className="badge badge--sage">{activeTreatment.category}</span>
              <span className="badge">{activeTreatment.objective}</span>
              <span className="badge">{activeTreatment.duration}</span>
            </div>

            <div className="modal-block">
              <h4 className="modal-block__heading">¿En qué consiste?</h4>
              <p className="modal-block__text">{activeTreatment.details.whatItIs}</p>
            </div>

            <div className="modal-block">
              <h4 className="modal-block__heading">¿Requiere evaluación médica previa?</h4>
              <p className="modal-block__text">
                {activeTreatment.details.requiresMedicalEval}
              </p>
            </div>

            <div className="modal-block">
              <h4 className="modal-block__heading">Cuidados básicos orientativos</h4>
              <p className="modal-block__text">{activeTreatment.details.basicCare}</p>
            </div>
          </>
        ) : null}
      </Modal>
    </section>
  );
}
