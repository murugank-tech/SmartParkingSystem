export default function Dashboard({ slots }) {
  const totalSlots = slots.length;
  const freeSlots = slots.filter(s => s.status === 'FREE').length;
  const occupiedSlots = totalSlots - freeSlots;
  const utilization = totalSlots > 0 ? Math.round((occupiedSlots / totalSlots) * 100) : 0;

  return (
    <div className="w-100">
      <h2 className="brand-text mb-4">SYSTEM DASHBOARD</h2>
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="glass-card p-4">
            <h6 className="text-muted fw-bold" style={{ letterSpacing: '1px' }}>TOTAL BAYS</h6>
            <h2 className="stat-value-neon text-light">{totalSlots}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-card p-4">
            <h6 className="text-muted fw-bold" style={{ letterSpacing: '1px' }}>AVAILABLE</h6>
            <h2 className="stat-value-neon text-emerald">{freeSlots}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-card p-4">
            <h6 className="text-muted fw-bold" style={{ letterSpacing: '1px' }}>OCCUPIED</h6>
            <h2 className="stat-value-neon text-coral">{occupiedSlots}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="glass-card p-4">
            <h6 className="text-muted fw-bold" style={{ letterSpacing: '1px' }}>UTILIZATION</h6>
            <h2 className="stat-value-neon text-cyan">{utilization}%</h2>
          </div>
        </div>
      </div>
      
      <div className="glass-card p-4 mt-4">
        <h6 className="text-muted fw-bold mb-3" style={{ letterSpacing: '1px' }}>LIVE CAPACITY MONITORING</h6>
        <div style={{ height: '20px', background: 'var(--bg-dark)', borderRadius: '10px', overflow: 'hidden', display: 'flex' }}>
          <div style={{ width: `${utilization}%`, background: 'var(--neon-coral)', transition: 'width 1s ease' }}></div>
          <div style={{ width: `${100 - utilization}%`, background: 'var(--neon-emerald)', transition: 'width 1s ease' }}></div>
        </div>
        <div className="d-flex justify-content-between mt-2 small text-muted fw-bold">
          <span className="text-coral">{utilization}% OCCUPIED</span>
          <span className="text-emerald">{100 - utilization}% FREE</span>
        </div>
      </div>
    </div>
  );
}