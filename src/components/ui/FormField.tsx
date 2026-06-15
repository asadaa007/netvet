import { forwardRef, useId } from 'react'
import type {
  InputHTMLAttributes,
  TextareaHTMLAttributes,
  SelectHTMLAttributes,
  ReactNode,
} from 'react'
import { AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'

const fieldBase =
  'w-full border border-parchment-200 bg-parchment-50 px-4 py-3 text-heritage-900 placeholder:text-clinical-400 transition-colors focus:border-heritage-600 focus:ring-2 focus:ring-heritage-600/20 disabled:cursor-not-allowed disabled:bg-parchment-100'

const errorRing = 'border-red-400 focus:border-red-500 focus:ring-red-500/30'

type LabelWrapProps = {
  label: string
  htmlFor: string
  required?: boolean
  error?: string
  hint?: string
  children: ReactNode
}

function FieldShell({
  label,
  htmlFor,
  required,
  error,
  hint,
  children,
}: LabelWrapProps) {
  const errorId = `${htmlFor}-error`
  const hintId = `${htmlFor}-hint`
  return (
    <div className="flex flex-col gap-1.5">
      <label
        htmlFor={htmlFor}
        className="text-sm font-semibold text-clinical-700"
      >
        {label}
        {required && (
          <span className="ml-0.5 text-heritage-600" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {hint && (
        <p id={hintId} className="text-xs text-clinical-500">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-sm font-medium text-red-600"
        >
          <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
  hint?: string
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, id, required, className, ...props }, ref) => {
    const generatedId = useId()
    const fieldId = id ?? generatedId
    return (
      <FieldShell
        label={label}
        htmlFor={fieldId}
        required={required}
        error={error}
        hint={hint}
      >
        <input
          ref={ref}
          id={fieldId}
          aria-invalid={!!error}
          aria-describedby={
            error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined
          }
          className={cn(fieldBase, error && errorRing, className)}
          {...props}
        />
      </FieldShell>
    )
  },
)
Input.displayName = 'Input'

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
  error?: string
  hint?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, id, required, className, rows = 4, ...props }, ref) => {
    const generatedId = useId()
    const fieldId = id ?? generatedId
    return (
      <FieldShell
        label={label}
        htmlFor={fieldId}
        required={required}
        error={error}
        hint={hint}
      >
        <textarea
          ref={ref}
          id={fieldId}
          rows={rows}
          aria-invalid={!!error}
          aria-describedby={
            error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined
          }
          className={cn(fieldBase, 'resize-y', error && errorRing, className)}
          {...props}
        />
      </FieldShell>
    )
  },
)
Textarea.displayName = 'Textarea'

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string
  error?: string
  hint?: string
  options: { value: string; label: string }[]
  placeholder?: string
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    { label, error, hint, id, required, className, options, placeholder, ...props },
    ref,
  ) => {
    const generatedId = useId()
    const fieldId = id ?? generatedId
    return (
      <FieldShell
        label={label}
        htmlFor={fieldId}
        required={required}
        error={error}
        hint={hint}
      >
        <select
          ref={ref}
          id={fieldId}
          aria-invalid={!!error}
          aria-describedby={
            error ? `${fieldId}-error` : hint ? `${fieldId}-hint` : undefined
          }
          className={cn(fieldBase, error && errorRing, className)}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </FieldShell>
    )
  },
)
Select.displayName = 'Select'
