import React, { useState } from 'react'
import { UserIcon, LockIcon, EyeIcon, AlertCircleIcon } from '../../components/Icons'

export default function PengelolaLoginPage({ onLoginAdmin, onLoginOrganizer }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [touched, setTouched] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [submittingRole, setSubmittingRole] = useState('') // '' | 'admin' | 'organizer'

  const trimmedEmail = email.trim()
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)
  const emailError =
    (touched.email || submitted) && !trimmedEmail
      ? 'Email resmi pengelola wajib diisi.'
      : (touched.email || submitted) && !isEmailValid
      ? 'Masukkan format email yang valid (contoh: admin.pka@untag-sby.ac.id).'
      : ''

  const passError =
    (touched.password || submitted) && password.trim().length < 4
      ? 'Kata sandi pengelola minimal 4 karakter.'
      : ''

  const isBusy = Boolean(submittingRole)

  const handleAuth = (targetRole) => {
    if (isBusy) return
    setSubmitted(true)
    setTouched({ email: true, password: true })
    if (!isEmailValid || password.trim().length < 4) return
    setSubmittingRole(targetRole)
    window.setTimeout(() => {
      setSubmittingRole('')
      if (targetRole === 'admin') {
        onLoginAdmin()
      } else {
        onLoginOrganizer()
      }
    }, 450)
  }

  return (
    <div className="auth-split">
      <section className="auth-brand-panel">
        <div className="auth-brand-content">
          <img src="/logo-untag.png" alt="Logo UNTAG Surabaya" className="auth-logo" />
          <p className="auth-brand-title">UNTAG EVENT HUB</p>
          <h1 className="auth-brand-tagline" style={{ fontSize: 22 }}>
            PORTAL ADMIN KAMPUS &amp; PENGURUS ORGANISASI
          </h1>
          <p className="auth-brand-desc">
            Portal manajemen kegiatan resmi Universitas 17 Agustus 1945 Surabaya yang dikhususkan
            bagi Administrator PKA dan pengurus organisasi yang telah mendapatkan hak akses.
            <br />
            <br />
            Seluruh proses pengajuan kegiatan, verifikasi poin SKPI, hingga validasi kehadiran
            peserta berbasis kode QR dikelola secara terpadu dan terverifikasi.
          </p>
        </div>
      </section>

      <section className="auth-form-panel">
        <div className="auth-card">
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>Masuk Portal Pengelola</h2>
          <p style={{ margin: '6px 0 24px', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
            Silakan masuk menggunakan akun resmi pengelola yang telah terdaftar.
          </p>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              handleAuth('admin')
            }}
            noValidate
          >
            <div className="form-group">
              <label className="form-label" htmlFor="pengelola-email">
                Email Pengelola / Pengurus
              </label>
              <div className={`input-wrap ${emailError ? 'has-error' : ''}`}>
                <span style={{ color: 'var(--color-text-muted)', display: 'flex' }}>
                  <UserIcon size={18} />
                </span>
                <input
                  id="pengelola-email"
                  type="email"
                  disabled={isBusy}
                  placeholder="nama.pengurus@untag-sby.ac.id"
                  value={email}
                  onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              {emailError && (
                <p className="input-error-msg" role="alert">
                  <AlertCircleIcon size={15} /> {emailError}
                </p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="pengelola-pass">
                Kata Sandi
              </label>
              <div className={`input-wrap ${passError ? 'has-error' : ''}`}>
                <span style={{ color: 'var(--color-text-muted)', display: 'flex' }}>
                  <LockIcon size={18} />
                </span>
                <input
                  id="pengelola-pass"
                  type={showPass ? 'text' : 'password'}
                  disabled={isBusy}
                  placeholder="Masukkan kata sandi pengelola"
                  value={password}
                  onBlur={() => setTouched((p) => ({ ...p, password: true }))}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  style={{ background: 'transparent', border: 'none', color: 'var(--color-text-muted)', display: 'flex', padding: 0 }}
                  aria-label="Tampilkan atau sembunyikan kata sandi"
                >
                  <EyeIcon off={!showPass} size={18} />
                </button>
              </div>
              {passError && (
                <p className="input-error-msg" role="alert">
                  <AlertCircleIcon size={15} /> {passError}
                </p>
              )}
            </div>

            <button
              type="button"
              className="btn btn-primary btn-lg btn-block"
              disabled={isBusy}
              style={{ marginTop: 8, marginBottom: 12 }}
              onClick={() => handleAuth('admin')}
            >
              {submittingRole === 'admin' && <span className="btn-spinner" aria-hidden="true" />}
              <span>{submittingRole === 'admin' ? 'Mengirim...' : 'Masuk sebagai Admin (PKA)'}</span>
            </button>

            <button
              type="button"
              className="btn btn-outline btn-lg btn-block"
              disabled={isBusy}
              onClick={() => handleAuth('organizer')}
            >
              {submittingRole === 'organizer' && <span className="btn-spinner" aria-hidden="true" />}
              <span>{submittingRole === 'organizer' ? 'Mengirim...' : 'Masuk sebagai Pengurus (HIMA/BEM)'}</span>
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
