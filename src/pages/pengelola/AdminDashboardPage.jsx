import React, { useMemo, useState } from 'react'
import { SearchIcon, CloseIcon, ArrowRightIcon, AlertCircleIcon } from '../../components/Icons'

function validateOfficialForm(ev) {
  const errors = {}
  const title = ev.title.trim()
  const dateLabel = ev.dateLabel.trim()
  const location = ev.location.trim()
  const skpi = Number(ev.skpiPoints)
  const quota = Number(ev.quotaTotal)

  if (!title) {
    errors.title = 'Judul kegiatan wajib diisi.'
  } else if (title.length < 5) {
    errors.title = 'Judul kegiatan minimal terdiri dari 5 karakter.'
  }

  if (!dateLabel) {
    errors.dateLabel = 'Jadwal pelaksanaan wajib diisi.'
  }

  if (!location) {
    errors.location = 'Lokasi kegiatan wajib diisi.'
  }

  if (String(ev.skpiPoints).trim() === '' || Number.isNaN(skpi) || skpi < 0 || skpi > 100) {
    errors.skpiPoints = 'Poin SKPI harus berupa angka antara 0–100.'
  }

  if (String(ev.quotaTotal).trim() === '' || Number.isNaN(quota) || quota < 1) {
    errors.quotaTotal = 'Kuota kursi minimal 1 peserta.'
  }

  return errors
}

export default function AdminDashboardPage({
  events,
  auditLogs,
  onApproveEvent,
  onRejectEvent,
  onAddOfficialEvent,
  onExportCsv,
  onNavigate,
}) {
  const [search, setSearch] = useState('')
  const [queueTab, setQueueTab] = useState('Menunggu')
  const [rejectTarget, setRejectTarget] = useState(null)
  const [rejectReason, setRejectReason] = useState('')
  const [rejectError, setRejectError] = useState('')
  const [isRejecting, setIsRejecting] = useState(false)
  const [detailTarget, setDetailTarget] = useState(null)
  const [addModalOpen, setAddModalOpen] = useState(false)
  const [officialTouched, setOfficialTouched] = useState({})
  const [isAddingOfficial, setIsAddingOfficial] = useState(false)
  const [newEvent, setNewEvent] = useState({
    title: '',
    organizer: 'PKA UNTAG Surabaya',
    dateLabel: 'Sabtu, 12 Des 2026',
    location: 'Auditorium Graha Widya',
    skpiPoints: '15',
    quotaTotal: '100',
  })

  const pendingEvents = events.filter((e) => e.status === 'Menunggu')
  const publishedEvents = events.filter((e) => e.status === 'Dipublikasikan')

  const filteredQueue = useMemo(() => {
    const q = search.trim().toLowerCase()
    return events.filter((ev) => {
      if (queueTab === 'Menunggu' && ev.status !== 'Menunggu') return false
      if (queueTab === 'Disetujui' && ev.status !== 'Dipublikasikan') return false
      if (queueTab === 'Ditolak' && ev.status !== 'Ditolak') return false
      if (q && !`${ev.title} ${ev.organizer} ${ev.location}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [events, queueTab, search])

  const officialErrors = validateOfficialForm(newEvent)
  const isOfficialValid = Object.keys(officialErrors).length === 0

  const submitReject = (e) => {
    e.preventDefault()
    if (!rejectTarget || isRejecting) return
    const cleanReason = rejectReason.trim()
    if (!cleanReason) {
      setRejectError('Alasan penolakan wajib diisi agar tercatat di Audit Log.')
      return
    }
    if (cleanReason.length < 5) {
      setRejectError('Alasan penolakan minimal terdiri dari 5 karakter.')
      return
    }
    setRejectError('')
    setIsRejecting(true)
    window.setTimeout(() => {
      onRejectEvent(rejectTarget.id, cleanReason)
      setIsRejecting(false)
      setRejectTarget(null)
      setRejectReason('')
    }, 450)
  }

  const submitOfficial = (e) => {
    e.preventDefault()
    if (isAddingOfficial) return
    setOfficialTouched({
      title: true,
      dateLabel: true,
      location: true,
      skpiPoints: true,
      quotaTotal: true,
    })
    if (!isOfficialValid) return
    setIsAddingOfficial(true)
    window.setTimeout(() => {
      onAddOfficialEvent({
        ...newEvent,
        title: newEvent.title.trim(),
        dateLabel: newEvent.dateLabel.trim(),
        location: newEvent.location.trim(),
      })
      setIsAddingOfficial(false)
      setAddModalOpen(false)
      setOfficialTouched({})
      setNewEvent({
        title: '',
        organizer: 'PKA UNTAG Surabaya',
        dateLabel: 'Sabtu, 12 Des 2026',
        location: 'Auditorium Graha Widya',
        skpiPoints: '15',
        quotaTotal: '100',
      })
    }, 450)
  }

  return (
    <div className="container section-py">
      <div className="portal-subbar">
        <div className="breadcrumb">
          Panel Admin / <strong>Dashboard &amp; Persetujuan Acara</strong>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="input-wrap subbar-search">
            <SearchIcon size={15} />
            <input
              type="text"
              aria-label="Cari pengajuan acara atau organisasi"
              placeholder="Cari pengajuan acara atau organisasi.."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <span className="badge badge-green">Akses Admin Aktif</span>
        </div>
      </div>

      <div className="page-header-row">
        <div>
          <h1 className="page-title">Dashboard &amp; Persetujuan Acara</h1>
          <p className="page-subtitle">
            Tinjau pengajuan acara dari pengurus HIMA, BEM, dan UKM sebelum dipublikasikan ke katalog mahasiswa.
          </p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn btn-outline" onClick={onExportCsv}>
            Ekspor Rekap CSV
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              setOfficialTouched({})
              setAddModalOpen(true)
            }}
          >
            + Tambah Acara Resmi
          </button>
        </div>
      </div>

      <div className="kpi-grid-4">
        <div className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Menunggu Persetujuan</span>
            <span className="badge badge-amber">Perlu Tinjauan</span>
          </div>
          <div className="kpi-value">{pendingEvents.length}</div>
          <div className="kpi-sub">Pengajuan baru minggu ini</div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Acara Dipublikasikan</span>
            <span className="badge badge-green">Aktif</span>
          </div>
          <div className="kpi-value">{10 + publishedEvents.length}</div>
          <div className="kpi-sub">Tampil di katalog mahasiswa</div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Total Peserta Terdaftar</span>
            <span className="badge badge-blue">Semester Ganjil</span>
          </div>
          <div className="kpi-value">1.248</div>
          <div className="kpi-sub">Lintas 7 fakultas UNTAG</div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Pengurus Terverifikasi</span>
            <span className="badge badge-green">Aktif</span>
          </div>
          <div className="kpi-value">34</div>
          <div className="kpi-sub">Tersebar di 18 organisasi kampus</div>
        </div>
      </div>

      <div className="card table-card">
        <div className="table-card-header">
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Antrean Persetujuan Acara</h2>
            <p style={{ margin: 'var(--space-xs) 0 0', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              Pastikan rincian jadwal, kuota, dan klaim poin SKPI valid sebelum disetujui.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`pill-chip ${queueTab === 'Menunggu' ? 'active' : ''}`}
              onClick={() => setQueueTab('Menunggu')}
            >
              Menunggu ({pendingEvents.length})
            </button>
            <button
              type="button"
              className={`pill-chip ${queueTab === 'Disetujui' ? 'active' : ''}`}
              onClick={() => setQueueTab('Disetujui')}
            >
              Disetujui
            </button>
            <button
              type="button"
              className={`pill-chip ${queueTab === 'Ditolak' ? 'active' : ''}`}
              onClick={() => setQueueTab('Ditolak')}
            >
              Ditolak
            </button>
          </div>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama Kegiatan &amp; Penyelenggara</th>
                <th>Jadwal &amp; Lokasi</th>
                <th>Klaim SKPI</th>
                <th>Kuota</th>
                <th>Status</th>
                <th>Tindakan Admin</th>
              </tr>
            </thead>
            <tbody>
              {filteredQueue.length === 0 ? (
                <tr>
                  <td colSpan={6} style={{ textAlign: 'center', color: 'var(--color-text-muted)', padding: 28 }}>
                    Tidak ada pengajuan acara pada kategori ini.
                  </td>
                </tr>
              ) : (
                filteredQueue.map((ev) => (
                  <tr key={ev.id}>
                    <td>
                      <div style={{ fontWeight: 700 }}>{ev.shortTitle || ev.title}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                        {ev.organizerShort} • Diajukan {ev.submittedDate}
                      </div>
                    </td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{ev.dateLabel}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>{ev.location}</div>
                    </td>
                    <td>
                      <span className={`badge ${ev.isSkpi ? 'badge-green' : 'badge-gray'}`}>
                        {ev.isSkpi ? `${ev.skpiPoints} Poin SKPI` : 'Non-SKPI'}
                      </span>
                    </td>
                    <td>{ev.quotaTotal} kursi</td>
                    <td>
                      <span
                        className={`badge ${
                          ev.status === 'Dipublikasikan'
                            ? 'badge-green'
                            : ev.status === 'Ditolak'
                            ? 'badge-red'
                            : 'badge-amber'
                        }`}
                      >
                        {ev.status}
                      </span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                        {ev.status === 'Menunggu' && (
                          <>
                            <button
                              type="button"
                              className="btn btn-success btn-sm"
                              onClick={() => onApproveEvent(ev.id)}
                            >
                              Setujui
                            </button>
                            <button
                              type="button"
                              className="btn btn-outline btn-sm"
                              onClick={() => {
                                setRejectError('')
                                setRejectReason('')
                                setRejectTarget(ev)
                              }}
                            >
                              Tolak
                            </button>
                          </>
                        )}
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() => setDetailTarget(ev)}
                        >
                          Detail
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="split-2-asymmetric">
        <div className="card table-card" style={{ marginBottom: 0 }}>
          <div className="table-card-header">
            <div>
              <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Acara Aktif Terbaru</h2>
              <p style={{ margin: 'var(--space-xs) 0 0', fontSize: 13, color: 'var(--color-text-secondary)' }}>
                Ringkasan okupansi pendaftaran acara yang sedang tayang.
              </p>
            </div>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('admin-monitoring')}>
              <span>Lihat Semua</span>
              <ArrowRightIcon size={15} />
            </button>
          </div>
          <div className="table-scroll">
            <table className="data-table" style={{ minWidth: 520 }}>
              <thead>
                <tr>
                  <th>Kegiatan</th>
                  <th>Poin SKPI</th>
                  <th>Terdaftar</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {publishedEvents.slice(0, 3).map((ev) => (
                  <tr key={ev.id}>
                    <td>
                      <div style={{ fontWeight: 700 }}>{ev.shortTitle}</div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>{ev.organizerShort}</div>
                    </td>
                    <td>
                      <span className="badge badge-green">{ev.skpiPoints} Poin SKPI</span>
                    </td>
                    <td>
                      {ev.quotaFilled} / {ev.quotaTotal} kursi
                    </td>
                    <td>
                      <span className="badge badge-green">Dipublikasikan</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card" style={{ padding: 22 }}>
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Aktivitas Audit Terbaru</h2>
          <p style={{ margin: 'var(--space-xs) 0 var(--space-md)', fontSize: 13, color: 'var(--color-text-secondary)' }}>
            Tercatat otomatis oleh sistem.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {auditLogs.slice(0, 4).map((log) => (
              <div
                key={log.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  justifyContent: 'space-between',
                  gap: 12,
                  paddingBottom: 12,
                  borderBottom: '1px solid var(--color-surface-subtle)',
                }}
              >
                <div>
                  <div style={{ fontSize: 13.5, fontWeight: 700 }}>• {log.dashboardTitle || log.action}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--color-text-secondary)', marginTop: 2 }}>
                    {log.dashboardDesc || log.detail}
                  </div>
                </div>
                <span style={{ fontSize: 12, color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>
                  {log.shortTime || log.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {rejectTarget && (
        <div className="modal-overlay" onClick={() => !isRejecting && setRejectTarget(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" disabled={isRejecting} onClick={() => setRejectTarget(null)} aria-label="Tutup dialog">
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 var(--space-sm)', fontSize: 20, fontWeight: 800 }}>Tolak Pengajuan Acara</h2>
            <p style={{ margin: '0 0 var(--space-md)', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              Masukkan alasan penolakan untuk <strong>{rejectTarget.title}</strong> agar dicatat ke audit log.
            </p>
            <form onSubmit={submitReject} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="reject-reason-input">Alasan Penolakan</label>
                <textarea
                  id="reject-reason-input"
                  className={`textarea-input ${rejectError ? 'input-has-error' : ''}`}
                  rows={3}
                  disabled={isRejecting}
                  placeholder="Contoh: Jadwal ruangan bentrok dengan kegiatan lain"
                  value={rejectReason}
                  onChange={(e) => {
                    setRejectReason(e.target.value)
                    if (rejectError) setRejectError('')
                  }}
                />
                {rejectError && (
                  <p className="input-error-msg" role="alert">
                    <AlertCircleIcon size={15} /> {rejectError}
                  </p>
                )}
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={isRejecting}
                  onClick={() => setRejectTarget(null)}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary" disabled={isRejecting}>
                  {isRejecting && <span className="btn-spinner" aria-hidden="true" />}
                  <span>{isRejecting ? 'Mengirim...' : 'Konfirmasi Tolak'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {detailTarget && (
        <div className="modal-overlay" onClick={() => setDetailTarget(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setDetailTarget(null)} aria-label="Tutup dialog">
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 800 }}>{detailTarget.title}</h2>
            <div className="info-kv-row">
              <span style={{ color: 'var(--color-text-muted)' }}>Penyelenggara</span>
              <strong>{detailTarget.organizerShort}</strong>
            </div>
            <div className="info-kv-row">
              <span style={{ color: 'var(--color-text-muted)' }}>Jadwal</span>
              <strong>{detailTarget.dateLabel}</strong>
            </div>
            <div className="info-kv-row">
              <span style={{ color: 'var(--color-text-muted)' }}>Lokasi</span>
              <strong>{detailTarget.location}</strong>
            </div>
            <div className="info-kv-row">
              <span style={{ color: 'var(--color-text-muted)' }}>Usulan SKPI</span>
              <strong>{detailTarget.isSkpi ? `${detailTarget.skpiPoints} Poin SKPI` : 'Non-SKPI'}</strong>
            </div>
            {detailTarget.rejectionReason && (
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Alasan Ditolak</span>
                <strong style={{ color: 'var(--color-primary)' }}>{detailTarget.rejectionReason}</strong>
              </div>
            )}
            <div style={{ marginTop: 18, display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-primary" onClick={() => setDetailTarget(null)}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {addModalOpen && (
        <div className="modal-overlay" onClick={() => !isAddingOfficial && setAddModalOpen(false)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" disabled={isAddingOfficial} onClick={() => setAddModalOpen(false)} aria-label="Tutup dialog">
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 800 }}>Tambah Acara Resmi PKA</h2>
            <form onSubmit={submitOfficial} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="official-title">Judul Kegiatan</label>
                <input
                  id="official-title"
                  type="text"
                  disabled={isAddingOfficial}
                  className={`text-input ${officialTouched.title && officialErrors.title ? 'input-has-error' : ''}`}
                  placeholder="Contoh: Kuliah Umum Inovasi Digital"
                  value={newEvent.title}
                  onBlur={() => setOfficialTouched((p) => ({ ...p, title: true }))}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                />
                {officialTouched.title && officialErrors.title && (
                  <p className="input-error-msg" role="alert">
                    <AlertCircleIcon size={15} /> {officialErrors.title}
                  </p>
                )}
              </div>
              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="official-date">Jadwal</label>
                  <input
                    id="official-date"
                    type="text"
                    disabled={isAddingOfficial}
                    className={`text-input ${officialTouched.dateLabel && officialErrors.dateLabel ? 'input-has-error' : ''}`}
                    value={newEvent.dateLabel}
                    onBlur={() => setOfficialTouched((p) => ({ ...p, dateLabel: true }))}
                    onChange={(e) => setNewEvent({ ...newEvent, dateLabel: e.target.value })}
                  />
                  {officialTouched.dateLabel && officialErrors.dateLabel && (
                    <p className="input-error-msg" role="alert">
                      <AlertCircleIcon size={15} /> {officialErrors.dateLabel}
                    </p>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="official-loc">Lokasi</label>
                  <input
                    id="official-loc"
                    type="text"
                    disabled={isAddingOfficial}
                    className={`text-input ${officialTouched.location && officialErrors.location ? 'input-has-error' : ''}`}
                    value={newEvent.location}
                    onBlur={() => setOfficialTouched((p) => ({ ...p, location: true }))}
                    onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                  />
                  {officialTouched.location && officialErrors.location && (
                    <p className="input-error-msg" role="alert">
                      <AlertCircleIcon size={15} /> {officialErrors.location}
                    </p>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="official-skpi">Poin SKPI</label>
                  <input
                    id="official-skpi"
                    type="number"
                    disabled={isAddingOfficial}
                    className={`text-input ${officialTouched.skpiPoints && officialErrors.skpiPoints ? 'input-has-error' : ''}`}
                    value={newEvent.skpiPoints}
                    onBlur={() => setOfficialTouched((p) => ({ ...p, skpiPoints: true }))}
                    onChange={(e) => setNewEvent({ ...newEvent, skpiPoints: e.target.value })}
                  />
                  {officialTouched.skpiPoints && officialErrors.skpiPoints && (
                    <p className="input-error-msg" role="alert">
                      <AlertCircleIcon size={15} /> {officialErrors.skpiPoints}
                    </p>
                  )}
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="official-quota">Kuota Kursi</label>
                  <input
                    id="official-quota"
                    type="number"
                    disabled={isAddingOfficial}
                    className={`text-input ${officialTouched.quotaTotal && officialErrors.quotaTotal ? 'input-has-error' : ''}`}
                    value={newEvent.quotaTotal}
                    onBlur={() => setOfficialTouched((p) => ({ ...p, quotaTotal: true }))}
                    onChange={(e) => setNewEvent({ ...newEvent, quotaTotal: e.target.value })}
                  />
                  {officialTouched.quotaTotal && officialErrors.quotaTotal && (
                    <p className="input-error-msg" role="alert">
                      <AlertCircleIcon size={15} /> {officialErrors.quotaTotal}
                    </p>
                  )}
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={isAddingOfficial}
                  onClick={() => setAddModalOpen(false)}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary" disabled={isAddingOfficial}>
                  {isAddingOfficial && <span className="btn-spinner" aria-hidden="true" />}
                  <span>{isAddingOfficial ? 'Mengirim...' : 'Publikasikan Acara'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
