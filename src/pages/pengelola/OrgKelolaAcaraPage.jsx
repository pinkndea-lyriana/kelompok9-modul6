import React, { useMemo, useState } from 'react'
import { SearchIcon } from '../../components/Icons'

export default function OrgKelolaAcaraPage({
  events,
  checkedInCount,
  onSubmitNewEvent,
  onSaveDraft,
  onNavigate,
}) {
  const [search, setSearch] = useState('')
  const [statusTab, setStatusTab] = useState('Semua Acara')
  const [formNotice, setFormNotice] = useState('')
  const [form, setForm] = useState({
    title: '',
    scheduleLocation: '',
    quotaSkpi: '',
    waLink: '',
    driveLink: '',
  })

  const himaEvents = useMemo(
    () =>
      events.filter((ev) =>
        ev.organizer.toLowerCase().includes('hima teknik informatika')
      ),
    [events]
  )

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return himaEvents.filter((ev) => {
      if (statusTab !== 'Semua Acara' && ev.status !== statusTab) return false
      if (q && !`${ev.title} ${ev.location}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [himaEvents, statusTab, search])

  const activeCount = himaEvents.filter((e) => e.status === 'Dipublikasikan').length
  const pendingCount = himaEvents.filter((e) => e.status === 'Menunggu').length

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.title.trim()) return
    onSubmitNewEvent(form)
    setFormNotice('Pengajuan acara dikirim ke antrean persetujuan Admin PKA.')
    setForm({
      title: '',
      scheduleLocation: '',
      quotaSkpi: '',
      waLink: '',
      driveLink: '',
    })
  }

  return (
    <div className="container section-py">
      <div className="portal-subbar">
        <div className="breadcrumb">
          Panel Pengurus / <strong>Kelola Acara HIMA</strong>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="input-wrap subbar-search">
            <SearchIcon size={15} />
            <input
              type="text"
              placeholder="Cari acara milik HIMA Informatika.."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <span className="badge badge-amber">HIMA Teknik Informatika</span>
        </div>
      </div>

      <div className="page-header-row">
        <div>
          <h1 className="page-title">Kelola Acara HIMA Teknik Informatika</h1>
          <p className="page-subtitle">
            Buat dan pantau kegiatan milik organisasi Anda. Pengajuan baru otomatis masuk antrean verifikasi Admin PKA.
          </p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn btn-outline" onClick={() => onNavigate('org-scan')}>
            Buka Scanner QR
          </button>
          <a href="#form-pengajuan-hima" className="btn btn-primary">
            + Ajukan Acara Baru
          </a>
        </div>
      </div>

      <div className="kpi-grid-4">
        <div className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Acara Organisasi Aktif</span>
            <span className="badge badge-green">Dipublikasikan</span>
          </div>
          <div className="kpi-value">{Math.max(2, activeCount)}</div>
          <div className="kpi-sub">Khusus HIMA Teknik Informatika</div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Menunggu Persetujuan</span>
            <span className="badge badge-amber">Menunggu</span>
          </div>
          <div className="kpi-value">{pendingCount}</div>
          <div className="kpi-sub">Sedang ditinjau Admin PKA</div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Total Pendaftar HIMA</span>
            <span className="badge badge-blue">Aktif</span>
          </div>
          <div className="kpi-value">132</div>
          <div className="kpi-sub">Okupansi rata-rata 82%</div>
        </div>

        <div className="card kpi-card">
          <div className="kpi-top">
            <span className="kpi-label">Sudah Check-in QR</span>
            <span className="badge badge-green">Tercatat</span>
          </div>
          <div className="kpi-value">{checkedInCount}</div>
          <div className="kpi-sub">Terverifikasi 1x pemindaian</div>
        </div>
      </div>

      <div className="card table-card">
        <div className="table-card-header">
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Daftar Acara Organisasi Saya</h2>
            <p style={{ margin: '4px 0 0', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              Menampilkan kegiatan khusus HIMA Teknik Informatika.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['Semua Acara', 'Dipublikasikan', 'Menunggu'].map((tab) => (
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
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama Kegiatan</th>
                <th>Jadwal &amp; Lokasi</th>
                <th>Poin SKPI</th>
                <th>Kuota Terisi</th>
                <th>Status</th>
                <th>Kelola</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((ev) => (
                <tr key={ev.id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{ev.fullCardTitle || ev.title}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                      {ev.status === 'Dipublikasikan'
                        ? `Batas Daftar: ${ev.deadlineLabel}`
                        : `Diajukan ${ev.submittedDate} • Menunggu tinjauan PKA`}
                    </div>
                  </td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{ev.dateLabel}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>{ev.location}</div>
                  </td>
                  <td>
                    <span className="badge badge-green">{ev.skpiPoints} Poin SKPI</span>
                  </td>
                  <td>
                    {ev.quotaFilled} / {ev.quotaTotal} kursi
                  </td>
                  <td>
                    <span className={`badge ${ev.status === 'Dipublikasikan' ? 'badge-green' : 'badge-amber'}`}>
                      {ev.status}
                    </span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {ev.status === 'Dipublikasikan' ? (
                        <>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => onNavigate('org-peserta')}
                          >
                            Peserta
                          </button>
                          <button
                            type="button"
                            className="btn btn-success btn-sm"
                            onClick={() => onNavigate('org-scan')}
                          >
                            Scan QR
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          onClick={() =>
                            setForm({
                              title: ev.title,
                              scheduleLocation: `${ev.dateLabel} • ${ev.location}`,
                              quotaSkpi: `${ev.quotaTotal} Kursi • ${ev.skpiPoints} Poin SKPI (${ev.skpiField})`,
                              waLink: ev.waLink || '',
                              driveLink: ev.driveLink || '',
                            })
                          }
                        >
                          Ubah Draft
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div id="form-pengajuan-hima" className="card" style={{ padding: 26 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            marginBottom: 20,
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Formulir Pengajuan Acara Baru</h2>
            <p style={{ margin: '4px 0 0', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              Setelah dikirim, status acara menjadi Menunggu Persetujuan hingga disetujui Admin PKA.
            </p>
          </div>
          <span className="badge badge-amber">Verifikasi Admin Wajib</span>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid-3">
            <div className="form-group">
              <label className="form-label">Judul Kegiatan</label>
              <input
                type="text"
                className="text-input"
                required
                placeholder="Contoh: Bootcamp React"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Jadwal &amp; Lokasi</label>
              <input
                type="text"
                className="text-input"
                placeholder="Sabtu, 5 Des 2026 • Gedung Q Lt. 3"
                value={form.scheduleLocation}
                onChange={(e) => setForm({ ...form, scheduleLocation: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Kuota &amp; Usulan Poin SKPI</label>
              <input
                type="text"
                className="text-input"
                placeholder="80 Kursi • 10 Poin SKPI (Penalaran)"
                value={form.quotaSkpi}
                onChange={(e) => setForm({ ...form, quotaSkpi: e.target.value })}
              />
            </div>
          </div>

          <div className="form-grid-2">
            <div className="form-group">
              <label className="form-label">Link Grup WhatsApp (Opsional)</label>
              <input
                type="url"
                className="text-input"
                placeholder="https://chat.whatsapp.com/..."
                value={form.waLink}
                onChange={(e) => setForm({ ...form, waLink: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Link Drive E-Sertifikat (Opsional)</label>
              <input
                type="url"
                className="text-input"
                placeholder="https://drive.google.com/drive/folders/..."
                value={form.driveLink}
                onChange={(e) => setForm({ ...form, driveLink: e.target.value })}
              />
            </div>
          </div>

          <div
            style={{
              marginTop: 8,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <span style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
              {formNotice ? <span className="inline-note">{formNotice}</span> : 'Poster acara (JPG/PNG maks. 2 MB) diperiksa otomatis saat diunggah.'}
            </span>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => { onSaveDraft(form); setFormNotice('Draft acara tersimpan.') }}
              >
                Simpan Draft
              </button>
              <button type="submit" className="btn btn-primary">
                Kirim untuk Persetujuan Admin
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
