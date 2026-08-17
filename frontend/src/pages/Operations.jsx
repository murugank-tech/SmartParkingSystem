import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkInVehicle, checkOutTicket } from '../services/api';

export default function Operations({ slots, refreshSlots, user }) {
  const navigate = useNavigate();
  const [vehicleNo, setVehicleNo] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('ALL');

  const handleCheckIn = (slotId) => {
    if (!vehicleNo.trim() || !ownerName.trim()) {
      alert("⚠️ Please enter both Driver Name and Vehicle Number.");
      return;
    }
    checkInVehicle(slotId, vehicleNo.trim(), ownerName.trim(), user?.id)
      .then(() => {
        setVehicleNo('');
        setOwnerName('');
        refreshSlots();
      })
      .catch(() => alert("Check-in failed. Verify backend status."));
  };

  const handleCheckOut = (slot) => {
    if (!slot.tickets || slot.tickets.length === 0) return;
    const activeTicket = slot.tickets.find(t => t.status === 'ACTIVE') || slot.tickets[slot.tickets.length - 1];
    checkOutTicket(activeTicket.id)
      .then(res => {
        navigate('/invoice', { state: { ticket: res.data } });
        refreshSlots();
      })
      .catch(() => alert("Checkout failed. Please verify the backend is running."));
  };

  const filteredSlots = slots.filter(slot => {
    const matchesType = filterType === 'ALL' || slot.vehicleType === filterType;
    const matchesSearch = slot.slotNumber.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="w-100">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="brand-text m-0">LIVE GATE TERMINAL</h2>
          <p className="text-muted m-0 small fw-bold" style={{ letterSpacing: '1px' }}>REAL-TIME ACCESS CONTROL</p>
        </div>
        <div className="w-25">
          <input
            type="text"
            className="glass-input"
            placeholder="Search Bay Number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="glass-card p-4 mb-4">
        <h5 className="fw-bold mb-3 text-cyan" style={{ letterSpacing: '1px' }}>INITIATE ENTRY SEQUENCE</h5>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="text-muted small fw-bold mb-1" style={{ letterSpacing: '1px' }}>DRIVER IDENTIFIER</label>
            <input type="text" className="glass-input" placeholder="e.g. Anand Kumar" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} />
          </div>
          <div className="col-md-6">
            <label className="text-muted small fw-bold mb-1" style={{ letterSpacing: '1px' }}>VEHICLE REGISTRATION</label>
            <input type="text" className="glass-input" placeholder="e.g. TN-72-AB-1234" value={vehicleNo} onChange={(e) => setVehicleNo(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="fw-bold text-muted m-0" style={{ letterSpacing: '1px' }}>OPERATIONAL BAYS MATRIX</h5>
        <div className="d-flex gap-2">
          <button className={`btn-neon ${filterType === 'ALL' ? 'glow-cyan text-cyan' : ''}`} onClick={() => setFilterType('ALL')}>ALL BAYS</button>
          <button className={`btn-neon ${filterType === 'Car' ? 'glow-cyan text-cyan' : ''}`} onClick={() => setFilterType('Car')}>CARS ONLY</button>
          <button className={`btn-neon ${filterType === 'Bike' ? 'glow-cyan text-cyan' : ''}`} onClick={() => setFilterType('Bike')}>BIKES ONLY</button>
        </div>
      </div>

      <div className="row g-4">
        {filteredSlots.map(slot => {
          const isFree = slot.status === 'FREE';
          const activeTicket = !isFree && slot.tickets && slot.tickets.length > 0 ? (slot.tickets.find(t => t.status === 'ACTIVE') || slot.tickets[slot.tickets.length - 1]) : null;

          return (
            <div key={slot.id} className="col-xl-3 col-lg-4 col-md-6">
              <div className={`glass-card p-4 d-flex flex-column justify-content-between h-100 ${isFree ? 'glow-emerald' : 'glow-coral'}`}
                   style={{ border: `1px solid ${isFree ? 'var(--neon-emerald)' : 'var(--neon-coral)'}` }}>
                <div>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h3 className="fw-bold m-0 text-light">{slot.slotNumber}</h3>
                    <span className="badge bg-dark border border-secondary text-uppercase px-2 py-1">
                      {slot.vehicleType}
                    </span>
                  </div>
                  
                  <div className="mb-3">
                    <span className={`small fw-bold px-2 py-1 rounded ${isFree ? 'bg-success bg-opacity-25 text-emerald' : 'bg-danger bg-opacity-25 text-coral'}`}
                          style={{ letterSpacing: '1px' }}>
                      {slot.status}
                    </span>
                  </div>

                  {!isFree && activeTicket && (
                    <div className="bg-dark p-2 rounded small mb-3 border border-secondary text-muted">
                      <div><span className="text-light fw-bold">ID:</span> {activeTicket.ownerName}</div>
                      <div><span className="text-light fw-bold">REG:</span> {activeTicket.vehicleNumber}</div>
                    </div>
                  )}
                </div>
                
                <div className="mt-auto pt-3">
                  {isFree ? (
                    <button className="btn-neon btn-emerald w-100" onClick={() => handleCheckIn(slot.id)}>
                      GRANT ACCESS
                    </button>
                  ) : (
                    <button className="btn-neon btn-coral w-100" onClick={() => handleCheckOut(slot)}>
                      TERMINATE & BILL
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}