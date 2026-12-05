import React, { useMemo, useState } from 'react'
import { SearchIcon, CloseIcon } from '../../components/Icons'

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
  const [detailTarget, setDetailTarget] = useState(null)
  const [addModalOpen, setAddModalOpen] = useState(false)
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

  const submitReject = (e) => {
    e.preventDefault()
    if (!rejectTarget || !rejectReason.trim()) return
    onRejectEvent(rejectTarget.id, rejectReason.trim())
    setRejectTarget(null)
    setRejectReason('')
  }

  const submitOfficial = (e) => {
    e.preventDefault()
    if (!newEvent.title.trim()) return
    onAddOfficialEvent(newEvent)
    setAddModalOpen(false)
    setNewEvent({
      title: '',
      organizer: 'PKA UNTAG Surabaya',
      dateLabel: 'Sabtu, 12 Des 2026',
      location: 'Auditorium Graha Widya',
      skpiPoints: '15',
      quotaTotal: '100',
    })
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
          <button type="button" className="btn btn-primary" onClick={() => setAddModalOpen(true)}>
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
            <p style={{ margin: '4px 0 0', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              Pastikan rincian jadwal, kuota, dan klaim poin SKPI valid sebelum disetujui.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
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
                              onClick={() => setRejectTarget(ev)}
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
              <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--color-text-secondary)' }}>
                Ringkasan okupansi pendaftaran acara yang sedang tayang.
              </p>
            </div>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => onNavigate('admin-monitoring')}>
              Lihat Semua →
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
          <p style={{ margin: '4px 0 16px', fontSize: 13, color: 'var(--color-text-secondary)' }}>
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
        <div className="modal-overlay" onClick={() => setRejectTarget(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setRejectTarget(null)}>
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 800 }}>Tolak Pengajuan Acara</h2>
            <p style={{ margin: '0 0 16px', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              Masukkan alasan penolakan untuk <strong>{rejectTarget.title}</strong> agar dicatat ke audit log.
            </p>
            <form onSubmit={submitReject}>
              <div className="form-group">
                <label className="form-label">Alasan Penolakan</label>
                <textarea
                  className="textarea-input"
                  rows={3}
                  required
                  placeholder="Contoh: Jadwal ruangan bentrok dengan kegiatan lain"
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setRejectTarget(null)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  Konfirmasi Tolak
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {detailTarget && (
        <div className="modal-overlay" onClick={() => setDetailTarget(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setDetailTarget(null)}>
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
        <div className="modal-overlay" onClick={() => setAddModalOpen(false)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setAddModalOpen(false)}>
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 800 }}>Tambah Acara Resmi PKA</h2>
            <form onSubmit={submitOfficial}>
              <div className="form-group">
                <label className="form-label">Judul Kegiatan</label>
                <input
                  type="text"
                  className="text-input"
                  required
                  placeholder="Contoh: Kuliah Umum Inovasi Digital"
                  value={newEvent.title}
                  onChange={(e) => setNewEvent({ ...newEvent, title: e.target.value })}
                />
              </div>
              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label">Jadwal</label>
                  <input
                    type="text"
                    className="text-input"
                    value={newEvent.dateLabel}
                    onChange={(e) => setNewEvent({ ...newEvent, dateLabel: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Lokasi</label>
                  <input
                    type="text"
                    className="text-input"
                    value={newEvent.location}
                    onChange={(e) => setNewEvent({ ...newEvent, location: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Poin SKPI</label>
                  <input
                    type="number"
                    className="text-input"
                    value={newEvent.skpiPoints}
                    onChange={(e) => setNewEvent({ ...newEvent, skpiPoints: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Kuota Kursi</label>
                  <input
                    type="number"
                    className="text-input"
                    value={newEvent.quotaTotal}
                    onChange={(e) => setNewEvent({ ...newEvent, quotaTotal: e.target.value })}
                  />
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setAddModalOpen(false)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  Publikasikan Acara
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
