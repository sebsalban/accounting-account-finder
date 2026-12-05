import "./ResultsList.css"
import { getAccountId } from "../../utils/localAccountData"

const ResultsList = ({
  results,
  searchTerm,
  selectedType,
  showingAllAccounts,
  onSelectAccount,
  collectionView,
  favoriteIds = [],
  onToggleFavorite,
  onRemoveRecent,
  onClearRecent,
}) => {
  const highlightText = (text, highlight) => {
    if (!highlight) return text

    const safeHighlight = highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
    const parts = text.split(new RegExp(`(${safeHighlight})`, "gi"))
    return parts.map((part, index) =>
      part.toLowerCase() === highlight.toLowerCase() ? <mark key={index}>{part}</mark> : part,
    )
  }

  const isFavorite = (account) => favoriteIds.includes(getAccountId(account))

  return (
    <div className="results-container">
      <div className="results-header">
        <h2>
          {selectedType ? (
            <>
              Cuentas del tipo: <strong>{selectedType.titulo}</strong>
            </>
          ) : showingAllAccounts ? (
            <>
              Resultados para: <strong>Ver todas las subcuentas</strong>
            </>
          ) : collectionView === "favorites" ? (
            <>Cuentas favoritas</>
          ) : collectionView === "recent" ? (
            <>Consultadas recientemente</>
          ) : (
            <>
              Resultados para: <strong>"{searchTerm}"</strong>
            </>
          )}
        </h2>
        <div className="results-header-actions">
          <span className="results-count">
            {results.length} resultado{results.length !== 1 ? "s" : ""}
          </span>
          {collectionView === "recent" && results.length > 0 && (
            <button type="button" className="clear-recent-button" onClick={onClearRecent}>
              Borrar historial
            </button>
          )}
        </div>
      </div>

      {results.length === 0 ? (
        <div className="no-results">
          <p>
            {collectionView === "favorites"
              ? "Todavía no guardaste cuentas favoritas. Usa ☆ Guardar en una cuenta para agregarla aquí."
              : collectionView === "recent"
                ? "Las cuentas que abras aparecerán aquí."
                : "No se encontraron subcuentas contables."}
          </p>
        </div>
      ) : (
        <div className="results-list">
          {results.map((cuenta, index) => (
            <article
              key={`${cuenta.codigoC}-${cuenta.tipoCode}-${index}`}
              className={`result-item ${collectionView === "recent" ? "recent-result-item" : ""}`}
            >
              <div className="result-code">
                {searchTerm ? highlightText(cuenta.codigoC, searchTerm) : cuenta.codigoC}
              </div>
              <div className="result-description">
                {searchTerm ? highlightText(cuenta.descripcion, searchTerm) : cuenta.descripcion}
              </div>
              <div className="result-type">{cuenta.tipoTitulo}</div>
              <button
                type="button"
                className="result-favorite-button"
                onClick={() => onToggleFavorite(cuenta)}
                aria-pressed={isFavorite(cuenta)}
                aria-label={isFavorite(cuenta)
                  ? `Quitar ${cuenta.codigoC} de favoritas`
                  : `Guardar ${cuenta.codigoC} en favoritas`}
              >
                {isFavorite(cuenta) ? "★ Guardada" : "☆ Guardar"}
              </button>
              {collectionView === "recent" && (
                <button
                  type="button"
                  className="remove-recent-button"
                  onClick={() => onRemoveRecent(cuenta)}
                  aria-label={`Quitar ${cuenta.codigoC} del historial reciente`}
                >
                  Quitar reciente
                </button>
              )}
              <button
                type="button"
                className="result-detail-button"
                onClick={() => onSelectAccount(cuenta)}
                aria-label={`Ver detalles de ${cuenta.codigoC}, ${cuenta.descripcion}`}
              >
                Ver detalle
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default ResultsList
