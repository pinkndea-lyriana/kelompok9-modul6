import React, { useMemo, useState } from 'react'
import { SearchIcon, CloseIcon } from '../../components/Icons'

export default function AdminMonitoringPage({
  events,
  auditLogs,
  onApproveEvent,
  onExportAuditCsv,
}) {
  const [search, setSearch] = useState('')
  const [statusTab, setStatusTab] = useState('Semua Status')
  const [inspectEvent, setInspectEvent] = useState(null)

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase()
    return events.filter((ev) => {
      if (statusTab !== 'Semua Status' && ev.status !== statusTab) return false
      if (q && !`${ev.title} ${ev.id} ${ev.organizer}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [events, statusTab, search])

  return (
    <div className="container section-py">
      <div className="portal-subbar">
        <div className="breadcrumb">
          Panel Admin / <strong>Monitoring Acara &amp; Audit Log</strong>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="input-wrap subbar-search">
            <SearchIcon size={15} />
            <input
              type="text"
              aria-label="Cari acara, aktor, atau kode aksi"
              placeholder="Cari acara, aktor, atau kode aksi.."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <span className="badge badge-green">Akses Admin Aktif</span>
        </div>
      </div>

      <div className="page-header-row">
        <div>
          <h1 className="page-title">Monitoring Seluruh Acara &amp; Audit Log</h1>
          <p className="page-subtitle">
            Pantau status publikasi lintas organisasi serta jejak perubahan data sistem secara transparan.
          </p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn btn-outline" onClick={onExportAuditCsv}>
            Unduh Audit Log CSV
          </button>
        </div>
      </div>

      <div className="card table-card">
        <div className="table-card-header">
          <div style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
            {['Semua Status', 'Dipublikasikan', 'Menunggu', 'Ditolak'].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`pill-chip ${statusTab === tab ? 'active' : ''}`}
                onClick={() => setStatusTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <span style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
            Zona waktu pencatatan: Asia/Jakarta (WIB)
          </span>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama Acara</th>
                <th>Organisasi</th>
                <th>Tanggal Pelaksanaan</th>
                <th>SKPI</th>
                <th>Peserta</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredEvents.length === 0 && (
                <tr>
                  <td colSpan={7} className="empty-note-cell">
                    Belum ada acara yang cocok dengan pencarian atau status yang dipilih.
                  </td>
                </tr>
              )}
              {filteredEvents.map((ev) => (
                <tr key={ev.id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{ev.shortTitle || ev.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>ID: {ev.id}</div>
                  </td>
                  <td>{ev.organizerShort}</td>
                  <td>
                    {ev.dateLabel} • {ev.timeLabel.split('–')[0]} WIB
                  </td>
                  <td>
                    <span className={`badge ${ev.isSkpi ? 'badge-green' : 'badge-gray'}`}>
                      {ev.isSkpi ? `${ev.skpiPoints} Poin SKPI` : 'Non-SKPI'}
                    </span>
                  </td>
                  <td>
                    {ev.quotaFilled} / {ev.quotaTotal}
                  </td>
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
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => setInspectEvent(ev)}
                    >
                      {ev.status === 'Dipublikasikan'
                        ? 'Pantau'
                        : ev.status === 'Menunggu'
                        ? 'Tinjau'
                        : 'Catatan'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card table-card">
        <div className="table-card-header">
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Jejak Audit Sistem</h2>
            <p style={{ margin: 'var(--space-xs) 0 0', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              Log bersifat baca-saja dan tercatat otomatis oleh sistem untuk menjaga keabsahan data.
            </p>
          </div>
          <span className="badge badge-blue">Terkunci Otomatis</span>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Waktu (WIB)</th>
                <th>Aktor &amp; Role</th>
                <th>Aksi</th>
                <th>Target</th>
                <th>Keterangan</th>
              </tr>
            </thead>
            <tbody>
              {auditLogs.map((log) => (
                <tr key={log.id}>
                  <td style={{ whiteSpace: 'nowrap' }}>{log.time}</td>
                  <td>
                    <strong>{log.actor}</strong>{' '}
                    <span className={`badge ${log.actorRole === 'Admin' ? 'badge-red' : 'badge-amber'}`}>
                      {log.actorRole}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        log.tone === 'green'
                          ? 'badge-green'
                          : log.tone === 'red'
                          ? 'badge-red'
                          : log.tone === 'amber'
                          ? 'badge-amber'
                          : 'badge-blue'
                      }`}
                    >
                      {log.action}
                    </span>
                  </td>
                  <td>
                    <span className="mono-chip">{log.target}</span>
                  </td>
                  <td>{log.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {inspectEvent && (
        <div className="modal-overlay" onClick={() => setInspectEvent(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setInspectEvent(null)} aria-label="Tutup dialog">
              <CloseIcon size={18} />
            </button>
            <div className="event-badges" style={{ marginBottom: 10 }}>
              <span
                className={`badge ${
                  inspectEvent.status === 'Dipublikasikan'
                    ? 'badge-green'
                    : inspectEvent.status === 'Ditolak'
                    ? 'badge-red'
                    : 'badge-amber'
                }`}
              >
                {inspectEvent.status}
              </span>
              <span className="mono-chip">{inspectEvent.id}</span>
            </div>
            <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 800 }}>{inspectEvent.title}</h2>
            <div style={{ marginBottom: 18 }}>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Organisasi</span>
                <strong>{inspectEvent.organizerShort}</strong>
              </div>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Jadwal &amp; Lokasi</span>
                <strong style={{ textAlign: 'right' }}>
                  {inspectEvent.dateLabel} • {inspectEvent.location}
                </strong>
              </div>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Okupansi Peserta</span>
                <strong>
                  {inspectEvent.quotaFilled} / {inspectEvent.quotaTotal} kursi
                </strong>
              </div>
              {inspectEvent.rejectionReason && (
                <div className="info-kv-row">
                  <span style={{ color: 'var(--color-text-muted)' }}>Catatan Penolakan</span>
                  <strong style={{ color: 'var(--color-primary)', textAlign: 'right' }}>
                    {inspectEvent.rejectionReason}
                  </strong>
                </div>
              )}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
              <button type="button" className="btn btn-secondary" onClick={() => setInspectEvent(null)}>
                Tutup
              </button>
              {inspectEvent.status === 'Menunggu' && (
                <button
                  type="button"
                  className="btn btn-success"
                  onClick={() => {
                    onApproveEvent(inspectEvent.id)
                    setInspectEvent(null)
                  }}
                >
                  Setujui &amp; Publikasikan
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
