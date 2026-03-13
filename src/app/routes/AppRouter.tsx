import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LoginPage } from '@/features/auth/pages/LoginPage'
import { RegisterPage } from '@/features/auth/pages/RegisterPage'
import { StudentsPage } from '@/features/students/pages/StudentsPage'
import { StudentDetailsPage } from '@/features/students/pages/StudentDetailsPage'
import { TeachersPage } from '@/features/teachers/pages/TeachersPage'
import { DashboardPage } from '@/features/dashboard/pages/DashboardPage'
import { ExamsPage } from '@/features/exams/pages/ExamsPage'
import { GradesPage } from '@/features/grades/pages/GradesPage'
import { AttendancePage } from '@/features/attendance/pages/AttendancePage'
import { FeesPage } from '@/features/fees/pages/FeesPage'
import { PrivateRoute } from './PrivateRoute'
import { StudentForm } from '@/features/students/components/StudentForm'
import DashboardLayout from '@/layouts/DashboardLayout/DashboardLayout'

export function AppRouter() {

  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Routes */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="/students/view" element={<StudentsPage />} />
          <Route path="/students/create" element={<StudentForm />} />
          <Route path="students/:id" element={<StudentDetailsPage />} />
          <Route path="teachers" element={<TeachersPage />} />
          <Route path="exams" element={<ExamsPage />} />
          <Route path="grades" element={<GradesPage />} />
          <Route path="attendance" element={<AttendancePage />} />
          <Route path="fees" element={<FeesPage />} />
        </Route>

        {/* Catch all */}
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
