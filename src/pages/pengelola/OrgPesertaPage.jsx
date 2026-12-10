import React, { useMemo, useState } from 'react'
import { SearchIcon, CloseIcon, AlertCircleIcon } from '../../components/Icons'

export default function OrgPesertaPage({
  participants,
  driveLink,
  onSaveDriveLink,
  onManualStatusChange,
  onExportCsv,
  onNavigate,
}) {
  const [search, setSearch] = useState('')
  const [statusTab, setStatusTab] = useState('Semua')
  const [linkModal, setLinkModal] = useState(false)
  const [tempLink, setTempLink] = useState(driveLink)
  const [linkError, setLinkError] = useState('')
  const [isSavingLink, setIsSavingLink] = useState(false)
  const [manualTarget, setManualTarget] = useState(null)
  const [manualStatus, setManualStatus] = useState('Hadir (Manual)')
  const [manualReason, setManualReason] = useState('')
  const [manualError, setManualError] = useState('')
  const [isSavingManual, setIsSavingManual] = useState(false)
  const [historyTarget, setHistoryTarget] = useState(null)

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return participants.filter((p) => {
      if (statusTab === 'Hadir' && !p.status.startsWith('Hadir')) return false
      if (statusTab === 'Terdaftar' && p.status !== 'Terdaftar') return false
      if (statusTab === 'Dibatalkan' && p.status !== 'Dibatalkan') return false
      if (q && !`${p.name} ${p.nbi} ${p.ticketCode} ${p.email}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [participants, statusTab, search])

  const submitLink = (e) => {
    e.preventDefault()
    if (isSavingLink) return
    const cleanUrl = tempLink.trim()
    if (!cleanUrl) {
      setLinkError('URL folder Google Drive E-Sertifikat wajib diisi.')
      return
    }
    if (!/^https?:\/\//i.test(cleanUrl)) {
      setLinkError('Tautan Google Drive harus diawali http:// atau https://')
      return
    }
    setLinkError('')
    setIsSavingLink(true)
    window.setTimeout(() => {
      setTempLink(cleanUrl)
      onSaveDriveLink(cleanUrl)
      setIsSavingLink(false)
      setLinkModal(false)
    }, 450)
  }

  const submitManual = (e) => {
    e.preventDefault()
    if (!manualTarget || isSavingManual) return
    const cleanReason = manualReason.trim()
    if (!cleanReason) {
      setManualError('Alasan perubahan status wajib diisi untuk catatan audit.')
      return
    }
    if (cleanReason.length < 5) {
      setManualError('Alasan perubahan minimal terdiri dari 5 karakter.')
      return
    }
    setManualError('')
    setIsSavingManual(true)
    window.setTimeout(() => {
      onManualStatusChange(manualTarget.ticketCode, manualStatus, cleanReason)
      setIsSavingManual(false)
      setManualTarget(null)
      setManualReason('')
    }, 450)
  }

  return (
    <div className="container section-py">
      <div className="portal-subbar">
        <div className="breadcrumb">
          Panel Pengurus / <strong>Daftar Peserta Acara</strong>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="input-wrap subbar-search">
            <SearchIcon size={15} />
            <input
              type="text"
              aria-label="Cari nama, NBI, atau kode tiket peserta"
              placeholder="Cari nama, NBI, atau kode tiket.."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <span className="badge badge-amber">HIMA Teknik Informatika</span>
        </div>
      </div>

      <div className="event-badges" style={{ marginBottom: 10 }}>
        <span className="badge badge-green">Dipublikasikan</span>
        <span className="badge badge-green">15 Poin SKPI</span>
      </div>

      <div className="page-header-row">
        <div>
          <h1 className="page-title">Peserta Seminar Nasional AI &amp; Software Engineering</h1>
          <p className="page-subtitle">
            Minggu, 15 Nov 2026 • 09.00–12.00 WIB • Auditorium Graha Widya (88 / 100 Kursi Terisi)
          </p>
        </div>
        <div className="header-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setTempLink(driveLink)
              setLinkError('')
              setLinkModal(true)
            }}
          >
            Link Sertifikat
          </button>
          <button type="button" className="btn btn-outline" onClick={onExportCsv}>
            Ekspor CSV
          </button>
          <button type="button" className="btn btn-primary" onClick={() => onNavigate('org-scan')}>
            Scanner QR
          </button>
        </div>
      </div>

      <div className="audit-banner">
        <span>
          <strong>Catatan Audit Kehadiran:</strong> Setiap perubahan status kehadiran manual wajib
          disertai alasan dan otomatis dicatat ke riwayat kehadiran.
        </span>
        <strong style={{ whiteSpace: 'nowrap' }}>Format CSV siap unduh</strong>
      </div>

      <div className="card table-card">
        <div className="table-card-header">
          <div style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`pill-chip ${statusTab === 'Semua' ? 'active' : ''}`}
              onClick={() => setStatusTab('Semua')}
            >
              Semua (88)
            </button>
            <button
              type="button"
              className={`pill-chip ${statusTab === 'Hadir' ? 'active' : ''}`}
              onClick={() => setStatusTab('Hadir')}
            >
              Hadir (64)
            </button>
            <button
              type="button"
              className={`pill-chip ${statusTab === 'Terdaftar' ? 'active' : ''}`}
              onClick={() => setStatusTab('Terdaftar')}
            >
              Terdaftar (20)
            </button>
            <button
              type="button"
              className={`pill-chip ${statusTab === 'Dibatalkan' ? 'active' : ''}`}
              onClick={() => setStatusTab('Dibatalkan')}
            >
              Dibatalkan (4)
            </button>
          </div>
          <span style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
            Menampilkan peserta khusus acara HIMA Teknik Informatika
          </span>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama Mahasiswa &amp; Email</th>
                <th>NBI</th>
                <th>Kode Tiket</th>
                <th>Status Kehadiran</th>
                <th>Waktu Check-in</th>
                <th>Tindakan</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="empty-note-cell">
                    Belum ada peserta yang cocok dengan pencarian atau status yang dipilih.
                  </td>
                </tr>
              )}
              {filtered.map((p) => (
                <tr key={p.ticketCode}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{p.name}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>{p.email}</div>
                  </td>
                  <td>
                    <span className="mono-chip">{p.nbi}</span>
                  </td>
                  <td>
                    <span className="mono-chip">{p.ticketCode}</span>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        p.status.startsWith('Hadir')
                          ? 'badge-green'
                          : p.status === 'Dibatalkan'
                          ? 'badge-red'
                          : 'badge-amber'
                      }`}
                    >
                      {p.status}
                    </span>
                  </td>
                  <td>{p.checkInTime}</td>
                  <td>
                    {p.status === 'Terdaftar' ? (
                      <button
                        type="button"
                        className="btn btn-success btn-sm"
                        onClick={() => {
                          setManualError('')
                          setManualReason('')
                          setManualTarget(p)
                        }}
                      >
                        Ubah Manual
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={() => setHistoryTarget(p)}
                      >
                        {p.status === 'Dibatalkan' ? 'Detail' : 'Riwayat'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {linkModal && (
        <div className="modal-overlay" onClick={() => !isSavingLink && setLinkModal(false)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" disabled={isSavingLink} onClick={() => setLinkModal(false)} aria-label="Tutup dialog">
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 var(--space-sm)', fontSize: 20, fontWeight: 800 }}>Tautkan Drive E-Sertifikat</h2>
            <p style={{ margin: '0 0 var(--space-md)', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              Tautan folder Google Drive ini akan otomatis muncul pada tombol Akses E-Sertifikat di portal mahasiswa.
            </p>
            <form onSubmit={submitLink} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="drive-link-input">URL Folder Google Drive</label>
                <input
                  id="drive-link-input"
                  type="url"
                  disabled={isSavingLink}
                  className={`text-input ${linkError ? 'input-has-error' : ''}`}
                  value={tempLink}
                  onChange={(e) => {
                    setTempLink(e.target.value)
                    if (linkError) setLinkError('')
                  }}
                />
                {linkError && (
                  <p className="input-error-msg" role="alert">
                    <AlertCircleIcon size={15} /> {linkError}
                  </p>
                )}
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={isSavingLink}
                  onClick={() => setLinkModal(false)}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary" disabled={isSavingLink}>
                  {isSavingLink && <span className="btn-spinner" aria-hidden="true" />}
                  <span>{isSavingLink ? 'Mengirim...' : 'Simpan Tautan'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {manualTarget && (
        <div className="modal-overlay" onClick={() => !isSavingManual && setManualTarget(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" disabled={isSavingManual} onClick={() => setManualTarget(null)} aria-label="Tutup dialog">
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 var(--space-sm)', fontSize: 20, fontWeight: 800 }}>Ubah Status Kehadiran Manual</h2>
            <p style={{ margin: '0 0 var(--space-md)', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              {manualTarget.name} ({manualTarget.ticketCode})
            </p>
            <form onSubmit={submitManual} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="manual-status-select">Status Baru</label>
                <select
                  id="manual-status-select"
                  className="select-input"
                  disabled={isSavingManual}
                  value={manualStatus}
                  onChange={(e) => setManualStatus(e.target.value)}
                >
                  <option value="Hadir (Manual)">Hadir (Manual)</option>
                  <option value="Dibatalkan">Dibatalkan</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="manual-reason-input">Alasan Perubahan (Wajib untuk Audit)</label>
                <textarea
                  id="manual-reason-input"
                  className={`textarea-input ${manualError ? 'input-has-error' : ''}`}
                  rows={3}
                  disabled={isSavingManual}
                  placeholder="Contoh: Kamera QR terkendala, diverifikasi KTM fisik"
                  value={manualReason}
                  onChange={(e) => {
                    setManualReason(e.target.value)
                    if (manualError) setManualError('')
                  }}
                />
                {manualError && (
                  <p className="input-error-msg" role="alert">
                    <AlertCircleIcon size={15} /> {manualError}
                  </p>
                )}
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={isSavingManual}
                  onClick={() => setManualTarget(null)}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-success" disabled={isSavingManual}>
                  {isSavingManual && <span className="btn-spinner" aria-hidden="true" />}
                  <span>{isSavingManual ? 'Mengirim...' : 'Simpan Perubahan'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {historyTarget && (
        <div className="modal-overlay" onClick={() => setHistoryTarget(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setHistoryTarget(null)} aria-label="Tutup dialog">
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 6px', fontSize: 20, fontWeight: 800 }}>Riwayat Kehadiran Peserta</h2>
            <p style={{ margin: '0 0 var(--space-md)', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              {historyTarget.name} • {historyTarget.nbi} • {historyTarget.ticketCode}
            </p>
            <ul style={{ margin: '0 0 20px', paddingLeft: 18, fontSize: 13.5, color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
              {historyTarget.history.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-primary" onClick={() => setHistoryTarget(null)}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
