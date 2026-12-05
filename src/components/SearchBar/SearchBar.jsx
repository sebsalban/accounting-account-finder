"use client"

import { useEffect, useRef } from "react"
import "./SearchBar.css"

const SearchBar = ({
  searchTerm,
  onSearchChange,
  onSearch,
  onClear,
  isActive,
  onShowAll,
  onReset,
  onShowFavorites,
  onShowRecent,
  favoriteCount,
  recentCount,
}) => {
  const inputRef = useRef(null)

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (searchTerm) {
        onSearch(searchTerm)
      }
    }, 300)

    return () => clearTimeout(timeoutId)
  }, [searchTerm, onSearch])

  const handleInputChange = (e) => {
    onSearchChange(e.target.value)
  }

  const handleClear = () => {
    onClear()
    if (searchTerm !== "") {
      inputRef.current?.focus();
    }
  }

  return (
    <div className="search-bar">
      <div className="search-input-container">
        <input
          ref={inputRef}
          type="text"
          value={searchTerm}
          onChange={handleInputChange}
          placeholder="CÓDIGO O DESCRIPCIÓN..."
          className="search-input"
          id="inputSubAccounts"
          aria-label="Buscar por código o descripción"
        />
        {searchTerm && (
          <button onClick={handleClear} className="clear-button" aria-label="Limpiar búsqueda">
            ✕
          </button>
        )}
        <div className="search-icon" aria-hidden="true">🔍</div>
      </div>
      <div className="search-buttons">
        <button onClick={onShowAll} className="search-action-button">
          TODAS LAS SUBCUENTAS
        </button>
        <button onClick={onShowFavorites} className="search-action-button">
          FAVORITAS ({favoriteCount})
        </button>
        <button onClick={onShowRecent} className="search-action-button">
          RECIENTES ({recentCount})
        </button>
        {isActive && (
          <button onClick={onReset} className="search-action-button">
            INICIO
          </button>
        )}
      </div>
    </div>
  )
}

export default SearchBar
