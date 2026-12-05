import { useState } from "react";
import { Clock, Eye, Search, Sparkles, X } from "lucide-react";
import { Modal } from "@/components/Modal";
import { useLanguage } from "@/context/useLanguage";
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

function localizeTreatment(item, t) {
  const override = t.treatments.items[item.id];
  if (!override) return item;
  return {
    ...item,
    title: override.title || item.title,
    duration: override.duration || item.duration,
    summary: override.summary || item.summary,
    details: {
      ...item.details,
      ...override.details,
    },
  };
}

/**
 * Catálogo filtrable por clave estable de categoría/objetivo y buscador normalizado bilingüe.
 */
export function TreatmentsCatalog({
  selectedCategory,
  onSelectCategory,
  selectedObjective,
  onSelectObjective,
  onRequestEvaluation,
}) {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeTreatmentId, setActiveTreatmentId] = useState(null);

  const hideSearchIcon = isSearchFocused || searchQuery.length > 0;
  const normalizedQuery = normalizeText(searchQuery);

  const localizedTreatments = TREATMENTS.map((item) => {
    const localized = localizeTreatment(item, t);
    return {
      ...localized,
      categoryLabel: t.treatments.categories[item.category] || item.category,
      objectiveLabel: t.treatments.objectives[item.objective] || item.objective,
    };
  });

  const filteredTreatments = localizedTreatments.filter((item) => {
    const matchCategory =
      selectedCategory === "Todas" || item.category === selectedCategory;
    const matchObjective =
      selectedObjective === "Todos" || item.objective === selectedObjective;
    const matchSearch =
      normalizedQuery === "" ||
      [
        item.title,
        item.summary,
        item.objectiveLabel,
        item.details?.whatItIs,
        item.details?.basicCare,
      ].some((field) => normalizeText(field).includes(normalizedQuery));

    return matchCategory && matchObjective && matchSearch;
  });

  const activeTreatment = activeTreatmentId
    ? localizedTreatments.find((item) => item.id === activeTreatmentId) || null
    : null;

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
            {t.treatments.eyebrow}
          </span>
          <h2 className="section-title">{t.treatments.title}</h2>
          <p className="section-subtitle">{t.treatments.subtitle}</p>
        </div>

        <div className="filters-panel" aria-label={t.treatments.filtersAria}>
          <div className="filter-group search-field">
            <label htmlFor="treatment-search" className="filter-group__label">
              {t.treatments.searchLabel}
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
                className={`form-input search-input ${
                  hideSearchIcon ? "search-input--compact" : ""
                }`}
                placeholder={t.treatments.searchPlaceholder}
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
                  aria-label={t.treatments.searchClearAria}
                >
                  <X size={16} aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-group__label">{t.treatments.categoryGroupLabel}</span>
            <div
              className="filter-pills"
              role="group"
              aria-label={t.treatments.categoryGroupAria}
            >
              {TREATMENT_CATEGORIES.map((categoryKey) => (
                <button
                  key={categoryKey}
                  type="button"
                  className={`filter-pill ${
                    selectedCategory === categoryKey ? "filter-pill--active" : ""
                  }`}
                  aria-pressed={selectedCategory === categoryKey}
                  onClick={() => onSelectCategory(categoryKey)}
                >
                  {t.treatments.categories[categoryKey] || categoryKey}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-group__label">{t.treatments.objectiveGroupLabel}</span>
            <div
              className="filter-pills"
              role="group"
              aria-label={t.treatments.objectiveGroupAria}
            >
              {AESTHETIC_OBJECTIVES.map((objectiveKey) => (
                <button
                  key={objectiveKey}
                  type="button"
                  className={`filter-pill ${
                    selectedObjective === objectiveKey ? "filter-pill--active" : ""
                  }`}
                  aria-pressed={selectedObjective === objectiveKey}
                  onClick={() => onSelectObjective(objectiveKey)}
                >
                  {t.treatments.objectives[objectiveKey] || objectiveKey}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div id="lista-tratamientos" className="treatments-results">
          <div className="results-bar" aria-live="polite">
            <span className="results-bar__text">
              {t.treatments.showingPrefix}{" "}
              <strong>{filteredTreatments.length}</strong>{" "}
              {filteredTreatments.length === 1
                ? t.treatments.singularUnit
                : t.treatments.pluralUnit}
              {selectedCategory !== "Todas"
                ? ` • ${t.treatments.categories[selectedCategory] || selectedCategory}`
                : ""}
              {selectedObjective !== "Todos"
                ? ` • ${t.treatments.objectives[selectedObjective] || selectedObjective}`
                : ""}
              {searchQuery.trim() ? ` • "${searchQuery.trim()}"` : ""}
            </span>

            {hasActiveFilter ? (
              <button
                type="button"
                className="results-bar__reset"
                onClick={handleResetFilters}
              >
                {t.treatments.resetBtn}
              </button>
            ) : null}
          </div>

          {filteredTreatments.length === 0 ? (
            <div className="empty-state">
              <p>{t.treatments.emptyText}</p>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={handleResetFilters}
              >
                {t.treatments.emptyResetBtn}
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
                      <span className="badge badge--sage">{item.categoryLabel}</span>
                      <span className="badge treatment-card__badge-objective">
                        {item.objectiveLabel}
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
                        onClick={() => setActiveTreatmentId(item.id)}
                      >
                        <Eye size={14} aria-hidden="true" />
                        {t.treatments.detailsBtn}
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
        onClose={() => setActiveTreatmentId(null)}
        title={activeTreatment?.title || ""}
        dialogClassName="modal-dialog--compact"
        footer={
          activeTreatment ? (
            <>
              <button
                type="button"
                className="btn btn--outline btn--sm"
                onClick={() => setActiveTreatmentId(null)}
              >
                {t.treatments.modal.closeBtn}
              </button>
              <button
                type="button"
                className="btn btn--primary btn--sm"
                onClick={() => {
                  const chosenId = activeTreatment.id;
                  setActiveTreatmentId(null);
                  onRequestEvaluation(chosenId);
                }}
              >
                {t.treatments.modal.ctaBtn}
              </button>
            </>
          ) : null
        }
      >
        {activeTreatment ? (
          <>
            <div className="treatment-card__meta">
              <span className="badge badge--sage">{activeTreatment.categoryLabel}</span>
              <span className="badge">{activeTreatment.objectiveLabel}</span>
              <span className="badge">{activeTreatment.duration}</span>
            </div>

            <div className="modal-block">
              <h4 className="modal-block__heading">
                {t.treatments.modal.whatItIsHeading}
              </h4>
              <p className="modal-block__text">{activeTreatment.details.whatItIs}</p>
            </div>

            <div className="modal-block">
              <h4 className="modal-block__heading">{t.treatments.modal.evalHeading}</h4>
              <p className="modal-block__text">
                {activeTreatment.details.requiresMedicalEval}
              </p>
            </div>

            <div className="modal-block">
              <h4 className="modal-block__heading">{t.treatments.modal.careHeading}</h4>
              <p className="modal-block__text">{activeTreatment.details.basicCare}</p>
            </div>
          </>
        ) : null}
      </Modal>
    </section>
  );
}
