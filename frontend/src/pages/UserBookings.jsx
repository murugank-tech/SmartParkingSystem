import { useState, useEffect } from 'react';
import { getUserTickets } from '../services/api';
import { useNavigate } from 'react-router-dom';
import QrTicketModal from '../components/QrTicketModal';

export default function UserBookings({ user }) {
    const [tickets, setTickets] = useState([]);
    const [selectedTicket, setSelectedTicket] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        if (user && user.id) {
            getUserTickets(user.id)
                .then(res => setTickets(res.data))
                .catch(err => console.error("Error fetching tickets:", err));
        }
    }, [user]);

    const getStatusStyle = (status) => {
        if (status === 'ACTIVE') return 'bg-success bg-opacity-25 text-emerald border border-success';
        if (status === 'COMPLETED') return 'bg-dark text-muted border border-secondary';
        return 'bg-secondary text-light';
    };

    return (
        <div className="w-100">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <div>
                    <h2 className="brand-text m-0">CITIZEN ARCHIVE</h2>
                    <p className="text-muted m-0 small fw-bold" style={{ letterSpacing: '1px' }}>YOUR PARKING TRANSMISSIONS & TICKETS</p>
                </div>
            </div>

            <div className="row g-4">
                {tickets.map(ticket => {
                    const isActive = ticket.status === 'ACTIVE';
                    
                    return (
                        <div key={ticket.id} className="col-xl-4 col-md-6">
                            <div className={`glass-card p-4 h-100 d-flex flex-column justify-content-between ${isActive ? 'glow-cyan' : ''}`}
                                 style={{ border: isActive ? '1px solid var(--neon-cyan)' : '1px solid var(--border-glass)' }}>
                                <div>
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <h4 className="fw-bold text-light m-0 font-monospace">#{ticket.ticketCode || ticket.id}</h4>
                                        <span className={`badge px-2 py-1 ${getStatusStyle(ticket.status)}`} style={{ letterSpacing: '1px' }}>
                                            {ticket.status}
                                        </span>
                                    </div>
                                    
                                    <div className="mb-3 text-muted small">
                                        <div className="mb-1"><span className="fw-bold text-light">DRIVER:</span> {ticket.ownerName}</div>
                                        <div className="mb-1"><span className="fw-bold text-light">VEHICLE REG:</span> <span className="text-cyan">{ticket.vehicleNumber}</span></div>
                                    </div>

                                    <div style={{ height: '1px', background: 'var(--border-glass)', margin: '15px 0' }}></div>

                                    <div className="text-muted small">
                                        <div className="d-flex justify-content-between mb-1">
                                            <span>ENTRY:</span>
                                            <span className="text-light">{new Date(ticket.checkInTime).toLocaleString()}</span>
                                        </div>
                                        {ticket.checkOutTime && (
                                            <div className="d-flex justify-content-between mb-1">
                                                <span>EXIT:</span>
                                                <span className="text-light">{new Date(ticket.checkOutTime).toLocaleString()}</span>
                                            </div>
                                        )}
                                        {ticket.finalFee > 0 && (
                                            <div className="d-flex justify-content-between mt-2 pt-2 border-top border-secondary">
                                                <span className="text-cyan fw-bold">FEE CHARGED:</span>
                                                <span className="text-light fw-bold">₹{ticket.finalFee.toFixed(2)}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                
                                
                                {ticket.status === 'COMPLETED' ? (
                                    <div className="mt-3">
                                        <button className="btn-neon btn-cyan w-100 py-1" style={{ fontSize: '12px' }} onClick={() => navigate('/invoice', { state: { ticket } })}>
                                            VIEW DIGITAL RECEIPT
                                        </button>
                                    </div>
                                ) : (
                                    <div className="mt-3">
                                        <button className="btn-neon btn-emerald w-100 py-1" style={{ fontSize: '12px' }} onClick={() => setSelectedTicket(ticket)}>
                                            VIEW ACCESS CREDENTIAL (QR)
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
                {tickets.length === 0 && (
                    <div className="col-12 text-center py-5">
                        <p className="text-muted fs-5">No transmission records found. You have not parked any vehicles yet.</p>
                        <button className="btn-neon btn-cyan mt-3 px-4" onClick={() => navigate('/')}>RETURN TO MARKETPLACE</button>
                    </div>
                )}
            </div>
            
            <QrTicketModal ticket={selectedTicket} onClose={() => setSelectedTicket(null)} />
        </div>
    );
}
