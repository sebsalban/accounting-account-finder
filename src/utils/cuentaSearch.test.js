import { normalizeSearchText, searchAccountsInCatalog } from "./cuentaSearch"

const catalog = [
  {
    codigoT: "10",
    titulo: "EFECTIVO Y EQUIVALENTES DE EFECTIVO",
    cuentas: [
      { codigoC: "101", descripcion: "Caja" },
      { codigoC: "106", descripcion: "Depósitos en instituciones financieras" },
    ],
  },
]

test("normaliza tildes, mayúsculas y espacios", () => {
  expect(normalizeSearchText("  DEPÓSITOS   en   CAJA ")).toBe("depositos en caja")
})

test("prioriza el código exacto y encuentra descripciones sin tilde", () => {
  const results = searchAccountsInCatalog(catalog, "106")
  expect(results[0].codigoC).toBe("106")
  expect(searchAccountsInCatalog(catalog, "depositos").map((account) => account.codigoC)).toContain("106")
})

test("devuelve resultados vacíos para un término vacío", () => {
  expect(searchAccountsInCatalog(catalog, "   ")).toEqual([])
})
