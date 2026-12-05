"use client"

import { useEffect, useRef } from "react"
import "./Modal.css"

const Modal = ({ isOpen, onClose, children, ariaLabel, ariaLabelledBy }) => {
  const dialogRef = useRef(null)
  const closeRef = useRef(onClose)

  closeRef.current = onClose

  useEffect(() => {
    if (!isOpen) return undefined

    const previouslyFocused = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const focusableSelector = 'button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    const focusFirstControl = window.setTimeout(() => {
      const firstControl = dialogRef.current?.querySelector(focusableSelector)
      if (firstControl) firstControl.focus()
      else dialogRef.current?.focus()
    }, 0)

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        closeRef.current()
        return
      }

      if (event.key !== "Tab") return
      const controls = dialogRef.current?.querySelectorAll(focusableSelector)
      if (!controls?.length) {
        event.preventDefault()
        dialogRef.current?.focus()
        return
      }

      const first = controls[0]
      const last = controls[controls.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)

    return () => {
      window.clearTimeout(focusFirstControl)
      document.removeEventListener("keydown", handleKeyDown)
      document.body.style.overflow = previousOverflow
      if (previouslyFocused && typeof previouslyFocused.focus === "function") previouslyFocused.focus()
    }
  }, [isOpen])

  if (!isOpen) return null

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose()
    }
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div
        className="modal-content"
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        ref={dialogRef}
        tabIndex={-1}
      >
        {children}
      </div>
    </div>
  )
}

export default Modal
