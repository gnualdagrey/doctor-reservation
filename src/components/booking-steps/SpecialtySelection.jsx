import { useState } from 'react';
import { specialties } from '../../data/specialties';
import './SpecialtySelection.css';

function SpecialtySelection({ bookingData, onNext }) {
    const [selectedSpecialty, setSelectedSpecialty] = useState(bookingData.specialty);

    const handleSelect = (specialty) => {
        setSelectedSpecialty(specialty);
    };

    const handleNext = () => {
        if (selectedSpecialty) {
            onNext({ specialty: selectedSpecialty });
        }
    };

    return (
        <div className="step-container">
            <div className="step-header">
                <h3 className="step-title">Choose Your Specialty</h3>
                <p className="step-description">
                    Select the medical specialty you need for your appointment
                </p>
            </div>

            <div className="specialties-grid">
                {specialties.map((specialty) => (
                    <div
                        key={specialty.id}
                        className={`specialty-card card-interactive ${selectedSpecialty?.id === specialty.id ? 'selected' : ''
                            }`}
                        onClick={() => handleSelect(specialty)}
                    >
                        <div className="specialty-icon" style={{ color: specialty.color }}>
                            {specialty.icon}
                        </div>
                        <h4 className="specialty-name">{specialty.name}</h4>
                        <p className="specialty-description">{specialty.description}</p>
                        {selectedSpecialty?.id === specialty.id && (
                            <div className="selected-badge">
                                <span>✓</span>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="step-actions">
                <button
                    className="btn btn-primary btn-large"
                    onClick={handleNext}
                    disabled={!selectedSpecialty}
                >
                    Continue to Doctor Selection
                </button>
            </div>
        </div>
    );
}

export default SpecialtySelection;
