import React, { useState } from 'react'
import { UserIcon, LockIcon, EyeIcon } from '../../components/Icons'

export default function PengelolaLoginPage({ onLoginAdmin, onLoginOrganizer, onBackStudent }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)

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

          <form onSubmit={(e) => { e.preventDefault(); onLoginAdmin() }}>
            <div className="form-group">
              <label className="form-label" htmlFor="pengelola-email">
                Email Pengelola / Pengurus
              </label>
              <div className="input-wrap">
                <span style={{ color: 'var(--color-text-muted)', display: 'flex' }}>
                  <UserIcon size={18} />
                </span>
                <input
                  id="pengelola-email"
                  type="email"
                  placeholder="nama.pengurus@untag-sby.ac.id"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="pengelola-pass">
                Kata Sandi
              </label>
              <div className="input-wrap">
                <span style={{ color: 'var(--color-text-muted)', display: 'flex' }}>
                  <LockIcon size={18} />
                </span>
                <input
                  id="pengelola-pass"
                  type={showPass ? 'text' : 'password'}
                  placeholder="Masukkan kata sandi pengelola"
                  value={password}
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
            </div>

            <button
              type="button"
              className="btn btn-primary btn-lg btn-block"
              style={{ marginTop: 8, marginBottom: 12 }}
              onClick={onLoginAdmin}
            >
              Masuk sebagai Admin (PKA)
            </button>

            <button
              type="button"
              className="btn btn-outline btn-lg btn-block"
              onClick={onLoginOrganizer}
            >
              Masuk sebagai Pengurus (HIMA/BEM)
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: 22 }}>
            <button type="button" className="btn btn-ghost" onClick={onBackStudent}>
              ← Kembali ke Portal Mahasiswa
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
