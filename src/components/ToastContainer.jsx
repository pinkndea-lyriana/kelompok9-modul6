import React from 'react'

export default function ToastContainer({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null

  return (
    <div className="toast-stack" role="region" aria-label="Notifikasi sistem" aria-live="polite">
      {toasts.map((t) => {
        const tone = t.tone || 'success'
        return (
          <div key={t.id} className={`toast-item toast-${tone}`} role="status">
            <span className="toast-message">{t.message}</span>
            <button
              type="button"
              className="toast-action"
              onClick={() => onDismiss(t.id)}
            >
              Tutup
            </button>
          </div>
        )
      })}
    </div>
  )
}