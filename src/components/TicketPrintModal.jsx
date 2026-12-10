import React from 'react'
import { CloseIcon, QRCodeVisual } from './Icons'

export default function TicketPrintModal({ ticket, student, onClose }) {
  if (!ticket) return null

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-label="E-Tiket siap cetak">
      <div className="modal-box printable-ticket-sheet" style={{ maxWidth: 520 }} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close no-print" onClick={onClose} aria-label="Tutup">
          <CloseIcon size={18} />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, paddingBottom: 14, borderBottom: '1px solid var(--color-border)', marginBottom: 18 }}>
          <img
            src="/logo-untag-72.webp"
            alt="Logo UNTAG"
            width="36"
            height="36"
            loading="lazy"
            decoding="async"
            style={{ width: 36, height: 36, objectFit: 'contain' }}
          />
          <div>
            <div style={{ fontSize: 15, fontWeight: 800 }}>UNTAG Event Hub</div>
            <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
              E-Tiket Resmi Kehadiran Kegiatan Ber-SKPI
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10, padding: '14px 0 18px' }}>
          <QRCodeVisual size={156} />
          <span className="mono-chip" style={{ fontSize: 14 }}>{ticket.ticketCode}</span>
        </div>

        <div style={{ marginBottom: 20 }}>
          <div className="info-kv-row">
            <span style={{ color: 'var(--color-text-muted)' }}>Kegiatan</span>
            <strong style={{ textAlign: 'right' }}>{ticket.eventTitle}</strong>
          </div>
          <div className="info-kv-row">
            <span style={{ color: 'var(--color-text-muted)' }}>Nama Peserta</span>
            <strong style={{ textAlign: 'right' }}>{student.name}</strong>
          </div>
          <div className="info-kv-row">
            <span style={{ color: 'var(--color-text-muted)' }}>NBI</span>
            <strong style={{ textAlign: 'right' }}>{student.nbi}</strong>
          </div>
          <div className="info-kv-row">
            <span style={{ color: 'var(--color-text-muted)' }}>Jadwal &amp; Lokasi</span>
            <strong style={{ textAlign: 'right' }}>
              {ticket.dateLabel} • {ticket.timeLabel} • {ticket.location}
            </strong>
          </div>
          <div className="info-kv-row">
            <span style={{ color: 'var(--color-text-muted)' }}>Bobot SKPI</span>
            <strong style={{ color: 'var(--badge-green-text)' }}>
              Terverifikasi {ticket.skpiPoints} Poin SKPI
            </strong>
          </div>
        </div>

        <div className="no-print" style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Tutup
          </button>
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            Cetak / Simpan PDF
          </button>
        </div>
      </div>
    </div>
  )
}
