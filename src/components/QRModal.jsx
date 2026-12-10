import React from 'react'
import { CloseIcon, QRCodeVisual } from './Icons'

export default function QRModal({ ticket, student, onClose, onDownload }) {
  if (!ticket) return null

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="qr-modal-title">
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Tutup modal">
          <CloseIcon size={18} />
        </button>

        <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.06em', color: 'var(--color-primary)', marginBottom: 'var(--space-xs)' }}>
          E-TIKET PRESENSI DIGITAL
        </div>
        <h2 id="qr-modal-title" style={{ margin: '0 0 20px', fontSize: 22, fontWeight: 800 }}>
          QR Code Kehadiran
        </h2>

        <div
          style={{
            background: 'var(--color-surface-alt)',
            border: '1px solid var(--color-border)',
            borderRadius: 14,
            padding: 20,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 12,
            marginBottom: 20,
          }}
        >
          <QRCodeVisual size={172} />
          <span className="badge badge-red" style={{ fontSize: 13, padding: '6px 14px' }}>
            {ticket.ticketCode}
          </span>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--color-text-secondary)', textAlign: 'center' }}>
            Tunjukkan QR ini ke panitia saat registrasi ulang.
          </p>
        </div>

        <div style={{ marginBottom: 22 }}>
          <div className="info-kv-row">
            <span style={{ color: 'var(--color-text-muted)' }}>Kegiatan</span>
            <strong style={{ textAlign: 'right' }}>{ticket.shortEventTitle || ticket.eventTitle}</strong>
          </div>
          <div className="info-kv-row">
            <span style={{ color: 'var(--color-text-muted)' }}>Peserta</span>
            <strong style={{ textAlign: 'right' }}>
              {student.name} ({student.nbi})
            </strong>
          </div>
          <div className="info-kv-row">
            <span style={{ color: 'var(--color-text-muted)' }}>Jadwal</span>
            <strong style={{ textAlign: 'right' }}>
              {ticket.dateLabel} • {ticket.timeLabel}
            </strong>
          </div>
          <div className="info-kv-row">
            <span style={{ color: 'var(--color-text-muted)' }}>Status SKPI</span>
            <strong style={{ color: 'var(--badge-green-text)' }}>
              Terverifikasi {ticket.skpiPoints} Poin SKPI
            </strong>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Tutup
          </button>
          <button type="button" className="btn btn-primary" onClick={() => onDownload(ticket)}>
            Unduh E-Tiket (PDF)
          </button>
        </div>
      </div>
    </div>
  )
}
