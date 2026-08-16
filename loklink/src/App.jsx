import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'

import Home from './pages/Home.jsx'
import ExploreLocality from './pages/ExploreLocality.jsx'
import Complaint from './pages/Complaint.jsx'
import TrackComplaint from './pages/TrackComplaint.jsx'
import Schemes from './pages/Schemes.jsx'
import SchemeDetails from './pages/SchemeDetails.jsx'
import GovernmentWorks from './pages/GovernmentWorks.jsx'
import About from './pages/About.jsx'
import Login from './pages/Login.jsx'
import Register from './pages/Register.jsx'
import Dashboard from './pages/Dashboard.jsx'

function NotFound() {
  return (
    <div className="page-container">
      <div className="empty-state">
        <h1>404</h1>
        <p>The page you're looking for doesn't exist.</p>
        <a href="/" className="btn btn-primary btn-md">Back to Home</a>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/explore" element={<ExploreLocality />} />
          <Route path="/complaints" element={<Complaint />} />
          <Route path="/track" element={<TrackComplaint />} />
          <Route path="/schemes" element={<Schemes />} />
          <Route path="/schemes/:id" element={<SchemeDetails />} />
          <Route path="/government" element={<GovernmentWorks />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
