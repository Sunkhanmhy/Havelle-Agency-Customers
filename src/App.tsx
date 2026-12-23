import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationsProvider } from './context/NotificationsContext';
import { ToastProvider } from './lib/toast';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AuthPage } from './pages/auth/AuthPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';
import { FullPageSpinner } from './components/Spinner';

const DashboardLayout = lazy(() => import('./pages/dashboard/DashboardLayout').then((module) => ({ default: module.DashboardLayout })));
const OverviewPage = lazy(() => import('./pages/dashboard/OverviewPage').then((module) => ({ default: module.OverviewPage })));
const ProfilePage = lazy(() => import('./pages/dashboard/ProfilePage').then((module) => ({ default: module.ProfilePage })));
const AddressesPage = lazy(() => import('./pages/dashboard/AddressesPage').then((module) => ({ default: module.AddressesPage })));
const BookCleaningPage = lazy(() => import('./pages/dashboard/BookCleaningPage').then((module) => ({ default: module.BookCleaningPage })));
const BookingsPage = lazy(() => import('./pages/dashboard/BookingsPage').then((module) => ({ default: module.BookingsPage })));
const PaymentsPage = lazy(() => import('./pages/dashboard/PaymentsPage').then((module) => ({ default: module.PaymentsPage })));
const InvoicesPage = lazy(() => import('./pages/dashboard/InvoicesPage').then((module) => ({ default: module.InvoicesPage })));
const SupportPage = lazy(() => import('./pages/dashboard/SupportPage').then((module) => ({ default: module.SupportPage })));
const NotificationsPage = lazy(() => import('./pages/dashboard/NotificationsPage').then((module) => ({ default: module.NotificationsPage })));
const PasswordSecurityPage = lazy(() => import('./pages/dashboard/PasswordSecurityPage').then((module) => ({ default: module.PasswordSecurityPage })));

function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <NotificationsProvider>
            <Suspense fallback={<FullPageSpinner label="Loading your account…" />}>
              <Routes>
                <Route path="/" element={<AuthPage />} />
                <Route path="/forgot-password" element={<ForgotPasswordPage />} />
                <Route path="/reset-password" element={<ResetPasswordPage />} />

                <Route element={<ProtectedRoute />}>
                  <Route path="/dashboard" element={<DashboardLayout />}>
                    <Route index element={<OverviewPage />} />
                    <Route path="profile" element={<ProfilePage />} />
                    <Route path="addresses" element={<AddressesPage />} />
                    <Route path="book" element={<BookCleaningPage />} />
                    <Route path="bookings" element={<BookingsPage />} />
                    <Route path="payments" element={<PaymentsPage />} />
                    <Route path="invoices" element={<InvoicesPage />} />
                    <Route path="support" element={<SupportPage />} />
                    <Route path="notifications" element={<NotificationsPage />} />
                    <Route path="security" element={<PasswordSecurityPage />} />
                  </Route>
                </Route>
              </Routes>
            </Suspense>
          </NotificationsProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;

