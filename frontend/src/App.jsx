import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import styled from 'styled-components';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';
import PostQueryPage from './pages/PostQueryPage';
import QueryDetailsPage from './pages/QueryDetailsPage';
import ExploreQueriesPage from './pages/ExploreQueriesPage';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, var(--color-light) 0%, #E0E7FF 100%);
`;

function App() {
  return (
    <AuthProvider>
      <AppContainer>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
          <Route
            path="/dashboard/student"
            element={
              <ProtectedRoute allowedRoles={['ROLE_STUDENT']}>
                <StudentDashboard />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/dashboard/teacher"
            element={
              <ProtectedRoute allowedRoles={['ROLE_TEACHER']}>
                <TeacherDashboard />
              </ProtectedRoute>
            }
          />
          
          <Route
            path="/post-query"
            element={
              <ProtectedRoute>
                <PostQueryPage />
              </ProtectedRoute>
            }
          />
          
          <Route path="/queries" element={<ExploreQueriesPage />} />
          <Route path="/queries/:id" element={<QueryDetailsPage />} />
          
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppContainer>
    </AuthProvider>
  );
}

export default App;