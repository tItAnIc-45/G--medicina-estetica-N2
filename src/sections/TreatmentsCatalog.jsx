import { useState } from "react";
import { Clock, Eye, Search, Sparkles, X } from "lucide-react";
import { Modal } from "@/components/Modal";
import {
  AESTHETIC_OBJECTIVES,
  TREATMENT_CATEGORIES,
  TREATMENTS,
} from "@/data/treatments";

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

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
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeTreatment, setActiveTreatment] = useState(null);

  const hideSearchIcon = isSearchFocused || searchQuery.length > 0;

  const normalizedQuery = normalizeText(searchQuery);

  const filteredTreatments = TREATMENTS.filter((item) => {
    const matchCategory =
      selectedCategory === "Todas" || item.category === selectedCategory;
    const matchObjective =
      selectedObjective === "Todos" || item.objective === selectedObjective;
    const matchSearch =
      normalizedQuery === "" ||
      [
        item.title,
        item.summary,
        item.objective,
        item.details?.whatItIs,
        item.details?.basicCare,
      ].some((field) => normalizeText(field).includes(normalizedQuery));

    return matchCategory && matchObjective && matchSearch;
  });

  const handleResetFilters = () => {
    onSelectCategory("Todas");
    onSelectObjective("Todos");
    setSearchQuery("");
  };

  const hasActiveFilter =
    selectedCategory !== "Todas" ||
    selectedObjective !== "Todos" ||
    normalizedQuery.length > 0;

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
          <div className="filter-group search-field">
            <label htmlFor="treatment-search" className="filter-group__label">
              Buscar tratamiento
            </label>
            <div className="search-input-wrap">
              <Search
                size={17}
                className={`search-icon ${hideSearchIcon ? "search-icon--hidden" : ""}`}
                aria-hidden="true"
              />
              <input
                id="treatment-search"
                type="text"
                inputMode="search"
                className={`form-input search-input ${hideSearchIcon ? "search-input--compact" : ""
                  }`}
                placeholder="Ej. colágeno, manchas, láser, fotoprotección..."
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setIsSearchFocused(false)}
                autoComplete="off"
              />
              {searchQuery.length > 0 ? (
                <button
                  type="button"
                  className="search-clear-btn"
                  onClick={() => setSearchQuery("")}
                  aria-label="Limpiar búsqueda"
                >
                  <X size={16} aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-group__label">Categoría</span>
            <div className="filter-pills" role="group" aria-label="Filtrar por categoría">
              {TREATMENT_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={`filter-pill ${selectedCategory === category ? "filter-pill--active" : ""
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
                  className={`filter-pill ${selectedObjective === objective ? "filter-pill--active" : ""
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
              {searchQuery.trim() ? ` • "${searchQuery.trim()}"` : ""}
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
                No encontramos tratamientos que coincidan con tu búsqueda o filtros
                actuales.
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
                      <span className="badge treatment-card__badge-objective">
                        {item.objective}
                      </span>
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
                        Detalles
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
        dialogClassName="modal-dialog--compact"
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
