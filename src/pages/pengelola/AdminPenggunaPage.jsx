import React, { useMemo, useState } from 'react'
import { SearchIcon, CloseIcon, AlertCircleIcon } from '../../components/Icons'

export default function AdminPenggunaPage({ orgs, users, onUpdateUserRole, onAddOrg }) {
  const [search, setSearch] = useState('')
  const [roleTab, setRoleTab] = useState('Semua Pengguna')
  const [editUser, setEditUser] = useState(null)
  const [nextRole, setNextRole] = useState('Penyelenggara')
  const [nextOrg, setNextOrg] = useState('HIMA Teknik Informatika')
  const [isSavingRole, setIsSavingRole] = useState(false)
  const [orgModal, setOrgModal] = useState(false)
  const [orgName, setOrgName] = useState('')
  const [orgCode, setOrgCode] = useState('')
  const [orgError, setOrgError] = useState('')
  const [isAddingOrg, setIsAddingOrg] = useState(false)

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
    if (!editUser || isSavingRole) return
    setIsSavingRole(true)
    window.setTimeout(() => {
      onUpdateUserRole(editUser.id, nextRole, nextRole === 'Mahasiswa' ? '-' : nextOrg)
      setIsSavingRole(false)
      setEditUser(null)
    }, 450)
  }

  const handleAddOrg = (e) => {
    e.preventDefault()
    if (isAddingOrg) return
    const cleanName = orgName.trim()
    if (!cleanName) {
      setOrgError('Nama organisasi wajib diisi.')
      return
    }
    if (cleanName.length < 3) {
      setOrgError('Nama organisasi minimal terdiri dari 3 karakter.')
      return
    }
    setOrgError('')
    setIsAddingOrg(true)
    window.setTimeout(() => {
      onAddOrg({
        code: (orgCode.trim() || cleanName.slice(0, 2)).toUpperCase(),
        name: cleanName,
      })
      setOrgName('')
      setOrgCode('')
      setIsAddingOrg(false)
      setOrgModal(false)
    }, 450)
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
              aria-label="Cari nama, NBI, atau email pengguna"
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
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => {
              setOrgError('')
              setOrgName('')
              setOrgCode('')
              setOrgModal(true)
            }}
          >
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
          <div style={{ display: 'flex', gap: 'var(--space-sm)', flexWrap: 'wrap' }}>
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
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={7} className="empty-note-cell">
                    Belum ada pengguna yang cocok dengan pencarian atau peran yang dipilih.
                  </td>
                </tr>
              )}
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
        <div className="modal-overlay" onClick={() => !isSavingRole && setEditUser(null)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" disabled={isSavingRole} onClick={() => setEditUser(null)} aria-label="Tutup dialog">
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 var(--space-sm)', fontSize: 20, fontWeight: 800 }}>Tetapkan Role Pengguna</h2>
            <p style={{ margin: '0 0 18px', fontSize: 13.5, color: 'var(--color-text-secondary)' }}>
              {editUser.name} ({editUser.id})
            </p>
            <form onSubmit={saveRole}>
              <div className="form-group">
                <label className="form-label" htmlFor="role-select">Role Aktif</label>
                <select
                  id="role-select"
                  className="select-input"
                  disabled={isSavingRole}
                  value={nextRole}
                  onChange={(e) => setNextRole(e.target.value)}
                >
                  <option value="Mahasiswa">Mahasiswa</option>
                  <option value="Penyelenggara">Penyelenggara</option>
                  <option value="Admin">Admin</option>
                </select>
              </div>
              {nextRole !== 'Mahasiswa' && (
                <div className="form-group">
                  <label className="form-label" htmlFor="org-select">Organisasi Terkait</label>
                  <select
                    id="org-select"
                    className="select-input"
                    disabled={isSavingRole}
                    value={nextOrg}
                    onChange={(e) => setNextOrg(e.target.value)}
                  >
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
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={isSavingRole}
                  onClick={() => setEditUser(null)}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary" disabled={isSavingRole}>
                  {isSavingRole && <span className="btn-spinner" aria-hidden="true" />}
                  <span>{isSavingRole ? 'Mengirim...' : 'Simpan Perubahan'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {orgModal && (
        <div className="modal-overlay" onClick={() => !isAddingOrg && setOrgModal(false)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" disabled={isAddingOrg} onClick={() => setOrgModal(false)} aria-label="Tutup dialog">
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 14px', fontSize: 20, fontWeight: 800 }}>Tambah Organisasi Kampus</h2>
            <form onSubmit={handleAddOrg} noValidate>
              <div className="form-group">
                <label className="form-label" htmlFor="org-name-input">Nama Organisasi</label>
                <input
                  id="org-name-input"
                  type="text"
                  disabled={isAddingOrg}
                  className={`text-input ${orgError ? 'input-has-error' : ''}`}
                  placeholder="Contoh: UKM Robotika UNTAG"
                  value={orgName}
                  onChange={(e) => {
                    setOrgName(e.target.value)
                    if (orgError) setOrgError('')
                  }}
                />
                {orgError && (
                  <p className="input-error-msg" role="alert">
                    <AlertCircleIcon size={15} /> {orgError}
                  </p>
                )}
              </div>
              <div className="form-group">
                <label className="form-label" htmlFor="org-code-input">Inisial / Kode (2-3 Huruf)</label>
                <input
                  id="org-code-input"
                  type="text"
                  disabled={isAddingOrg}
                  className="text-input"
                  maxLength={3}
                  placeholder="UR"
                  value={orgCode}
                  onChange={(e) => setOrgCode(e.target.value)}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={isAddingOrg}
                  onClick={() => setOrgModal(false)}
                >
                  Batal
                </button>
                <button type="submit" className="btn btn-primary" disabled={isAddingOrg}>
                  {isAddingOrg && <span className="btn-spinner" aria-hidden="true" />}
                  <span>{isAddingOrg ? 'Mengirim...' : 'Tambah Organisasi'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
