import { useAuth } from '../context/AuthContext';
import './Navbar.css';

function Navbar({ onSignInClick, onHomeClick, onAppointmentsClick }) {
    const { user, logout } = useAuth();

    return (
        <nav className="navbar">
            <div className="container">
                <div className="navbar-content">
                    <div className="navbar-brand" onClick={onHomeClick}>
                        <span className="brand-icon">🏥</span>
                        <span className="brand-name">MediBook</span>
                    </div>

                    <div className="navbar-links">
                        <button className="nav-link btn-link" onClick={onHomeClick}>Home</button>
                        {user?.role === 'doctor' ? (
                            <button className="nav-link btn-link" onClick={onHomeClick}>Dashboard</button>
                        ) : (
                            <>
                                {user?.role === 'patient' && (
                                    <button className="nav-link btn-link" onClick={onAppointmentsClick}>My Appointments</button>
                                )}
                                <a href="#specialties" className="nav-link">Specialties</a>
                                <a href="#about" className="nav-link">About</a>
                            </>
                        )}
                    </div>

                    <div className="navbar-actions">
                        {user ? (
                            <div className="user-profile">
                                <span className="user-avatar">{user.avatar}</span>
                                <span className="user-name">{user.name}</span>
                                <button className="btn btn-outline btn-small" onClick={logout}>Logout</button>
                            </div>
                        ) : (
                            <button className="btn btn-primary btn-small" onClick={onSignInClick}>Sign In</button>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;
