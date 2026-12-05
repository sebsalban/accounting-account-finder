import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import App from "./App"

beforeEach(() => window.localStorage.clear())

test("busca una cuenta y abre su ficha con el tipo correspondiente", async () => {
  render(<App />)

  fireEvent.change(screen.getByPlaceholderText("CÓDIGO O DESCRIPCIÓN..."), {
    target: { value: "101" },
  })

  const detailButton = await screen.findByRole("button", {
    name: "Ver detalles de 101, Caja",
  })
  fireEvent.click(detailButton)

  expect(screen.getByRole("dialog")).toHaveTextContent("Ficha de cuenta")
  expect(screen.getByRole("dialog")).toHaveTextContent("Caja")
  expect(screen.getByRole("dialog")).toHaveTextContent("10 · EFECTIVO Y EQUIVALENTES DE EFECTIVO")
  expect(screen.getByRole("button", { name: "Copiar código" })).toBeInTheDocument()
})

test("guarda favoritas, recientes y notas en el dispositivo", async () => {
  render(<App />)

  fireEvent.change(screen.getByRole("textbox", { name: "Buscar por código o descripción" }), {
    target: { value: "101" },
  })
  fireEvent.click(await screen.findByRole("button", { name: "Ver detalles de 101, Caja" }))

  fireEvent.click(screen.getByRole("button", { name: "☆ Guardar en favoritas" }))
  fireEvent.change(screen.getByRole("textbox", { name: "Nota personal" }), {
    target: { value: "Revisar esta cuenta" },
  })
  fireEvent.click(screen.getByRole("button", { name: "Guardar nota" }))
  expect(screen.getByText("Nota guardada en este dispositivo")).toBeInTheDocument()

  fireEvent.click(screen.getByRole("button", { name: "Cerrar detalle" }))
  fireEvent.click(screen.getByRole("button", { name: "FAVORITAS (1)" }))
  expect(screen.getByRole("heading", { name: "Cuentas favoritas" })).toBeInTheDocument()
  expect(screen.getByRole("button", { name: "Quitar 101 de favoritas" })).toBeInTheDocument()

  fireEvent.click(screen.getByRole("button", { name: "RECIENTES (1)" }))
  expect(screen.getByRole("heading", { name: "Consultadas recientemente" })).toBeInTheDocument()
  expect(window.localStorage.getItem("accounting-account-finder:v1:notes")).toContain("Revisar esta cuenta")

  fireEvent.click(screen.getByRole("button", { name: "Quitar 101 del historial reciente" }))
  expect(screen.getByRole("button", { name: "RECIENTES (0)" })).toBeInTheDocument()
  expect(screen.getByText("Las cuentas que abras aparecerán aquí.")).toBeInTheDocument()
})

test("muestra el estado vacío para una búsqueda sin coincidencias", async () => {
  render(<App />)

  fireEvent.change(screen.getByPlaceholderText("CÓDIGO O DESCRIPCIÓN..."), {
    target: { value: "zz-no-existe" },
  })

  await waitFor(() => {
    expect(screen.getByText("No se encontraron subcuentas contables.")).toBeInTheDocument()
  })
})
