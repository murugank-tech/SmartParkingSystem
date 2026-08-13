import { Link } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  const displayName = user.role === 'ROLE_ENTERPRISE' ? user.enterpriseName : user.fullName;

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4 shadow-sm py-3">
      <div className="container-fluid">
        <span className="navbar-brand fw-bold fs-4">🏢 SmartPark Enterprise OS</span>
        <div className="navbar-nav ms-auto flex-row gap-3 align-items-center">
          <Link className="nav-link text-light fw-semibold px-3 py-2 rounded-2 bg-secondary bg-opacity-10" to="/">📊 {user.role === 'ROLE_ENTERPRISE' ? 'Dashboard' : 'Marketplace'}</Link>

          {user.role === 'ROLE_ENTERPRISE' && (
            <Link className="nav-link text-light fw-semibold px-3 py-2 rounded-2 bg-secondary bg-opacity-10" to="/infrastructure">⚙️ Slot Management</Link>
          )}

          <Link className="nav-link text-light fw-semibold px-3 py-2 rounded-2 bg-secondary bg-opacity-10" to="/operations">🚗 Live Operations</Link>

          <div className="border-start border-secondary mx-3" style={{ height: '25px' }}></div>

          <span className="text-light fw-bold me-3">👤 {displayName} ({user.role === 'ROLE_ENTERPRISE' ? 'Enterprise' : 'User'})</span>
          <button className="btn btn-outline-danger btn-sm fw-bold px-4" onClick={onLogout}>Logout</button>
        </div>
      </div>
    </nav>
  );
}