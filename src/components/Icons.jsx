import React from 'react'

export function SearchIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  )
}

export function MenuIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
    </svg>
  )
}

export function CloseIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

export function UserIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}

export function LockIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

export function EyeIcon({ off = false, size = 18 }) {
  if (off) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
        <line x1="2" x2="22" y1="2" y2="22" />
      </svg>
    )
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

export function GoogleIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24">
      <path fill="#EA4335" d="M12 10.2v3.9h5.5c-.2 1.3-1.5 3.8-5.5 3.8-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.3 14.6 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12s4.3 9.6 9.6 9.6c5.5 0 9.2-3.9 9.2-9.4 0-.6-.1-1.1-.2-1.6H12z" />
      <path fill="#34A853" d="M3.5 7.4l3.2 2.3C7.6 7.8 9.6 6.4 12 6.4c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.7 3.3 14.6 2.4 12 2.4 8.2 2.4 4.9 4.5 3.5 7.4z" />
      <path fill="#FBBC05" d="M12 21.6c2.5 0 4.6-.8 6.1-2.3l-2.8-2.3c-.8.5-1.8.9-3.3.9-2.5 0-4.6-1.7-5.4-4l-3.3 2.5c1.5 3.1 4.8 5.2 8.7 5.2z" />
      <path fill="#4285F4" d="M21.2 12.2c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.2-1 2.2-2.2 2.9l2.8 2.3c1.8-1.6 3.1-4.1 3.1-7.5z" />
    </svg>
  )
}

export function EventBannerIllustration({ type = 'ai', large = false }) {
  const height = large ? 300 : 170
  if (type === 'lkti') {
    return (
      <svg viewBox="0 0 440 200" width="100%" height={height} preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
        <rect width="440" height="200" fill="#FDF3E3" />
        <circle cx="360" cy="165" r="85" fill="#B45309" />
        <rect x="108" y="34" width="112" height="132" rx="14" fill="#FFFFFF" stroke="#78350F" strokeWidth="3" />
        <rect x="128" y="58" width="56" height="8" rx="4" fill="#78350F" />
        <rect x="128" y="78" width="72" height="8" rx="4" fill="#B45309" />
        <rect x="128" y="98" width="60" height="8" rx="4" fill="#D97706" />
        <rect x="128" y="122" width="46" height="16" rx="5" fill="#B40000" />
        <circle cx="290" cy="96" r="52" fill="#FFFFFF" stroke="#78350F" strokeWidth="3" />
        <path d="M274 78h32v14c0 10-7 17-16 17s-16-7-16-17V78Z" fill="#78350F" />
        <rect x="285" y="109" width="10" height="12" fill="#78350F" />
        <rect x="276" y="120" width="28" height="6" rx="3" fill="#78350F" />
      </svg>
    )
  }
  if (type === 'figma') {
    return (
      <svg viewBox="0 0 440 200" width="100%" height={height} preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
        <rect width="440" height="200" fill="#FDE8E8" />
        <rect x="52" y="28" width="194" height="148" rx="14" fill="#FFFFFF" stroke="#F3D1D1" strokeWidth="2" />
        <circle cx="72" cy="46" r="5" fill="#EF4444" />
        <circle cx="88" cy="46" r="5" fill="#F59E0B" />
        <rect x="70" y="64" width="156" height="44" rx="8" fill="#FEE2E2" />
        <rect x="70" y="120" width="72" height="40" rx="8" fill="#F3F4F6" />
        <rect x="154" y="120" width="72" height="40" rx="8" fill="#F3F4F6" />
        <rect x="272" y="42" width="114" height="120" rx="14" fill="#FFFFFF" stroke="#F3D1D1" strokeWidth="2" />
        <circle cx="300" cy="74" r="14" fill="#B40000" />
        <rect x="324" y="66" width="46" height="8" rx="4" fill="#D1D5DB" />
        <rect x="324" y="80" width="32" height="6" rx="3" fill="#E5E7EB" />
        <rect x="288" y="106" width="82" height="12" rx="6" fill="#DCFCE7" />
        <rect x="288" y="128" width="82" height="16" rx="6" fill="#B40000" />
      </svg>
    )
  }
  if (type === 'cyber') {
    return (
      <svg viewBox="0 0 440 200" width="100%" height={height} preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
        <rect width="440" height="200" fill="#DBEAFE" />
        <circle cx="62" cy="176" r="110" fill="#1D4ED8" />
        <circle cx="385" cy="172" r="90" fill="#B40000" />
        <path d="M220 28l74 28v46c0 46-32 76-74 88-42-12-74-42-74-88V56l74-28Z" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="3" />
        <rect x="202" y="96" width="36" height="30" rx="6" fill="#111827" />
        <path d="M210 96V86a10 10 0 0 1 20 0v10" fill="none" stroke="#111827" strokeWidth="4" />
        <circle cx="220" cy="111" r="3.5" fill="#FFFFFF" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 440 200" width="100%" height={height} preserveAspectRatio="xMidYMid slice" style={{ display: 'block' }}>
      <rect width="440" height="200" fill="#18181B" />
      <circle cx="70" cy="180" r="95" fill="#3F1518" />
      <circle cx="375" cy="36" r="95" fill="#B40000" />
      <line x1="125" y1="62" x2="220" y2="100" stroke="#FDE8E8" strokeWidth="2.5" />
      <line x1="125" y1="140" x2="220" y2="100" stroke="#FDE8E8" strokeWidth="2.5" />
      <line x1="315" y1="62" x2="220" y2="100" stroke="#FDE8E8" strokeWidth="2.5" />
      <line x1="315" y1="140" x2="220" y2="100" stroke="#FDE8E8" strokeWidth="2.5" />
      <line x1="125" y1="62" x2="220" y2="42" stroke="#FDE8E8" strokeWidth="2" />
      <line x1="315" y1="62" x2="220" y2="42" stroke="#FDE8E8" strokeWidth="2" />
      <line x1="125" y1="140" x2="220" y2="158" stroke="#FDE8E8" strokeWidth="2" />
      <line x1="315" y1="140" x2="220" y2="158" stroke="#FDE8E8" strokeWidth="2" />
      <circle cx="125" cy="62" r="11" fill="#FCE7F3" />
      <circle cx="125" cy="140" r="11" fill="#FCE7F3" />
      <circle cx="315" cy="62" r="11" fill="#FCE7F3" />
      <circle cx="315" cy="140" r="11" fill="#FCE7F3" />
      <circle cx="220" cy="42" r="7" fill="#B40000" />
      <circle cx="220" cy="158" r="7" fill="#B40000" />
      <circle cx="220" cy="100" r="28" fill="#B40000" stroke="#FFFFFF" strokeWidth="3.5" />
      <text x="220" y="106" textAnchor="middle" fill="#FFFFFF" fontWeight="800" fontSize="18" fontFamily="Inter, sans-serif">AI</text>
    </svg>
  )
}

export function QRCodeVisual({ size = 160 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 160 160" style={{ display: 'block' }}>
      <rect width="160" height="160" rx="10" fill="#FFFFFF" />
      {/* Corner Finders */}
      <rect x="10" y="10" width="38" height="38" rx="6" fill="none" stroke="#111827" strokeWidth="6" />
      <rect x="21" y="21" width="16" height="16" rx="2" fill="#B40000" />
      <rect x="112" y="10" width="38" height="38" rx="6" fill="none" stroke="#111827" strokeWidth="6" />
      <rect x="123" y="21" width="16" height="16" rx="2" fill="#111827" />
      <rect x="10" y="112" width="38" height="38" rx="6" fill="none" stroke="#111827" strokeWidth="6" />
      <rect x="21" y="123" width="16" height="16" rx="2" fill="#111827" />
      {/* QR Matrix Bits */}
      <rect x="60" y="12" width="12" height="12" fill="#111827" />
      <rect x="84" y="12" width="12" height="12" fill="#111827" />
      <rect x="72" y="26" width="12" height="12" fill="#B40000" />
      <rect x="96" y="34" width="10" height="14" fill="#111827" />
      <rect x="12" y="62" width="14" height="12" fill="#111827" />
      <rect x="34" y="70" width="12" height="22" fill="#111827" />
      <rect x="12" y="88" width="14" height="14" fill="#111827" />
      <rect x="112" y="64" width="14" height="12" fill="#111827" />
      <rect x="134" y="62" width="14" height="14" fill="#111827" />
      <rect x="126" y="84" width="22" height="12" fill="#111827" />
      <rect x="60" y="114" width="12" height="22" fill="#111827" />
      <rect x="80" y="116" width="16" height="14" fill="#111827" />
      <rect x="106" y="112" width="16" height="26" fill="#B40000" />
      <rect x="132" y="112" width="16" height="14" fill="#111827" />
      <rect x="132" y="134" width="16" height="14" fill="#111827" />
      <rect x="76" y="138" width="18" height="10" fill="#111827" />
      {/* Center Check Seal */}
      <rect x="61" y="61" width="38" height="38" rx="8" fill="#FEF2F2" stroke="#B40000" strokeWidth="2.5" />
      <path d="M72 80.5l5.5 5.5 11-12" fill="none" stroke="#B40000" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}


export function BookmarkIcon({ filled = false, size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
    </svg>
  )
}

export function MapPinIcon({ size = 12 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}>
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

export function FilterIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
    </svg>
  )
}

export function SlidersIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="18" x2="20" y2="18" />
      <circle cx="9" cy="6" r="2" fill="currentColor" />
      <circle cx="15" cy="12" r="2" fill="currentColor" />
      <circle cx="10" cy="18" r="2" fill="currentColor" />
    </svg>
  )
}

export function ArrowLeftIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0 }}
    >
      <path d="m12 19-7-7 7-7" />
      <path d="M19 12H5" />
    </svg>
  )
}

export function ArrowRightIcon({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0 }}
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  )
}

export function ArrowUpRightIcon({ size = 14 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0 }}
    >
      <path d="M7 17 17 7" />
      <path d="M7 7h10v10" />
    </svg>
  )
}

export function ChevronDownIcon({ size = 16, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={{ flexShrink: 0 }}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function CheckIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ flexShrink: 0 }}
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  )
}

export function AlertCircleIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className="input-error-icon"
    >
      <circle cx="8" cy="8" r="7" fill="currentColor" />
      <rect x="7.2" y="4.1" width="1.6" height="4.8" rx="0.8" fill="#ffffff" />
      <circle cx="8" cy="11.1" r="0.95" fill="#ffffff" />
    </svg>
  )
}
