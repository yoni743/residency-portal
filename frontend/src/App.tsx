import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import AdminLoginPage from './pages/AdminLoginPage';
import OnboardingPage from './pages/OnboardingPage';

// Student Pages
import StudentDashboard from './pages/student/StudentDashboard';
import StudentAnswers from './pages/student/StudentAnswers';
import StudentProfile from './pages/student/StudentProfile';
import StudentMessages from './pages/student/StudentMessages';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminStudents from './pages/admin/AdminStudents';
import AdminOnboarding from './pages/admin/AdminOnboarding';
import AdminMessages from './pages/admin/AdminMessages';
import AdminStats from './pages/admin/AdminStats';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/admin-login" element={<AdminLoginPage />} />
            
            {/* Onboarding Route (protected but no layout) */}
            <Route
              path="/onboarding"
              element={
                <ProtectedRoute requireStudent>
                  <OnboardingPage />
                </ProtectedRoute>
              }
            />

            {/* Protected Routes with Layout */}
            <Route
              path="/student/*"
              element={
                <ProtectedRoute requireStudent>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<StudentDashboard />} />
              <Route path="answers" element={<StudentAnswers />} />
              <Route path="profile" element={<StudentProfile />} />
              <Route path="messages" element={<StudentMessages />} />
            </Route>

            {/* Admin Routes with Layout */}
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute requireAdmin>
                  <Layout />
                </ProtectedRoute>
              }
            >
              <Route path="dashboard" element={<AdminDashboard />} />
              <Route path="students" element={<AdminStudents />} />
              <Route path="onboarding" element={<AdminOnboarding />} />
              <Route path="messages" element={<AdminMessages />} />
              <Route path="stats" element={<AdminStats />} />
            </Route>

            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
