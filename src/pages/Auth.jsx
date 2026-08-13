import { useState } from 'react';
import { loginUser, registerUser } from '../services/api';

export default function Auth({ onAuthSuccess }) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('ROLE_USER');
    const [fullName, setFullName] = useState('');
    const [enterpriseName, setEnterpriseName] = useState('');
    const [taxId, setTaxId] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isLogin) {
            loginUser(email, password)
                .then(res => onAuthSuccess(res.data))
                .catch(err => alert("Login failed: " + (err.response?.data || "Invalid credentials")));
        } else {
            const newUser = { email, password, role, fullName, enterpriseName, taxId };
            registerUser(newUser)
                .then(() => {
                    alert("Registration Successful! You can now log in.");
                    setIsLogin(true);
                })
                .catch(err => alert("Registration failed: " + (err.response?.data || "Error")));
        }
    };

    return (
        <div className="d-flex align-items-center justify-content-center min-vh-100 bg-dark">
            <div className="card shadow-lg border-0 rounded-4 p-5 w-100" style={{ maxWidth: '500px' }}>
                <div className="text-center mb-4">
                    <h2 className="fw-bold text-dark">🏢 SmartPark OS</h2>
                    <p className="text-muted">{isLogin ? "Authenticate to access your dashboard" : "Register a new account"}</p>
                </div>

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="mb-4 text-center">
                            <div className="btn-group w-100 shadow-sm">
                                <button type="button" className={`btn ${role === 'ROLE_USER' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => setRole('ROLE_USER')}>Standard User</button>
                                <button type="button" className={`btn ${role === 'ROLE_ENTERPRISE' ? 'btn-dark' : 'btn-outline-dark'}`} onClick={() => setRole('ROLE_ENTERPRISE')}>Enterprise</button>
                            </div>
                        </div>
                    )}

                    <div className="mb-3">
                        <label className="form-label fw-bold small text-muted">EMAIL ADDRESS</label>
                        <input type="email" className="form-control form-control-lg" required value={email} onChange={e => setEmail(e.target.value)} />
                    </div>

                    <div className="mb-3">
                        <label className="form-label fw-bold small text-muted">PASSWORD</label>
                        <input type="password" className="form-control form-control-lg" required value={password} onChange={e => setPassword(e.target.value)} />
                    </div>

                    {!isLogin && role === 'ROLE_USER' && (
                        <div className="mb-3">
                            <label className="form-label fw-bold small text-muted">FULL NAME</label>
                            <input type="text" className="form-control form-control-lg" required value={fullName} onChange={e => setFullName(e.target.value)} />
                        </div>
                    )}

                    {!isLogin && role === 'ROLE_ENTERPRISE' && (
                        <>
                            <div className="mb-3">
                                <label className="form-label fw-bold small text-muted">ENTERPRISE NAME</label>
                                <input type="text" className="form-control form-control-lg" required value={enterpriseName} onChange={e => setEnterpriseName(e.target.value)} />
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-bold small text-muted">TAX ID / GSTIN</label>
                                <input type="text" className="form-control form-control-lg" required value={taxId} onChange={e => setTaxId(e.target.value)} />
                            </div>
                        </>
                    )}

                    <button type="submit" className="btn btn-primary btn-lg w-100 fw-bold mt-3 shadow-sm">
                        {isLogin ? "Secure Login" : "Create Account"}
                    </button>
                </form>

                <div className="text-center mt-4">
                    <span className="text-muted small">
                        {isLogin ? "Don't have an account? " : "Already have an account? "}
                        <button className="btn btn-link p-0 fw-bold" onClick={() => setIsLogin(!isLogin)}>
                            {isLogin ? "Register here" : "Login here"}
                        </button>
                    </span>
                </div>
            </div>
        </div>
    );
}