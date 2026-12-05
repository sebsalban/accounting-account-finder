export const ACCOUNT_STORAGE_KEYS = {
  favorites: "accounting-account-finder:v1:favorites",
  recent: "accounting-account-finder:v1:recent",
  notes: "accounting-account-finder:v1:notes",
}

export const getAccountId = (account) =>
  JSON.stringify([account.tipoCode, account.codigoC, account.descripcion])

const readJson = (key, fallback, isValid) => {
  try {
    const value = JSON.parse(window.localStorage.getItem(key) || "null")
    return isValid(value) ? value : fallback
  } catch {
    return fallback
  }
}

const migrateAccountId = (id) => {
  try {
    const parsed = JSON.parse(id)
    if (!Array.isArray(parsed) || parsed.length !== 3) return id
    const [typeCode, accountCode, description] = parsed
    const categoryCode = ({ 13: "14", 38: "39", 73: "74" })[typeCode]
    if (categoryCode && accountCode.startsWith(categoryCode)) {
      return JSON.stringify([categoryCode, accountCode, description])
    }
  } catch {
    // Keep legacy values that are not serialized account IDs.
  }
  return id
}

export const readAccountList = (key) =>
  [...new Set(readJson(key, [], (value) => Array.isArray(value) && value.every((item) => typeof item === "string"))
    .map(migrateAccountId))]

export const readAccountNotes = () =>
  Object.fromEntries(Object.entries(readJson(ACCOUNT_STORAGE_KEYS.notes, {}, (value) =>
    value !== null && typeof value === "object" && !Array.isArray(value) &&
    Object.values(value).every((note) => typeof note === "string"),
  )).map(([id, note]) => [migrateAccountId(id), note]))

export const writeLocalAccountData = (key, value) => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}
