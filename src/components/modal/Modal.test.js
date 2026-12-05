import { fireEvent, render, screen, waitFor } from "@testing-library/react"
import Modal from "./Modal"

test("pone el foco dentro del modal, lo mantiene y lo devuelve al cerrarse", async () => {
  const onClose = jest.fn()
  const { rerender } = render(
    <>
      <button type="button">Abrir ventana</button>
      <Modal isOpen={false} onClose={onClose} ariaLabel="Prueba">
        <button type="button">Primero</button>
        <input aria-label="Último" />
      </Modal>
    </>,
  )

  const trigger = screen.getByRole("button", { name: "Abrir ventana" })
  trigger.focus()
  rerender(
    <>
      <button type="button">Abrir ventana</button>
      <Modal isOpen onClose={onClose} ariaLabel="Prueba">
        <button type="button">Primero</button>
        <input aria-label="Último" />
      </Modal>
    </>,
  )

  const first = screen.getByRole("button", { name: "Primero" })
  const last = screen.getByRole("textbox", { name: "Último" })
  await waitFor(() => expect(first).toHaveFocus())

  fireEvent.keyDown(document, { key: "Tab", shiftKey: true })
  expect(last).toHaveFocus()
  fireEvent.keyDown(document, { key: "Escape" })
  expect(onClose).toHaveBeenCalledTimes(1)

  rerender(
    <>
      <button type="button">Abrir ventana</button>
      <Modal isOpen={false} onClose={onClose} ariaLabel="Prueba">
        <button type="button">Primero</button>
        <input aria-label="Último" />
      </Modal>
    </>,
  )
  expect(trigger).toHaveFocus()
})
