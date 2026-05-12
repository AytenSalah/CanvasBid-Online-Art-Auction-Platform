import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Header from './shared/header/header.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import Home from './pages/home/home.jsx'
import Browse from './pages/Browse.jsx'
import ArtworkDetails from './pages/ArtworkDetails.jsx'
import Login from './pages/auth/login/login.jsx'
import Register from './pages/auth/register/register.jsx'
import Profile from './pages/Profile.jsx'
import Watchlist from './pages/Watchlist.jsx'
import Notifications from './pages/Notifications.jsx'
import ArtistDashboard from './pages/ArtistDashboard.jsx'
import AdminHome from './pages/admin/admin-home/admin-home.jsx'
import AccessDenied from './pages/AccessDenied.jsx'
import NotFound from './pages/NotFound.jsx'
import { useAuth } from './helpers/auth.jsx'

function ProtectedRoute({ roles, children }) {
  const { user, loading } = useAuth()

  if (loading) {
    return <LoadingScreen />
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/access-denied" replace />
  }

  return children
}

export default function Router() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Header />}>
          <Route index element={<Home />} />
          <Route path="artworks" element={<Browse />} />
          <Route path="artworks/:id" element={<ArtworkDetails />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route
            path="profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="watchlist"
            element={
              <ProtectedRoute roles={["Buyer"]}>
                <Watchlist />
              </ProtectedRoute>
            }
          />
          <Route
            path="notifications"
            element={
              <ProtectedRoute>
                <Notifications />
              </ProtectedRoute>
            }
          />
          <Route
            path="dashboard/artist"
            element={
              <ProtectedRoute roles={["Artist"]}>
                <ArtistDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="dashboard/admin"
            element={
              <ProtectedRoute roles={["Admin"]}>
                <AdminHome />
              </ProtectedRoute>
            }
          />
        </Route>
        <Route path="access-denied" element={<AccessDenied />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}
