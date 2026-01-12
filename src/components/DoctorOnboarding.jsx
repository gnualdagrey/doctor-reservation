import { useState } from 'react';
import { specialties } from '../data/specialties';
import './DoctorOnboarding.css';

function DoctorOnboarding({ onBack }) {
    const [formData, setFormData] = useState({
        name: '',
        specialty: '',
        experience: '',
        address: '',
        availability: [],
        timeSlots: []
    });

    const [isSubmitted, setIsSubmitted] = useState(false);

    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const slots = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'];

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleDayToggle = (day) => {
        const newAvailability = formData.availability.includes(day)
            ? formData.availability.filter(d => d !== day)
            : [...formData.availability, day];
        setFormData({ ...formData, availability: newAvailability });
    };

    const handleSlotToggle = (slot) => {
        const newSlots = formData.timeSlots.includes(slot)
            ? formData.timeSlots.filter(s => s !== slot)
            : [...formData.timeSlots, slot];
        setFormData({ ...formData, timeSlots: newSlots });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Doctor Registered:', formData);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="onboarding-success fade-in">
                <div className="success-card">
                    <div className="success-icon">✅</div>
                    <h2>Registration Successful!</h2>
                    <p>Thank you, Dr. {formData.name}. Your profile has been submitted for review. We will contact you shortly.</p>
                    <button className="btn btn-primary" onClick={onBack}>Return to Home</button>
                </div>
            </div>
        );
    }

    return (
        <div className="doctor-onboarding-page fade-in">
            <div className="container">
                <div className="onboarding-header">
                    <button className="back-link" onClick={onBack}>← Back to Home</button>
                    <h1>Join Our Network of Specialists</h1>
                    <p>Provide your details to start receiving appointment requests from patients.</p>
                </div>

                <div className="onboarding-form-container card">
                    <form onSubmit={handleSubmit} className="onboarding-form">
                        <div className="form-section">
                            <h3>Professional Information</h3>
                            <div className="form-grid">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        required
                                        placeholder="Dr. John Doe"
                                        value={formData.name}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Specialty</label>
                                    <select
                                        name="specialty"
                                        required
                                        value={formData.specialty}
                                        onChange={handleInputChange}
                                    >
                                        <option value="">Select Specialty</option>
                                        {specialties.map(s => (
                                            <option key={s.id} value={s.id}>{s.name}</option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Experience (Years)</label>
                                    <input
                                        type="number"
                                        name="experience"
                                        required
                                        placeholder="e.g. 10"
                                        value={formData.experience}
                                        onChange={handleInputChange}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Clinic Address</label>
                                    <input
                                        type="text"
                                        name="address"
                                        required
                                        placeholder="123 Medical St, Health City"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="form-section">
                            <h3>Availability Schedule</h3>
                            <p className="section-hint">Select the days you are available for appointments:</p>
                            <div className="days-selector">
                                {days.map(day => (
                                    <button
                                        key={day}
                                        type="button"
                                        className={`day-btn ${formData.availability.includes(day) ? 'active' : ''}`}
                                        onClick={() => handleDayToggle(day)}
                                    >
                                        {day}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="form-section">
                            <h3>Available Time Slots</h3>
                            <p className="section-hint">Select the time slots you want to offer:</p>
                            <div className="slots-selector">
                                {slots.map(slot => (
                                    <button
                                        key={slot}
                                        type="button"
                                        className={`slot-btn ${formData.timeSlots.includes(slot) ? 'active' : ''}`}
                                        onClick={() => handleSlotToggle(slot)}
                                    >
                                        {slot}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="form-actions">
                            <button type="submit" className="btn btn-primary btn-large">
                                Register as Specialist
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default DoctorOnboarding;
