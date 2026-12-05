import React from 'react'
import { EventBannerIllustration, BookmarkIcon, MapPinIcon } from './Icons'

export default function EventCard({
  event,
  isSaved,
  onToggleSave,
  onViewDetail,
  showDeadline = false,
}) {
  const remaining = Math.max(0, event.quotaTotal - event.quotaFilled)
  const urgencyText =
    event.id === 'evt-lkti-2026'
      ? event.urgencyBadge
      : event.id === 'evt-cyber-2026' || event.id === 'evt-karir-2026'
      ? 'Kuota Tersedia'
      : `Sisa ${remaining} Kursi`

  const urgencyClass =
    event.urgencyTone === 'red'
      ? 'badge-red'
      : event.urgencyTone === 'blue'
      ? 'badge-blue'
      : 'badge-amber'

  return (
    <article className="event-card">
      <div className="event-banner" onClick={() => onViewDetail(event.id)}>
        <EventBannerIllustration type={event.bannerType} />
        <div className="event-banner-overlay-badges">
          {event.isSkpi && <span className="badge badge-green">{event.skpiPoints} Poin SKPI</span>}
          <span className={`badge ${urgencyClass}`}>{urgencyText}</span>
        </div>
      </div>

      <div className="event-card-body">
        <div className="event-badges event-badges-desktop">
          {event.isSkpi && <span className="badge badge-green">{event.skpiPoints} Poin SKPI</span>}
          <span className={`badge ${urgencyClass}`}>{urgencyText}</span>
        </div>

        <h3 className="event-title" onClick={() => onViewDetail(event.id)}>
          {event.shortTitle || event.title}
        </h3>

        <p className="event-meta">
          {event.organizerShort} • {event.dateLabel}
        </p>

        <div className="event-location-mobile">
          <MapPinIcon size={11} />
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{event.location}</span>
        </div>

        {showDeadline && (
          <p className="event-deadline event-deadline-desktop">
            Batas Daftar: {event.deadlineLabel}
          </p>
        )}

        {/* Desktop Actions (Figma Exact — Tersimpan tanpa centang) */}
        <div className="event-card-actions">
          <button
            type="button"
            className="btn btn-outline btn-detail"
            onClick={() => onViewDetail(event.id)}
          >
            Lihat Detail &amp; Jadwal
          </button>
          <button
            type="button"
            className={`btn ${isSaved ? 'btn-outline' : 'btn-secondary'}`}
            style={
              isSaved
                ? { background: 'var(--color-primary-soft)', minWidth: 104 }
                : { minWidth: 104 }
            }
            onClick={() => onToggleSave(event.id)}
          >
            {isSaved ? 'Tersimpan' : '+ Favorit'}
          </button>
        </div>

        {/* Mobile Compact Footer (Luarkampus 2-column box style) */}
        <div className="event-card-mobile-footer">
          <div className="event-mobile-dates">
            <div>Tanggal: {event.shortDate || event.dateLabel}</div>
            <div className="event-mobile-deadline">
              Deadline: {event.deadlineCompact || event.deadlineShort}
            </div>
          </div>
          <button
            type="button"
            className={`bookmark-btn ${isSaved ? 'saved' : ''}`}
            aria-label={isSaved ? 'Hapus dari tersimpan' : 'Simpan acara'}
            onClick={(e) => {
              e.stopPropagation()
              onToggleSave(event.id)
            }}
          >
            <BookmarkIcon filled={isSaved} size={18} />
          </button>
        </div>
      </div>
    </article>
  )
}
