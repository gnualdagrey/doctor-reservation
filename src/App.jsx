import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BookingWizard from './components/BookingWizard';
import SignInModal from './components/SignInModal';
import SignUpModal from './components/SignUpModal';
import DoctorList from './components/DoctorList';
import DoctorOnboarding from './components/DoctorOnboarding';
import DoctorDashboard from './components/DoctorDashboard';
import PatientDashboard from './components/PatientDashboard';
import { AuthProvider, useAuth } from './context/AuthContext';
import { specialties } from './data/specialties';
import './App.css';

function AppContent() {
  const [view, setView] = useState('home'); // 'home', 'onboarding', or 'patient-appointments'
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);
  const [isDoctorListOpen, setIsDoctorListOpen] = useState(false);
  const [preSelectedDoctor, setPreSelectedDoctor] = useState(null);
  const { user } = useAuth();

  // Global Appointments State
  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('medibook_appointments');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        patientName: 'Alice Johnson',
        doctorName: 'Dr. John Doe',
        specialty: 'Cardiology',
        date: '2026-01-15',
        time: '10:00 AM',
        type: 'Check-up',
        status: 'Confirmed',
        email: 'alice@example.com',
        location: '123 Heart St, Medical City',
        avatar: '👨‍⚕️'
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('medibook_appointments', JSON.stringify(appointments));
  }, [appointments]);

  const handleAddAppointment = (newApt) => {
    const appointment = {
      ...newApt,
      id: Date.now(),
      status: 'Pending'
    };
    setAppointments(prev => [...prev, appointment]);
  };

  const handleUpdateAppointments = (newAppointments) => {
    setAppointments(newAppointments);
  };

  const handleOpenBooking = () => {
    if (!user) {
      setIsSignInOpen(true);
    } else if (user.role === 'doctor') {
      alert('As a doctor, you cannot book appointments. Please sign in as a patient.');
    } else {
      setIsBookingOpen(true);
      document.body.style.overflow = 'hidden';
    }
  };

  const handleCloseBooking = () => {
    setIsBookingOpen(false);
    setPreSelectedDoctor(null);
    document.body.style.overflow = 'auto';
  };

  const handleViewSpecialists = () => {
    setIsDoctorListOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const handleBookFromList = (doctor) => {
    setIsDoctorListOpen(false);
    setPreSelectedDoctor(doctor);
    if (!user) {
      setIsSignInOpen(true);
    } else {
      setIsBookingOpen(true);
      document.body.style.overflow = 'hidden';
    }
  };

  const handleSignInSuccess = (userData) => {
    setIsSignInOpen(false);
    if (userData.role === 'doctor') {
      setView('onboarding');
    } else {
      setIsBookingOpen(true);
      document.body.style.overflow = 'hidden';
    }
  };

  return (
    <div className="app">
      <Navbar
        onSignInClick={() => setIsSignInOpen(true)}
        onHomeClick={() => setView('home')}
        onAppointmentsClick={() => setView('patient-appointments')}
      />

      {view === 'onboarding' ? (
        <DoctorOnboarding onBack={() => setView('home')} />
      ) : view === 'patient-appointments' ? (
        <PatientDashboard
          user={user}
          appointments={appointments}
          onUpdateAppointments={handleUpdateAppointments}
          onFindDoctor={() => {
            setView('home');
            setIsBookingOpen(true);
            document.body.style.overflow = 'hidden';
          }}
        />
      ) : user?.role === 'doctor' ? (
        <DoctorDashboard
          user={user}
          appointments={appointments}
          onUpdateAppointments={handleUpdateAppointments}
        />
      ) : (
        <>
          <main>
            <Hero
              onBookNow={handleOpenBooking}
              onViewSpecialists={handleViewSpecialists}
            />

            <section id="specialties" className="specialties-section">
              <div className="container">
                <div className="section-header text-center mb-5">
                  <h2 className="section-title">Our Specialties</h2>
                  <p className="section-subtitle">
                    We provide expert medical care across a wide range of specialties
                  </p>
                </div>

                <div className="specialties-grid">
                  {specialties.map((specialty) => (
                    <div key={specialty.id} className="specialty-item card">
                      <div className="specialty-icon-wrapper" style={{ backgroundColor: `${specialty.color}15` }}>
                        <span className="specialty-icon" style={{ color: specialty.color }}>
                          {specialty.icon}
                        </span>
                      </div>
                      <h3 className="specialty-name">{specialty.name}</h3>
                      <p className="specialty-desc">{specialty.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section id="about" className="about-section">
              <div className="container">
                <div className="about-content">
                  <div className="about-text">
                    <h2 className="section-title">Why Choose MediBook?</h2>
                    <div className="features-list">
                      <div className="feature-item">
                        <div className="feature-icon">🏥</div>
                        <div className="feature-info">
                          <h4>Modern Facilities</h4>
                          <p>Equipped with the latest medical technology for accurate diagnosis.</p>
                        </div>
                      </div>
                      <div className="feature-item">
                        <div className="feature-icon">👨‍⚕️</div>
                        <div className="feature-info">
                          <h4>Expert Doctors</h4>
                          <p>Our team consists of board-certified specialists with years of experience.</p>
                        </div>
                      </div>
                      <div className="feature-item">
                        <div className="feature-icon">⚡</div>
                        <div className="feature-info">
                          <h4>Fast Booking</h4>
                          <p>Book your appointment in less than 2 minutes with our intuitive system.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="about-image">
                    <div className="image-placeholder">
                      <span className="placeholder-emoji">🏥</span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </main>

          <footer className="footer">
            <div className="container">
              <div className="footer-content">
                <div className="footer-brand">
                  <span className="brand-icon">🏥</span>
                  <span className="brand-name">MediBook</span>
                  <p className="brand-tagline">Making healthcare accessible for everyone.</p>
                </div>
                <div className="footer-links">
                  <div className="link-group">
                    <h4>Quick Links</h4>
                    <a href="#home">Home</a>
                    <a href="#specialties">Specialties</a>
                    <a href="#about">About Us</a>
                  </div>

                </div>
              </div>
              <div className="footer-bottom">
                <p>&copy; 2026 MediBook. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </>
      )}

      {isBookingOpen && (
        <BookingWizard
          onClose={handleCloseBooking}
          initialDoctor={preSelectedDoctor}
          onBookingComplete={handleAddAppointment}
        />
      )}
      {isSignInOpen && (
        <SignInModal
          onClose={() => setIsSignInOpen(false)}
          onSignInSuccess={handleSignInSuccess}
          onSignUpClick={() => {
            setIsSignInOpen(false);
            setIsSignUpOpen(true);
          }}
        />
      )}
      {isSignUpOpen && (
        <SignUpModal
          onClose={() => setIsSignUpOpen(false)}
          onSignUpSuccess={() => {
            setIsSignUpOpen(false);
            setIsBookingOpen(true);
            document.body.style.overflow = 'hidden';
          }}
          onDoctorSignUp={() => {
            setIsSignUpOpen(false);
            setView('onboarding');
          }}
        />
      )}
      {isDoctorListOpen && (
        <DoctorList
          onClose={() => {
            setIsDoctorListOpen(false);
            document.body.style.overflow = 'auto';
          }}
          onBookDoctor={handleBookFromList}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
