import React, { useMemo, useState } from 'react'
import { SearchIcon, CloseIcon } from '../../components/Icons'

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
  const [manualTarget, setManualTarget] = useState(null)
  const [manualStatus, setManualStatus] = useState('Hadir (Manual)')
  const [manualReason, setManualReason] = useState('')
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

  const submitManual = (e) => {
    e.preventDefault()
    if (!manualTarget || !manualReason.trim()) return
    onManualStatusChange(manualTarget.ticketCode, manualStatus, manualReason.trim())
    setManualTarget(null)
    setManualReason('')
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
          <button type="button" className="btn btn-outline" onClick={() => setLinkModal(true)}>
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
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
                        onClick={() => setManualTarget(p)}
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
        <div className="modal-overlay" onClick={() => setLinkModal(false)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setLinkModal(false)}>
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 800 }}>Tautkan Drive E-Sertifikat</h2>
            <p style={{ margin: '0 0 16px', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              Tautan folder Google Drive ini akan otomatis muncul pada tombol Akses E-Sertifikat di portal mahasiswa.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                onSaveDriveLink(tempLink)
                setLinkModal(false)
              }}
            >
              <div className="form-group">
                <label className="form-label">URL Folder Google Drive</label>
                <input
                  type="url"
                  className="text-input"
                  required
                  value={tempLink}
                  onChange={(e) => setTempLink(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setLinkModal(false)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  Simpan Tautan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {manualTarget && (
        <div className="modal-overlay" onClick={() => setManualTarget(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setManualTarget(null)}>
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 800 }}>Ubah Status Kehadiran Manual</h2>
            <p style={{ margin: '0 0 16px', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              {manualTarget.name} ({manualTarget.ticketCode})
            </p>
            <form onSubmit={submitManual}>
              <div className="form-group">
                <label className="form-label">Status Baru</label>
                <select
                  className="select-input"
                  value={manualStatus}
                  onChange={(e) => setManualStatus(e.target.value)}
                >
                  <option value="Hadir (Manual)">Hadir (Manual)</option>
                  <option value="Dibatalkan">Dibatalkan</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Alasan Perubahan (Wajib untuk Audit)</label>
                <textarea
                  className="textarea-input"
                  rows={3}
                  required
                  placeholder="Contoh: Kamera QR terkendala, diverifikasi KTM fisik"
                  value={manualReason}
                  onChange={(e) => setManualReason(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setManualTarget(null)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-success">
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {historyTarget && (
        <div className="modal-overlay" onClick={() => setHistoryTarget(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setHistoryTarget(null)}>
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 6px', fontSize: 20, fontWeight: 800 }}>Riwayat Kehadiran Peserta</h2>
            <p style={{ margin: '0 0 16px', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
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
