import { Loader2 } from 'lucide-react'

/**
 * Reusable Button component.
 * variant: 'primary' | 'secondary' | 'outline' | 'ghost'
 * size: 'md' | 'lg' | 'sm'
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  loading = false,
  disabled = false,
  type = 'button',
  className = '',
  ...rest
}) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading ? (
        <Loader2 className="btn-spinner" size={18} aria-hidden="true" />
      ) : (
        <>
          {Icon && iconPosition === 'left' && <Icon size={18} aria-hidden="true" />}
          <span>{children}</span>
          {Icon && iconPosition === 'right' && <Icon size={18} aria-hidden="true" />}
        </>
      )}
    </button>
  )
}
