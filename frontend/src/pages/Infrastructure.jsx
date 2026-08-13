import { useState } from 'react';
import { addSlot, deleteSlot } from '../services/api';

export default function Infrastructure({ slots, refreshSlots, user }) {
  const [slotType, setSlotType] = useState('Car');

  const handleAdd = (e) => {
    e.preventDefault();
    const prefix = slotType === 'Car' ? 'C-' : 'B-';
    const newSlot = {
      slotNumber: prefix + Math.floor(100 + Math.random() * 900),
      vehicleType: slotType
    };
    addSlot(user.id, newSlot)
      .then(() => refreshSlots())
      .catch(() => alert("Failed to provision slot."));
  };

  const handleDelete = (id, status) => {
    if (status === 'OCCUPIED') {
      alert("⚠️ Cannot delete an occupied parking bay!");
      return;
    }
    if (confirm("Are you sure you want to decommission this parking bay?")) {
      deleteSlot(id)
        .then(() => refreshSlots())
        .catch(() => alert("Failed to delete slot."));
    }
  };

  const enterpriseSlots = slots.filter(slot => slot.enterprise && slot.enterprise.id === user.id);

  return (
    <div className="w-100">
      <h2 className="fw-bold text-dark mb-4">Slot Provisioning & Infrastructure Control</h2>
      <div className="card border-0 shadow-sm p-4 bg-white rounded-4 mb-4">
        <h5 className="fw-bold mb-3 text-secondary">Provision New Bay for {user.enterpriseName}</h5>
        <form onSubmit={handleAdd} className="row g-3 align-items-center">
          <div className="col-md-8">
            <select className="form-select form-select-lg" value={slotType} onChange={(e) => setSlotType(e.target.value)}>
              <option value="Car">Car Bay (Standard)</option>
              <option value="Bike">Bike Bay (Compact)</option>
            </select>
          </div>
          <div className="col-md-4">
            <button type="submit" className="btn btn-dark btn-lg w-100 fw-semibold shadow-sm">+ Provision Bay</button>
          </div>
        </form>
      </div>

      <h5 className="fw-bold mb-3 text-secondary">Active Provisioned Bays Matrix</h5>
      <div className="row g-4">
        {enterpriseSlots.map(slot => (
          <div key={slot.id} className="col-xl-3 col-md-4 col-sm-6">
            <div className="card border-0 shadow-sm p-4 bg-white rounded-4 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h4 className="fw-bold text-dark m-0">{slot.slotNumber}</h4>
                  <span className={`badge px-3 py-2 ${slot.status === 'FREE' ? 'bg-success text-white' : 'bg-danger text-white'}`}>
                    {slot.status}
                  </span>
                </div>
                <p className="text-muted m-0 small mb-3">Vehicle Type: <strong className="text-dark">{slot.vehicleType}</strong></p>
              </div>
              <button className="btn btn-outline-danger btn-sm w-100 fw-semibold" onClick={() => handleDelete(slot.id, slot.status)}>
                Decommission Bay
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}