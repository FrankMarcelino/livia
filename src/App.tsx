import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { ToastProvider } from './components/ui/toast';
import { MainLayout } from './components/layout/MainLayout';

// Pages
import { Login } from './pages/Login';

// Admin Pages
import { AdminDashboard } from './pages/admin/Dashboard';
import { AdminCompanies } from './pages/admin/Companies';
import { AdminFeedbacks } from './pages/admin/Feedbacks';
import { AdminNeuroCores } from './pages/admin/NeuroCores';
import { AdminAgents } from './pages/admin/Agents';
import { AdminProfile } from './pages/admin/Profile';

// Client Pages
import { ClientDashboard } from './pages/client/Dashboard';
import { LiveChat } from './pages/client/LiveChat';
import { ClientKnowledgeBase } from './pages/client/KnowledgeBase';
import { ClientPersonalization } from './pages/client/Personalization';
import { ClientTraining } from './pages/client/Training';
import { ClientProfile } from './pages/client/Profile';

const ProtectedRoute: React.FC<{ children: React.ReactNode; requiredRole?: 'super_admin' | 'usuario_cliente' }> = ({ 
  children, 
  requiredRole 
}) => {
  const { currentUser } = useApp();

  if (!currentUser) {
    return <Navigate to="/" replace />;
  }

  if (requiredRole && currentUser.role !== requiredRole) {
    return <Navigate to={currentUser.role === 'super_admin' ? '/admin' : '/client'} replace />;
  }

  return <>{children}</>;
};

const AppRoutes: React.FC = () => {
  const { currentUser } = useApp();

  return (
    <Routes>
      <Route path="/" element={currentUser ? <Navigate to={currentUser.role === 'super_admin' ? '/admin' : '/client'} replace /> : <Login />} />
      
      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="super_admin">
            <MainLayout userRole="super_admin">
              <AdminDashboard />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/empresas"
        element={
          <ProtectedRoute requiredRole="super_admin">
            <MainLayout userRole="super_admin">
              <AdminCompanies />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/feedbacks"
        element={
          <ProtectedRoute requiredRole="super_admin">
            <MainLayout userRole="super_admin">
              <AdminFeedbacks />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/neurocores"
        element={
          <ProtectedRoute requiredRole="super_admin">
            <MainLayout userRole="super_admin">
              <AdminNeuroCores />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/agentes"
        element={
          <ProtectedRoute requiredRole="super_admin">
            <MainLayout userRole="super_admin">
              <AdminAgents />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/perfil"
        element={
          <ProtectedRoute requiredRole="super_admin">
            <MainLayout userRole="super_admin">
              <AdminProfile />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* Client Routes */}
      <Route
        path="/client"
        element={
          <ProtectedRoute requiredRole="usuario_cliente">
            <MainLayout userRole="usuario_cliente">
              <ClientDashboard />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/live-chat"
        element={
          <ProtectedRoute requiredRole="usuario_cliente">
            <MainLayout userRole="usuario_cliente" collapseSidebar>
              <LiveChat />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/base-conhecimento"
        element={
          <ProtectedRoute requiredRole="usuario_cliente">
            <MainLayout userRole="usuario_cliente">
              <ClientKnowledgeBase />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/personalizacao"
        element={
          <ProtectedRoute requiredRole="usuario_cliente">
            <MainLayout userRole="usuario_cliente">
              <ClientPersonalization />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/treinamento"
        element={
          <ProtectedRoute requiredRole="usuario_cliente">
            <MainLayout userRole="usuario_cliente">
              <ClientTraining />
            </MainLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/client/perfil"
        element={
          <ProtectedRoute requiredRole="usuario_cliente">
            <MainLayout userRole="usuario_cliente">
              <ClientProfile />
            </MainLayout>
          </ProtectedRoute>
        }
      />

      {/* Catch all */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <ToastProvider>
          <AppRoutes />
        </ToastProvider>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
