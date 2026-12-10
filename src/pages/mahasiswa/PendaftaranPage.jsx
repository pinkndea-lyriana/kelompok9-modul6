import React, { useState } from 'react'
import { QRCodeVisual, ArrowLeftIcon, ArrowRightIcon , AlertCircleIcon } from '../../components/Icons'
import CustomSelect from '../../components/CustomSelect'
import {
  FAKULTAS_OPTIONS,
  FAKULTAS_PRODI_MAP,
  PRODI_OPTIONS,
  getFakultasByProdi,
} from '../../data/mockData'

function normalizeInitialAcademic(student) {
  let rawProdi = (student?.prodi || '').trim()
  let rawFakultas = (student?.fakultas || '').trim()

  // Handle legacy format e.g. 'S1 Teknik Informatika - FTEIC'
  if (rawProdi && !PRODI_OPTIONS.includes(rawProdi)) {
    const cleaned = rawProdi
      .replace(/^(S1|S2|S3|D3|D4)\s+/i, '')
      .replace(/\s+-\s+.*$/, '')
      .trim()
    if (PRODI_OPTIONS.includes(cleaned)) {
      rawProdi = cleaned
    }
  }

  // Normalize faculty name if missing short code suffix
  if (rawFakultas && !FAKULTAS_OPTIONS.includes(rawFakultas)) {
    const matched = FAKULTAS_OPTIONS.find((f) =>
      f.toLowerCase().startsWith(rawFakultas.toLowerCase())
    )
    if (matched) {
      rawFakultas = matched
    }
  }

  if (!rawFakultas && rawProdi) {
    rawFakultas = getFakultasByProdi(rawProdi)
  }

  return {
    fakultas: FAKULTAS_OPTIONS.includes(rawFakultas) ? rawFakultas : '',
    prodi: PRODI_OPTIONS.includes(rawProdi) ? rawProdi : '',
  }
}

function validateStep1(data) {
  const errors = {}
  const name = data.name.trim()
  const nbi = data.nbi.trim()
  const fakultas = data.fakultas.trim()
  const prodi = data.prodi.trim()
  const email = data.email.trim()

  if (!name) {
    errors.name = 'Nama lengkap mahasiswa wajib diisi.'
  } else if (name.length < 3) {
    errors.name = 'Nama lengkap minimal terdiri dari 3 karakter.'
  }

  if (!nbi) {
    errors.nbi = 'NBI mahasiswa wajib diisi.'
  } else if (!/^\d{10}$/.test(nbi)) {
    errors.nbi = 'NBI harus berupa 10 digit angka (contoh: 1462400170).'
  }

  if (!fakultas) {
    errors.fakultas = 'Fakultas wajib dipilih.'
  }

  if (!prodi) {
    errors.prodi = 'Program Studi wajib dipilih.'
  }

  if (!email) {
    errors.email = 'Email mahasiswa aktif wajib diisi.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Format email tidak valid (contoh: nama@untag-sby.ac.id).'
  }

  if (!data.agreeAttend) {
    errors.agreeAttend = 'Centang pernyataan kesediaan hadir terlebih dahulu.'
  }

  return errors
}

export default function PendaftaranPage({
  event,
  student,
  onBackToDetail,
  onCompleteRegistration,
  onGoRiwayat,
  onGoBeranda,
  onDownloadTicket,
}) {
  const initialAcademic = normalizeInitialAcademic(student)

  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: student.name,
    nbi: student.nbi,
    fakultas: initialAcademic.fakultas,
    prodi: initialAcademic.prodi,
    email: student.email,
    agreeAttend: true,
    sendReminder: true,
  })
  const [touched, setTouched] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [issuedTicket, setIssuedTicket] = useState(null)

  if (!event) return null

  const availableProdiOptions = formData.fakultas
    ? FAKULTAS_PRODI_MAP[formData.fakultas] || PRODI_OPTIONS
    : PRODI_OPTIONS

  const fieldErrors = validateStep1(formData)
  const isStep1Valid = Object.keys(fieldErrors).length === 0

  const markTouched = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  const handleFakultasChange = (nextFakultas) => {
    markTouched('fakultas')
    const validProdis = FAKULTAS_PRODI_MAP[nextFakultas] || []
    const keepCurrentProdi = validProdis.includes(formData.prodi)
    setFormData((prev) => ({
      ...prev,
      fakultas: nextFakultas,
      prodi: keepCurrentProdi ? prev.prodi : '',
    }))
  }

  const handleProdiChange = (nextProdi) => {
    markTouched('prodi')
    const inferredFakultas = formData.fakultas || getFakultasByProdi(nextProdi)
    setFormData((prev) => ({
      ...prev,
      fakultas: inferredFakultas,
      prodi: nextProdi,
    }))
  }

  const handleNextStep = () => {
    setTouched({
      name: true,
      nbi: true,
      fakultas: true,
      prodi: true,
      email: true,
      agreeAttend: true,
    })
    if (!isStep1Valid) return
    setFormData((prev) => ({
      ...prev,
      name: prev.name.trim(),
      nbi: prev.nbi.trim(),
      fakultas: prev.fakultas.trim(),
      prodi: prev.prodi.trim(),
      email: prev.email.trim(),
    }))
    setStep(2)
  }

  const handleConfirmSubmit = async () => {
    if (isSubmitting) return
    setIsSubmitting(true)
    setSubmitError('')
    try {
      const sanitized = {
        ...formData,
        name: formData.name.trim(),
        nbi: formData.nbi.trim(),
        fakultas: formData.fakultas.trim(),
        prodi: formData.prodi.trim(),
        email: formData.email.trim(),
      }
      const ticket = await onCompleteRegistration(event, sanitized)
      setIssuedTicket(ticket)
      setStep(3)
    } catch (err) {
      setSubmitError(err?.message || 'Gagal mengirim pendaftaran. Silakan coba lagi.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div>
      {step < 3 && (
        <header className="navbar">
          <div className="container navbar-inner">
            <div className="brand-btn" style={{ cursor: 'default' }}>
              <img src="/logo-untag-72.webp" alt="Logo UNTAG" width="34" height="34" decoding="async" />
              <span>
                <span className="brand-accent">UNTAG</span> Event Hub
              </span>
            </div>
            <button type="button" className="btn btn-ghost btn-sm reg-nav-back" onClick={onBackToDetail}>
              <ArrowLeftIcon size={15} />
              <span className="reg-back-desktop">Kembali ke Detail Acara</span>
              <span className="reg-back-mobile">Detail Acara</span>
            </button>
          </div>
        </header>
      )}

      <div className="container section-py">
        <div className="stepper" aria-label="Tahapan Pendaftaran">
          <div className={`step-item ${step === 1 ? 'active' : 'done'}`}>
            <span className="step-circle">{step > 1 ? '✓' : '1'}</span>
            <span className="step-label">Data Peserta</span>
          </div>
          <span className={`step-divider ${step > 1 ? 'done' : ''}`} />
          <div className={`step-item ${step === 2 ? 'active' : step > 2 ? 'done' : ''}`}>
            <span className="step-circle">{step > 2 ? '✓' : '2'}</span>
            <span className="step-label">Konfirmasi Jadwal</span>
          </div>
          <span className={`step-divider ${step > 2 ? 'done' : ''}`} />
          <div className={`step-item ${step === 3 ? 'done' : ''}`}>
            <span className="step-circle">{step === 3 ? '✓' : '3'}</span>
            <span className="step-label">Terbit E-Tiket</span>
          </div>
        </div>

        {step === 1 && (
          <div className="card reg-step-card">
            <div className="reg-step-kicker">LANGKAH 1 DARI 3</div>
            <h1 className="reg-step-title">Formulir Pendaftaran Peserta</h1>
            <p className="reg-step-subtitle">
              Pastikan Nama dan NBI sesuai untuk pencetakan E-Sertifikat SKPI.
            </p>

            <div className="form-grid-2">
              <div className="form-group">
                <label className="form-label" htmlFor="reg-name">Nama Lengkap Mahasiswa</label>
                <input
                  id="reg-name"
                  type="text"
                  className={`text-input ${touched.name && fieldErrors.name ? 'input-has-error' : ''}`}
                  value={formData.name}
                  onBlur={() => markTouched('name')}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                {touched.name && fieldErrors.name && (
                  <p className="input-error-msg" role="alert">
                    <AlertCircleIcon size={15} /> {fieldErrors.name}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-nbi">Nomor Pokok Mahasiswa (NBI)</label>
                <input
                  id="reg-nbi"
                  type="text"
                  inputMode="numeric"
                  maxLength={10}
                  className={`text-input ${touched.nbi && fieldErrors.nbi ? 'input-has-error' : ''}`}
                  value={formData.nbi}
                  onBlur={() => markTouched('nbi')}
                  onChange={(e) => setFormData({ ...formData, nbi: e.target.value })}
                />
                {touched.nbi && fieldErrors.nbi && (
                  <p className="input-error-msg" role="alert">
                    <AlertCircleIcon size={15} /> {fieldErrors.nbi}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-fakultas">Fakultas</label>
                <CustomSelect
                  id="reg-fakultas"
                  value={formData.fakultas}
                  onChange={handleFakultasChange}
                  options={FAKULTAS_OPTIONS}
                  placeholder="-- Pilih Fakultas --"
                  ariaLabel="Pilih Fakultas"
                  hasError={Boolean(touched.fakultas && fieldErrors.fakultas)}
                />
                {touched.fakultas && fieldErrors.fakultas && (
                  <p className="input-error-msg" role="alert">
                    <AlertCircleIcon size={15} /> {fieldErrors.fakultas}
                  </p>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="reg-prodi">Program Studi</label>
                <CustomSelect
                  id="reg-prodi"
                  value={formData.prodi}
                  onChange={handleProdiChange}
                  options={availableProdiOptions}
                  placeholder="-- Pilih Program Studi --"
                  ariaLabel="Pilih Program Studi"
                  hasError={Boolean(touched.prodi && fieldErrors.prodi)}
                />
                {touched.prodi && fieldErrors.prodi && (
                  <p className="input-error-msg" role="alert">
                    <AlertCircleIcon size={15} /> {fieldErrors.prodi}
                  </p>
                )}
              </div>

              <div className="form-group form-group-full">
                <label className="form-label" htmlFor="reg-email">Email Mahasiswa Aktif</label>
                <input
                  id="reg-email"
                  type="email"
                  className={`text-input ${touched.email && fieldErrors.email ? 'input-has-error' : ''}`}
                  value={formData.email}
                  onBlur={() => markTouched('email')}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
                {touched.email && fieldErrors.email && (
                  <p className="input-error-msg" role="alert">
                    <AlertCircleIcon size={15} /> {fieldErrors.email}
                  </p>
                )}
              </div>
            </div>

            <div style={{ marginTop: 6, marginBottom: 22 }}>
              <label className="filter-option">
                <input
                  type="checkbox"
                  checked={formData.agreeAttend}
                  onChange={(e) => {
                    markTouched('agreeAttend')
                    setFormData({ ...formData, agreeAttend: e.target.checked })
                  }}
                />
                <span>Saya bersedia hadir tepat waktu mengikuti kegiatan dari awal hingga akhir.</span>
              </label>
              {touched.agreeAttend && fieldErrors.agreeAttend && (
                <p className="input-error-msg" role="alert">
                  <AlertCircleIcon size={15} /> {fieldErrors.agreeAttend}
                </p>
              )}
            </div>

            <div className="reg-footer-bar">
              <button type="button" className="btn btn-outline" onClick={onBackToDetail}>
                Kembali
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={!isStep1Valid}
                onClick={handleNextStep}
              >
                <span>Lanjut ke Konfirmasi</span>
                <ArrowRightIcon size={16} />
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="card reg-step-card">
            <div className="reg-step-kicker">LANGKAH 2 DARI 3</div>
            <h1 className="reg-step-title">Konfirmasi Jadwal &amp; Data Peserta</h1>
            <p className="reg-step-subtitle">
              Periksa kembali rincian kegiatan dan identitas peserta sebelum menerbitkan E-Tiket.
            </p>

            <div className="reg-summary-box reg-summary-box--tinted">
              <div className="event-badges" style={{ marginBottom: 10 }}>
                <span className="badge badge-green">Terverifikasi {event.skpiPoints} Poin SKPI</span>
                <span className="badge badge-gray">{event.fee}</span>
              </div>
              <h2 className="reg-summary-event-title">{event.title}</h2>
              <div className="reg-kv-list">
                <div className="reg-kv-row">
                  <span className="reg-kv-label">Jadwal</span>
                  <span className="reg-kv-value">
                    {event.dateLabel} • <span style={{ whiteSpace: 'nowrap' }}>{event.timeLabel}</span>
                  </span>
                </div>
                <div className="reg-kv-row">
                  <span className="reg-kv-label">Lokasi</span>
                  <span className="reg-kv-value">{event.location}</span>
                </div>
                <div className="reg-kv-row">
                  <span className="reg-kv-label">Penyelenggara</span>
                  <span className="reg-kv-value">{event.organizerShort}</span>
                </div>
              </div>
            </div>

            <div className="reg-summary-box">
              <div className="reg-section-label">RINGKASAN DATA PESERTA</div>
              <div className="reg-kv-list">
                <div className="reg-kv-row">
                  <span className="reg-kv-label">Nama Lengkap</span>
                  <span className="reg-kv-value">{formData.name}</span>
                </div>
                <div className="reg-kv-row">
                  <span className="reg-kv-label">NBI Mahasiswa</span>
                  <span className="reg-kv-value">{formData.nbi}</span>
                </div>
                <div className="reg-kv-row">
                  <span className="reg-kv-label">Fakultas</span>
                  <span className="reg-kv-value">{formData.fakultas}</span>
                </div>
                <div className="reg-kv-row">
                  <span className="reg-kv-label">Program Studi</span>
                  <span className="reg-kv-value">{formData.prodi}</span>
                </div>
                <div className="reg-kv-row">
                  <span className="reg-kv-label">Email Aktif</span>
                  <span className="reg-kv-value">{formData.email}</span>
                </div>
              </div>
            </div>

            <label className="filter-option" style={{ marginBottom: 20 }}>
              <input
                type="checkbox"
                checked={formData.sendReminder}
                disabled={isSubmitting}
                onChange={(e) => setFormData({ ...formData, sendReminder: e.target.checked })}
              />
              <span>Kirim pengingat otomatis jika ada perubahan waktu dari panitia.</span>
            </label>

            {submitError && (
              <div
                role="alert"
                style={{
                  background: 'var(--color-primary-soft)',
                  border: '1px solid var(--color-primary-border)',
                  color: 'var(--badge-red-text)',
                  borderRadius: 10,
                  padding: '12px 14px',
                  fontSize: 13.5,
                  marginBottom: 18,
                }}
              >
                {submitError}
              </div>
            )}

            <div className="reg-footer-bar">
              <button
                type="button"
                className="btn btn-outline"
                disabled={isSubmitting}
                onClick={() => setStep(1)}
              >
                Ubah Data
              </button>
              <button
                type="button"
                className="btn btn-primary"
                disabled={isSubmitting}
                onClick={handleConfirmSubmit}
              >
                {isSubmitting && <span className="btn-spinner" aria-hidden="true" />}
                <span>{isSubmitting ? 'Mengirim...' : 'Kirim Pendaftaran'}</span>
              </button>
            </div>
            <p className="reg-footer-note">
              E-Tiket QR langsung terbit otomatis setelah pendaftaran dikirim.
            </p>
          </div>
        )}

        {step === 3 && issuedTicket && (
          <div style={{ maxWidth: 820, margin: '0 auto', textAlign: 'center' }}>
            <h1 style={{ margin: '0 0 var(--space-sm)', fontSize: 26, fontWeight: 800 }}>
              Pendaftaran Berhasil! E-Tiket Anda Telah Terbit
            </h1>
            <p style={{ margin: '0 0 var(--space-lg)', fontSize: 14.5, color: 'var(--color-text-secondary)' }}>
              Silakan unduh atau simpan E-Tiket ini untuk dipindai saat presensi kehadiran acara.
            </p>

            <div
              className="card"
              style={{
                padding: 'var(--space-lg)',
                textAlign: 'left',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 'var(--space-lg)',
                alignItems: 'center',
                marginBottom: 'var(--space-lg)',
              }}
            >
              <div
                style={{
                  background: 'var(--color-surface-alt)',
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
                <h2 style={{ margin: '0 0 14px', fontSize: 19, fontWeight: 800 }}>
                  {issuedTicket.eventTitle}
                </h2>
                <div className="reg-kv-list">
                  <div className="reg-kv-row">
                    <span className="reg-kv-label">Peserta</span>
                    <span className="reg-kv-value">
                      {formData.name} (NBI: {formData.nbi})
                    </span>
                  </div>
                  <div className="reg-kv-row">
                    <span className="reg-kv-label">Program Studi</span>
                    <span className="reg-kv-value">{formData.prodi}</span>
                  </div>
                  <div className="reg-kv-row">
                    <span className="reg-kv-label">Jadwal</span>
                    <span className="reg-kv-value">
                      {issuedTicket.dateLabel} • {issuedTicket.timeLabel} • {issuedTicket.location}
                    </span>
                  </div>
                  <div className="reg-kv-row">
                    <span className="reg-kv-label">Status</span>
                    <span className="reg-kv-value" style={{ color: 'var(--badge-green-text)' }}>
                      Terverifikasi {issuedTicket.skpiPoints} Poin SKPI
                    </span>
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 'var(--space-md)',
                    background: 'var(--color-info-soft)',
                    border: '1px solid var(--color-info-border)',
                    color: 'var(--badge-blue-text)',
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
