import React, { useState } from 'react'
import { UserIcon, LockIcon, EyeIcon, GoogleIcon, CloseIcon } from '../../components/Icons'

export default function LoginPage({ onLoginSuccess, onGoPengelola }) {
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [isNbiFocused, setIsNbiFocused] = useState(false)
  const [touched, setTouched] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [passError, setPassError] = useState('')
  const [helpModal, setHelpModal] = useState(null) // 'forgot' | 'help' | null
  const [resetNbi, setResetNbi] = useState('')
  const [resetSent, setResetSent] = useState(false)

  const trimmed = identifier.trim()
  const isDigitsOnly = /^\d+$/.test(trimmed)
  const isNbiInvalid = trimmed.length > 0 && isDigitsOnly && trimmed.length !== 10
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
  const isValidIdentifier = (isDigitsOnly && trimmed.length === 10) || isEmailValid

  const showNbiError = !isNbiFocused && (touched || submitted) && isNbiInvalid
  const showRequiredError = submitted && trimmed.length === 0

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTouched(true)
    setIsNbiFocused(false)
    if (!isValidIdentifier) return
    if (password.trim().length < 4) {
      setPassError('Masukkan kata sandi minimal 4 karakter.')
      return
    }
    setPassError('')
    onLoginSuccess()
  }

  const handleResetSubmit = (e) => {
    e.preventDefault()
    if (!resetNbi.trim()) return
    setResetSent(true)
  }

  return (
    <div className="auth-split">
      <section className="auth-brand-panel">
        <div className="auth-brand-content">
          <img
            src="/logo-untag.png"
            alt="Logo Universitas 17 Agustus 1945 Surabaya"
            className="auth-logo"
          />
          <p className="auth-brand-title">UNTAG EVENT HUB</p>
          <h1 className="auth-brand-tagline">PORTAL KEGIATAN &amp; NAVIGASI SKPI</h1>
        </div>
      </section>

      <section className="auth-form-panel">
        <div className="auth-card">
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 800 }}>Selamat Datang</h2>
          <p style={{ margin: '6px 0 24px', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
            Masuk menggunakan NBI untuk mendaftar kegiatan ber-SKPI.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label className="form-label" htmlFor="nbi-input">
                NBI / Email Mahasiswa
              </label>
              <div className={`input-wrap ${showNbiError || showRequiredError ? 'has-error' : ''}`}>
                <span
                  style={{
                    color:
                      showNbiError || showRequiredError
                        ? 'var(--color-primary)'
                        : isNbiFocused
                        ? 'var(--color-focus)'
                        : 'var(--color-text-muted)',
                    display: 'flex',
                  }}
                >
                  <UserIcon size={18} />
                </span>
                <input
                  id="nbi-input"
                  type="text"
                  placeholder="Masukkan NBI atau email"
                  value={identifier}
                  onFocus={() => setIsNbiFocused(true)}
                  onChange={(e) => {
                    setIdentifier(e.target.value)
                    if (submitted) setSubmitted(false)
                  }}
                  onBlur={() => {
                    setIsNbiFocused(false)
                    if (identifier.trim().length > 0) setTouched(true)
                  }}
                />
              </div>
              {showNbiError && (
                <p className="input-error-msg" role="alert">
                  <span>▲</span> NBI harus terdiri dari 10 digit angka
                </p>
              )}
              {showRequiredError && (
                <p className="input-error-msg" role="alert">
                  <span>▲</span> Masukkan NBI (10 digit) atau email mahasiswa Anda
                </p>
              )}
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="pass-input">
                Kata Sandi
              </label>
              <div className={`input-wrap ${passError ? 'has-error' : ''}`}>
                <span style={{ color: 'var(--color-text-muted)', display: 'flex' }}>
                  <LockIcon size={18} />
                </span>
                <input
                  id="pass-input"
                  type={showPass ? 'text' : 'password'}
                  placeholder="Masukkan kata sandi"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    if (passError) setPassError('')
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((v) => !v)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--color-text-muted)',
                    display: 'flex',
                    padding: 0,
                  }}
                  aria-label="Tampilkan atau sembunyikan kata sandi"
                >
                  <EyeIcon off={!showPass} size={18} />
                </button>
              </div>
              {passError && (
                <p className="input-error-msg" role="alert">
                  <span>▲</span> {passError}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-lg btn-block"
              disabled={showNbiError}
              style={{ marginTop: 6, marginBottom: 12 }}
            >
              Masuk
            </button>

            <button
              type="button"
              className="btn btn-outline btn-lg btn-block"
              onClick={onLoginSuccess}
            >
              <GoogleIcon size={18} />
              Masuk dengan Akun Google
            </button>
          </form>

          <div
            style={{
              textAlign: 'center',
              marginTop: 18,
              fontSize: 13,
              color: 'var(--color-text-secondary)',
            }}
          >
            <button
              type="button"
              className="btn-ghost"
              style={{ color: 'var(--color-text-secondary)', fontWeight: 500, fontSize: 13 }}
              onClick={() => {
                setResetSent(false)
                setResetNbi('')
                setHelpModal('forgot')
              }}
            >
              Lupa kata sandi?
            </button>
            <span>·</span>
            <button
              type="button"
              className="btn-ghost"
              style={{ color: 'var(--color-text-secondary)', fontWeight: 500, fontSize: 13 }}
              onClick={() => setHelpModal('help')}
            >
              Butuh bantuan?
            </button>
          </div>

          <div
            style={{
              marginTop: 18,
              paddingTop: 14,
              borderTop: '1px solid var(--color-border)',
              textAlign: 'center',
            }}
          >
            <button type="button" className="btn btn-ghost btn-sm" onClick={onGoPengelola}>
              Masuk Portal Pengelola (Admin / HIMA) →
            </button>
          </div>
        </div>
      </section>

      {helpModal === 'forgot' && (
        <div className="modal-overlay" onClick={() => setHelpModal(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setHelpModal(null)}>
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 800 }}>Reset Kata Sandi Akun NBI</h2>
            <p style={{ margin: '0 0 18px', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              Masukkan NBI atau email kampus Anda untuk menerima tautan pemulihan kata sandi.
            </p>
            {resetSent ? (
              <div style={{ background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: 10, padding: 14, fontSize: 13.5, color: '#15803d', marginBottom: 18 }}>
                Tautan pemulihan telah dikirim ke email kampus terdaftar untuk <strong>{resetNbi}</strong>.
              </div>
            ) : (
              <form onSubmit={handleResetSubmit}>
                <div className="form-group">
                  <label className="form-label">NBI atau Email Kampus</label>
                  <input
                    type="text"
                    className="text-input"
                    required
                    placeholder="Contoh: 1462400170"
                    value={resetNbi}
                    onChange={(e) => setResetNbi(e.target.value)}
                  />
                </div>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                  <button type="button" className="btn btn-secondary" onClick={() => setHelpModal(null)}>
                    Batal
                  </button>
                  <button type="submit" className="btn btn-primary">
                    Kirim Tautan Reset
                  </button>
                </div>
              </form>
            )}
            {resetSent && (
              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-primary" onClick={() => setHelpModal(null)}>
                  Selesai
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {helpModal === 'help' && (
        <div className="modal-overlay" onClick={() => setHelpModal(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setHelpModal(null)}>
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 800 }}>Pusat Bantuan UNTAG Event Hub</h2>
            <p style={{ margin: '0 0 16px', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              Panduan singkat akses akun mahasiswa dan verifikasi kegiatan SKPI.
            </p>
            <div style={{ marginBottom: 18 }}>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Format Login</span>
                <strong>NBI 10 digit / email @untag-sby.ac.id</strong>
              </div>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Layanan PKA</span>
                <strong>Gedung A Lt. 1, UNTAG Surabaya</strong>
              </div>
              <div className="info-kv-row">
                <span style={{ color: 'var(--color-text-muted)' }}>Email Bantuan</span>
                <strong>helpdesk@untag-sby.ac.id</strong>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button type="button" className="btn btn-primary" onClick={() => setHelpModal(null)}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
