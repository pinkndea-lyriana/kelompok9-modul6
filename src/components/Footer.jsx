import React from 'react'

export default function Footer({ onNavigate, onOpenSimpoint }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© 2026 UNTAG Event Hub — Universitas 17 Agustus 1945 Surabaya (Kelompok 9)</span>
        <div className="footer-links">
          <button type="button" onClick={() => onNavigate('beranda')}>
            Beranda
          </button>
          <button type="button" onClick={() => onNavigate('katalog')}>
            Katalog Acara
          </button>
          <button type="button" onClick={() => onNavigate('riwayat')}>
            Riwayat Tiket
          </button>
          <button type="button" onClick={onOpenSimpoint}>
            Portal SIMPOINT ↗
          </button>
        </div>
      </div>
    </footer>
  )
}
