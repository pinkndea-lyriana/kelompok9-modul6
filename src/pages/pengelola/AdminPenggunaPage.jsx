import React, { useMemo, useState } from 'react'
import { SearchIcon, CloseIcon } from '../../components/Icons'

export default function AdminPenggunaPage({ orgs, users, onUpdateUserRole, onAddOrg }) {
  const [search, setSearch] = useState('')
  const [roleTab, setRoleTab] = useState('Semua Pengguna')
  const [editUser, setEditUser] = useState(null)
  const [nextRole, setNextRole] = useState('Penyelenggara')
  const [nextOrg, setNextOrg] = useState('HIMA Teknik Informatika')
  const [orgModal, setOrgModal] = useState(false)
  const [orgName, setOrgName] = useState('')
  const [orgCode, setOrgCode] = useState('')

  const filteredUsers = useMemo(() => {
    const q = search.trim().toLowerCase()
    return users.filter((u) => {
      if (roleTab !== 'Semua Pengguna' && u.role !== roleTab) return false
      if (q && !`${u.name} ${u.id} ${u.email} ${u.org}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [users, roleTab, search])

  const openRoleEditor = (u) => {
    setEditUser(u)
    setNextRole(u.role)
    setNextOrg(u.org === '-' ? orgs[0]?.name || 'HIMA Teknik Informatika' : u.org)
  }

  const saveRole = (e) => {
    e.preventDefault()
    if (!editUser) return
    onUpdateUserRole(editUser.id, nextRole, nextRole === 'Mahasiswa' ? '-' : nextOrg)
    setEditUser(null)
  }

  const handleAddOrg = (e) => {
    e.preventDefault()
    if (!orgName.trim()) return
    onAddOrg({
      code: (orgCode.trim() || orgName.slice(0, 2)).toUpperCase(),
      name: orgName.trim(),
    })
    setOrgName('')
    setOrgCode('')
    setOrgModal(false)
  }

  return (
    <div className="container section-py">
      <div className="portal-subbar">
        <div className="breadcrumb">
          Panel Admin / <strong>Pengguna &amp; Organisasi</strong>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="input-wrap subbar-search">
            <SearchIcon size={15} />
            <input
              type="text"
              placeholder="Cari nama, NBI, atau email pengguna.."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <span className="badge badge-green">Akses Admin Aktif</span>
        </div>
      </div>

      <div className="page-header-row">
        <div>
          <h1 className="page-title">Manajemen Pengguna &amp; Organisasi</h1>
          <p className="page-subtitle">
            Tambahkan pengurus HIMA/BEM/UKM baru secara resmi agar setiap organisasi hanya mengakses datanya sendiri.
          </p>
        </div>
        <div className="header-actions">
          <button type="button" className="btn btn-outline" onClick={() => setOrgModal(true)}>
            + Tambah Organisasi
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => openRoleEditor(users.find((u) => u.role === 'Mahasiswa') || users[0])}
          >
            + Tetapkan Penyelenggara
          </button>
        </div>
      </div>

      <div className="kpi-grid-4">
        {orgs.map((org) => (
          <div key={org.id} className="card kpi-card">
            <div className="kpi-top">
              <span
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: 'var(--color-primary-soft)',
                  color: 'var(--color-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 13,
                  fontWeight: 800,
                }}
              >
                {org.code}
              </span>
              <span className="badge badge-green">{org.status}</span>
            </div>
            <div style={{ fontSize: 15.5, fontWeight: 800 }}>{org.name}</div>
            <div className="kpi-sub">
              {org.activeEvents} Acara Aktif • {org.managers} Pengurus
            </div>
          </div>
        ))}
      </div>

      <div className="card table-card">
        <div className="table-card-header">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['Semua Pengguna', 'Admin', 'Penyelenggara', 'Mahasiswa'].map((tab) => (
              <button
                key={tab}
                type="button"
                className={`pill-chip ${roleTab === tab ? 'active' : ''}`}
                onClick={() => setRoleTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
          <span style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
            Pengurus baru diangkat dari akun mahasiswa/staf yang terdaftar.
          </span>
        </div>

        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>Nama &amp; Email</th>
                <th>NBI / ID</th>
                <th>Role Aktif</th>
                <th>Organisasi Terkait</th>
                <th>Status Akun</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div style={{ fontWeight: 700 }}>{u.name}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>{u.email}</div>
                  </td>
                  <td>
                    <span className="mono-chip">{u.id}</span>
                  </td>
                  <td>
                    <span
                      className={`badge ${
                        u.role === 'Admin'
                          ? 'badge-red'
                          : u.role === 'Penyelenggara'
                          ? 'badge-amber'
                          : 'badge-blue'
                      }`}
                    >
                      {u.role}
                    </span>
                  </td>
                  <td>{u.org}</td>
                  <td>
                    <span className="badge badge-green">{u.status}</span>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => openRoleEditor(u)}
                    >
                      {u.role === 'Admin' ? 'Detail' : 'Ubah Role'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {editUser && (
        <div className="modal-overlay" onClick={() => setEditUser(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setEditUser(null)}>
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 8px', fontSize: 20, fontWeight: 800 }}>Tetapkan Role Pengguna</h2>
            <p style={{ margin: '0 0 18px', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              {editUser.name} ({editUser.id})
            </p>
            <form onSubmit={saveRole}>
              <div className="form-group">
                <label className="form-label">Role Aktif</label>
                <select className="select-input" value={nextRole} onChange={(e) => setNextRole(e.target.value)}>
                  <option value="Mahasiswa">Mahasiswa</option>
                  <option value="Penyelenggara">Penyelenggara</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              {nextRole !== 'Mahasiswa' && (
                <div className="form-group">
                  <label className="form-label">Organisasi Terkait</label>
                  <select className="select-input" value={nextOrg} onChange={(e) => setNextOrg(e.target.value)}>
                    <option value="PKA UNTAG Surabaya">PKA UNTAG Surabaya</option>
                    {orgs.map((o) => (
                      <option key={o.id} value={o.name}>
                        {o.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setEditUser(null)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {orgModal && (
        <div className="modal-overlay" onClick={() => setOrgModal(false)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setOrgModal(false)}>
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 800 }}>Tambah Organisasi Kampus</h2>
            <form onSubmit={handleAddOrg}>
              <div className="form-group">
                <label className="form-label">Nama Organisasi</label>
                <input
                  type="text"
                  className="text-input"
                  required
                  placeholder="Contoh: UKM Robotika UNTAG"
                  value={orgName}
                  onChange={(e) => setOrgName(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Inisial / Kode (2 Huruf)</label>
                <input
                  type="text"
                  className="text-input"
                  maxLength={3}
                  placeholder="UR"
                  value={orgCode}
                  onChange={(e) => setOrgCode(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button type="button" className="btn btn-secondary" onClick={() => setOrgModal(false)}>
                  Batal
                </button>
                <button type="submit" className="btn btn-primary">
                  Tambah Organisasi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
