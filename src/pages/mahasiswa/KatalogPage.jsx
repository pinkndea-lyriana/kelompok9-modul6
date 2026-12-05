import React, { useMemo, useState } from 'react'
import EventCard from '../../components/EventCard'
import { SearchIcon, FilterIcon, CloseIcon } from '../../components/Icons'

export default function KatalogPage({
  events,
  savedIds,
  onToggleSave,
  onViewDetail,
  globalSearch,
  onGlobalSearch,
  initialMonth = 'November 2026',
}) {
  const [activeTab, setActiveTab] = useState('Semua Acara')
  const [sortBy, setSortBy] = useState('deadline')
  const [skpiFilter, setSkpiFilter] = useState('skpi')
  const [selectedCats, setSelectedCats] = useState({
    Seminar: true,
    Workshop: true,
    Lomba: true,
  })
  const [monthFilter, setMonthFilter] = useState(initialMonth)
  const [onlyAvailable, setOnlyAvailable] = useState(true)
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  const publishedEvents = useMemo(
    () => events.filter((ev) => ev.status === 'Dipublikasikan'),
    [events]
  )

  const toggleCat = (key) => {
    setSelectedCats((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const resetFilters = () => {
    setActiveTab('Semua Acara')
    setSkpiFilter('skpi')
    setSelectedCats({ Seminar: true, Workshop: true, Lomba: true })
    setMonthFilter('November 2026')
    setOnlyAvailable(true)
    if (onGlobalSearch) onGlobalSearch('')
    setMobileFilterOpen(false)
  }

  const filteredEvents = useMemo(() => {
    const q = (globalSearch || '').trim().toLowerCase()
    const list = publishedEvents.filter((ev) => {
      if (skpiFilter === 'skpi' && !ev.isSkpi) return false
      if (activeTab !== 'Semua Acara' && ev.category !== activeTab) return false
      if (!selectedCats[ev.category]) return false
      if (monthFilter !== 'Semua Bulan' && ev.month !== monthFilter) return false
      if (onlyAvailable && ev.quotaFilled >= ev.quotaTotal) return false
      if (q) {
        const hay = `${ev.title} ${ev.organizer} ${ev.category} ${ev.description} ${ev.location}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'skpi') return b.skpiPoints - a.skpiPoints
      if (sortBy === 'kuota') return (b.quotaTotal - b.quotaFilled) - (a.quotaTotal - a.quotaFilled)
      return a.deadlineOrder - b.deadlineOrder
    })
  }, [publishedEvents, skpiFilter, activeTab, selectedCats, monthFilter, onlyAvailable, globalSearch, sortBy])

  const renderFilterFields = (isDrawer = false) => (
    <>
      <div className="filter-group" style={isDrawer ? { marginTop: 8 } : undefined}>
        <p className="filter-group-title">Status SKPI</p>
        <label className="filter-option">
          <input
            type="radio"
            name={isDrawer ? 'skpi-mobile' : 'skpi-desktop'}
            checked={skpiFilter === 'skpi'}
            onChange={() => setSkpiFilter('skpi')}
          />
          <span>Hanya Kegiatan Ber-SKPI</span>
        </label>
        <label className="filter-option">
          <input
            type="radio"
            name={isDrawer ? 'skpi-mobile' : 'skpi-desktop'}
            checked={skpiFilter === 'all'}
            onChange={() => setSkpiFilter('all')}
          />
          <span>Semua Kegiatan Umum</span>
        </label>
      </div>

      <div className="filter-group">
        <p className="filter-group-title">Kategori Kegiatan</p>
        <label className="filter-option">
          <input type="checkbox" checked={selectedCats.Seminar} onChange={() => toggleCat('Seminar')} />
          <span>Seminar Nasional</span>
        </label>
        <label className="filter-option">
          <input type="checkbox" checked={selectedCats.Workshop} onChange={() => toggleCat('Workshop')} />
          <span>Workshop &amp; Pelatihan</span>
        </label>
        <label className="filter-option">
          <input type="checkbox" checked={selectedCats.Lomba} onChange={() => toggleCat('Lomba')} />
          <span>Lomba &amp; Kompetisi</span>
        </label>
      </div>

      <div className="filter-group">
        <p className="filter-group-title">Bulan Pelaksanaan</p>
        <select
          className="select-input"
          value={monthFilter}
          onChange={(e) => setMonthFilter(e.target.value)}
        >
          <option value="November 2026">November 2026</option>
          <option value="Desember 2026">Desember 2026</option>
          <option value="Semua Bulan">Semua Bulan</option>
        </select>
      </div>

      <div className="filter-group">
        <label className="filter-option">
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => setOnlyAvailable(e.target.checked)}
          />
          <span>Tampilkan yang masih ada kuota</span>
        </label>
      </div>

      <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
        <button
          type="button"
          className="btn btn-primary btn-block"
          onClick={() => {
            setActiveTab('Semua Acara')
            setMobileFilterOpen(false)
          }}
        >
          Terapkan Filter
        </button>
        <button type="button" className="btn btn-ghost btn-block" onClick={resetFilters}>
          Atur Ulang Filter
        </button>
      </div>
    </>
  )

  return (
    <div className="container section-py">
      <div className="page-header-row" style={{ marginBottom: 18 }}>
        <div>
          <h1 className="page-title">Katalog Kegiatan Kampus</h1>
          <p className="page-subtitle">
            Saring kegiatan berdasarkan status SKPI, kategori, dan bulan pelaksanaan agar sesuai jadwal kuliah.
          </p>
        </div>
      </div>

      <div className="catalog-layout">
        <aside className="card filter-sidebar desktop-filter-sidebar" aria-label="Filter Penyaringan">
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Filter Penyaringan</h2>
          {renderFilterFields(false)}
        </aside>

        <div>
          <div className="catalog-toolbar">
            <div className="catalog-pills-scroll">
              <button
                type="button"
                className="pill-chip mobile-filter-trigger"
                onClick={() => setMobileFilterOpen(true)}
              >
                <FilterIcon size={14} />
                <span>Filter</span>
              </button>
              {['Semua Acara', 'Seminar', 'Workshop', 'Lomba'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  className={`pill-chip ${activeTab === tab ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', width: '100%' }}>
              <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
                Menampilkan <strong>{filteredEvents.length}</strong> kegiatan
              </span>
              <select
                className="select-input"
                style={{ width: 'auto', padding: '6px 10px', fontSize: 12.5 }}
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Urutkan kegiatan"
              >
                <option value="deadline">Urutkan: Deadline Terdekat</option>
                <option value="skpi">Urutkan: Poin SKPI Tertinggi</option>
                <option value="kuota">Urutkan: Sisa Kuota Terbanyak</option>
              </select>
            </div>
          </div>

          {filteredEvents.length === 0 ? (
            <div className="card empty-state-card">
              <div className="empty-icon-circle">
                <SearchIcon size={28} />
              </div>
              <h2 style={{ margin: '0 0 10px', fontSize: 21, fontWeight: 800 }}>
                Tidak Ada Kegiatan yang Cocok
              </h2>
              <p style={{ margin: '0 0 22px', maxWidth: 460, fontSize: 14, color: 'var(--color-text-secondary)' }}>
                Belum ada kegiatan ber-SKPI yang sesuai dengan kombinasi filter atau kata kunci Anda.
                Coba hapus sebagian filter atau tampilkan semua kegiatan bulan ini.
              </p>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexWrap: 'wrap',
                  gap: 8,
                  padding: '10px 14px',
                  borderRadius: 10,
                  border: '1px solid var(--color-border)',
                  background: '#fafafa',
                  marginBottom: 24,
                }}
              >
                <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--color-text-muted)' }}>
                  FILTER AKTIF:
                </span>
                {globalSearch && (
                  <span className="badge badge-red">Kata kunci: &quot;{globalSearch}&quot;</span>
                )}
                <span className="badge badge-blue">Bulan: {monthFilter}</span>
                <span className="badge badge-green">
                  Status: {skpiFilter === 'skpi' ? 'Ber-SKPI' : 'Semua'}
                </span>
              </div>

              <button type="button" className="btn btn-primary btn-lg" onClick={resetFilters}>
                Reset Filter &amp; Tampilkan Semua Kegiatan
              </button>
            </div>
          ) : (
            <div className="cards-grid-2">
              {filteredEvents.map((ev) => (
                <EventCard
                  key={ev.id}
                  event={ev}
                  isSaved={savedIds.includes(ev.id)}
                  onToggleSave={onToggleSave}
                  onViewDetail={onViewDetail}
                  showDeadline
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {mobileFilterOpen && (
        <div className="modal-overlay" onClick={() => setMobileFilterOpen(false)} role="dialog" aria-modal="true">
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-close" onClick={() => setMobileFilterOpen(false)} aria-label="Tutup filter">
              <CloseIcon size={18} />
            </button>
            <h2 style={{ margin: '0 0 12px', fontSize: 18, fontWeight: 800 }}>Filter Penyaringan</h2>
            {renderFilterFields(true)}
          </div>
        </div>
      )}
    </div>
  )
}
