import { Navigate, Route, Routes } from 'react-router-dom'
import MainLayout from './layout/MainLayout'
import AuthWrapper from './modules/auth/AuthWrapper'
import { getStoredUser } from './modules/auth/authService'
import Home from './pages/Home'

function ProtectedRoute({ children }) {
  const user = getStoredUser()
  return user ? children : <Navigate to="/" replace />
}

export default function App() {
  return (
    <MainLayout>
      <Routes>
        <Route path="/" element={<AuthWrapper />} />
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </MainLayout>
  )
}
