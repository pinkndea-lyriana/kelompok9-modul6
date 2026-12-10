import React, { useState } from 'react'
import { CloseIcon, ArrowUpRightIcon, CheckIcon } from '../../components/Icons'
import { SIM_UNTAG_URL } from '../../data/mockData'

export default function RiwayatTiketPage({
  upcomingTickets,
  completedTickets,
  savedEvents,
  registeredIds = [],
  student,
  onOpenQR,
  onViewDetail,
  onToggleSave,
}) {
  const [activeTab, setActiveTab] = useState('upcoming')
  const [certModal, setCertModal] = useState(null)
  const [archiveModal, setArchiveModal] = useState(null)

  const completedPoints = completedTickets.reduce((sum, t) => sum + t.skpiPoints, 0)
  const upcomingEstPoints = upcomingTickets.reduce((sum, t) => sum + t.skpiPoints, 0)
  const progressPct = Math.min(100, Math.round((completedPoints / student.skpiTarget) * 100))

  return (
    <div className="container section-py">
      <div style={{ marginBottom: 'var(--space-lg)' }}>
        <h1 className="page-title">Riwayat Tiket &amp; Kegiatan Saya</h1>
        <p className="page-subtitle">
          Pantau seluruh kegiatan terdaftar, akses QR presensi, dan lacak progres poin SKPI secara otomatis.
        </p>
      </div>

      <div
        className="card"
        style={{
          padding: 'var(--space-lg)',
          marginBottom: 'var(--space-lg)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 20,
        }}
      >
        <div style={{ flex: '1 1 240px', minWidth: 0 }}>
          <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.05em', color: 'var(--color-primary)', marginBottom: 6 }}>
            REKAP PROGRES SKPI PRIBADI
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-sm)', flexWrap: 'wrap', marginBottom: 12 }}>
            <span style={{ fontSize: 28, fontWeight: 800 }}>{completedPoints} Poin</span>
            <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>
              / {student.skpiTarget} Poin Target Wisuda ({progressPct}%)
            </span>
          </div>
          <div className="progress-track" style={{ maxWidth: 420, marginBottom: 12, background: 'var(--color-surface-subtle)' }}>
            <div className="progress-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
            {completedTickets.length} kegiatan selesai diikuti ({completedPoints} poin) •{' '}
            {upcomingTickets.length} kegiatan akan datang (+{upcomingEstPoints} estimasi poin)
          </div>
        </div>

        <div>
          <a
            href={SIM_UNTAG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg"
          >
            <span>Lapor ke Portal SIMPOINT</span>
            <ArrowUpRightIcon size={15} />
          </a>
          <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)', marginTop: 'var(--space-sm)' }}>
            Unggah E-Sertifikat resmi untuk validasi poin
          </div>
        </div>
      </div>

      <div className="tabs-bar" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'upcoming'}
          className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
          onClick={() => setActiveTab('upcoming')}
        >
          Akan Datang ({upcomingTickets.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'completed'}
          className={`tab-btn ${activeTab === 'completed' ? 'active' : ''}`}
          onClick={() => setActiveTab('completed')}
        >
          Selesai Diikuti ({completedTickets.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'saved'}
          className={`tab-btn ${activeTab === 'saved' ? 'active' : ''}`}
          onClick={() => setActiveTab('saved')}
        >
          Disimpan / Favorit ({savedEvents.length})
        </button>
      </div>

      {activeTab === 'upcoming' && (
        <div>
          {upcomingTickets.length === 0 && (
            <div className="card empty-note">
              Belum ada tiket kegiatan yang akan datang. Daftar kegiatan dari Katalog Acara untuk
              menerbitkan E-Tiket.
            </div>
          )}
          {upcomingTickets.map((t) => (
            <div key={t.ticketCode} className="card ticket-row-card">
              <div>
                <div className="event-badges" style={{ marginBottom: 'var(--space-sm)' }}>
                  <span className={`badge ${t.statusTone === 'amber' ? 'badge-amber' : 'badge-blue'}`}>
                    {t.statusBadge}
                  </span>
                  <span className="badge badge-green">{t.skpiPoints} Poin SKPI</span>
                </div>
                <h2 style={{ margin: '0 0 6px', fontSize: 16.5, fontWeight: 700 }}>{t.eventTitle}</h2>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
                  {t.dateLabel} • {t.timeLabel} • Kode: <strong>{t.ticketCode}</strong>
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-ghost" onClick={() => onViewDetail(t.eventId)}>
                  Detail Acara
                </button>
                <button type="button" className="btn btn-outline" onClick={() => onOpenQR(t)}>
                  Lihat QR Tiket
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'completed' && (
        <div>
          {completedTickets.length === 0 && (
            <div className="card empty-note">
              Belum ada kegiatan yang selesai diikuti. Poin SKPI akan muncul di sini setelah
              kehadiran Anda terverifikasi.
            </div>
          )}
          {completedTickets.map((t) => (
            <div key={t.ticketCode} className="card ticket-row-card">
              <div>
                <div className="event-badges" style={{ marginBottom: 'var(--space-sm)' }}>
                  <span className="badge badge-green">Selesai</span>
                  <span className="badge badge-green">{t.skpiPoints} Poin SKPI</span>
                </div>
                <h2 style={{ margin: '0 0 6px', fontSize: 16.5, fontWeight: 700 }}>{t.eventTitle}</h2>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
                  {t.dateLabel} • {t.timeLabel} • Kode: <strong>{t.ticketCode}</strong>
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" className="btn btn-ghost" onClick={() => setArchiveModal(t)}>
                  Detail Acara
                </button>
                <button type="button" className="btn btn-outline" onClick={() => setCertModal(t)}>
                  Akses E-Sertifikat
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'saved' && (
        <div>
          {savedEvents.length === 0 ? (
            <div className="card" style={{ padding: 36, textAlign: 'center', color: 'var(--color-text-secondary)' }}>
              Belum ada kegiatan yang disimpan ke daftar favorit.
            </div>
          ) : (
            savedEvents.map((ev) => (
              <div key={ev.id} className="card ticket-row-card">
                <div>
                  <div className="event-badges" style={{ marginBottom: 'var(--space-sm)' }}>
                    <span className="badge badge-green">{ev.skpiPoints} Poin SKPI</span>
                    {registeredIds.includes(ev.id) ? (
                      <span className="badge badge-registered">
                        <CheckIcon size={12} />
                        <span>Sudah Terdaftar</span>
                      </span>
                    ) : (
                      <span className="badge badge-amber">
                        Sisa {Math.max(0, ev.quotaTotal - ev.quotaFilled)} Kursi
                      </span>
                    )}
                  </div>
                  <h2 style={{ margin: '0 0 6px', fontSize: 16.5, fontWeight: 700 }}>{ev.title}</h2>
                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
                    {ev.organizerShort} • {ev.dateLabel} • Batas Daftar: {ev.deadlineLabel}
                  </p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <button type="button" className="btn btn-secondary" onClick={() => onToggleSave(ev.id)}>
                    Hapus Favorit
                  </button>
                  <button type="button" className="btn btn-primary" onClick={() => onViewDetail(ev.id)}>
                    Lihat Detail &amp; Daftar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {archiveModal && (
        <div className="modal-overlay" onClick={() => setArchiveModal(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setArchiveModal(null)} aria-label="Tutup">
              <CloseIcon size={18} />
            </button>
            <div className="event-badges" style={{ marginBottom: 10 }}>
              <span className="badge badge-green">Selesai Diikuti</span>
              <span className="badge badge-green">{archiveModal.skpiPoints} Poin SKPI</span>
            </div>
            <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 800 }}>{archiveModal.eventTitle}</h2>
            <div style={{ marginBottom: 20 }}>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Penyelenggara</span>
                <strong>{archiveModal.organizer}</strong>
              </div>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Tanggal &amp; Lokasi</span>
                <strong style={{ textAlign: 'right' }}>
                  {archiveModal.dateLabel} • {archiveModal.location}
                </strong>
              </div>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Waktu Check-in QR</span>
                <strong>{archiveModal.attendanceTime}</strong>
              </div>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Status SIMPOINT</span>
                <strong style={{ color: 'var(--badge-green-text)' }}>{archiveModal.simpointStatus}</strong>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button type="button" className="btn btn-secondary" onClick={() => setArchiveModal(null)}>
                Tutup
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  const item = archiveModal
                  setArchiveModal(null)
                  setCertModal(item)
                }}
              >
                Akses E-Sertifikat
              </button>
            </div>
          </div>
        </div>
      )}

      {certModal && (
        <div className="modal-overlay" onClick={() => setCertModal(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setCertModal(null)} aria-label="Tutup">
              <CloseIcon size={18} />
            </button>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--badge-green-text)', marginBottom: 'var(--space-xs)' }}>
              E-SERTIFIKAT TERVERIFIKASI SKPI
            </div>
            <h2 style={{ margin: '0 0 10px', fontSize: 20, fontWeight: 800 }}>{certModal.eventTitle}</h2>
            <p style={{ margin: '0 0 var(--space-md)', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              E-Sertifikat resmi atas nama <strong>{student.name} ({student.nbi})</strong> telah ditautkan
              oleh panitia dan siap digunakan untuk klaim <strong>{certModal.skpiPoints} Poin SKPI</strong>.
            </p>
            <div
              style={{
                background: 'var(--color-surface-alt)',
                border: '1px solid var(--color-border)',
                borderRadius: 10,
                padding: 12,
                fontSize: 12.5,
                wordBreak: 'break-all',
                marginBottom: 20,
              }}
            >
              {certModal.driveLink}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button type="button" className="btn btn-secondary" onClick={() => setCertModal(null)}>
                Tutup
              </button>
              <a
                href={certModal.driveLink}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                onClick={() => setCertModal(null)}
              >
                <span>Buka Google Drive</span>
                <ArrowUpRightIcon size={14} />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
