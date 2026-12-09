import React, { useEffect, useRef, useState } from 'react'
import { ChevronDownIcon, CheckIcon } from './Icons'

export default function CustomSelect({
  id,
  value,
  onChange,
  options = [],
  placeholder = '-- Pilih --',
  ariaLabel,
  variant = 'default',
  align = 'left',
  hasError = false,
  className = '',
}) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  const normalizedOptions = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  )

  const selectedOption = normalizedOptions.find((opt) => opt.value === value) || null

  useEffect(() => {
    if (!open) return

    const handleOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handleOutside)
    document.addEventListener('touchstart', handleOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleOutside)
      document.removeEventListener('touchstart', handleOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  const handleSelect = (nextValue) => {
    onChange(nextValue)
    setOpen(false)
  }

  const handleTriggerKeyDown = (event) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) {
        setOpen(true)
        return
      }
      if (normalizedOptions.length === 0) return
      const currentIdx = normalizedOptions.findIndex((opt) => opt.value === value)
      const delta = event.key === 'ArrowDown' ? 1 : -1
      const nextIdx =
        currentIdx === -1
          ? 0
          : (currentIdx + delta + normalizedOptions.length) % normalizedOptions.length
      onChange(normalizedOptions[nextIdx].value)
    }
  }

  const rootClasses = [
    'custom-select',
    `custom-select--${variant}`,
    align === 'right' ? 'custom-select--align-right' : '',
    open ? 'is-open' : '',
    hasError ? 'has-error' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div ref={containerRef} className={rootClasses}>
      <button
        id={id}
        type="button"
        className="custom-select-trigger"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={ariaLabel}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
      >
        <span className={`custom-select-label ${!selectedOption ? 'is-placeholder' : ''}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDownIcon
          size={variant === 'compact' ? 14 : 16}
          className={`custom-select-chevron ${open ? 'rotated' : ''}`}
        />
      </button>

      {open && (
        <ul className="custom-select-menu" role="listbox" aria-label={ariaLabel}>
          {normalizedOptions.map((opt) => {
            const isSelected = opt.value === value
            return (
              <li key={opt.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  className={`custom-select-option ${isSelected ? 'selected' : ''}`}
                  onClick={() => handleSelect(opt.value)}
                >
                  <span>{opt.label}</span>
                  {isSelected && <CheckIcon size={14} />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
