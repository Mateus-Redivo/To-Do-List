import type { ComponentProps } from 'react'

const variants = {
  primary: 'bg-primary text-white hover:bg-primary-hover',
  secondary: 'bg-gray-200 text-gray-700 hover:bg-gray-300',
  edit: 'bg-blue-100 text-blue-700 hover:bg-blue-200',
  success: 'bg-green-100 text-green-700 hover:bg-green-200',
  warning: 'bg-amber-100 text-amber-700 hover:bg-amber-200',
  danger: 'bg-red-100 text-red-800 hover:bg-red-200',
}

interface ButtonProps extends ComponentProps<'button'> {
  variant?: keyof typeof variants
}

export function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  return (
    <button
      type="button"
      className={`inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    />
  )
}
