import React, { useState } from 'react'
import { SearchIcon, ArrowLeftIcon, AlertCircleIcon } from '../../components/Icons'

export default function OrgScanQRPage({
  scanLogs,
  lastScanResult,
  checkedInCount,
  onVerifyTicket,
  onNavigate,
}) {
  const [manualCode, setManualCode] = useState('')
  const [codeError, setCodeError] = useState('')
  const [isVerifying, setIsVerifying] = useState(false)
  const [quickSearch, setQuickSearch] = useState('')

  const visibleLogs = scanLogs.filter(
    (l) =>
      !quickSearch.trim() ||
      `${l.title} ${l.desc}`.toLowerCase().includes(quickSearch.trim().toLowerCase())
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isVerifying) return
    const cleanCode = manualCode.trim()
    if (!cleanCode) {
      setCodeError('Masukkan kode tiket E-Tiket peserta terlebih dahulu (contoh: UNTAG-2026-0907).')
      return
    }
    setCodeError('')
    setIsVerifying(true)
    window.setTimeout(() => {
      onVerifyTicket(cleanCode)
      setManualCode('')
      setIsVerifying(false)
    }, 450)
  }

  return (
    <div className="container section-py">
      <div className="portal-subbar">
        <div className="breadcrumb">
          Panel Pengurus / <strong>Scan QR Check-in</strong>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="input-wrap subbar-search">
            <SearchIcon size={15} />
            <input
              type="text"
              aria-label="Cari kode tiket peserta"
              placeholder="Cari kode tiket peserta.."
              value={quickSearch}
              onChange={(e) => setQuickSearch(e.target.value)}
            />
          </div>
          <span className="badge badge-amber">HIMA Teknik Informatika</span>
        </div>
      </div>

      <div className="page-header-row">
        <div>
          <h1 className="page-title">Pemindaian QR Check-in Peserta</h1>
          <p className="page-subtitle">
            Seminar Nasional AI &amp; Software Engineering • Verifikasi kode tiket sekali pakai.
          </p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn btn-outline" onClick={() => onNavigate('org-peserta')}>
            <ArrowLeftIcon size={16} />
            <span>Kembali ke Daftar Peserta</span>
          </button>
        </div>
      </div>

      <div className="cards-grid-2" style={{ alignItems: 'start' }}>
        <div className="card" style={{ padding: 'var(--space-lg)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 14 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Kamera Pemindai QR Tiket</h2>
              <p style={{ margin: 'var(--space-xs) 0 0', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
                Arahkan kamera ke QR Code pada E-Tiket mahasiswa.
              </p>
            </div>
            <span className="badge badge-green">Kamera Aktif</span>
          </div>

          <div className="scanner-viewport">
            <div className="scanner-reticle">
              <div className="scanner-laser" />
              <span className="badge badge-green" style={{ position: 'relative', zIndex: 2 }}>
                ● Siap Memindai Kode QR Tiket
              </span>
            </div>
            <div style={{ marginTop: 18, display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                type="button"
                className="btn btn-success btn-sm"
                onClick={() => onVerifyTicket('#UNTAG-2026-0902')}
              >
                Simulasi Scan Valid (Pinkan)
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                style={{ background: 'var(--color-white-10)', color: 'var(--color-on-primary)', borderColor: 'var(--color-white-40)' }}
                onClick={() => onVerifyTicket('#UNTAG-2026-0891')}
              >
                Simulasi Scan Ganda
              </button>
            </div>
          </div>

          <p style={{ margin: '0 0 18px', fontSize: 12.5, color: 'var(--color-text-muted)', textAlign: 'center' }}>
            Verifikasi diproses otomatis di server untuk mencegah check-in ganda
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <label className="form-label" htmlFor="manual-ticket-code">
              Verifikasi Cadangan (Jika Kamera Terkendala)
            </label>
            <div style={{ display: 'flex', gap: 10 }}>
              <input
                id="manual-ticket-code"
                type="text"
                disabled={isVerifying}
                className={`text-input ${codeError ? 'input-has-error' : ''}`}
                placeholder="Contoh: UNTAG-2026-0907"
                value={manualCode}
                onChange={(e) => {
                  setManualCode(e.target.value)
                  if (codeError) setCodeError('')
                }}
              />
              <button type="submit" className="btn btn-primary" disabled={isVerifying}>
                {isVerifying && <span className="btn-spinner" aria-hidden="true" />}
                <span>{isVerifying ? 'Mengirim...' : 'Verifikasi'}</span>
              </button>
            </div>
            {codeError && (
              <p className="input-error-msg" role="alert">
                <AlertCircleIcon size={15} /> {codeError}
              </p>
            )}
          </form>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card" style={{ padding: 'var(--space-lg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, marginBottom: 'var(--space-md)' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Hasil Pemindaian Terakhir</h2>
                <p style={{ margin: 'var(--space-xs) 0 0', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
                  Status validasi tiket langsung dari server.
                </p>
              </div>
              <span className={`badge ${lastScanResult.ok ? 'badge-green' : 'badge-red'}`}>
                {lastScanResult.ok ? 'Check-in Berhasil' : 'Pemindaian Ditolak'}
              </span>
            </div>

            <div
              style={{
                background: lastScanResult.ok ? 'var(--color-success-soft)' : 'var(--color-primary-soft)',
                border: `1px solid ${lastScanResult.ok ? 'var(--color-success-border)' : 'var(--color-primary-border)'}`,
                borderRadius: 'var(--radius-md)',
                padding: 'var(--space-md)',
                marginBottom: 18,
              }}
            >
              <div
                style={{
                  fontWeight: 800,
                  fontSize: 15,
                  color: lastScanResult.ok ? 'var(--color-success)' : 'var(--badge-red-text)',
                  marginBottom: 'var(--space-xs)',
                }}
              >
                {lastScanResult.headline}
              </div>
              <div style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
                {lastScanResult.subtext}
              </div>
            </div>

            <div className="form-grid-2">
              <div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Nama Peserta</div>
                <div style={{ fontWeight: 700, fontSize: 14.5 }}>{lastScanResult.name}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>NBI Mahasiswa</div>
                <div style={{ fontWeight: 700, fontSize: 14.5 }}>{lastScanResult.nbi}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Kode Tiket</div>
                <div style={{ fontWeight: 700, fontSize: 14.5 }}>{lastScanResult.ticketCode}</div>
              </div>
              <div>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Waktu Check-in</div>
                <div style={{ fontWeight: 700, fontSize: 14.5 }}>{lastScanResult.time}</div>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 'var(--space-lg)' }}>
            <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>
              Riwayat Pemindaian Sesi Ini ({checkedInCount} / 88)
            </h2>
            <p style={{ margin: 'var(--space-xs) 0 var(--space-md)', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              Memantau tiket valid maupun upaya pemindaian ganda.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {visibleLogs.length === 0 && (
                <p className="empty-note-inline">
                  {quickSearch.trim()
                    ? 'Tidak ada riwayat pemindaian yang cocok dengan pencarian.'
                    : 'Belum ada pemindaian pada sesi ini.'}
                </p>
              )}
              {visibleLogs.map((log) => (
                  <div
                    key={log.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 12,
                      paddingBottom: 12,
                      borderBottom: '1px solid var(--color-surface-subtle)',
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 700 }}>• {log.title}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--color-text-secondary)' }}>{log.desc}</div>
                    </div>
                    <span className={`badge ${log.status === 'Berhasil' ? 'badge-green' : 'badge-red'}`}>
                      {log.status}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
