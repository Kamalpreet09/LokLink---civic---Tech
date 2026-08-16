// ---------------------------------------------------------------------------
// LocalStorage utility layer
// ---------------------------------------------------------------------------
// LokLink is a prototype: there is no backend database yet. Every "write"
// operation in this app (register, login, submit complaint, save scheme)
// persists to the browser's LocalStorage under namespaced keys below.
//
// WHEN A REAL BACKEND IS ADDED:
// Replace the body of each function here with a fetch()/axios call to the
// corresponding API endpoint. Because the rest of the app only imports
// these functions (never touches localStorage directly), swapping the
// implementation here is enough to move the whole app onto a live API.
// ---------------------------------------------------------------------------

const KEYS = {
  USERS: 'loklink_users',
  CURRENT_USER: 'loklink_current_user',
  COMPLAINTS: 'loklink_complaints',
  SAVED_SCHEMES: 'loklink_saved_schemes',
}

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch (e) {
    console.error('LokLink storage read error:', e)
    return fallback
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch (e) {
    console.error('LokLink storage write error:', e)
    return false
  }
}

// ---- Users / Auth ----------------------------------------------------

export function getUsers() {
  return read(KEYS.USERS, [])
}

export function saveUser(user) {
  const users = getUsers()
  users.push(user)
  write(KEYS.USERS, users)
}

export function findUserByEmail(email) {
  return getUsers().find((u) => u.email.toLowerCase() === email.toLowerCase())
}

export function getCurrentUser() {
  return read(KEYS.CURRENT_USER, null)
}

export function setCurrentUser(user) {
  write(KEYS.CURRENT_USER, user)
}

export function clearCurrentUser() {
  localStorage.removeItem(KEYS.CURRENT_USER)
}

// Seed a demo account so the login page always has something to try.
export function ensureDemoAccount() {
  const users = getUsers()
  const exists = users.some((u) => u.email === 'demo@loklink.in')
  if (!exists) {
    users.push({
      id: 'demo-user',
      fullName: 'Aarav Sharma',
      email: 'demo@loklink.in',
      mobile: '9876543210',
      password: 'demo123',
      locality: 'Chandigarh',
      createdAt: new Date().toISOString(),
    })
    write(KEYS.USERS, users)
  }
}

// ---- Complaints ---------------------------------------------------------

export function getComplaints() {
  return read(KEYS.COMPLAINTS, [])
}

export function saveComplaint(complaint) {
  const complaints = getComplaints()
  complaints.push(complaint)
  write(KEYS.COMPLAINTS, complaints)
  return complaint
}

export function findComplaintById(id) {
  return getComplaints().find(
    (c) => c.id.toLowerCase() === id.trim().toLowerCase()
  )
}

export function getComplaintsByUser(email) {
  return getComplaints().filter(
    (c) => c.email?.toLowerCase() === email?.toLowerCase()
  )
}

export function generateComplaintId() {
  const year = new Date().getFullYear()
  const rand = Math.floor(10000 + Math.random() * 89999)
  return `LL-${year}-${rand}`
}

// Seed a few example complaints (in varied statuses) so the Track Complaint
// page has realistic demo data to try even before a user files their own.
export function ensureDemoComplaints() {
  const complaints = getComplaints()
  const seeded = complaints.some((c) => c.id === 'LL-2026-10482')
  if (seeded) return

  const now = Date.now()
  const daysAgo = (n) => new Date(now - n * 24 * 60 * 60 * 1000).toISOString()

  const demoComplaints = [
    {
      id: 'LL-2026-10482',
      fullName: 'Priya Verma',
      email: 'demo@loklink.in',
      mobile: '9876543210',
      locality: 'Chandigarh',
      category: 'Street Lights',
      subject: 'Street light not working near Sector 22 market',
      description: 'The street light outside the Sector 22 market entrance has been non-functional for over a week, causing safety concerns at night.',
      location: 'Sector 22 Market',
      imageName: null,
      status: 'Resolved',
      submittedAt: daysAgo(14),
    },
    {
      id: 'LL-2026-20957',
      fullName: 'Rohan Mehta',
      email: 'demo@loklink.in',
      mobile: '9876543210',
      locality: 'Chandigarh',
      category: 'Roads',
      subject: 'Large pothole on Madhya Marg',
      description: 'A large pothole has formed on Madhya Marg near the roundabout, causing traffic issues and risk to two-wheelers.',
      location: 'Madhya Marg Roundabout',
      imageName: null,
      status: 'Action in Progress',
      submittedAt: daysAgo(5),
    },
    {
      id: 'LL-2026-33810',
      fullName: 'Simran Kaur',
      email: 'demo@loklink.in',
      mobile: '9876543210',
      locality: 'Amritsar',
      category: 'Water Supply',
      subject: 'Irregular water supply in residential block',
      description: 'Water supply has been irregular for the past three days in our residential block, affecting daily needs.',
      location: 'Ranjit Avenue',
      imageName: null,
      status: 'Under Review',
      submittedAt: daysAgo(1),
    },
  ]

  write(KEYS.COMPLAINTS, [...complaints, ...demoComplaints])
}

// ---- Saved Schemes --------------------------------------------------------

export function getSavedSchemes(email) {
  const all = read(KEYS.SAVED_SCHEMES, {})
  return all[email] || []
}

export function toggleSavedScheme(email, schemeId) {
  const all = read(KEYS.SAVED_SCHEMES, {})
  const current = all[email] || []
  const exists = current.includes(schemeId)
  all[email] = exists
    ? current.filter((id) => id !== schemeId)
    : [...current, schemeId]
  write(KEYS.SAVED_SCHEMES, all)
  return all[email]
}

export { KEYS }
