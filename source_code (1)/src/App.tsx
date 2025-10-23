import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Dashboard from './pages/Dashboard';
import Couture from './pages/Couture';
import Studio from './pages/Studio';
import Minibar from './pages/Minibar';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminUsers from './pages/AdminUsers';
import AdminStations from './pages/AdminStations';
import Credentials from './pages/Credentials';
import ProtectedRoute from './components/ProtectedRoute';

// Page transition wrapper
function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ 
        duration: 0.3,
        ease: [0.16, 1, 0.3, 1]
      }}
    >
      {children}
    </motion.div>
  );
}

// Animated routes component
function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route 
          path="/login" 
          element={
            <PageTransition>
              <Login />
            </PageTransition>
          } 
        />
        
        <Route 
          path="/register" 
          element={
            <PageTransition>
              <Register />
            </PageTransition>
          } 
        />
        
        <Route 
          path="/" 
          element={
            <ProtectedRoute requireOwner={true}>
              <PageTransition>
                <Dashboard />
              </PageTransition>
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/couture" 
          element={
            <ProtectedRoute>
              <PageTransition>
                <Couture />
              </PageTransition>
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/studio" 
          element={
            <ProtectedRoute>
              <PageTransition>
                <Studio />
              </PageTransition>
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/minibar" 
          element={
            <ProtectedRoute>
              <PageTransition>
                <Minibar />
              </PageTransition>
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/settings" 
          element={
            <ProtectedRoute requireOwner={true}>
              <PageTransition>
                <Settings />
              </PageTransition>
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/admin/users" 
          element={
            <ProtectedRoute requireOwner={true}>
              <PageTransition>
                <AdminUsers />
              </PageTransition>
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/admin/stations" 
          element={
            <ProtectedRoute requireOwner={true}>
              <PageTransition>
                <AdminStations />
              </PageTransition>
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/credentials" 
          element={
            <ProtectedRoute requireOwner={true}>
              <PageTransition>
                <Credentials />
              </PageTransition>
            </ProtectedRoute>
          } 
        />

        {/* Redirect any unknown routes to login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AnimatedRoutes />
    </BrowserRouter>
  );
}

export default App;
