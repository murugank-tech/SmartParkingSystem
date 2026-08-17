import { Link, useLocation } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  const displayName = user.role === 'ROLE_ENTERPRISE' ? user.enterpriseName : user.fullName;
  const location = useLocation();

  const getLinkClass = (path) => {
    const isActive = location.pathname === path;
    return `nav-link px-3 py-2 rounded-2 ${isActive ? 'text-cyan glow-cyan fw-bold' : 'text-muted fw-bold'}`;
  };

  return (
    <nav className="glass-nav px-4 py-3 sticky-top">
      <div className="container-fluid d-flex align-items-center justify-content-between">
        <span className="brand-text fs-4" style={{ letterSpacing: '-0.5px' }}>
          SmartPark OS <span className="fs-6 text-muted ms-2 fw-normal">v2.0</span>
        </span>
        
        <div className="d-flex align-items-center gap-3">
          <Link className={getLinkClass('/')} style={{ transition: 'all 0.3s' }} to="/">
            {user.role === 'ROLE_ENTERPRISE' ? 'DASHBOARD' : 'MARKETPLACE'}
          </Link>

          {user.role === 'ROLE_ENTERPRISE' && (
            <Link className={getLinkClass('/infrastructure')} style={{ transition: 'all 0.3s' }} to="/infrastructure">
              INFRASTRUCTURE
            </Link>
          )}

          {user.role === 'ROLE_USER' && (
            <Link className={getLinkClass('/bookings')} style={{ transition: 'all 0.3s' }} to="/bookings">
              MY BOOKINGS
            </Link>
          )}

          <Link className={getLinkClass('/operations')} style={{ transition: 'all 0.3s' }} to="/operations">
            GATE OPERATIONS
          </Link>

          <div className="mx-2" style={{ width: '1px', height: '24px', background: 'var(--border-glass)' }}></div>

          <div className="d-flex align-items-center gap-3">
            <span className="text-light small fw-bold d-flex align-items-center">
              <span className="text-emerald me-2 animate-pulse-glow" style={{ fontSize: '10px' }}>●</span>
              {displayName} 
              <span className="badge ms-2 text-uppercase" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid var(--border-glass)' }}>
                {user.role === 'ROLE_ENTERPRISE' ? 'SYS-ADMIN' : 'CITIZEN'}
              </span>
            </span>
            <button className="btn-neon btn-coral px-3 py-1 text-uppercase" style={{ fontSize: '12px' }} onClick={onLogout}>
              DISCONNECT
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}