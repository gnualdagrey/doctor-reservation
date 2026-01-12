import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './SignUpModal.css';

function SignUpModal({ onClose, onSignUpSuccess, onDoctorSignUp }) {
    const { login } = useAuth();
    const [role, setRole] = useState(null); // 'patient' or 'doctor'
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: ''
    });
    const [error, setError] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.password) {
            setError('Please fill in all fields');
            return;
        }
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (role === 'doctor') {
            onDoctorSignUp();
            onClose();
            return;
        }

        // Mock patient sign up
        const mockUser = {
            id: Date.now(),
            name: formData.name,
            email: formData.email,
            role: 'patient',
            avatar: '👤'
        };

        login(mockUser);
        onSignUpSuccess();
    };

    return (
        <div className="modal-overlay">
            <div className="signup-modal fade-in">
                <div className="modal-header">
                    <h2>Create Account</h2>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </div>

                <div className="modal-body">
                    {!role ? (
                        <div className="role-selection">
                            <p className="modal-subtitle">How would you like to use MediBook?</p>
                            <div className="role-cards">
                                <div className="role-card" onClick={() => setRole('patient')}>
                                    <div className="role-icon">🤒</div>
                                    <h3>I'm a Patient</h3>
                                    <p>Find doctors and book appointments easily.</p>
                                </div>
                                <div className="role-card" onClick={() => setRole('doctor')}>
                                    <div className="role-icon">👨‍⚕️</div>
                                    <h3>I'm a Doctor</h3>
                                    <p>Join our network and manage your schedule.</p>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="signup-form-container">
                            <button className="back-btn-small" onClick={() => setRole(null)}>← Change Role</button>
                            <p className="modal-subtitle">
                                Signing up as a <b>{role}</b>
                            </p>

                            <form onSubmit={handleSubmit} className="signup-form">
                                {error && <div className="error-message">{error}</div>}

                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                        placeholder="John Doe"
                                        className="form-input"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        placeholder="your@email.com"
                                        className="form-input"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={formData.password}
                                        onChange={handleInputChange}
                                        placeholder="••••••••"
                                        className="form-input"
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label>Confirm Password</label>
                                    <input
                                        type="password"
                                        name="confirmPassword"
                                        value={formData.confirmPassword}
                                        onChange={handleInputChange}
                                        placeholder="••••••••"
                                        className="form-input"
                                        required
                                    />
                                </div>

                                <button type="submit" className="btn btn-primary btn-full">
                                    {role === 'doctor' ? 'Continue to Professional Info' : 'Create Account'}
                                </button>
                            </form>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default SignUpModal;
