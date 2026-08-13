import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Infrastructure from './pages/Infrastructure';
import Operations from './pages/Operations';
import UserMarketplace from './pages/UserMarketplace';
import Invoice from './pages/Invoice';
import Auth from './pages/Auth';
import { getSlots } from './services/api';

export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [slots, setSlots] = useState([]);

  const refreshSlots = () => {
    if (currentUser) {
      getSlots()
        .then(res => setSlots(res.data))
        .catch(err => console.error("Sync error:", err));
    }
  };

  useEffect(() => {
    refreshSlots();
  }, [currentUser]);

  if (!currentUser) {
    return <Auth onAuthSuccess={setCurrentUser} />;
  }

  return (
    <Router>
      <div className="bg-body-tertiary min-vh-100 d-flex flex-column font-sans">
        <Navbar user={currentUser} onLogout={() => setCurrentUser(null)} />
        <div className="container-fluid px-4 py-4 flex-grow-1">
          <Routes>
            <Route path="/" element={
              currentUser.role === 'ROLE_ENTERPRISE'
                ? <Dashboard slots={slots} />
                : <UserMarketplace />
            } />
            <Route path="/operations" element={<Operations slots={slots} refreshSlots={refreshSlots} />} />
            <Route path="/invoice" element={<Invoice />} />
            <Route path="/infrastructure" element={
              currentUser.role === 'ROLE_ENTERPRISE'
                ? <Infrastructure slots={slots} refreshSlots={refreshSlots} user={currentUser} />
                : <Navigate to="/" />
            } />
          </Routes>
        </div>
        <footer className="bg-dark text-white-50 text-center py-3 mt-auto border-top border-secondary small">
          Smart Parking System Architecture | Enterprise Marketplace Edition
        </footer>
      </div>
    </Router>
  );
}