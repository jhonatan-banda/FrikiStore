import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.tsx';
import Storefront from './pages/Storefront.tsx';
import AdminDashboard from './pages/AdminDashboard';
import UserDashboard from './pages/UserDashboard.tsx';
import AuthModal from './components/AuthModal.tsx';
import Terms from './pages/Terms.tsx';
import ClaimRules from './pages/ClaimRules.tsx';

function App() {
  return (
    <Layout>
      <AuthModal />
      <Routes>
        <Route path="/" element={<Storefront />} />
        <Route path="/vintage" element={<Storefront category="Vintage" />} />
        <Route path="/playable" element={<Storefront category="Playable" />} />
        <Route path="/claim" element={<Storefront category="Claim" />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/dashboard" element={<UserDashboard />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/rules" element={<ClaimRules />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
}

export default App;
