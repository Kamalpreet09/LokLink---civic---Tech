# LokLink — Civic-Tech Platform Prototype

**"Your Locality. Your Voice. Your Government."**

LokLink is a citizen-focused civic-tech prototype that helps people understand
their locality, discover local government information, report civic issues,
track complaints, and find relevant government schemes.

> This is a prototype. It is **not** an official Government of India website.
> All locality, representative, office and scheme data is demo/sample data.

## Tech Stack

- React 18 + Vite
- React Router v6
- Plain CSS3 (no Tailwind/Bootstrap)
- lucide-react icons
- LocalStorage for prototype persistence (users, complaints, saved schemes)

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually http://localhost:5173).

To build for production:

```bash
npm run build
npm run preview
```

## Folder Structure

```
src/
├── components/     Reusable UI: Navbar, Footer, Hero, Button, Modal,
│                    LoginModal, RegisterModal, LocalityCard, ComplaintCard,
│                    SchemeCard, StatusTimeline, LoadingSpinner, ProtectedRoute
├── pages/          Home, ExploreLocality, Complaint, TrackComplaint,
│                    Schemes, SchemeDetails, GovernmentWorks, About,
│                    Login, Register, Dashboard
├── data/           localities.js, schemes.js, complaints.js (static demo data)
├── utils/          storage.js (LocalStorage layer), AuthContext.jsx,
│                    ToastContext.jsx
├── App.jsx         Route definitions
├── main.jsx        App entry point, providers
└── index.css       Full design system (colors, type, components, responsive)
```

## Demo Login

- Email: `demo@loklink.in`
- Password: `demo123`

## How LocalStorage Works

`src/utils/storage.js` is the single place that touches `localStorage`. It
namespaces everything under a few keys:

- `loklink_users` — all registered demo accounts
- `loklink_current_user` — the currently logged-in user (no password stored)
- `loklink_complaints` — every submitted complaint, plus a few pre-seeded
  demo complaints (e.g. `LL-2026-10482`) so Track Complaint has data to try
  immediately
- `loklink_saved_schemes` — a map of user email → array of saved scheme IDs

Every page/component calls functions exported from `storage.js` (e.g.
`saveComplaint`, `findComplaintById`, `toggleSavedScheme`) rather than
touching `localStorage` directly — see "Future API Integration" below.

## Where Future APIs Should Be Connected

The app is structured so real APIs can replace demo data with minimal
changes, because nothing outside `data/` and `utils/storage.js` know that
the data is local:

| Feature | Current source | Replace with |
|---|---|---|
| Locality info | `src/data/localities.js` | Government open-data / geocoding API — keep the same object shape |
| Government schemes | `src/data/schemes.js` | Official scheme directory API |
| Map visuals | Inline SVG placeholder in `ExploreLocality.jsx` | Google Maps / Maps API |
| Auth (login/register) | `src/utils/storage.js` + `AuthContext.jsx` | Backend auth API (JWT/session) — swap the function bodies only |
| Complaints | `src/utils/storage.js` | Backend database + department routing API |
| Notifications | none | Email/SMS service on complaint status change |

No API keys are hard-coded anywhere in this prototype.

## Notes

- Every route in `App.jsx` is wired and functional; `/dashboard` is a
  `ProtectedRoute` and redirects to `/login` if not authenticated.
- Complaint IDs follow the format `LL-<year>-<5 digits>`.
- Toast notifications, loading/success/error/empty states, form validation,
  and a mobile hamburger nav are all implemented.
