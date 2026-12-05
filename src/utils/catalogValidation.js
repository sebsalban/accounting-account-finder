export const inspectCatalog = (catalog) => {
  const errors = []
  const occurrences = new Map()

  if (!Array.isArray(catalog)) {
    return { errors: ["El catálogo debe ser una lista."], warnings: [] }
  }

  catalog.forEach((type, typeIndex) => {
    if (!type || typeof type !== "object") {
      errors.push(`El tipo en la posición ${typeIndex + 1} no es válido.`)
      return
    }

    if (typeof type.codigoT !== "string" || !type.codigoT.trim()) {
      errors.push(`Falta el código del tipo en la posición ${typeIndex + 1}.`)
    }
    if (typeof type.titulo !== "string" || !type.titulo.trim()) {
      errors.push(`Falta el título del tipo en la posición ${typeIndex + 1}.`)
    }
    if (!Array.isArray(type.cuentas)) {
      errors.push(`Las cuentas del tipo ${type.codigoT || typeIndex + 1} deben ser una lista.`)
      return
    }

    type.cuentas.forEach((account, accountIndex) => {
      if (!account || typeof account !== "object") {
        errors.push(`Cuenta no válida en el tipo ${type.codigoT}, posición ${accountIndex + 1}.`)
        return
      }

      if (typeof account.codigoC !== "string" || !account.codigoC.trim()) {
        errors.push(`Falta el código de una cuenta del tipo ${type.codigoT}.`)
      }
      if (typeof account.descripcion !== "string" || !account.descripcion.trim()) {
        errors.push(`Falta la descripción de una cuenta del tipo ${type.codigoT}.`)
      }

      if (typeof account.codigoC === "string" && account.codigoC.trim()) {
        if (account.codigoC.length >= 2 && !account.codigoC.startsWith(type.codigoT)) {
          occurrences.set(`__class_mismatch__${type.codigoT}:${account.codigoC}`, [{
            description: account.descripcion,
            typeCode: type.codigoT,
          }])
        }
        const entries = occurrences.get(account.codigoC) || []
        entries.push({ description: account.descripcion, typeCode: type.codigoT })
        occurrences.set(account.codigoC, entries)
      }
    })
  })

  const warnings = [...occurrences.entries()]
    .filter(([code]) => code.startsWith("__class_mismatch__"))
    .map(([key]) => {
      const [, typeCode, accountCode] = key.match(/^__class_mismatch__(\d+):(\d+)$/)
      return `El código ${accountCode} está dentro del tipo ${typeCode}, pero su prefijo no coincide; verificar la fuente oficial.`
    })
    .concat([...occurrences.entries()]
    .filter(([, entries]) => entries.length > 1)
    .map(([code, entries]) => {
      const descriptions = new Set(entries.map((entry) => entry.description))
      const conflict = descriptions.size > 1 ? " con descripciones distintas" : ""
      return `El código ${code} aparece ${entries.length} veces${conflict}; verificar sus ramas en la fuente oficial.`
    }))

  return { errors, warnings }
}
