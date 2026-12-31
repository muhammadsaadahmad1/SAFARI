import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext.jsx'
import { DemoDataProvider } from './context/DemoDataProvider.jsx'
import AppLayout from './layouts/AppLayout.jsx'
import RequireRole from './layouts/RequireRole.jsx'
import AdminPage from './pages/admin/AdminPage.jsx'
import RegisterPage from './pages/auth/RegisterPage.jsx'
import SignInPage from './pages/auth/SignInPage.jsx'
import DriverPage from './pages/driver/DriverPage.jsx'
import PassengerPage from './pages/passenger/PassengerPage.jsx'

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DemoDataProvider>
          <Routes>
            <Route path="/sign-in" element={<SignInPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route element={<AppLayout />}>
              <Route element={<RequireRole allowedRoles={['passenger']} />}>
                <Route path="/" element={<PassengerPage />} />
              </Route>
              <Route element={<RequireRole allowedRoles={['driver']} />}>
                <Route path="/driver" element={<DriverPage />} />
              </Route>
              <Route element={<RequireRole allowedRoles={['admin']} />}>
                <Route path="/admin" element={<AdminPage />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </DemoDataProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default App
