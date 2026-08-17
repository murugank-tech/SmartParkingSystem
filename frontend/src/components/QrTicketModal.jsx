import React from 'react';

export default function QrTicketModal({ ticket, onClose }) {
    if (!ticket) return null;

    return (
        <div className="modal-backdrop" style={{
            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
            backgroundColor: 'rgba(11, 15, 25, 0.8)', backdropFilter: 'blur(8px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1050
        }}>
            <div className="glass-card p-4 animate__animated animate__zoomIn" style={{ width: '100%', maxWidth: '400px', border: '1px solid var(--neon-cyan)', boxShadow: 'var(--shadow-neon)' }}>
                <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="brand-text m-0">ACCESS CREDENTIAL</h5>
                    <button className="btn-neon text-coral" style={{ border: 'none', padding: '0 10px' }} onClick={onClose}>✖</button>
                </div>
                
                <div className="text-center mb-4 p-4 rounded" style={{ background: 'rgba(255,255,255,1)' }}>
                    {/* Simulated QR Code using a public API or just a glowing box */}
                    <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${ticket.ticketCode || ticket.id}`} alt="QR Code" style={{ width: '200px', height: '200px' }} />
                </div>

                <div className="mb-3 text-center">
                    <h3 className="fw-bold text-light font-monospace">#{ticket.ticketCode || ticket.id}</h3>
                    <p className="text-cyan small fw-bold" style={{ letterSpacing: '2px' }}>SCAN AT GATE TERMINAL</p>
                </div>

                <div className="bg-dark p-3 rounded border border-secondary text-muted small">
                    <div className="d-flex justify-content-between mb-1">
                        <span>DRIVER:</span> <span className="text-light fw-bold">{ticket.ownerName}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-1">
                        <span>VEHICLE REG:</span> <span className="text-light fw-bold">{ticket.vehicleNumber}</span>
                    </div>
                    <div className="d-flex justify-content-between">
                        <span>ENTRY TIME:</span> <span className="text-light">{new Date(ticket.checkInTime).toLocaleString()}</span>
                    </div>
                </div>

                <button className="btn-neon btn-cyan w-100 mt-4" onClick={onClose}>CLOSE CREDENTIAL</button>
            </div>
        </div>
    );
}
