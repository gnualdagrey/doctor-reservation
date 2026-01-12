import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './SignInModal.css';

function SignInModal({ onClose, onSignInSuccess, onSignUpClick }) {
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('patient');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        // Mock login - in a real app, this would be an API call
        const mockUser = {
            id: 1,
            name: email.split('@')[0],
            email: email,
            role: role,
            avatar: role === 'doctor' ? '👨‍⚕️' : '👤'
        };

        login(mockUser);
        onSignInSuccess(mockUser);
    };

    return (
        <div className="modal-overlay">
            <div className="signin-modal fade-in">
                <div className="modal-header">
                    <h2>Sign In</h2>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </div>

                <div className="modal-body">
                    <p className="modal-subtitle">Sign in to your account</p>

                    <div className="role-toggle">
                        <button
                            className={`toggle-btn ${role === 'patient' ? 'active' : ''}`}
                            onClick={() => setRole('patient')}
                        >
                            Patient
                        </button>
                        <button
                            className={`toggle-btn ${role === 'doctor' ? 'active' : ''}`}
                            onClick={() => setRole('doctor')}
                        >
                            Doctor
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="signin-form">
                        {error && <div className="error-message">{error}</div>}

                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your@email.com"
                                className="form-input"
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="form-input"
                            />
                        </div>

                        <button type="submit" className="btn btn-primary btn-full">
                            Sign In
                        </button>
                    </form>

                    <div className="modal-footer">
                        <p>Don't have an account? <button className="btn-link" onClick={onSignUpClick}>Sign Up</button></p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SignInModal;
