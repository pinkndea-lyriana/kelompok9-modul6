import React, { useState } from 'react'
import { QRCodeVisual } from '../../components/Icons'

export default function PendaftaranPage({
  event,
  student,
  onBackToDetail,
  onCompleteRegistration,
  onGoRiwayat,
  onGoBeranda,
  onDownloadTicket,
}) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: student.name,
    nbi: student.nbi,
    prodi: student.prodi,
    email: student.email,
    agreeAttend: true,
    sendReminder: true,
  })
  const [issuedTicket, setIssuedTicket] = useState(null)

  if (!event) return null

  const canProceedStep1 =
    formData.name.trim() &&
    /^\d{10}$/.test(formData.nbi.trim()) &&
    formData.prodi.trim() &&
    formData.email.trim() &&
    formData.agreeAttend

  const handleConfirmSubmit = () => {
    const ticket = onCompleteRegistration(event, formData)
    setIssuedTicket(ticket)
    setStep(3)
  }

  return (
    <div>
      {step < 3 && (
        <header className="navbar">
          <div className="container navbar-inner">
            <div className="brand-btn" style={{ cursor: 'default' }}>
              <img src="/logo-untag.png" alt="Logo UNTAG" />
              <span>
                <span className="brand-accent">UNTAG</span> Event Hub
              </span>
            </div>
            <button type="button" className="btn btn-ghost btn-sm" onClick={onBackToDetail}>
              ← Kembali ke Detail Acara
            </button>
          </div>
        </header>
      )}

      <div className="container section-py">
        <div className="stepper" aria-label="Tahapan Pendaftaran">
          <div className={`step-item ${step === 1 ? 'active' : 'done'}`}>
            <span className="step-circle">{step > 1 ? '✓' : '1'}</span>
            <span>Data Peserta</span>
          </div>
          <span className={`step-divider ${step > 1 ? 'done' : ''}`} />
          <div className={`step-item ${step === 2 ? 'active' : step > 2 ? 'done' : ''}`}>
            <span className="step-circle">{step > 2 ? '✓' : '2'}</span>
            <span>Konfirmasi Jadwal</span>
          </div>
          <span className={`step-divider ${step > 2 ? 'done' : ''}`} />
          <div className={`step-item ${step === 3 ? 'done' : ''}`}>
            <span className="step-circle">{step === 3 ? '✓' : '3'}</span>
            <span>Terbit E-Tiket</span>
          </div>
        </div>

        {step === 1 && (
          <div className="card" style={{ maxWidth: 700, margin: '0 auto', padding: 32 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-primary)', marginBottom: 6 }}>
              LANGKAH 1 DARI 3
            </div>
            <h1 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 800 }}>Formulir Pendaftaran Peserta</h1>
            <p style={{ margin: '0 0 24px', fontSize: 14, color: 'var(--color-text-secondary)' }}>
              Pastikan Nama dan NBI sesuai untuk pencetakan E-Sertifikat SKPI.
            </p>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label">Nama Lengkap Mahasiswa</label>
                <input
                  type="text"
                  className="text-input"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Nomor Pokok Mahasiswa (NBI)</label>
                <input
                  type="text"
                  className="text-input"
                  value={formData.nbi}
                  onChange={(e) => setFormData({ ...formData, nbi: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Program Studi / Fakultas</label>
                <input
                  type="text"
                  className="text-input"
                  value={formData.prodi}
                  onChange={(e) => setFormData({ ...formData, prodi: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Email Mahasiswa Aktif</label>
                <input
                  type="email"
                  className="text-input"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
            </div>

            <label className="filter-option" style={{ marginTop: 8, marginBottom: 24 }}>
              <input
                type="checkbox"
                checked={formData.agreeAttend}
                onChange={(e) => setFormData({ ...formData, agreeAttend: e.target.checked })}
              />
              <span>Saya bersedia hadir tepat waktu mengikuti kegiatan dari awal hingga akhir.</span>
            </label>

            <div
              style={{
                borderTop: '1px solid var(--color-border)',
                paddingTop: 20,
                display: 'flex',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
              }}
            >
              <button type="button" className="btn btn-outline" onClick={onBackToDetail}>
                Kembali
              </button>
              <button
                type="button"
                className="btn btn-primary btn-lg"
                disabled={!canProceedStep1}
                onClick={() => setStep(2)}
              >
                Lanjut ke Konfirmasi →
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="card" style={{ maxWidth: 700, margin: '0 auto', padding: 32 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--color-primary)', marginBottom: 6 }}>
              LANGKAH 2 DARI 3
            </div>
            <h1 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 800 }}>Konfirmasi Jadwal &amp; Data Peserta</h1>
            <p style={{ margin: '0 0 22px', fontSize: 14, color: 'var(--color-text-secondary)' }}>
              Periksa kembali kesesuaian jadwal kegiatan sebelum menerbitkan E-Tiket Anda.
            </p>

            <div
              style={{
                background: '#fafafa',
                border: '1px solid var(--color-border)',
                borderRadius: 12,
                padding: 20,
                marginBottom: 24,
              }}
            >
              <div className="event-badges">
                <span className="badge badge-green">Terverifikasi {event.skpiPoints} Poin SKPI</span>
                <span className="badge badge-gray">{event.fee}</span>
              </div>
              <h3 style={{ margin: '0 0 14px', fontSize: 17, fontWeight: 700 }}>{event.title}</h3>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Jadwal</span>
                <strong>
                  {event.dateLabel} • {event.timeLabel}
                </strong>
              </div>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Lokasi</span>
                <strong>{event.location}</strong>
              </div>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Penyelenggara</span>
                <strong>{event.organizerShort}</strong>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
              <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>Ringkasan Data Peserta</h3>
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setStep(1)}>
                Ubah Data
              </button>
            </div>

            <div style={{ marginBottom: 20 }}>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Nama Lengkap</span>
                <strong>{formData.name}</strong>
              </div>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>NBI Mahasiswa</span>
                <strong>{formData.nbi}</strong>
              </div>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Program Studi</span>
                <strong>{formData.prodi}</strong>
              </div>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Email Aktif</span>
                <strong>{formData.email}</strong>
              </div>
            </div>

            <label className="filter-option" style={{ marginBottom: 24 }}>
              <input
                type="checkbox"
                checked={formData.sendReminder}
                onChange={(e) => setFormData({ ...formData, sendReminder: e.target.checked })}
              />
              <span>Kirim pengingat otomatis jika ada perubahan waktu dari panitia.</span>
            </label>

            <div
              style={{
                borderTop: '1px solid var(--color-border)',
                paddingTop: 20,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
              }}
            >
              <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>
                Ubah Data
              </button>
              <div style={{ textAlign: 'right' }}>
                <button type="button" className="btn btn-primary btn-lg" onClick={handleConfirmSubmit}>
                  Kirim Pendaftaran
                </button>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 6 }}>
                  E-Tiket QR langsung terbit otomatis setelah dikirim.
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 3 && issuedTicket && (
          <div style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
            <h1 style={{ margin: '0 0 8px', fontSize: 28, fontWeight: 800 }}>
              Pendaftaran Berhasil! E-Tiket Anda Telah Terbit
            </h1>
            <p style={{ margin: '0 0 28px', fontSize: 15, color: 'var(--color-text-secondary)' }}>
              Silakan unduh atau simpan E-Tiket ini untuk dipindai saat presensi kehadiran acara.
            </p>

            <div
              className="card"
              style={{
                padding: 28,
                textAlign: 'left',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 28,
                alignItems: 'center',
                marginBottom: 28,
              }}
            >
              <div
                style={{
                  background: '#f9fafb',
                  border: '1px solid var(--color-border)',
                  borderRadius: 14,
                  padding: 20,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 12,
                }}
              >
                <QRCodeVisual size={168} />
                <span className="badge badge-red" style={{ fontSize: 13 }}>
                  {issuedTicket.ticketCode}
                </span>
              </div>

              <div>
                <div className="event-badges">
                  <span className="badge badge-green">Terverifikasi {issuedTicket.skpiPoints} Poin SKPI</span>
                  <span className="badge badge-blue">Tiket Aktif</span>
                </div>
                <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 800 }}>
                  {issuedTicket.eventTitle}
                </h2>
                <div className="info-kv-row">
                  <span style={{ color: 'var(--color-text-muted)' }}>Peserta</span>
                  <strong style={{ textAlign: 'right' }}>
                    {formData.name} (NBI: {formData.nbi})
                  </strong>
                </div>
                <div className="info-kv-row">
                  <span style={{ color: 'var(--color-text-muted)' }}>Jadwal</span>
                  <strong style={{ textAlign: 'right' }}>
                    {issuedTicket.dateLabel} • {issuedTicket.timeLabel} • {issuedTicket.location}
                  </strong>
                </div>
                <div className="info-kv-row">
                  <span style={{ color: 'var(--color-text-muted)' }}>Status</span>
                  <strong style={{ color: 'var(--badge-green-text)' }}>
                    Terverifikasi {issuedTicket.skpiPoints} Poin SKPI
                  </strong>
                </div>

                <div
                  style={{
                    marginTop: 16,
                    background: '#eff6ff',
                    border: '1px solid #bfdbfe',
                    color: '#1d4ed8',
                    borderRadius: 10,
                    padding: 14,
                    fontSize: 13,
                    lineHeight: 1.55,
                  }}
                >
                  Catatan SKPI: Setelah acara selesai dan menerima E-Sertifikat, Anda dapat mengunggah
                  sertifikat tersebut ke Portal SIMPOINT kampus.
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <button type="button" className="btn btn-primary btn-lg" onClick={() => onDownloadTicket(issuedTicket)}>
                Unduh E-Tiket (PDF)
              </button>
              <button type="button" className="btn btn-outline btn-lg" onClick={onGoRiwayat}>
                Lihat Riwayat Tiket Saya
              </button>
              <button type="button" className="btn btn-ghost btn-lg" onClick={onGoBeranda}>
                Kembali ke Beranda
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
