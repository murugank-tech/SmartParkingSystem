import { useLocation, useNavigate } from 'react-router-dom';

export default function Invoice() {
    const location = useLocation();
    const navigate = useNavigate();
    const ticket = location.state?.ticket;

    if (!ticket) {
        return (
            <div className="text-center mt-5">
                <h4>No Invoice Found</h4>
                <button className="btn btn-primary" onClick={() => navigate('/operations')}>Return to Operations</button>
            </div>
        );
    }

    return (
        <div className="d-flex justify-content-center p-5">
            <div className="card shadow-lg p-5 w-100" style={{ maxWidth: '600px' }}>
                <h2 className="fw-bold text-center mb-4">🅿️ SmartPark Official Receipt</h2>
                <hr />
                <div className="row mb-3">
                    <div className="col-6 text-muted">Ticket ID:</div>
                    <div className="col-6 fw-bold">#{ticket.id}</div>
                </div>
                <div className="row mb-3">
                    <div className="col-6 text-muted">Vehicle Number:</div>
                    <div className="col-6 fw-bold">{ticket.vehicleNumber}</div>
                </div>
                <div className="row mb-3">
                    <div className="col-6 text-muted">Driver Name:</div>
                    <div className="col-6 fw-bold">{ticket.ownerName}</div>
                </div>
                <div className="row mb-3">
                    <div className="col-6 text-muted">Check-in:</div>
                    <div className="col-6 fw-bold">{new Date(ticket.checkInTime).toLocaleString()}</div>
                </div>
                <div className="row mb-4">
                    <div className="col-6 text-muted">Check-out:</div>
                    <div className="col-6 fw-bold">{new Date(ticket.checkOutTime).toLocaleString()}</div>
                </div>
                <div className="alert alert-dark text-center fs-4 fw-bold">
                    TOTAL AMOUNT: ₹ {ticket.finalFee.toFixed(2)}
                </div>
                <button className="btn btn-outline-dark w-100 mt-3" onClick={() => window.print()}>🖨️ Print Invoice</button>
                <button className="btn btn-link w-100 mt-2" onClick={() => navigate('/operations')}>Back to Operations</button>
            </div>
        </div>
    );
}