import './Hero.css';
import heroDoctor from '../assets/hero-doctor.png';

function Hero({ onBookNow, onViewSpecialists }) {
    return (
        <section className="hero">
            <div className="hero-bg-elements">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
            </div>

            <div className="container">
                <div className="hero-content">
                    <div className="hero-text fade-in">
                        <div className="hero-badge">
                            <span className="pulse-dot"></span>
                            Trusted by 10,000+ Patients
                        </div>
                        <h1 className="hero-title">
                            Experience <span className="text-gradient">World-Class</span> <br />
                            Healthcare Today
                        </h1>
                        <p className="hero-description">
                            Connect with top-rated specialists and book your appointment in seconds.
                            Your journey to better health starts with a single click.
                        </p>
                        <div className="hero-actions">
                            <button className="btn btn-primary btn-large" onClick={onBookNow}>
                                Book Appointment
                                <span className="btn-icon">→</span>
                            </button>
                            <button className="btn btn-outline btn-large" onClick={onViewSpecialists}>
                                View Specialists
                            </button>
                        </div>

                        <div className="hero-stats-glass">
                            <div className="stat-item">
                                <div className="stat-number">50+</div>
                                <div className="stat-label">Specialists</div>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-item">
                                <div className="stat-number">24/7</div>
                                <div className="stat-label">Support</div>
                            </div>
                            <div className="stat-divider"></div>
                            <div className="stat-item">
                                <div className="stat-number">4.9</div>
                                <div className="stat-label">Avg. Rating</div>
                            </div>
                        </div>
                    </div>

                    <div className="hero-image-container slide-in">
                        <div className="image-wrapper">
                            <img src={heroDoctor} alt="Professional Doctor" className="hero-main-img" />
                            <div className="floating-card card-top">
                                <div className="card-icon">⭐</div>
                                <div className="card-info">
                                    <span className="card-title">Top Rated</span>
                                    <span className="card-sub">Verified Doctors</span>
                                </div>
                            </div>
                            <div className="floating-card card-bottom">
                                <div className="card-icon">🛡️</div>
                                <div className="card-info">
                                    <span className="card-title">Secure</span>
                                    <span className="card-sub">100% Private</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
