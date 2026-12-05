"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import SearchBar from "./components/SearchBar/SearchBar.jsx"
import TypeSelector from "./components/TypeSelector/TypeSelector.jsx"
import ResultsList from "./components/ResultsList/ResultsList"
import AccountDetailModal from "./components/AccountDetailModal/AccountDetailModal"
import { catalogMetadata, cuentasData } from "./data/cuentasData.js"
import { searchAccountsInCatalog } from "./utils/cuentaSearch"
import {
  ACCOUNT_STORAGE_KEYS,
  getAccountId,
  readAccountList,
  readAccountNotes,
  writeLocalAccountData,
} from "./utils/localAccountData"
import { inspectCatalog } from "./utils/catalogValidation"
import "./styles/App.css"

const allCatalogAccounts = cuentasData.flatMap((type) =>
  type.cuentas.map((account) => ({ ...account, tipoTitulo: type.titulo, tipoCode: type.codigoT })),
)
const catalogReport = inspectCatalog(cuentasData)
const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

function App() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedType, setSelectedType] = useState(null)
  const [results, setResults] = useState([])
  const [isSearchActive, setIsSearchActive] = useState(false)
  const [showingAllAccounts, setShowingAllAccounts] = useState(false)
  const [selectedAccount, setSelectedAccount] = useState(null)
  const [collectionView, setCollectionView] = useState(null)
  const [favoriteIds, setFavoriteIds] = useState(() => readAccountList(ACCOUNT_STORAGE_KEYS.favorites))
  const [recentIds, setRecentIds] = useState(() => readAccountList(ACCOUNT_STORAGE_KEYS.recent))
  const [accountNotes, setAccountNotes] = useState(readAccountNotes)
  const [storageWarning, setStorageWarning] = useState(false)

  useEffect(() => {
    if (!writeLocalAccountData(ACCOUNT_STORAGE_KEYS.favorites, favoriteIds)) setStorageWarning(true)
  }, [favoriteIds])

  useEffect(() => {
    if (!writeLocalAccountData(ACCOUNT_STORAGE_KEYS.recent, recentIds)) setStorageWarning(true)
  }, [recentIds])

  useEffect(() => {
    if (!writeLocalAccountData(ACCOUNT_STORAGE_KEYS.notes, accountNotes)) setStorageWarning(true)
  }, [accountNotes])

  const searchAccounts = useCallback((term) => {
    if (!term.trim()) {
      setResults([])
      setIsSearchActive(false)
      return
    }

    setResults(searchAccountsInCatalog(cuentasData, term))
    setIsSearchActive(true)
    setSelectedType(null)
    setShowingAllAccounts(false)
    setCollectionView(null)
    scrollToTop()
  }, [])

  // Función para filtrar por tipo de cuenta
  const filterByType = (tipoCode) => {
    const tipo = cuentasData.find((t) => t.codigoT === tipoCode)
    if (tipo) {
      const typeResults = tipo.cuentas.map((cuenta) => ({
        ...cuenta,
        tipoTitulo: tipo.titulo,
        tipoCode: tipo.codigoT,
      }))

      setResults(typeResults)
      setSelectedType(tipo)
      setIsSearchActive(true)
      setSearchTerm("")
      setShowingAllAccounts(false)
      setCollectionView(null)
      scrollToTop()
    }
  }

  // Función para limpiar búsqueda
  const clearSearch = () => {
    setSearchTerm("")
    setSelectedType(null)
    setResults([])
    setIsSearchActive(false)
    setShowingAllAccounts(false)
    setCollectionView(null)
    scrollToTop()
  }

  // Función para mostrar todas las cuentas
  const showAllAccounts = () => {
    const allAccounts = []
    cuentasData.forEach((tipo) => {
      tipo.cuentas.forEach((cuenta) => {
        allAccounts.push({
          ...cuenta,
          tipoTitulo: tipo.titulo,
          tipoCode: tipo.codigoT,
        })
      })
    })

    setResults(allAccounts)
    setIsSearchActive(true)
    setSelectedType(null)
    setSearchTerm("")
    setShowingAllAccounts(true)
    setCollectionView(null)
    scrollToTop()
  }

  // Función para regresar al estado original
  const resetToInitial = () => {
    setSearchTerm("")
    setSelectedType(null)
    setResults([])
    setIsSearchActive(false)
    setShowingAllAccounts(false)
    setCollectionView(null)
    scrollToTop()
  }

  const showAccountCollection = (view) => {
    setSearchTerm("")
    setSelectedType(null)
    setShowingAllAccounts(false)
    setCollectionView(view)
    setResults([])
    setIsSearchActive(true)
    scrollToTop()
  }

  const toggleFavorite = (account) => {
    const accountId = getAccountId(account)
    setFavoriteIds((current) =>
      current.includes(accountId)
        ? current.filter((id) => id !== accountId)
        : [accountId, ...current],
    )
  }

  const selectAccount = (account) => {
    const accountId = getAccountId(account)
    setSelectedAccount(account)
    setRecentIds((current) => [accountId, ...current.filter((id) => id !== accountId)].slice(0, 20))
  }

  const removeRecentAccount = (account) => {
    const accountId = getAccountId(account)
    setRecentIds((current) => current.filter((id) => id !== accountId))
  }

  const saveAccountNote = (account, note) => {
    const accountId = getAccountId(account)
    setAccountNotes((current) => {
      const next = { ...current }
      if (note.trim()) next[accountId] = note.trim()
      else delete next[accountId]
      return next
    })
  }

  const clearRecentAccounts = () => setRecentIds([])

  const accountById = useMemo(() => {
    const map = new Map()
    allCatalogAccounts.forEach((account) => {
      const id = getAccountId(account)
      if (!map.has(id)) map.set(id, account)
    })
    return map
  }, [])

  const visibleResults = collectionView === "favorites"
    ? favoriteIds.map((id) => accountById.get(id)).filter(Boolean)
    : collectionView === "recent"
      ? recentIds.map((id) => accountById.get(id)).filter(Boolean)
      : results

  const catalogStatusMessage = catalogReport.errors.length > 0
    ? `Catálogo con ${catalogReport.errors.length} problema${catalogReport.errors.length === 1 ? "" : "s"} de estructura`
    : catalogReport.warnings.length > 0
      ? `PCGE oficial cargado · ${catalogReport.warnings.length} alertas de consistencia de la fuente`
      : "PCGE oficial cargado"

  return (
    <div className="app">
      <div className={`search-container ${isSearchActive ? "search-active" : ""}`}>
        <TypeSelector onSelectType={filterByType} selectedType={selectedType} cuentasData={cuentasData} />
        <SearchBar
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onSearch={searchAccounts}
          onClear={clearSearch}
          isActive={isSearchActive}
          onShowAll={showAllAccounts}
          onReset={resetToInitial}
          onShowFavorites={() => showAccountCollection("favorites")}
          onShowRecent={() => showAccountCollection("recent")}
          favoriteCount={favoriteIds.length}
          recentCount={recentIds.length}
        />
      </div>

      {isSearchActive && (
        <ResultsList
          results={visibleResults}
          searchTerm={searchTerm}
          selectedType={selectedType}
          showingAllAccounts={showingAllAccounts}
          onSelectAccount={selectAccount}
          collectionView={collectionView}
          favoriteIds={favoriteIds}
          onToggleFavorite={toggleFavorite}
          onRemoveRecent={removeRecentAccount}
          onClearRecent={clearRecentAccounts}
        />
      )}

      <AccountDetailModal
        account={selectedAccount}
        onClose={() => setSelectedAccount(null)}
        isFavorite={selectedAccount ? favoriteIds.includes(getAccountId(selectedAccount)) : false}
        onToggleFavorite={() => selectedAccount && toggleFavorite(selectedAccount)}
        note={selectedAccount ? accountNotes[getAccountId(selectedAccount)] || "" : ""}
        onSaveNote={(note) => selectedAccount && saveAccountNote(selectedAccount, note)}
      />

      {!isSearchActive && (
        <div className="welcomeMesagge">
          <h1>BUSCADOR DE CUENTAS CONTABLES</h1>
          <p>Para Di con amor.</p>
        </div>
      )}
      <footer className="catalog-status" role="status">
        <span>{storageWarning ? "No se pudieron guardar tus datos en este dispositivo." : "Favoritos, recientes y notas se guardan en este dispositivo."}</span>
        <span>{catalogMetadata.title} · {catalogMetadata.author} · {catalogStatusMessage}</span>
      </footer>
    </div>
  )
}

export default App
