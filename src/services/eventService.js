const STORAGE_PREFIX = 'untag_event_hub_v8_'

export const STORAGE_KEYS = {
  events: `${STORAGE_PREFIX}events`,
  upcomingTickets: `${STORAGE_PREFIX}upcoming_tickets`,
  completedTickets: `${STORAGE_PREFIX}completed_tickets`,
  savedIds: `${STORAGE_PREFIX}saved_ids`,
  auditLogs: `${STORAGE_PREFIX}audit_logs`,
  participants: `${STORAGE_PREFIX}participants`,
  scanLogs: `${STORAGE_PREFIX}scan_logs`,
  checkedInCount: `${STORAGE_PREFIX}checked_in_count`,
  student: `${STORAGE_PREFIX}student`,
  draftEvent: `${STORAGE_PREFIX}hima_draft`,
}

// ---------------------------------------------------------------------------
// Sesi login (persisten lewat localStorage).
// Key sengaja dibuat sederhana: "user_session". Kata sandi TIDAK pernah disimpan.
// ---------------------------------------------------------------------------
export const SESSION_KEY = 'user_session'
export const SESSION_ROLES = ['student', 'admin', 'organizer']

export function loadSession() {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object' || !SESSION_ROLES.includes(parsed.role)) {
      window.localStorage.removeItem(SESSION_KEY)
      return null
    }
    return parsed
  } catch {
    return null
  }
}

export function saveSession(session) {
  try {
    window.localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  } catch {
    // Abaikan jika storage penuh / mode privat
  }
}

export function clearSession() {
  try {
    window.localStorage.removeItem(SESSION_KEY)
  } catch {
    // Abaikan
  }
}

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').trim().replace(/\/$/, '')

export function getDataSourceLabel() {
  return API_BASE_URL
    ? `REST API (${API_BASE_URL}) + localStorage`
    : 'JSON Asinkron (/data/events.json) + localStorage'
}

export function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Abaikan jika storage penuh / mode privat
  }
}

export function clearAllAppStorage() {
  try {
    Object.values(STORAGE_KEYS).forEach((k) => window.localStorage.removeItem(k))
  } catch {
    // Abaikan
  }
}

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms))
}

export async function fetchEventsAsync({ simulateError = false } = {}) {
  await wait(550)

  if (simulateError) {
    throw new Error('Simulasi gangguan koneksi server saat mengambil daftar kegiatan.')
  }

  const endpoint = API_BASE_URL ? `${API_BASE_URL}/events` : '/data/events.json'
  const response = await fetch(endpoint, {
    headers: { Accept: 'application/json' },
  })

  if (!response.ok) {
    throw new Error(`Gagal memuat data kegiatan (HTTP ${response.status}).`)
  }

  const remoteEvents = await response.json()
  if (!Array.isArray(remoteEvents)) {
    throw new Error('Format data kegiatan dari server tidak valid.')
  }

  const storedEvents = loadFromStorage(STORAGE_KEYS.events, null)
  if (Array.isArray(storedEvents) && storedEvents.length > 0) {
    const storedMap = new Map(storedEvents.map((item) => [item.id, item]))
    const merged = remoteEvents.map((ev) => storedMap.get(ev.id) || ev)
    storedEvents.forEach((ev) => {
      if (!remoteEvents.some((r) => r.id === ev.id)) {
        merged.unshift(ev)
      }
    })
    saveToStorage(STORAGE_KEYS.events, merged)
    return merged
  }

  saveToStorage(STORAGE_KEYS.events, remoteEvents)
  return remoteEvents
}

export async function postRegistrationAsync(payload) {
  await wait(650)

  if (API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/registrations`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!response.ok) {
      throw new Error(`Gagal mengirim pendaftaran ke server (HTTP ${response.status}).`)
    }
    return await response.json()
  }

  return { ok: true, savedAt: new Date().toISOString(), ...payload }
}

export async function postHimaEventAsync(payload) {
  await wait(650)

  if (API_BASE_URL) {
    const response = await fetch(`${API_BASE_URL}/events`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!response.ok) {
      throw new Error(`Gagal mengirim pengajuan acara ke server (HTTP ${response.status}).`)
    }
    return await response.json()
  }

  return { ok: true, createdAt: new Date().toISOString(), ...payload }
}
