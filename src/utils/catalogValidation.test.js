import { cuentasData } from "../data/cuentasData"
import { inspectCatalog } from "./catalogValidation"

test("el catálogo normalizado no contiene alertas de códigos", () => {
  const report = inspectCatalog(cuentasData)

  expect(report.errors).toEqual([])
  expect(report.warnings).toEqual([])
})

test("expone las 74 categorías y separa las filas concatenadas del PCGE", () => {
  expect(cuentasData).toHaveLength(74)
  expect(cuentasData.find(({ codigoT }) => codigoT === "14").titulo).toContain("CUENTAS POR COBRAR")
  expect(cuentasData.find(({ codigoT }) => codigoT === "39").titulo).toContain("DEPRECIACIÓN")
  expect(cuentasData.find(({ codigoT }) => codigoT === "74").titulo).toContain("DESCUENTOS")
  expect(cuentasData.find(({ codigoT }) => codigoT === "27").cuentas)
    .toContainEqual({ codigoC: "27604", descripcion: "Valor razonable" })
  expect(cuentasData.find(({ codigoT }) => codigoT === "40").cuentas)
    .toContainEqual({ codigoC: "40117", descripcion: "IGV - Destinado a operaciones comunes" })
  const accounts = cuentasData.flatMap(({ cuentas }) => cuentas)
  const codes = accounts.map(({ codigoC }) => codigoC)
  expect(new Set(codes).size).toBe(codes.length)
  expect(codes).toEqual(expect.arrayContaining([
    "27243", "30111", "30114", "36404", "36472", "36473", "36474",
    "39352", "6881", "683151", "70121", "70122",
  ]))
})

test("detecta códigos y descripciones ausentes", () => {
  const report = inspectCatalog([
    { codigoT: "10", titulo: "Efectivo", cuentas: [{ codigoC: "", descripcion: "" }] },
  ])

  expect(report.errors).toHaveLength(2)
})
