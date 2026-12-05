import { render, screen } from "@testing-library/react"
import ResultsList from "./ResultsList"

test("el resaltado maneja caracteres especiales sin romper la lista", () => {
  render(
    <ResultsList
      results={[{ codigoC: "101", descripcion: "Caja", tipoTitulo: "Efectivo", tipoCode: "10" }]}
      searchTerm="["
      selectedType={null}
      showingAllAccounts={false}
      onSelectAccount={() => {}}
    />,
  )

  expect(screen.getByText("Caja")).toBeInTheDocument()
})
