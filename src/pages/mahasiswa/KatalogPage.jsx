import React, { useMemo, useState } from 'react'
import EventCard from '../../components/EventCard'
import EventCardSkeleton from '../../components/EventCardSkeleton'
import { SearchIcon, SlidersIcon, CloseIcon } from '../../components/Icons'
import CustomSelect from '../../components/CustomSelect'

export default function KatalogPage({
  events,
  isLoadingEvents,
  eventsError,
  onRetryLoad,
  savedIds,
  registeredIds = [],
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

  const hasCustomFilter =
    skpiFilter !== 'skpi' ||
    !selectedCats.Seminar ||
    !selectedCats.Workshop ||
    !selectedCats.Lomba ||
    monthFilter !== 'November 2026' ||
    !onlyAvailable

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
      <div className="filter-group" style={isDrawer ? { marginTop: 'var(--space-xs)' } : undefined}>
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
        <CustomSelect
          value={monthFilter}
          onChange={setMonthFilter}
          ariaLabel="Pilih bulan pelaksanaan"
          options={[
            { value: 'November 2026', label: 'November 2026' },
            { value: 'Desember 2026', label: 'Desember 2026' },
            { value: 'Semua Bulan', label: 'Semua Bulan' },
          ]}
        />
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
    </>
  )

  return (
    <div className="container section-py">
      <div className="catalog-header-row">
        <div style={{ minWidth: 0 }}>
          <h1 className="page-title">Katalog Kegiatan Kampus</h1>
          <p className="page-subtitle">
            Saring kegiatan berdasarkan status SKPI, kategori, dan bulan pelaksanaan agar sesuai jadwal kuliah.
          </p>
        </div>

        <button
          type="button"
          className={`mobile-filter-icon-btn ${hasCustomFilter ? 'has-active' : ''}`}
          aria-label="Buka sidebar filter"
          title="Filter Penyaringan"
          onClick={() => setMobileFilterOpen(true)}
        >
          <SlidersIcon size={18} />
          {hasCustomFilter && <span className="filter-active-dot" />}
        </button>
      </div>

      <div className="catalog-layout">
        <aside className="card filter-sidebar desktop-filter-sidebar" aria-label="Filter Penyaringan">
          <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Filter Penyaringan</h2>
          {renderFilterFields(false)}
          <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={() => setActiveTab('Semua Acara')}
            >
              Terapkan Filter
            </button>
            <button type="button" className="btn btn-ghost btn-block" onClick={resetFilters}>
              Atur Ulang Filter
            </button>
          </div>
        </aside>

        <div className="catalog-main">
          <div className="catalog-toolbar">
            <div className="catalog-pills-scroll">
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

            <div className="catalog-meta-row">
              <span className="catalog-count-text">
                {isLoadingEvents ? (
                  'Memuat katalog...'
                ) : (
                  <>
                    Menampilkan <strong>{filteredEvents.length}</strong> kegiatan
                  </>
                )}
              </span>
              <CustomSelect
                variant="compact"
                align="right"
                value={sortBy}
                onChange={setSortBy}
                ariaLabel="Urutkan kegiatan"
                options={[
                  { value: 'deadline', label: 'Deadline Terdekat' },
                  { value: 'skpi', label: 'Poin SKPI Tertinggi' },
                  { value: 'kuota', label: 'Sisa Kuota Terbanyak' },
                ]}
              />
            </div>
          </div>

          {isLoadingEvents ? (
            <div className="cards-grid-2" role="status" aria-busy="true" aria-label="Memuat daftar katalog kegiatan">
              <EventCardSkeleton />
              <EventCardSkeleton />
              <EventCardSkeleton />
              <EventCardSkeleton />
            </div>
          ) : eventsError ? (
            <div className="card error-state-card" role="alert">
              <div className="error-icon-circle">!</div>
              <h2 style={{ margin: '0 0 var(--space-sm)', fontSize: 20, fontWeight: 800 }}>
                Gagal Memuat Data Katalog
              </h2>
              <p style={{ margin: '0 0 20px', maxWidth: 440, fontSize: 14, color: 'var(--color-text-secondary)' }}>
                {eventsError}
              </p>
              <button type="button" className="btn btn-primary" onClick={onRetryLoad}>
                Coba Lagi
              </button>
            </div>
          ) : filteredEvents.length === 0 ? (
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
                  gap: 'var(--space-sm)',
                  padding: '10px 14px',
                  borderRadius: 10,
                  border: '1px solid var(--color-border)',
                  background: 'var(--color-surface-faint)',
                  marginBottom: 'var(--space-lg)',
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
                  isRegistered={registeredIds.includes(ev.id)}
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
        <div
          className="filter-drawer-backdrop"
          onClick={() => setMobileFilterOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Sidebar Filter Penyaringan"
        >
          <aside className="filter-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <h2 style={{ margin: 0, fontSize: 17, fontWeight: 800 }}>Filter Penyaringan</h2>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Tutup sidebar filter"
              >
                <CloseIcon size={18} />
              </button>
            </div>

            <div className="filter-drawer-body">{renderFilterFields(true)}</div>

            <div className="filter-drawer-footer">
              <button type="button" className="btn btn-secondary" onClick={resetFilters}>
                Atur Ulang
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setActiveTab('Semua Acara')
                  setMobileFilterOpen(false)
                }}
              >
                Terapkan Filter
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  )
}
