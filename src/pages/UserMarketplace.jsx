import { useState, useEffect } from 'react';
import { getEnterprises, getSlots, checkInVehicle, checkOutTicket } from '../services/api';

export default function UserMarketplace() {
    const [enterprises, setEnterprises] = useState([]);
    const [slots, setSlots] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedEnterprise, setSelectedEnterprise] = useState(null);
    const [vehicleNo, setVehicleNo] = useState('');
    const [ownerName, setOwnerName] = useState('');

    const loadData = () => {
        getEnterprises().then(res => setEnterprises(res.data));
        getSlots().then(res => setSlots(res.data));
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleCheckIn = (slotId) => {
        if (!vehicleNo.trim() || !ownerName.trim()) {
            alert("⚠️ Please enter Driver Name and Vehicle Number.");
            return;
        }
        checkInVehicle(slotId, vehicleNo.trim(), ownerName.trim())
            .then(() => {
                alert("Vehicle Checked In Successfully!");
                setVehicleNo('');
                setOwnerName('');
                loadData();
            })
            .catch(() => alert("Check-in failed."));
    };

    const handleCheckOut = (slot) => {
        if (!slot.tickets || slot.tickets.length === 0) return;
        const activeTicket = slot.tickets[slot.tickets.length - 1];
        checkOutTicket(activeTicket.id).then(res => {
            alert(`Checkout Complete!\nFee Charged: ₹ ${res.data.finalFee}`);
            loadData();
        });
    };

    const filteredEnterprises = enterprises.filter(ent =>
        ent.enterpriseName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ent.taxId?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const activeSlots = selectedEnterprise
        ? slots.filter(s => s.enterprise && s.enterprise.id === selectedEnterprise.id)
        : [];

    return (
        <div className="w-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="fw-bold text-dark m-0">Enterprise Parking Marketplace</h2>
                    <p className="text-muted m-0 small">Search commercial hubs and book available bays</p>
                </div>
                <div className="w-25">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="🔍 Search Enterprise / Tax ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {!selectedEnterprise ? (
                <div className="row g-4">
                    {filteredEnterprises.map(ent => (
                        <div key={ent.id} className="col-md-4">
                            <div className="card border-0 shadow-sm p-4 bg-white rounded-4 h-100 d-flex flex-column justify-content-between">
                                <div>
                                    <h4 className="fw-bold text-dark">🏢 {ent.enterpriseName}</h4>
                                    <p className="text-muted small mb-1">Email: {ent.email}</p>
                                    <p className="text-muted small mb-3">Tax ID / GSTIN: <strong>{ent.taxId}</strong></p>
                                </div>
                                <button className="btn btn-dark w-100 fw-semibold" onClick={() => setSelectedEnterprise(ent)}>
                                    View Parking Bays &rarr;
                                </button>
                            </div>
                        </div>
                    ))}
                    {filteredEnterprises.length === 0 && (
                        <p className="text-muted text-center py-5">No commercial enterprises found registered in the system.</p>
                    )}
                </div>
            ) : (
                <div>
                    <div className="d-flex align-items-center justify-content-between mb-4">
                        <h4 className="fw-bold text-secondary m-0">Bays for: {selectedEnterprise.enterpriseName}</h4>
                        <button className="btn btn-outline-secondary btn-sm" onClick={() => setSelectedEnterprise(null)}>&larr; Back to Enterprise List</button>
                    </div>

                    <div className="card border-0 shadow-sm p-4 bg-white rounded-4 mb-4">
                        <h6 className="fw-bold mb-3 text-secondary">Driver Booking Credentials</h6>
                        <div className="row g-3">
                            <div className="col-md-6">
                                <input type="text" className="form-control" placeholder="Driver Full Name" value={ownerName} onChange={e => setOwnerName(e.target.value)} />
                            </div>
                            <div className="col-md-6">
                                <input type="text" className="form-control" placeholder="Vehicle Registration (e.g. TN-72-AB-1234)" value={vehicleNo} onChange={e => setVehicleNo(e.target.value)} />
                            </div>
                        </div>
                    </div>

                    <div className="row g-4">
                        {activeSlots.map(slot => {
                            const isFree = slot.status === 'FREE';
                            const activeTicket = !isFree && slot.tickets?.[slot.tickets.length - 1];

                            return (
                                <div key={slot.id} className="col-md-3">
                                    <div className={`card shadow border-0 rounded-4 text-white ${isFree ? 'bg-success' : 'bg-danger'}`}>
                                        <div className="card-body p-4 d-flex flex-column justify-content-between">
                                            <div>
                                                <div className="d-flex justify-content-between align-items-center mb-2">
                                                    <h3 className="fw-bold m-0">{slot.slotNumber}</h3>
                                                    <span className="badge bg-white text-dark">{slot.vehicleType}</span>
                                                </div>
                                                <p className="small mb-2">Status: <strong>{slot.status}</strong></p>
                                                {!isFree && activeTicket && (
                                                    <div className="bg-black bg-opacity-25 p-2 rounded small mb-3">
                                                        <div>Driver: {activeTicket.ownerName}</div>
                                                        <div>Vehicle: {activeTicket.vehicleNumber}</div>
                                                    </div>
                                                )}
                                            </div>
                                            <div className="mt-3">
                                                {isFree ? (
                                                    <button className="btn btn-light text-success fw-bold w-100 py-2" onClick={() => handleCheckIn(slot.id)}>Book / Check In</button>
                                                ) : (
                                                    <button className="btn btn-dark fw-bold w-100 py-2" onClick={() => handleCheckOut(slot)}>Checkout & Pay</button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                        {activeSlots.length === 0 && (
                            <p className="text-muted text-center py-5">This enterprise has not provisioned any parking bays yet.</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}