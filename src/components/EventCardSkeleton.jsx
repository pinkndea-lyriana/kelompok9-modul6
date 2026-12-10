import React from 'react'

export default function EventCardSkeleton() {
  return (
    <article className="event-card skeleton-card" aria-hidden="true">
      <div className="event-banner skeleton-shimmer" />
      <div className="event-card-body">
        <div className="event-badges event-badges-desktop">
          <span className="skeleton-pill skeleton-shimmer" style={{ width: 92 }} />
          <span className="skeleton-pill skeleton-shimmer" style={{ width: 84 }} />
        </div>
        <div className="skeleton-line skeleton-shimmer" style={{ width: '88%', height: 18, marginBottom: 'var(--space-sm)' }} />
        <div className="skeleton-line skeleton-shimmer" style={{ width: '64%', height: 13, marginBottom: 14 }} />
        <div className="event-card-actions">
          <div className="skeleton-btn skeleton-shimmer" style={{ flex: 1 }} />
          <div className="skeleton-btn skeleton-shimmer" style={{ width: 104 }} />
        </div>
      </div>
    </article>
  )
}
