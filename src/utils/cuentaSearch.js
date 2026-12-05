export const normalizeSearchText = (value = "") =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("es")
    .trim()
    .replace(/\s+/g, " ")

export const searchAccountsInCatalog = (catalog, searchTerm) => {
  const query = normalizeSearchText(searchTerm)
  if (!query) return []

  const results = []

  catalog.forEach((type) => {
    const normalizedType = normalizeSearchText(`${type.codigoT} ${type.titulo}`)

    type.cuentas.forEach((account, index) => {
      const code = normalizeSearchText(account.codigoC)
      const description = normalizeSearchText(account.descripcion)
      let rank = null

      if (code === query) rank = 0
      else if (code.startsWith(query)) rank = 1
      else if (code.includes(query)) rank = 2
      else if (description.startsWith(query)) rank = 3
      else if (description.includes(query)) rank = 4
      else if (normalizedType.includes(query)) rank = 5

      if (rank !== null) {
        results.push({
          ...account,
          tipoTitulo: type.titulo,
          tipoCode: type.codigoT,
          searchRank: rank,
          catalogIndex: index,
        })
      }
    })
  })

  return results
    .sort((left, right) => left.searchRank - right.searchRank)
    .map(({ searchRank, catalogIndex, ...account }) => account)
}
