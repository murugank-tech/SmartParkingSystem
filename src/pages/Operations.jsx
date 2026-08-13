import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { checkInVehicle, checkOutTicket } from '../services/api';

export default function Operations({ slots, refreshSlots }) {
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
    checkInVehicle(slotId, vehicleNo.trim(), ownerName.trim())
      .then(() => {
        setVehicleNo('');
        setOwnerName('');
        refreshSlots();
      })
      .catch(() => alert("Check-in failed. Verify backend status."));
  };

  const handleCheckOut = (slot) => {
    if (!slot.tickets || slot.tickets.length === 0) return;
    const activeTicket = slot.tickets[slot.tickets.length - 1];
    checkOutTicket(activeTicket.id)
      .then(res => {
        navigate('/invoice', { state: { ticket: res.data } });
        refreshSlots();
      });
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
          <h2 className="fw-bold text-dark m-0">Live Check-In & Automated Billing</h2>
          <p className="text-muted m-0 small">Real-time gate management console</p>
        </div>
        <div className="w-25">
          <input
            type="text"
            className="form-control"
            placeholder="🔍 Search Bay Number..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <div className="card border-0 shadow-sm p-4 bg-white rounded-4 mb-4">
        <h5 className="fw-bold mb-3 text-secondary">Gate Entry Credentials</h5>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label small text-muted fw-bold">DRIVER FULL NAME</label>
            <input type="text" className="form-control form-control-lg" placeholder="e.g. Anand Kumar" value={ownerName} onChange={(e) => setOwnerName(e.target.value)} />
          </div>
          <div className="col-md-6">
            <label className="form-label small text-muted fw-bold">VEHICLE REGISTRATION</label>
            <input type="text" className="form-control form-control-lg" placeholder="e.g. TN-72-AB-1234" value={vehicleNo} onChange={(e) => setVehicleNo(e.target.value)} />
          </div>
        </div>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h5 className="fw-bold text-secondary m-0">Operational Bays Matrix</h5>
        <div className="btn-group shadow-sm">
          <button className={`btn px-4 ${filterType === 'ALL' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => setFilterType('ALL')}>All Bays</button>
          <button className={`btn px-4 ${filterType === 'Car' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => setFilterType('Car')}>Cars Only</button>
          <button className={`btn px-4 ${filterType === 'Bike' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => setFilterType('Bike')}>Bikes Only</button>
        </div>
      </div>

      <div className="row g-4">
        {filteredSlots.map(slot => {
          const isFree = slot.status === 'FREE';
          const activeTicket = !isFree && slot.tickets && slot.tickets.length > 0 ? slot.tickets[slot.tickets.length - 1] : null;

          return (
            <div key={slot.id} className="col-xl-3 col-lg-4 col-md-6">
              <div className={`card shadow border-0 rounded-4 text-white ${isFree ? 'bg-success' : 'bg-danger'}`}>
                <div className="card-body p-4 d-flex flex-column justify-content-between">
                  <div>
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h3 className="fw-bold m-0">{slot.slotNumber}</h3>
                      <span className="badge bg-white text-dark px-3 py-2 fw-bold shadow-sm">
                        {slot.vehicleType === 'Car' ? '🚘 Car' : '🏍️ Bike'}
                      </span>
                    </div>
                    <p className="card-text mb-2 opacity-75 small">
                      Status: <strong className="text-uppercase">{slot.status}</strong>
                    </p>
                    {!isFree && activeTicket && (
                      <div className="bg-black bg-opacity-25 p-2 rounded-3 small mb-3">
                        <div><strong>Driver:</strong> {activeTicket.ownerName}</div>
                        <div><strong>Vehicle:</strong> {activeTicket.vehicleNumber}</div>
                      </div>
                    )}
                  </div>
                  <div className="mt-3">
                    {isFree ? (
                      <button className="btn btn-light text-success fw-bold w-100 py-2 shadow-sm" onClick={() => handleCheckIn(slot.id)}>
                        Check In Vehicle
                      </button>
                    ) : (
                      <button className="btn btn-dark fw-bold w-100 py-2 shadow-sm" onClick={() => handleCheckOut(slot)}>
                        Checkout & Generate Bill
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}