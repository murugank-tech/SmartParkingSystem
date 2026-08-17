import { useState } from 'react';
import { loginUser, registerUser } from '../services/api';

export default function Auth({ onAuthSuccess }) {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('ROLE_USER');
    
    // User fields
    const [fullName, setFullName] = useState('');
    
    // Enterprise fields
    const [enterpriseName, setEnterpriseName] = useState('');
    const [taxId, setTaxId] = useState('');
    const [category, setCategory] = useState('Food Stall');
    const [address, setAddress] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (isLogin) {
            loginUser(email, password)
                .then(res => onAuthSuccess(res.data))
                .catch(err => alert("Login failed: " + (err.response?.data || "Invalid credentials")));
        } else {
            const newUser = { 
                email, password, role, 
                fullName, 
                enterpriseName, taxId, category, address 
            };
            registerUser(newUser)
                .then(() => {
                    alert("Registration Successful! You can now log in.");
                    setIsLogin(true);
                })
                .catch(err => alert("Registration failed: " + (err.response?.data || "Error")));
        }
    };

    return (
        <div className="auth-container">
            <div className="glass-card" style={{ width: '100%', maxWidth: '500px', padding: '40px' }}>
                <div className="text-center mb-4">
                    <h2 className="brand-text" style={{ fontSize: '2rem', marginBottom: '8px' }}>
                        SmartPark OS
                    </h2>
                    <p className="text-muted" style={{ fontWeight: 500 }}>
                        {isLogin ? "System Authentication Portal" : "Establish New Access Identity"}
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="d-flex gap-2 mb-4">
                            <button type="button" 
                                className={`btn-neon w-100 ${role === 'ROLE_USER' ? 'glow-cyan text-cyan' : ''}`}
                                style={{ border: role === 'ROLE_USER' ? '1px solid var(--neon-cyan)' : '1px solid var(--border-glass)' }}
                                onClick={() => setRole('ROLE_USER')}>
                                CITIZEN
                            </button>
                            <button type="button" 
                                className={`btn-neon w-100 ${role === 'ROLE_ENTERPRISE' ? 'glow-emerald text-emerald' : ''}`}
                                style={{ border: role === 'ROLE_ENTERPRISE' ? '1px solid var(--neon-emerald)' : '1px solid var(--border-glass)' }}
                                onClick={() => setRole('ROLE_ENTERPRISE')}>
                                ENTERPRISE
                            </button>
                        </div>
                    )}

                    <div className="mb-3">
                        <label className="text-muted small fw-bold mb-1" style={{ letterSpacing: '1px' }}>EMAIL / COMM-LINK</label>
                        <input type="email" className="glass-input" required value={email} onChange={e => setEmail(e.target.value)} />
                    </div>

                    <div className="mb-4">
                        <label className="text-muted small fw-bold mb-1" style={{ letterSpacing: '1px' }}>SECURITY PASSPHRASE</label>
                        <input type="password" className="glass-input" required value={password} onChange={e => setPassword(e.target.value)} />
                    </div>

                    {!isLogin && role === 'ROLE_USER' && (
                        <div className="mb-4 animate__animated animate__fadeIn">
                            <label className="text-muted small fw-bold mb-1" style={{ letterSpacing: '1px' }}>LEGAL NAME</label>
                            <input type="text" className="glass-input" required value={fullName} onChange={e => setFullName(e.target.value)} />
                        </div>
                    )}

                    {!isLogin && role === 'ROLE_ENTERPRISE' && (
                        <div className="animate__animated animate__fadeIn">
                            <div className="mb-3">
                                <label className="text-muted small fw-bold mb-1" style={{ letterSpacing: '1px' }}>ENTERPRISE DESIGNATION</label>
                                <input type="text" className="glass-input" required value={enterpriseName} onChange={e => setEnterpriseName(e.target.value)} />
                            </div>
                            <div className="mb-3">
                                <label className="text-muted small fw-bold mb-1" style={{ letterSpacing: '1px' }}>SECTOR / CATEGORY</label>
                                <select className="glass-input" value={category} onChange={e => setCategory(e.target.value)}>
                                    <option>Food Stall</option>
                                    <option>Restaurant</option>
                                    <option>Mall</option>
                                    <option>College</option>
                                    <option>Hospital</option>
                                    <option>Event Venue</option>
                                </select>
                            </div>
                            <div className="mb-3">
                                <label className="text-muted small fw-bold mb-1" style={{ letterSpacing: '1px' }}>PHYSICAL SECTOR ADDR</label>
                                <input type="text" className="glass-input" required value={address} onChange={e => setAddress(e.target.value)} />
                            </div>
                            <div className="mb-4">
                                <label className="text-muted small fw-bold mb-1" style={{ letterSpacing: '1px' }}>REGISTRY ID (TAX/GSTIN)</label>
                                <input type="text" className="glass-input" required value={taxId} onChange={e => setTaxId(e.target.value)} />
                            </div>
                        </div>
                    )}

                    <button type="submit" className={`w-100 ${isLogin ? 'btn-cyan btn-neon glow-cyan' : 'btn-emerald btn-neon glow-emerald'}`} style={{ marginTop: '10px' }}>
                        {isLogin ? "INITIALIZE LOGIN" : "SUBMIT REGISTRATION"}
                    </button>
                </form>

                <div className="text-center mt-4">
                    <span className="text-muted small">
                        {isLogin ? "Unregistered entity? " : "Already established? "}
                        <span style={{ cursor: 'pointer', color: 'var(--text-primary)', textDecoration: 'underline' }} onClick={() => setIsLogin(!isLogin)}>
                            {isLogin ? "Register Access" : "Authenticate Here"}
                        </span>
                    </span>
                </div>
            </div>
        </div>
    );
}