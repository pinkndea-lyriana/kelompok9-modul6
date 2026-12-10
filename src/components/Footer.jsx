import React from 'react'
import { ArrowUpRightIcon } from './Icons'
import { SIM_UNTAG_URL } from '../data/mockData'

export default function Footer({ onNavigate }) {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>© 2026 UNTAG Event Hub - Universitas 17 Agustus 1945 Surabaya</span>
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
          <a
            href={SIM_UNTAG_URL}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-xs)' }}
          >
            <span>Portal SIMPOINT</span>
            <ArrowUpRightIcon size={13} />
          </a>
        </div>
      </div>
    </footer>
  )
}
