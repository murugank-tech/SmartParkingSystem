import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getEnterprises, getSlotsWithEnterprise, checkInVehicle, checkOutTicket } from '../services/api';

export default function UserMarketplace({ user }) {
    const navigate = useNavigate();
    const [enterprises, setEnterprises] = useState([]);
    const [slots, setSlots] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedEnterprise, setSelectedEnterprise] = useState(null);
    const [vehicleNo, setVehicleNo] = useState('');
    const [ownerName, setOwnerName] = useState('');
    const [filterType, setFilterType] = useState('ALL');
    const [selectedCategory, setSelectedCategory] = useState('ALL');
    const [selectedFloor, setSelectedFloor] = useState('ALL');

    const loadData = () => {
        getEnterprises().then(res => setEnterprises(res.data));
        getSlotsWithEnterprise().then(res => setSlots(res.data));
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleCheckIn = (slotId) => {
        const finalOwnerName = ownerName.trim() || user?.fullName || '';
        if (!vehicleNo.trim() || !finalOwnerName) {
            alert("⚠️ Please enter both Driver Name and Vehicle Number.");
            return;
        }
        checkInVehicle(slotId, vehicleNo.trim(), finalOwnerName, user?.id)
            .then(() => {
                setVehicleNo('');
                setOwnerName('');
                loadData();
            })
            .catch(() => alert("Check-in failed. Verify backend status."));
    };

    const handleCheckOut = (slot) => {
        if (!slot.tickets || slot.tickets.length === 0) return;
        const activeTicket = slot.tickets.find(t => t.status === 'ACTIVE') || slot.tickets[slot.tickets.length - 1];
        checkOutTicket(activeTicket.id)
            .then(res => {
                navigate('/invoice', { state: { ticket: res.data } });
                loadData();
            })
            .catch(() => alert("Checkout failed. Please verify the backend is running."));
    };

    // Filter enterprises by search and category
    const filteredEnterprises = enterprises.filter(ent => {
        const matchesSearch = ent.enterpriseName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              ent.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                              ent.taxId?.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCat = selectedCategory === 'ALL' || ent.category === selectedCategory;
        return matchesSearch && matchesCat;
    });

    // Get slots for the selected enterprise
    const enterpriseSlots = selectedEnterprise
        ? slots.filter(s => s.enterpriseId === selectedEnterprise.id)
        : [];

    // Unique floors for this enterprise
    const availableFloors = [...new Set(enterpriseSlots.map(s => s.floorName).filter(Boolean))];

    // Further filter by vehicle type and floor
    const filteredSlots = enterpriseSlots.filter(s => {
        const matchesType = filterType === 'ALL' || s.vehicleType === filterType;
        const matchesFloor = selectedFloor === 'ALL' || s.floorName === selectedFloor;
        return matchesType && matchesFloor;
    });

    const freeCount = enterpriseSlots.filter(s => s.status === 'FREE').length;
    const occupiedCount = enterpriseSlots.length - freeCount;

    return (
        <div className="w-100">
            {!selectedEnterprise ? (
                <>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div>
                            <h2 className="brand-text m-0">CITIZEN MARKETPLACE</h2>
                            <p className="text-muted m-0 small fw-bold" style={{ letterSpacing: '1px' }}>DISCOVER & BOOK COMMERCIAL PARKING</p>
                        </div>
                        <div className="w-25">
                            <input
                                type="text"
                                className="glass-input"
                                placeholder="Search entity, ID..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="d-flex gap-2 mb-4 overflow-auto pb-2" style={{ whiteSpace: 'nowrap' }}>
                        {['ALL', 'Food Stall', 'Restaurant', 'Mall', 'College', 'Hospital', 'Event Venue'].map(cat => (
                            <button key={cat} 
                                    className={`btn-neon ${selectedCategory === cat ? 'glow-cyan text-cyan' : ''}`}
                                    onClick={() => setSelectedCategory(cat)}>
                                {cat.toUpperCase()}
                            </button>
                        ))}
                    </div>

                    <div className="row g-4">
                        {filteredEnterprises.map(ent => {
                            const entSlots = slots.filter(s => s.enterpriseId === ent.id);
                            const entFree = entSlots.filter(s => s.status === 'FREE').length;

                            return (
                                <div key={ent.id} className="col-md-4">
                                    <div className="glass-card p-4 h-100 d-flex flex-column justify-content-between">
                                        <div>
                                            <div className="d-flex justify-content-between mb-2">
                                                <h4 className="fw-bold text-light">{ent.enterpriseName}</h4>
                                                <span className="badge bg-dark border border-secondary align-self-start">{ent.category || 'Standard'}</span>
                                            </div>
                                            <p className="text-muted small mb-1">Comm-Link: {ent.email}</p>
                                            <p className="text-muted small mb-3">Address: {ent.address || 'Unknown Sector'}</p>
                                            <div className="d-flex gap-3 mb-3">
                                                <div className="px-3 py-2 rounded" style={{ background: 'rgba(0,240,255,0.1)', border: '1px solid var(--neon-cyan)' }}>
                                                    <div className="text-cyan fw-bold h5 mb-0">{entSlots.length}</div>
                                                    <div className="small text-muted" style={{ fontSize: '10px' }}>TOTAL</div>
                                                </div>
                                                <div className="px-3 py-2 rounded" style={{ background: 'rgba(0,255,157,0.1)', border: '1px solid var(--neon-emerald)' }}>
                                                    <div className="text-emerald fw-bold h5 mb-0">{entFree}</div>
                                                    <div className="small text-muted" style={{ fontSize: '10px' }}>FREE</div>
                                                </div>
                                            </div>
                                        </div>
                                        <button className="btn-neon btn-cyan w-100" onClick={() => { setSelectedEnterprise(ent); setFilterType('ALL'); setSelectedFloor('ALL'); }}>
                                            ACCESS NETWORK
                                        </button>
                                    </div>
                                </div>
                            );
                        })}
                        {filteredEnterprises.length === 0 && (
                            <p className="text-muted text-center py-5 fs-5 w-100">No signals detected matching your criteria.</p>
                        )}
                    </div>
                </>
            ) : (
                <>
                    <div className="d-flex align-items-center justify-content-between mb-4">
                        <div>
                            <h2 className="brand-text m-0">{selectedEnterprise.enterpriseName.toUpperCase()}</h2>
                            <p className="text-muted m-0 small fw-bold">CATEGORY: {selectedEnterprise.category?.toUpperCase() || 'UNKNOWN'} &nbsp;|&nbsp; SECTOR: {selectedEnterprise.address?.toUpperCase() || 'UNKNOWN'}</p>
                        </div>
                        <button className="btn-neon text-muted" onClick={() => setSelectedEnterprise(null)}>
                            &larr; DISCONNECT
                        </button>
                    </div>

                    <div className="row g-4 mb-4">
                        <div className="col-md-8">
                            <div className="glass-card p-4 h-100">
                                <h5 className="fw-bold mb-3 text-cyan" style={{ letterSpacing: '1px' }}>CITIZEN CREDENTIALS</h5>
                                <div className="row g-3">
                                    <div className="col-md-6">
                                        <label className="text-muted small fw-bold mb-1">DRIVER IDENTIFIER</label>
                                        <input type="text" className="glass-input" placeholder="e.g. Anand Kumar"
                                            value={ownerName} onChange={e => setOwnerName(e.target.value)} />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="text-muted small fw-bold mb-1">VEHICLE REGISTRATION</label>
                                        <input type="text" className="glass-input" placeholder="e.g. TN-72-AB-1234"
                                            value={vehicleNo} onChange={e => setVehicleNo(e.target.value)} />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="glass-card p-4 h-100 text-center d-flex flex-column justify-content-center">
                                <h6 className="text-muted small mb-1 fw-bold">NETWORK UTILIZATION</h6>
                                <div className="d-flex justify-content-center gap-4 mt-2">
                                    <div>
                                        <div className="stat-value-neon text-emerald">{freeCount}</div>
                                        <div className="small text-muted fw-bold">AVAILABLE</div>
                                    </div>
                                    <div>
                                        <div className="stat-value-neon text-coral">{occupiedCount}</div>
                                        <div className="small text-muted fw-bold">OCCUPIED</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="d-flex justify-content-between align-items-center mb-4">
                        <div className="d-flex gap-2">
                            <button className={`btn-neon ${selectedFloor === 'ALL' ? 'glow-emerald text-emerald' : ''}`} onClick={() => setSelectedFloor('ALL')}>ALL FLOORS</button>
                            {availableFloors.map(floor => (
                                <button key={floor} className={`btn-neon ${selectedFloor === floor ? 'glow-emerald text-emerald' : ''}`} onClick={() => setSelectedFloor(floor)}>
                                    {floor?.toUpperCase() || 'UNASSIGNED'}
                                </button>
                            ))}
                        </div>
                        <div className="d-flex gap-2">
                            <button className={`btn-neon ${filterType === 'ALL' ? 'glow-cyan text-cyan' : ''}`} onClick={() => setFilterType('ALL')}>ALL BAYS</button>
                            <button className={`btn-neon ${filterType === 'Car' ? 'glow-cyan text-cyan' : ''}`} onClick={() => setFilterType('Car')}>CARS</button>
                            <button className={`btn-neon ${filterType === 'Bike' ? 'glow-cyan text-cyan' : ''}`} onClick={() => setFilterType('Bike')}>BIKES</button>
                        </div>
                    </div>

                    <div className="row g-4">
                        {filteredSlots.map(slot => {
                            const isFree = slot.status === 'FREE';
                            const activeTicket = !isFree && (slot.tickets?.find(t => t.status === 'ACTIVE') || slot.tickets?.[slot.tickets.length - 1]);

                            return (
                                <div key={slot.id} className="col-xl-3 col-lg-4 col-md-6">
                                    <div className={`glass-card p-4 d-flex flex-column justify-content-between h-100 ${isFree ? 'glow-emerald' : 'glow-coral'}`}
                                         style={{ border: `1px solid ${isFree ? 'var(--neon-emerald)' : 'var(--neon-coral)'}` }}>
                                        <div>
                                            <div className="d-flex justify-content-between align-items-center mb-2">
                                                <h3 className="fw-bold m-0 text-light">{slot.slotNumber}</h3>
                                                <span className="badge bg-dark border border-secondary text-uppercase px-2 py-1">
                                                    {slot.vehicleType}
                                                </span>
                                            </div>
                                            <p className="text-muted small mb-2">
                                                Floor: {slot.floorName || 'N/A'} | Rate: ₹{slot.hourlyRate}/hr
                                            </p>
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
                                                    SECURE BAY
                                                </button>
                                            ) : (
                                                <button className="btn-neon btn-coral w-100" onClick={() => handleCheckOut(slot)}>
                                                    CHECKOUT & PAY
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                        {filteredSlots.length === 0 && (
                            <p className="text-muted text-center py-5 fs-5 w-100">No bays detected for these filters.</p>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}