import React, { useEffect, useState } from 'react'
import {
  CURRENT_STUDENT,
  INITIAL_EVENTS,
  INITIAL_UPCOMING_TICKETS,
  INITIAL_COMPLETED_TICKETS,
  INITIAL_ORGS,
  INITIAL_USERS,
  INITIAL_AUDIT_LOGS,
  INITIAL_PARTICIPANTS,
  INITIAL_SCAN_LOGS,
} from './data/mockData'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import QRModal from './components/QRModal'
import TicketPrintModal from './components/TicketPrintModal'
import LoginPage from './pages/mahasiswa/LoginPage'
import BerandaPage from './pages/mahasiswa/BerandaPage'
import KatalogPage from './pages/mahasiswa/KatalogPage'
import DetailAcaraPage from './pages/mahasiswa/DetailAcaraPage'
import PendaftaranPage from './pages/mahasiswa/PendaftaranPage'
import RiwayatTiketPage from './pages/mahasiswa/RiwayatTiketPage'
import ProfilPage from './pages/mahasiswa/ProfilPage'
import PengelolaLoginPage from './pages/pengelola/PengelolaLoginPage'
import AdminDashboardPage from './pages/pengelola/AdminDashboardPage'
import AdminPenggunaPage from './pages/pengelola/AdminPenggunaPage'
import AdminMonitoringPage from './pages/pengelola/AdminMonitoringPage'
import OrgKelolaAcaraPage from './pages/pengelola/OrgKelolaAcaraPage'
import OrgPesertaPage from './pages/pengelola/OrgPesertaPage'
import OrgScanQRPage from './pages/pengelola/OrgScanQRPage'

function downloadCsvFile(filename, rows) {
  const csv = rows.map((r) => r.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(',')).join('\n')
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

function isPengelolaRoute() {
  const path = window.location.pathname.toLowerCase()
  const hash = window.location.hash.toLowerCase()
  return (
    path.startsWith('/pengelola') ||
    path.startsWith('/admin') ||
    hash.startsWith('#/pengelola') ||
    hash.startsWith('#/admin')
  )
}

export default function App() {
  const [page, setPage] = useState(() =>
    isPengelolaRoute() ? 'pengelola-login' : 'login'
  )
  const [student, setStudent] = useState(CURRENT_STUDENT)
  const [events, setEvents] = useState(INITIAL_EVENTS)
  const [savedIds, setSavedIds] = useState(['evt-figma-2026', 'evt-lkti-2026'])
  const [upcomingTickets, setUpcomingTickets] = useState(INITIAL_UPCOMING_TICKETS)
  const [completedTickets, setCompletedTickets] = useState(INITIAL_COMPLETED_TICKETS)
  const [selectedEventId, setSelectedEventId] = useState('evt-ai-2026')
  const [qrTicket, setQrTicket] = useState(null)
  const [printTicket, setPrintTicket] = useState(null)
  const [globalSearch, setGlobalSearch] = useState('')
  const [catalogMonth, setCatalogMonth] = useState('November 2026')

  // Portal Pengelola states
  const [orgs, setOrgs] = useState(INITIAL_ORGS)
  const [users, setUsers] = useState(INITIAL_USERS)
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS)
  const [participants, setParticipants] = useState(INITIAL_PARTICIPANTS)
  const [scanLogs, setScanLogs] = useState(INITIAL_SCAN_LOGS)
  const [checkedInCount, setCheckedInCount] = useState(64)
  const [aiDriveLink, setAiDriveLink] = useState('https://drive.google.com/drive/folders/untag-ai-2026')
  const [lastScanResult, setLastScanResult] = useState({
    ok: true,
    headline: 'Tiket Valid, Kehadiran Tercatat',
    subtext: 'Token otomatis dinonaktifkan agar tidak dapat dipindai ulang.',
    name: 'Evania Junia Amanda',
    nbi: '1462400170',
    ticketCode: '#UNTAG-2026-0891',
    time: '08.45 WIB',
  })

  useEffect(() => {
    const syncRoute = () => {
      setPage(isPengelolaRoute() ? 'pengelola-login' : 'login')
    }
    window.addEventListener('hashchange', syncRoute)
    window.addEventListener('popstate', syncRoute)
    return () => {
      window.removeEventListener('hashchange', syncRoute)
      window.removeEventListener('popstate', syncRoute)
    }
  }, [])

  const navigate = (nextPage) => {
    if (nextPage === 'pengelola-login') {
      window.history.replaceState(null, '', '#/pengelola')
    } else if (nextPage === 'login' && isPengelolaRoute()) {
      window.history.replaceState(null, '', '/')
    }
    setPage(nextPage)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const toggleSave = (eventId) => {
    setSavedIds((prev) =>
      prev.includes(eventId) ? prev.filter((id) => id !== eventId) : [...prev, eventId]
    )
  }

  const viewDetail = (eventId) => {
    setSelectedEventId(eventId)
    navigate('detail')
  }

  const startRegister = (eventId) => {
    setSelectedEventId(eventId)
    navigate('pendaftaran')
  }

  const completeRegistration = (event) => {
    const existing = upcomingTickets.find((t) => t.eventId === event.id)
    if (existing) return existing

    const ticketCode =
      event.id === 'evt-ai-2026'
        ? '#UNTAG-2026-0891'
        : `#UNTAG-2026-${Math.floor(1000 + Math.random() * 8999)}`

    const newTicket = {
      ticketCode,
      eventId: event.id,
      eventTitle: event.fullCardTitle || event.title,
      shortEventTitle: event.shortTitle || event.title,
      dateLabel: event.dateLabel,
      timeLabel: event.timeLabel.split('–')[0] + ' WIB',
      location: event.location,
      skpiPoints: event.skpiPoints,
      statusBadge: 'Terdaftar',
      statusTone: 'blue',
    }

    setUpcomingTickets((prev) => [newTicket, ...prev])
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === event.id
          ? { ...ev, quotaFilled: Math.min(ev.quotaTotal, ev.quotaFilled + 1) }
          : ev
      )
    )
    return newTicket
  }


  // Admin actions
  const approveEvent = (eventId) => {
    const target = events.find((e) => e.id === eventId)
    setEvents((prev) =>
      prev.map((ev) => (ev.id === eventId ? { ...ev, status: 'Dipublikasikan' } : ev))
    )
    if (target) {
      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          time: 'Baru saja',
          shortTime: 'Baru saja',
          actor: 'Admin PKA',
          actorRole: 'Admin',
          action: 'Persetujuan Acara',
          dashboardTitle: 'Persetujuan Acara Disimpan',
          dashboardDesc: `${target.shortTitle} • oleh Admin PKA`,
          target: target.id,
          detail: `Menyetujui publikasi acara & verifikasi ${target.skpiPoints} poin SKPI.`,
          tone: 'green',
        },
        ...prev,
      ])
    }
  }

  const rejectEvent = (eventId, reason) => {
    const target = events.find((e) => e.id === eventId)
    setEvents((prev) =>
      prev.map((ev) =>
        ev.id === eventId ? { ...ev, status: 'Ditolak', rejectionReason: reason } : ev
      )
    )
    if (target) {
      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          time: 'Baru saja',
          shortTime: 'Baru saja',
          actor: 'Admin PKA',
          actorRole: 'Admin',
          action: 'Penolakan Acara',
          dashboardTitle: 'Pengajuan Acara Ditolak',
          dashboardDesc: `Alasan: ${reason}`,
          target: target.id,
          detail: reason,
          tone: 'red',
        },
        ...prev,
      ])
    }
  }

  const addOfficialEvent = (data) => {
    const id = `evt-pka-${Date.now().toString().slice(-4)}`
    const created = {
      id,
      title: data.title,
      shortTitle: data.title,
      fullCardTitle: data.title,
      organizer: data.organizer,
      organizerShort: data.organizer,
      category: 'Seminar',
      categoryLabel: 'Seminar Nasional',
      mode: 'Seminar Luring (Tatap Muka)',
      dateLabel: data.dateLabel,
      shortDate: data.dateLabel,
      timeLabel: '09.00–12.00 WIB',
      month: 'Desember 2026',
      deadlineLabel: '10 Des 2026 • 23.59 WIB',
      deadlineShort: '10 Des 2026 (23.59 WIB)',
      deadlineCompact: '10 Des 2026',
      deadlineOrder: 10,
      location: data.location,
      skpiPoints: Number(data.skpiPoints) || 15,
      skpiField: 'Penalaran',
      isSkpi: Number(data.skpiPoints) > 0,
      quotaTotal: Number(data.quotaTotal) || 100,
      quotaFilled: 0,
      urgencyBadge: 'Kuota Tersedia',
      urgencyTone: 'blue',
      fee: 'Rp 0 (Gratis)',
      facility: 'E-Sertifikat Ber-SKPI',
      bannerType: 'ai',
      status: 'Dipublikasikan',
      submittedDate: 'Hari ini',
      description: 'Kegiatan resmi Universitas 17 Agustus 1945 Surabaya yang dikelola langsung oleh PKA.',
      terms: ['Terbuka untuk seluruh mahasiswa aktif UNTAG Surabaya (wajib NBI 10 digit).'],
    }
    setEvents((prev) => [created, ...prev])
  }

  const updateUserRole = (userId, nextRole, nextOrg) => {
    const target = users.find((u) => u.id === userId)
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role: nextRole, org: nextOrg } : u))
    )
    if (target) {
      setAuditLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          time: 'Baru saja',
          shortTime: 'Baru saja',
          actor: 'Admin PKA',
          actorRole: 'Admin',
          action: 'Penetapan Role',
          dashboardTitle: 'Penetapan Role Pengguna',
          dashboardDesc: `${target.name} → ${nextRole} (${nextOrg})`,
          target: userId,
          detail: `Mengubah role ${target.name} menjadi ${nextRole} pada ${nextOrg}.`,
          tone: 'amber',
        },
        ...prev,
      ])
    }
  }

  const addOrg = ({ code, name }) => {
    setOrgs((prev) => [
      ...prev,
      { id: `org-${Date.now()}`, code, name, activeEvents: 0, managers: 1, status: 'Aktif' },
    ])
  }

  // Organizer actions
  const submitHimaEvent = (form) => {
    const id = `evt-hima-${Date.now().toString().slice(-4)}`
    const [datePart, locPart] = (form.scheduleLocation || 'Sabtu, 5 Des 2026 • Gedung Q Lt. 3').split('•')
    const created = {
      id,
      title: form.title,
      shortTitle: form.title,
      fullCardTitle: form.title,
      organizer: 'HIMA Teknik Informatika',
      organizerShort: 'HIMA Teknik Informatika',
      category: 'Workshop',
      categoryLabel: 'Workshop & Pelatihan',
      mode: 'Pelatihan Luring',
      dateLabel: (datePart || 'Sabtu, 5 Des 2026').trim(),
      shortDate: (datePart || '5 Des 2026').trim(),
      timeLabel: '09.00–13.00 WIB',
      month: 'Desember 2026',
      deadlineLabel: '3 Des 2026 • 23.59 WIB',
      deadlineShort: '3 Des 2026 (23.59 WIB)',
      deadlineCompact: '3 Des 2026',
      deadlineOrder: 12,
      location: (locPart || 'Gedung Q Lt. 3').trim(),
      skpiPoints: 10,
      skpiField: 'Penalaran',
      isSkpi: true,
      quotaTotal: 80,
      quotaFilled: 0,
      urgencyBadge: 'Menunggu',
      urgencyTone: 'amber',
      fee: 'Rp 0 (Gratis)',
      facility: 'E-Sertifikat Ber-SKPI',
      bannerType: 'ai',
      status: 'Menunggu',
      submittedDate: 'Hari ini',
      waLink: form.waLink,
      driveLink: form.driveLink,
      description: 'Pengajuan kegiatan baru dari HIMA Teknik Informatika.',
      terms: ['Terbuka untuk seluruh mahasiswa aktif UNTAG Surabaya (wajib NBI 10 digit).'],
    }
    setEvents((prev) => [created, ...prev])
  }

  const manualParticipantStatus = (ticketCode, newStatus, reason) => {
    const now = '15 Nov 2026, 09.10 WIB'
    setParticipants((prev) =>
      prev.map((p) =>
        p.ticketCode === ticketCode
          ? {
              ...p,
              status: newStatus,
              checkInTime: newStatus.startsWith('Hadir') ? now : `Batal (${reason})`,
              history: [`${now} — Diubah ke ${newStatus}. Alasan: ${reason}`, ...p.history],
            }
          : p
      )
    )
    if (newStatus.startsWith('Hadir')) setCheckedInCount((c) => c + 1)
  }

  const verifyTicketScan = (rawCode) => {
    const normalized = rawCode.startsWith('#') ? rawCode.toUpperCase() : `#${rawCode.toUpperCase()}`
    const person = participants.find((p) => p.ticketCode.toUpperCase() === normalized)

    if (!person) {
      setLastScanResult({
        ok: false,
        headline: 'Tiket Tidak Ditemukan',
        subtext: `Kode ${normalized} tidak terdaftar pada Seminar Nasional AI & Software Engineering.`,
        name: '-',
        nbi: '-',
        ticketCode: normalized,
        time: '-',
      })
      setScanLogs((prev) => [
        {
          id: `scan-${Date.now()}`,
          title: `Pemindaian Ditolak (${normalized})`,
          desc: 'Alasan: Kode tiket tidak ditemukan dalam daftar peserta acara',
          status: 'Ditolak',
        },
        ...prev,
      ])
      return
    }

    if (person.status.startsWith('Hadir')) {
      setLastScanResult({
        ok: false,
        headline: 'Pemindaian Ditolak — Check-in Ganda',
        subtext: `Kode QR sudah pernah dipindai pada ${person.checkInTime}.`,
        name: person.name,
        nbi: person.nbi,
        ticketCode: person.ticketCode,
        time: person.checkInTime,
      })
      setScanLogs((prev) => [
        {
          id: `scan-${Date.now()}`,
          title: `Pemindaian Ditolak (${person.ticketCode})`,
          desc: `Alasan: Kode QR sudah pernah dipindai (${person.checkInTime})`,
          status: 'Ditolak',
        },
        ...prev,
      ])
      return
    }

    const nowTime = '09.12 WIB'
    setParticipants((prev) =>
      prev.map((p) =>
        p.ticketCode === person.ticketCode
          ? {
              ...p,
              status: 'Hadir (QR)',
              checkInTime: `15 Nov 2026, ${nowTime}`,
              history: [`15 Nov 2026, ${nowTime} — Check-in QR berhasil oleh Rania Maharani`, ...p.history],
            }
          : p
      )
    )
    setCheckedInCount((c) => c + 1)
    setLastScanResult({
      ok: true,
      headline: 'Tiket Valid, Kehadiran Tercatat',
      subtext: 'Token otomatis dinonaktifkan agar tidak dapat dipindai ulang.',
      name: person.name,
      nbi: person.nbi,
      ticketCode: person.ticketCode,
      time: nowTime,
    })
    setScanLogs((prev) => [
      {
        id: `scan-${Date.now()}`,
        title: `${person.name} (${person.ticketCode})`,
        desc: 'Status kehadiran: Terdaftar → Hadir',
        status: 'Berhasil',
      },
      ...prev,
    ])
  }

  const selectedEvent = events.find((e) => e.id === selectedEventId) || events[1]
  const completedPoints = completedTickets.reduce((s, t) => s + t.skpiPoints, 0)
  const pendingAdminCount = events.filter((e) => e.status === 'Menunggu').length

  const isAuthPage = page === 'login' || page === 'pengelola-login'
  const isRegistrationStep = page === 'pendaftaran'
  const portal = page.startsWith('admin-')
    ? 'admin'
    : page.startsWith('org-')
    ? 'organizer'
    : 'student'

  return (
    <div className="app-shell">
      {!isAuthPage && !isRegistrationStep && (
        <Navbar
          portal={portal}
          currentPage={page}
          onNavigate={navigate}
          onLogout={() => navigate(portal === 'student' ? 'login' : 'pengelola-login')}
          pendingCount={pendingAdminCount}
          globalSearch={globalSearch}
          onGlobalSearch={setGlobalSearch}
          student={student}
        />
      )}

      <main className="app-main">
        {page === 'login' && (
          <LoginPage
            onLoginSuccess={() => navigate('beranda')}
          />
        )}

        {page === 'pengelola-login' && (
          <PengelolaLoginPage
            onLoginAdmin={() => navigate('admin-dashboard')}
            onLoginOrganizer={() => navigate('org-kelola')}
          />
        )}

        {page === 'beranda' && (
          <BerandaPage
            events={events}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onViewDetail={viewDetail}
            onSearchToCatalog={(kw, m) => {
              setGlobalSearch(kw)
              setCatalogMonth(m)
              navigate('katalog')
            }}
            onNavigate={navigate}
            completedPoints={completedPoints}
            targetPoints={student.skpiTarget}
          />
        )}

        {page === 'katalog' && (
          <KatalogPage
            events={events}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onViewDetail={viewDetail}
            globalSearch={globalSearch}
            onGlobalSearch={setGlobalSearch}
            initialMonth={catalogMonth}
          />
        )}

        {page === 'detail' && (
          <DetailAcaraPage
            event={selectedEvent}
            isSaved={savedIds.includes(selectedEvent.id)}
            isRegistered={upcomingTickets.some((t) => t.eventId === selectedEvent.id)}
            onToggleSave={toggleSave}
            onBack={() => navigate('katalog')}
            onStartRegister={startRegister}
            onGoRiwayat={() => navigate('riwayat')}
          />
        )}

        {page === 'pendaftaran' && (
          <PendaftaranPage
            event={selectedEvent}
            student={student}
            onBackToDetail={() => navigate('detail')}
            onCompleteRegistration={completeRegistration}
            onGoRiwayat={() => navigate('riwayat')}
            onGoBeranda={() => navigate('beranda')}
            onDownloadTicket={(t) => setPrintTicket(t)}
          />
        )}

        {page === 'riwayat' && (
          <RiwayatTiketPage
            upcomingTickets={upcomingTickets}
            completedTickets={completedTickets}
            savedEvents={events.filter((e) => savedIds.includes(e.id))}
            student={student}
            onOpenQR={(t) => setQrTicket(t)}
            onViewDetail={viewDetail}
            onToggleSave={toggleSave}
          />
        )}

        {page === 'profil' && (
          <ProfilPage
            student={student}
            completedTickets={completedTickets}
            upcomingTickets={upcomingTickets}
            savedCount={savedIds.length}
            onUpdateStudent={(patch) => setStudent((prev) => ({ ...prev, ...patch }))}
            onNavigate={navigate}
            onLogout={() => navigate('login')}
          />
        )}

        {page === 'admin-dashboard' && (
          <AdminDashboardPage
            events={events}
            auditLogs={auditLogs}
            onApproveEvent={approveEvent}
            onRejectEvent={rejectEvent}
            onAddOfficialEvent={addOfficialEvent}
            onExportCsv={() => {
              downloadCsvFile('rekap-acara-untag-event-hub.csv', [
                ['ID', 'Judul', 'Organisasi', 'Jadwal', 'SKPI', 'Kuota', 'Status'],
                ...events.map((e) => [
                  e.id,
                  e.title,
                  e.organizerShort,
                  e.dateLabel,
                  e.skpiPoints,
                  `${e.quotaFilled}/${e.quotaTotal}`,
                  e.status,
                ]),
              ])
            }}
            onNavigate={navigate}
          />
        )}

        {page === 'admin-pengguna' && (
          <AdminPenggunaPage
            orgs={orgs}
            users={users}
            onUpdateUserRole={updateUserRole}
            onAddOrg={addOrg}
          />
        )}

        {page === 'admin-monitoring' && (
          <AdminMonitoringPage
            events={events}
            auditLogs={auditLogs}
            onApproveEvent={approveEvent}
            onExportAuditCsv={() => {
              downloadCsvFile('audit-log-untag-event-hub.csv', [
                ['Waktu', 'Aktor', 'Role', 'Aksi', 'Target', 'Keterangan'],
                ...auditLogs.map((l) => [l.time, l.actor, l.actorRole, l.action, l.target, l.detail]),
              ])
            }}
          />
        )}

        {page === 'org-kelola' && (
          <OrgKelolaAcaraPage
            events={events}
            checkedInCount={checkedInCount}
            onSubmitNewEvent={submitHimaEvent}
            onSaveDraft={() => {}}
            onNavigate={navigate}
          />
        )}

        {page === 'org-peserta' && (
          <OrgPesertaPage
            participants={participants}
            driveLink={aiDriveLink}
            onSaveDriveLink={(url) => setAiDriveLink(url)}
            onManualStatusChange={manualParticipantStatus}
            onExportCsv={() => {
              downloadCsvFile('peserta-seminar-ai-untag.csv', [
                ['Nama', 'Email', 'NBI', 'Kode Tiket', 'Status', 'Waktu Check-in'],
                ...participants.map((p) => [p.name, p.email, p.nbi, p.ticketCode, p.status, p.checkInTime]),
              ])
            }}
            onNavigate={navigate}
          />
        )}

        {page === 'org-scan' && (
          <OrgScanQRPage
            scanLogs={scanLogs}
            lastScanResult={lastScanResult}
            checkedInCount={checkedInCount}
            onVerifyTicket={verifyTicketScan}
            onNavigate={navigate}
          />
        )}
      </main>

      {!isAuthPage && !isRegistrationStep && portal === 'student' && (
        <Footer onNavigate={navigate} />
      )}

      <QRModal
        ticket={qrTicket}
        student={student}
        onClose={() => setQrTicket(null)}
        onDownload={(t) => {
          setQrTicket(null)
          setPrintTicket(t)
        }}
      />

      <TicketPrintModal
        ticket={printTicket}
        student={student}
        onClose={() => setPrintTicket(null)}
      />

    </div>
  )
}
