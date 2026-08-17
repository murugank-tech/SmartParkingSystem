import { useState, useEffect } from 'react';
import { addSlot, deleteSlot, getFloors, addFloor, deleteFloor } from '../services/api';

export default function Infrastructure({ slots, refreshSlots, user }) {
  const [slotType, setSlotType] = useState('Car');
  const [floors, setFloors] = useState([]);
  const [newFloorName, setNewFloorName] = useState('');
  const [selectedFloorId, setSelectedFloorId] = useState('');
  const [hourlyRate, setHourlyRate] = useState(user.baseHourlyRate || 30);

  useEffect(() => {
    if (user && user.id) {
      fetchFloors();
    }
  }, [user]);

  const fetchFloors = () => {
    getFloors(user.id).then(res => {
      setFloors(res.data);
      if (res.data.length > 0 && !selectedFloorId) {
        setSelectedFloorId(res.data[0].id);
      }
    }).catch(err => console.error(err));
  };

  const handleAddFloor = (e) => {
    e.preventDefault();
    if (!newFloorName.trim()) return;
    addFloor(user.id, { floorName: newFloorName.trim() })
      .then(() => {
        setNewFloorName('');
        fetchFloors();
      })
      .catch(() => alert('Failed to add floor'));
  };

  const handleDeleteFloor = (id) => {
    if (window.confirm("Decommission this entire floor? All slots must be empty.")) {
      deleteFloor(id).then(() => fetchFloors()).catch(() => alert('Failed to delete floor'));
    }
  };

  const handleAddSlot = (e) => {
    e.preventDefault();
    if (!selectedFloorId) {
      alert("Please provision a floor first.");
      return;
    }
    const prefix = slotType === 'Car' ? 'C-' : 'B-';
    const newSlot = {
      slotNumber: prefix + Math.floor(100 + Math.random() * 900),
      vehicleType: slotType,
      floorId: selectedFloorId,
      hourlyRate: hourlyRate
    };
    addSlot(user.id, newSlot)
      .then(() => refreshSlots())
      .catch(() => alert("Failed to provision slot."));
  };

  const handleDeleteSlot = (id, status) => {
    if (status === 'OCCUPIED') {
      alert("⚠️ Cannot delete an occupied parking bay!");
      return;
    }
    if (window.confirm("Decommission this parking bay?")) {
      deleteSlot(id).then(() => refreshSlots()).catch(() => alert("Failed to delete slot."));
    }
  };

  const enterpriseSlots = slots.filter(slot => slot.enterpriseId === user.id);

  return (
    <div className="w-100">
      <h2 className="brand-text mb-4">INFRASTRUCTURE CONTROL</h2>
      
      <div className="row g-4 mb-4">
        <div className="col-md-5">
          <div className="glass-card p-4 h-100">
            <h5 className="fw-bold mb-3 text-cyan" style={{ letterSpacing: '1px' }}>FLOOR MANAGEMENT</h5>
            <form onSubmit={handleAddFloor} className="d-flex gap-2 mb-4">
              <input type="text" className="glass-input" placeholder="e.g. Basement 1" value={newFloorName} onChange={e => setNewFloorName(e.target.value)} />
              <button type="submit" className="btn-neon btn-cyan px-4">+</button>
            </form>
            
            <div className="d-flex flex-column gap-2">
              {floors.map(floor => (
                <div key={floor.id} className="d-flex justify-content-between align-items-center p-2 rounded" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-glass)' }}>
                  <span className="text-light fw-bold">{floor.floorName}</span>
                  <button className="btn btn-sm text-coral" style={{ background: 'transparent', border: 'none' }} onClick={() => handleDeleteFloor(floor.id)}>✖</button>
                </div>
              ))}
              {floors.length === 0 && <span className="text-muted small">No floors provisioned.</span>}
            </div>
          </div>
        </div>
        
        <div className="col-md-7">
          <div className="glass-card p-4 h-100">
            <h5 className="fw-bold mb-3 text-emerald" style={{ letterSpacing: '1px' }}>BAY PROVISIONING</h5>
            <form onSubmit={handleAddSlot} className="row g-3 align-items-end">
              <div className="col-md-4">
                <label className="text-muted small fw-bold mb-1">TARGET FLOOR</label>
                <select className="glass-input" value={selectedFloorId} onChange={e => setSelectedFloorId(e.target.value)}>
                  {floors.map(f => <option key={f.id} value={f.id}>{f.floorName}</option>)}
                </select>
              </div>
              <div className="col-md-3">
                <label className="text-muted small fw-bold mb-1">BAY TYPE</label>
                <select className="glass-input" value={slotType} onChange={e => setSlotType(e.target.value)}>
                  <option value="Car">Car</option>
                  <option value="Bike">Bike</option>
                </select>
              </div>
              <div className="col-md-2">
                <label className="text-muted small fw-bold mb-1">RATE (₹)</label>
                <input type="number" className="glass-input" value={hourlyRate} onChange={e => setHourlyRate(e.target.value)} />
              </div>
              <div className="col-md-3">
                <button type="submit" className="btn-neon btn-emerald w-100">PROVISION</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <h5 className="fw-bold mb-3 text-muted" style={{ letterSpacing: '1px' }}>ACTIVE BAYS MATRIX</h5>
      <div className="row g-4">
        {enterpriseSlots.map(slot => (
          <div key={slot.id} className="col-xl-3 col-md-4 col-sm-6">
            <div className="glass-card p-4 d-flex flex-column justify-content-between h-100">
              <div>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h4 className="fw-bold text-light m-0">{slot.slotNumber}</h4>
                  <span className={`badge px-2 py-1 border ${slot.status === 'FREE' ? 'border-success text-emerald' : 'border-danger text-coral'}`} style={{ background: 'rgba(0,0,0,0.5)' }}>
                    {slot.status}
                  </span>
                </div>
                <div className="text-muted small mb-3">
                  <div>Floor: <strong className="text-light">{slot.floorName || 'Unassigned'}</strong></div>
                  <div>Type: <strong className="text-light">{slot.vehicleType}</strong></div>
                  <div>Rate: <strong className="text-light">₹{slot.hourlyRate}/hr</strong></div>
                </div>
              </div>
              <button className="btn-neon btn-coral w-100 py-1" style={{ fontSize: '12px' }} onClick={() => handleDeleteSlot(slot.id, slot.status)}>
                DECOMMISSION
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}