import React, { useState } from 'react'
import { InputFieldProps } from '../types'

const InputField: React.FC<InputFieldProps> = ({
  value = '',
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  variant = 'filled',
  size = 'md',
  showClearButton = false,
  showPasswordToggle = false,
  theme = 'light',
}) => {
  const [isFocused, setIsFocused] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [inputType, setInputType] = useState('text')

  const handleClear = () => {
    if (onChange) {
      const event = {
        target: { value: '' }
      } as React.ChangeEvent<HTMLInputElement>
      onChange(event)
    }
  }

  const togglePassword = () => {
    const newShowPassword = !showPassword
    setShowPassword(newShowPassword)
    setInputType(newShowPassword ? 'text' : 'password')
  }

  const getSizeClasses = () => {
    switch (size) {
      case 'sm': return 'text-sm px-3 py-2'
      case 'lg': return 'text-lg px-4 py-3'
      default: return 'text-base px-3 py-2.5'
    }
  }

  const getVariantClasses = () => {
    const baseClasses = 'w-full border rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-0'
    
    if (disabled || loading) {
      return theme === 'dark' 
        ? `${baseClasses} bg-gray-800 border-gray-700 text-gray-400 cursor-not-allowed`
        : `${baseClasses} bg-gray-100 border-gray-200 text-gray-500 cursor-not-allowed`
    }

    if (invalid) {
      return theme === 'dark'
        ? `${baseClasses} bg-red-900/20 border-red-700 focus:ring-red-500 text-red-100`
        : `${baseClasses} border-red-300 focus:ring-red-500`
    }

    switch (variant) {
      case 'outlined':
        return theme === 'dark'
          ? `${baseClasses} bg-gray-900 border-gray-600 focus:ring-blue-500 text-white`
          : `${baseClasses} bg-white border-gray-300 focus:ring-blue-500`
      case 'ghost':
        return theme === 'dark'
          ? `${baseClasses} bg-transparent border-transparent focus:ring-blue-500 text-white`
          : `${baseClasses} bg-transparent border-transparent focus:ring-blue-500`
      default:
        return theme === 'dark'
          ? `${baseClasses} bg-gray-800 border-gray-600 focus:ring-blue-500 text-white`
          : `${baseClasses} bg-gray-50 border-gray-300 focus:ring-blue-500`
    }
  }

  const labelClasses = `block text-sm font-medium mb-1 ${
    disabled ? 'text-gray-400' : invalid ? 'text-red-600' : 'text-gray-700'
  }`
  
  const helperTextClasses = `text-xs mt-1 ${invalid ? 'text-red-600' : 'text-gray-500'}`

  const hasValue = value && value.length > 0
  const showRightIcon = loading || (showClearButton && hasValue && !disabled) || showPasswordToggle

  return (
    <div className="relative">
      {label && (
        <label htmlFor={label} className={labelClasses}>
          {label}
        </label>
      )}
      
      <div className="relative">
        <input
          id={label}
          type={showPasswordToggle ? inputType : 'text'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled || loading}
          className={`${getVariantClasses()} ${getSizeClasses()} ${
            isFocused && !disabled && !loading ? 'ring-2' : ''
          } ${showRightIcon ? 'pr-10' : ''}`}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          aria-invalid={invalid}
          aria-describedby={helperText || errorMessage ? `${label}-helper` : undefined}
          aria-busy={loading}
        />
        
        {showRightIcon && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            {loading && (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600" aria-hidden="true"></div>
            )}
            {showClearButton && hasValue && !disabled && !loading && (
              <button
                type="button"
                onClick={handleClear}
                className="text-gray-400 hover:text-gray-600 focus:outline-none"
                aria-label="Clear input"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
            {showPasswordToggle && !loading && (
              <button
                type="button"
                onClick={togglePassword}
                className="text-gray-400 hover:text-gray-600 focus:outline-none ml-2"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                ) : (
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                  </svg>
                )}
              </button>
            )}
          </div>
        )}
      </div>
      
      {(helperText || errorMessage) && (
        <div id={`${label}-helper`} className={helperTextClasses}>
          {errorMessage || helperText}
        </div>
      )}
    </div>
  )
}

export default InputField
