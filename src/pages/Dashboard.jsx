export default function Dashboard({ slots }) {
  const totalSlots = slots.length;
  const freeSlots = slots.filter(s => s.status === 'FREE').length;
  const occupiedSlots = totalSlots - freeSlots;
  const utilization = totalSlots > 0 ? Math.round((occupiedSlots / totalSlots) * 100) : 0;

  return (
    <div className="w-100">
      <h2 className="fw-bold text-dark mb-4">Dashboard Analytics</h2>
      <div className="row g-4 mb-4">
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-4 bg-white rounded-4">
            <h6 className="text-muted">Total Bays</h6>
            <h2 className="fw-bold text-dark">{totalSlots}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-4 bg-white rounded-4">
            <h6 className="text-muted">Available Bays</h6>
            <h2 className="fw-bold text-success">{freeSlots}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-4 bg-white rounded-4">
            <h6 className="text-muted">Occupied Bays</h6>
            <h2 className="fw-bold text-danger">{occupiedSlots}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card border-0 shadow-sm p-4 bg-white rounded-4">
            <h6 className="text-muted">Utilization Rate</h6>
            <h2 className="fw-bold text-primary">{utilization}%</h2>
          </div>
        </div>
      </div>
    </div>
  );
}