import { useLocation, useNavigate } from 'react-router-dom';

export default function Invoice() {
    const location = useLocation();
    const navigate = useNavigate();
    const ticket = location.state?.ticket;

    if (!ticket) {
        return (
            <div className="auth-container d-flex flex-column justify-content-center align-items-center">
                <h4 className="text-muted fw-bold mb-3" style={{ letterSpacing: '1px' }}>NO RECEIPT DETECTED</h4>
                <button className="btn-neon btn-cyan px-4" onClick={() => navigate('/operations')}>RETURN TO TERMINAL</button>
            </div>
        );
    }

    return (
        <div className="auth-container d-flex justify-content-center py-5 w-100">
            <div className="glass-card p-5 w-100" style={{ maxWidth: '500px', borderTop: '4px solid var(--neon-cyan)' }}>
                <div className="text-center mb-4">
                    <h2 className="brand-text m-0 mb-1" style={{ fontSize: '1.8rem' }}>DIGITAL RECEIPT</h2>
                    <p className="text-muted small fw-bold" style={{ letterSpacing: '2px' }}>SMARTPARK SYSTEM LOG</p>
                </div>
                
                <div className="mb-4">
                    <div style={{ height: '1px', background: 'var(--border-glass)', marginBottom: '15px' }}></div>
                    <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted small fw-bold">TRANSACTION ID</span>
                        <span className="text-light fw-bold font-monospace">#{ticket.ticketCode || ticket.id}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted small fw-bold">DRIVER IDENTIFIER</span>
                        <span className="text-light fw-bold">{ticket.ownerName}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted small fw-bold">VEHICLE REG</span>
                        <span className="text-cyan fw-bold">{ticket.vehicleNumber}</span>
                    </div>
                    <div style={{ height: '1px', background: 'var(--border-glass)', marginTop: '15px', marginBottom: '15px' }}></div>
                    <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted small fw-bold">ENTRY TIMESTAMP</span>
                        <span className="text-light">{new Date(ticket.checkInTime).toLocaleString()}</span>
                    </div>
                    <div className="d-flex justify-content-between mb-2">
                        <span className="text-muted small fw-bold">EXIT TIMESTAMP</span>
                        <span className="text-light">{new Date(ticket.checkOutTime).toLocaleString()}</span>
                    </div>
                </div>

                <div className="p-3 mb-4 rounded" style={{ background: 'rgba(0, 240, 255, 0.1)', border: '1px solid var(--neon-cyan)' }}>
                    <div className="d-flex justify-content-between align-items-center">
                        <span className="text-cyan fw-bold" style={{ letterSpacing: '1px' }}>TOTAL DUE</span>
                        <span className="fs-3 fw-bold text-light">₹{ticket.finalFee.toFixed(2)}</span>
                    </div>
                </div>
                
                <button className="btn-neon btn-cyan w-100 mb-3 py-2 fw-bold" style={{ letterSpacing: '1px' }} onClick={() => window.print()}>
                    PRINT RECEIPT LOG
                </button>
                <div className="text-center">
                    <span className="text-muted small fw-bold" style={{ cursor: 'pointer', textDecoration: 'underline' }} onClick={() => navigate('/operations')}>
                        RETURN TO OPERATIONS
                    </span>
                </div>
            </div>
        </div>
    );
}