import React, { useState } from 'react'
import { ArrowUpRightIcon, AlertCircleIcon } from '../../components/Icons'
import { SIM_UNTAG_URL } from '../../data/mockData'

export default function ProfilPage({
  student,
  completedTickets,
  upcomingTickets,
  savedCount,
  onUpdateStudent,
  onResetDemoData,
  onNavigate,
  onLogout,
}) {
  const [phone, setPhone] = useState(student.phone || '0812-3456-7890')
  const [phoneError, setPhoneError] = useState('')
  const [notifReminder, setNotifReminder] = useState(true)
  const [notifSkpi, setNotifSkpi] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [savedFlag, setSavedFlag] = useState(false)

  const totalPoints = completedTickets.reduce((s, t) => s + t.skpiPoints, 0)
  const pct = Math.min(100, Math.round((totalPoints / student.skpiTarget) * 100))

  const penalaranPts = completedTickets
    .filter((t) => t.skpiField === 'Penalaran')
    .reduce((s, t) => s + t.skpiPoints, 0)
  const minatPts = completedTickets
    .filter((t) => t.skpiField === 'Minat & Bakat')
    .reduce((s, t) => s + t.skpiPoints, 0)

  const validatePhone = (raw) => {
    const trimmed = raw.trim()
    const digits = trimmed.replace(/\D/g, '')
    if (!trimmed) {
      return 'Nomor WhatsApp aktif wajib diisi.'
    }
    if (digits.length < 9 || digits.length > 15) {
      return 'Nomor WhatsApp harus terdiri dari 9–15 digit angka (contoh: 0812-3456-7890).'
    }
    return ''
  }

  const handleSave = (e) => {
    e.preventDefault()
    if (isSubmitting) return
    const err = validatePhone(phone)
    if (err) {
      setPhoneError(err)
      return
    }
    setPhoneError('')
    setIsSubmitting(true)
    const cleanPhone = phone.trim()
    window.setTimeout(() => {
      setPhone(cleanPhone)
      onUpdateStudent({ phone: cleanPhone })
      setIsSubmitting(false)
      setSavedFlag(true)
      window.setTimeout(() => setSavedFlag(false), 2500)
    }, 450)
  }

  return (
    <div className="container section-py">
      <div style={{ marginBottom: 'var(--space-lg)' }}>
        <h1 className="page-title">Profil Mahasiswa &amp; Pengaturan</h1>
        <p className="page-subtitle">
          Kelola data kontak, preferensi pengingat jadwal, dan pantau rincian perolehan poin SKPI Anda.
        </p>
      </div>

      <div className="profile-grid">
        <aside className="card" style={{ padding: 'var(--space-lg)', textAlign: 'center' }}>
          <div className="profile-avatar-lg">{student.initials}</div>
          <h2 style={{ margin: '0 0 var(--space-xs)', fontSize: 19, fontWeight: 800 }}>{student.name}</h2>
          <p style={{ margin: '0 0 12px', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
            NBI {student.nbi} • {student.semester}
          </p>
          <span className="badge badge-green" style={{ marginBottom: 18 }}>
            Mahasiswa Aktif
          </span>

          <div style={{ textAlign: 'left', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--space-md)', marginBottom: 18 }}>
            <div className="info-kv-row">
              <span style={{ color: 'var(--color-text-muted)' }}>Program Studi</span>
              <strong style={{ textAlign: 'right' }}>{student.prodi}</strong>
            </div>
            <div className="info-kv-row">
              <span style={{ color: 'var(--color-text-muted)' }}>Tiket Aktif</span>
              <strong>{upcomingTickets.length} Acara</strong>
            </div>
            <div className="info-kv-row">
              <span style={{ color: 'var(--color-text-muted)' }}>Disimpan</span>
              <strong>{savedCount} Acara</strong>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-sm)' }}>
            <button type="button" className="btn btn-outline btn-block" onClick={() => onNavigate('riwayat')}>
              Lihat Riwayat Tiket
            </button>
            {onResetDemoData && (
              <button type="button" className="btn btn-ghost btn-block" onClick={onResetDemoData}>
                Reset Data Simulasi
              </button>
            )}
            <button type="button" className="btn btn-secondary btn-block" onClick={onLogout}>
              Keluar Akun
            </button>
          </div>
        </aside>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div className="card" style={{ padding: 'var(--space-lg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12, marginBottom: 'var(--space-md)' }}>
              <div>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Rincian Progres SKPI</h2>
                <p style={{ margin: 'var(--space-xs) 0 0', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
                  Akumulasi poin kegiatan terverifikasi menuju syarat kelulusan.
                </p>
              </div>
              <a
                href={SIM_UNTAG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                <span>Lapor ke SIMPOINT</span>
                <ArrowUpRightIcon size={14} />
              </a>
            </div>

            <div style={{ display: 'flex', alignItems: 'baseline', gap: 'var(--space-sm)', marginBottom: 10 }}>
              <span style={{ fontSize: 28, fontWeight: 800 }}>{totalPoints} Poin</span>
              <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>
                / {student.skpiTarget} Poin ({pct}%)
              </span>
            </div>
            <div className="progress-track" style={{ background: 'var(--color-surface-subtle)', marginBottom: 18 }}>
              <div className="progress-fill" style={{ width: `${pct}%` }} />
            </div>

            <div className="form-grid-2">
              <div style={{ background: 'var(--color-surface-faint)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 14 }}>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Bidang Penalaran &amp; Keilmuan</div>
                <div style={{ fontSize: 20, fontWeight: 800, marginTop: 'var(--space-xs)' }}>{penalaranPts} Poin</div>
              </div>
              <div style={{ background: 'var(--color-surface-faint)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 14 }}>
                <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Bidang Minat &amp; Bakat</div>
                <div style={{ fontSize: 20, fontWeight: 800, marginTop: 'var(--space-xs)' }}>{minatPts} Poin</div>
              </div>
            </div>
          </div>

          <div className="card" style={{ padding: 'var(--space-lg)' }}>
            <h2 style={{ margin: '0 0 6px', fontSize: 18, fontWeight: 800 }}>Informasi Kontak &amp; Notifikasi</h2>
            <p style={{ margin: '0 0 18px', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              Nama dan NBI disinkronkan dari sistem akademik kampus dan digunakan otomatis pada E-Sertifikat.
            </p>

            <form onSubmit={handleSave} noValidate>
              <div className="form-grid-2">
                <div className="form-group">
                  <label className="form-label" htmlFor="profil-email">Email Kampus</label>
                  <input id="profil-email" type="email" className="text-input" value={student.email} disabled readOnly />
                </div>
                <div className="form-group">
                  <label className="form-label" htmlFor="profil-phone">Nomor WhatsApp Aktif</label>
                  <input
                    id="profil-phone"
                    type="text"
                    disabled={isSubmitting}
                    className={`text-input ${phoneError ? 'input-has-error' : ''}`}
                    value={phone}
                    onBlur={() => setPhoneError(validatePhone(phone))}
                    onChange={(e) => {
                      setPhone(e.target.value)
                      if (phoneError) setPhoneError('')
                    }}
                  />
                  {phoneError && (
                    <p className="input-error-msg" role="alert">
                      <AlertCircleIcon size={15} /> {phoneError}
                    </p>
                  )}
                </div>
              </div>

              <div style={{ marginTop: 6, marginBottom: 18 }}>
                <label className="filter-option">
                  <input
                    type="checkbox"
                    checked={notifReminder}
                    disabled={isSubmitting}
                    onChange={(e) => setNotifReminder(e.target.checked)}
                  />
                  <span>Kirim pengingat jadwal H-1 untuk acara yang sudah didaftarkan</span>
                </label>
                <label className="filter-option">
                  <input
                    type="checkbox"
                    checked={notifSkpi}
                    disabled={isSubmitting}
                    onChange={(e) => setNotifSkpi(e.target.checked)}
                  />
                  <span>Tampilkan notifikasi saat E-Sertifikat baru tersedia dari panitia</span>
                </label>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
                  {isSubmitting && <span className="btn-spinner" aria-hidden="true" />}
                  <span>{isSubmitting ? 'Mengirim...' : 'Simpan Perubahan'}</span>
                </button>
                {savedFlag && <span className="inline-note">Perubahan profil tersimpan.</span>}
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
