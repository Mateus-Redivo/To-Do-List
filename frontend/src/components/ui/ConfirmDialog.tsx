import { useEffect, useId, useRef } from 'react'
import { Button } from './Button'

interface ConfirmDialogProps {
  title: string
  message: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}

/** Confirmação com a cara do sistema, no lugar do window.confirm do navegador. */
export function ConfirmDialog(props: ConfirmDialogProps) {
  const { title, message, confirmLabel, onConfirm, onCancel } = props
  const ref = useRef<HTMLDialogElement>(null)
  const titleId = useId()
  const messageId = useId()

  // showModal prende o foco no diálogo e escurece o resto da página
  useEffect(() => {
    ref.current?.showModal()
  }, [])

  return (
    <dialog
      ref={ref}
      role="alertdialog"
      aria-labelledby={titleId}
      aria-describedby={messageId}
      // A tecla Esc fecha o diálogo nativo: avisamos o componente pai
      onCancel={onCancel}
      className="m-auto w-[min(24rem,calc(100%-2rem))] animate-fade-in rounded-xl bg-white p-6 shadow-lg backdrop:bg-gray-900/50"
    >
      <h2 id={titleId} className="mb-2 text-xl font-semibold text-gray-800">
        {title}
      </h2>
      <p id={messageId} className="mb-6 wrap-break-word text-gray-500">
        {message}
      </p>
      <div className="flex justify-end gap-2">
        {/* O foco começa em Cancelar, para um Enter sem querer não apagar nada */}
        <Button variant="secondary" onClick={onCancel} autoFocus>
          Cancelar
        </Button>
        <Button variant="danger" onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </div>
    </dialog>
  )
}
