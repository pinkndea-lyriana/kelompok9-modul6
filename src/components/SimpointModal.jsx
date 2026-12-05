import React from 'react'
import { CloseIcon } from './Icons'

export default function SimpointModal({
  open,
  student,
  completedTickets,
  onReportTicket,
  onClose,
}) {
  if (!open) return null

  const validatedPoints = completedTickets
    .filter((t) => t.simpointStatus === 'Tervalidasi')
    .reduce((sum, t) => sum + t.skpiPoints, 0)

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-box" style={{ maxWidth: 560 }} onClick={(e) => e.stopPropagation()}>
        <button type="button" className="modal-close" onClick={onClose} aria-label="Tutup">
          <CloseIcon size={18} />
        </button>

        <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.06em', color: 'var(--color-primary)', marginBottom: 4 }}>
          INTEGRASI SIMPOINT UNTAG SURABAYA
        </div>
        <h2 style={{ margin: '0 0 6px', fontSize: 21, fontWeight: 800 }}>
          Lapor E-Sertifikat ke Portal SIMPOINT
        </h2>
        <p style={{ margin: '0 0 18px', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
          Kirimkan E-Sertifikat kegiatan yang telah selesai diikuti untuk divalidasi menjadi poin SKPI resmi atas nama{' '}
          <strong>{student.name} ({student.nbi})</strong>.
        </p>

        <div
          style={{
            background: '#fafafa',
            border: '1px solid var(--color-border)',
            borderRadius: 12,
            padding: 14,
            marginBottom: 18,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
          }}
        >
          <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
            Poin Tervalidasi di SIMPOINT
          </span>
          <strong style={{ fontSize: 15, color: 'var(--color-primary)' }}>
            {validatedPoints} / {student.skpiTarget} Poin
          </strong>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
          {completedTickets.map((t) => (
            <div
              key={t.ticketCode}
              style={{
                border: '1px solid var(--color-border)',
                borderRadius: 12,
                padding: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
              }}
            >
              <div style={{ minWidth: 0, flex: '1 1 240px' }}>
                <div style={{ fontSize: 14, fontWeight: 700 }}>{t.eventTitle}</div>
                <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)', marginTop: 2 }}>
                  {t.dateLabel} • {t.skpiPoints} Poin SKPI ({t.skpiField})
                </div>
              </div>

              {t.simpointStatus === 'Tervalidasi' ? (
                <span className="badge badge-green">Tervalidasi</span>
              ) : t.simpointStatus === 'Menunggu Validasi' ? (
                <span className="badge badge-amber">Menunggu Validasi</span>
              ) : (
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => onReportTicket(t.ticketCode)}
                >
                  Kirim Klaim
                </button>
              )}
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Tutup
          </button>
        </div>
      </div>
    </div>
  )
}
