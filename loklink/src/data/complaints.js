// ---------------------------------------------------------------------------
// DEMO DATA — Complaint categories & status timeline reference
// ---------------------------------------------------------------------------
// Actual submitted complaints are created by users at runtime and persisted
// to LocalStorage (see src/utils/storage.js). This file only holds the
// static reference data used to build the complaint form and status UI.
// ---------------------------------------------------------------------------

export const complaintCategories = [
  'Roads',
  'Water Supply',
  'Drainage',
  'Street Lights',
  'Sanitation',
  'Waste Management',
  'Public Parks',
  'Electricity',
  'Other',
]

export const statusStages = [
  'Submitted',
  'Under Review',
  'Assigned to Department',
  'Action in Progress',
  'Resolved',
]

// Maps a complaint's stored status to how far along the timeline it is.
export function getStatusIndex(status) {
  const idx = statusStages.indexOf(status)
  return idx === -1 ? 0 : idx
}

// Which authority typically handles each category — used on the
// "How Government Works" page and to give the complainant a hint.
export const categoryAuthorityMap = {
  Roads: 'Municipal Corporation / Public Works Department',
  'Water Supply': 'Municipal Water Supply Department',
  Drainage: 'Municipal Corporation Sanitation Wing',
  'Street Lights': 'Municipal Corporation Electrical Wing',
  Sanitation: 'Municipal Corporation Health & Sanitation Department',
  'Waste Management': 'Municipal Solid Waste Management Cell',
  'Public Parks': 'Municipal Horticulture Department',
  Electricity: 'State Electricity Distribution Board',
  Other: 'District Administration',
}
