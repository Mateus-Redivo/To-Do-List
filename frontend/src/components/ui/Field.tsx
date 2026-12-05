import { useId } from 'react'

interface FieldProps {
  label: string
  value: string
  maxLength: number
  onChange: (value: string) => void
  placeholder?: string
  multiline?: boolean
  autoFocus?: boolean
  disabled?: boolean
}

const inputClasses =
  'w-full rounded-lg border border-gray-300 bg-white px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20'

/** Rótulo + campo de texto + contador de caracteres. */
export function Field({ label, value, onChange, multiline = false, ...props }: FieldProps) {
  const id = useId()

  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-gray-700">
        {label}
      </label>

      {multiline ? (
        <textarea
          id={id}
          rows={3}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={`${inputClasses} resize-y`}
          {...props}
        />
      ) : (
        <input
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={inputClasses}
          {...props}
        />
      )}

      <p aria-hidden="true" className="mt-1 text-right text-xs text-gray-400">
        {value.length}/{props.maxLength}
      </p>
    </div>
  )
}
