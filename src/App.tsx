import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { applyThemeToDocument, useAppStore } from './store/useAppStore';
import { AppLayout } from './components/layout/AppLayout';
import { ToastContainer } from './components/layout/ToastContainer';
import { ProtectedRoute } from './routes/ProtectedRoute';

import { LandingPage } from './pages/public/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { ForgotPasswordPage } from './pages/auth/ForgotPasswordPage';
import { ResetPasswordPage } from './pages/auth/ResetPasswordPage';
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { FindJobsPage } from './pages/jobs/FindJobsPage';
import { JobDetailsPage } from './pages/jobs/JobDetailsPage';
import { RecommendationsPage } from './pages/jobs/RecommendationsPage';
import { SavedJobsPage } from './pages/jobs/SavedJobsPage';
import { ApplicationsPage } from './pages/applications/ApplicationsPage';
import { ResumeBuilderPage } from './pages/resume/ResumeBuilderPage';
import { AutoApplyPage } from './pages/auto-apply/AutoApplyPage';
import { NotificationsPage } from './pages/notifications/NotificationsPage';
import { SettingsPage } from './pages/settings/SettingsPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';

export default function App() {
  const theme = useAppStore((s) => s.theme);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  return (
    <BrowserRouter>
      <Routes>
        {/* Public & Auth Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />

        {/* Authenticated User Routes */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/jobs" element={<FindJobsPage />} />
            <Route path="/jobs/:id" element={<JobDetailsPage />} />
            <Route path="/recommendations" element={<RecommendationsPage />} />
            <Route path="/saved" element={<SavedJobsPage />} />
            <Route path="/applications" element={<ApplicationsPage />} />
            <Route path="/resume" element={<ResumeBuilderPage />} />
            <Route path="/auto-apply" element={<AutoApplyPage />} />
            <Route path="/notifications" element={<NotificationsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Route>

        {/* Admin-Only Routes */}
        <Route element={<ProtectedRoute requireAdmin />}>
          <Route element={<AppLayout />}>
            <Route path="/admin" element={<AdminDashboardPage />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer />
    </BrowserRouter>
  );
}
