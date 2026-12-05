import { useEffect, useRef, useState } from "react"
import Modal from "../modal/Modal"
import "./AccountDetailModal.css"

const AccountDetailModal = ({ account, onClose, isFavorite, onToggleFavorite, note = "", onSaveNote }) => {
  const [copyStatus, setCopyStatus] = useState("")
  const [noteText, setNoteText] = useState(note)
  const [noteStatus, setNoteStatus] = useState("")
  const noteRef = useRef(note)
  noteRef.current = note

  useEffect(() => {
    setNoteText(noteRef.current)
    setNoteStatus("")
    setCopyStatus("")
  }, [account?.tipoCode, account?.codigoC, account?.descripcion])

  const copyValue = async (value, label) => {
    try {
      await navigator.clipboard.writeText(value)
      setCopyStatus(`${label} copiado`)
    } catch {
      setCopyStatus("No se pudo copiar. Selecciona el texto y cópialo manualmente.")
    }
  }

  return (
    <Modal isOpen={Boolean(account)} onClose={onClose} ariaLabelledBy="account-detail-title">
      {account && (
        <div className="account-detail">
          <header className="account-detail-header">
            <div>
              <p className="account-detail-eyebrow">Ficha de cuenta</p>
              <h2 id="account-detail-title">{account.codigoC}</h2>
            </div>
            <button type="button" onClick={onClose} className="modalClose" aria-label="Cerrar detalle">
              ✕
            </button>
          </header>

          <div className="account-detail-body">
            <section>
              <h3>Descripción</h3>
              <p>{account.descripcion}</p>
            </section>
            <section>
              <h3>Tipo de cuenta</h3>
              <p><strong>{account.tipoCode}</strong> · {account.tipoTitulo}</p>
            </section>
            <div className="account-copy-actions">
              <button type="button" onClick={() => copyValue(account.codigoC, "Código")}>
                Copiar código
              </button>
              <button type="button" onClick={() => copyValue(account.descripcion, "Descripción")}>
                Copiar descripción
              </button>
            </div>
            <button
              type="button"
              className="account-favorite-toggle"
              onClick={onToggleFavorite}
              aria-pressed={isFavorite}
            >
              {isFavorite ? "★ Quitar de favoritas" : "☆ Guardar en favoritas"}
            </button>
            <section className="account-note-section">
              <label htmlFor="account-note">Nota personal</label>
              <textarea
                id="account-note"
                value={noteText}
                onChange={(event) => {
                  setNoteText(event.target.value)
                  setNoteStatus("")
                }}
                rows="3"
                placeholder="Añade una referencia para recordar..."
              />
              <button
                type="button"
                className="account-note-save"
                onClick={() => {
                  onSaveNote(noteText)
                  setNoteStatus("Nota guardada en este dispositivo")
                }}
              >
                Guardar nota
              </button>
              <p className="account-copy-status" aria-live="polite">{noteStatus}</p>
            </section>
            <p className="account-copy-status" aria-live="polite">{copyStatus}</p>
          </div>
        </div>
      )}
    </Modal>
  )
}

export default AccountDetailModal
