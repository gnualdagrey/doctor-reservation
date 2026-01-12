import { useState, useEffect } from 'react';
import { getDoctorsBySpecialty } from '../../data/specialties';
import './DoctorSelection.css';

function DoctorSelection({ bookingData, onNext, onBack }) {
    const [selectedDoctor, setSelectedDoctor] = useState(bookingData.doctor);
    const [availableDoctors, setAvailableDoctors] = useState([]);

    useEffect(() => {
        if (bookingData.specialty) {
            const doctors = getDoctorsBySpecialty(bookingData.specialty.id);
            setAvailableDoctors(doctors);
        }
    }, [bookingData.specialty]);

    const handleSelect = (doctor) => {
        setSelectedDoctor(doctor);
    };

    const handleNext = () => {
        if (selectedDoctor) {
            onNext({ doctor: selectedDoctor });
        }
    };

    return (
        <div className="step-container">
            <div className="step-header">
                <h3 className="step-title">Select Your Doctor</h3>
                <p className="step-description">
                    Choose from our highly qualified specialists in {bookingData.specialty?.name}
                </p>
            </div>

            <div className="doctors-list">
                {availableDoctors.length > 0 ? (
                    availableDoctors.map((doctor) => (
                        <div
                            key={doctor.id}
                            className={`doctor-card card-interactive ${selectedDoctor?.id === doctor.id ? 'selected' : ''
                                }`}
                            onClick={() => handleSelect(doctor)}
                        >
                            <div className="doctor-avatar">
                                <span className="avatar-emoji">{doctor.image}</span>
                            </div>
                            <div className="doctor-info">
                                <h4 className="doctor-name">{doctor.name}</h4>
                                <div className="doctor-meta">
                                    <span className="badge badge-primary">{doctor.experience} Exp.</span>
                                    <span className="doctor-rating">
                                        ⭐ {doctor.rating} ({doctor.reviews} reviews)
                                    </span>
                                </div>
                                <p className="doctor-availability">
                                    Available: {doctor.availability.join(', ')}
                                </p>
                                <p className="doctor-address">
                                    📍 {doctor.address}
                                </p>
                            </div>
                            {selectedDoctor?.id === doctor.id && (
                                <div className="selected-badge">
                                    <span>✓</span>
                                </div>
                            )}
                        </div>
                    ))
                ) : (
                    <div className="no-doctors-state fade-in">
                        <div className="no-doctors-icon">⚠️</div>
                        <h4>No Doctors Available</h4>
                        <p>We currently don't have any specialists available for {bookingData.specialty?.name}. Please try another specialty or check back later.</p>
                        <button className="btn btn-outline mt-3" onClick={onBack}>
                            Choose Different Specialty
                        </button>
                    </div>
                )}
            </div>

            <div className="step-actions">
                <button className="btn btn-outline" onClick={onBack}>
                    Back to Specialties
                </button>
                <button
                    className="btn btn-primary"
                    onClick={handleNext}
                    disabled={!selectedDoctor}
                >
                    Continue to Date & Time
                </button>
            </div>
        </div>
    );
}

export default DoctorSelection;
