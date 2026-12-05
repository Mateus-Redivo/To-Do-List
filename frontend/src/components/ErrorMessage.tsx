import { CircleAlert, X } from 'lucide-react'

interface ErrorMessageProps {
  message: string
  onDismiss: () => void
}

export function ErrorMessage({ message, onDismiss }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="mb-4 flex animate-fade-in items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
    >
      <CircleAlert aria-hidden className="size-5 shrink-0" />
      <span className="flex-1">{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Fechar mensagem de erro"
        className="cursor-pointer rounded p-1 hover:bg-red-100"
      >
        <X aria-hidden className="size-4" />
      </button>
    </div>
  )
}
