import {
  ACCOUNT_STORAGE_KEYS,
  getAccountId,
  readAccountList,
  readAccountNotes,
  writeLocalAccountData,
} from "./localAccountData"

beforeEach(() => window.localStorage.clear())

test("identifica cuentas por tipo, código y descripción", () => {
  expect(getAccountId({ tipoCode: "10", codigoC: "101", descripcion: "Caja" }))
    .toBe('["10","101","Caja"]')
})

test("guarda y recupera listas y notas locales", () => {
  writeLocalAccountData(ACCOUNT_STORAGE_KEYS.favorites, ["account-id"])
  writeLocalAccountData(ACCOUNT_STORAGE_KEYS.notes, { "account-id": "Nota" })

  expect(readAccountList(ACCOUNT_STORAGE_KEYS.favorites)).toEqual(["account-id"])
  expect(readAccountNotes()).toEqual({ "account-id": "Nota" })
})

test("ignora datos locales con formato inválido", () => {
  window.localStorage.setItem(ACCOUNT_STORAGE_KEYS.favorites, "not-json")
  window.localStorage.setItem(ACCOUNT_STORAGE_KEYS.notes, JSON.stringify(["nota"]));

  expect(readAccountList(ACCOUNT_STORAGE_KEYS.favorites)).toEqual([])
  expect(readAccountNotes()).toEqual({})
})

test("migra favoritos y notas de las categorías que antes estaban anidadas", () => {
  const oldId = JSON.stringify(["13", "141", "Facturas por cobrar"])
  const newId = JSON.stringify(["14", "141", "Facturas por cobrar"])
  window.localStorage.setItem(ACCOUNT_STORAGE_KEYS.favorites, JSON.stringify([oldId]))
  window.localStorage.setItem(ACCOUNT_STORAGE_KEYS.notes, JSON.stringify({ [oldId]: "Revisar" }))

  expect(readAccountList(ACCOUNT_STORAGE_KEYS.favorites)).toEqual([newId])
  expect(readAccountNotes()).toEqual({ [newId]: "Revisar" })
})
