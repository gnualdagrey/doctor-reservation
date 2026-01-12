import { useState } from 'react';
import './PatientInformation.css';

function PatientInformation({ bookingData, onNext, onBack }) {
    const [formData, setFormData] = useState(bookingData.patientInfo);
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        if (name.startsWith('insurance.')) {
            const field = name.split('.')[1];
            setFormData({
                ...formData,
                insurance: {
                    ...formData.insurance,
                    [field]: type === 'checkbox' ? checked : value
                }
            });
        } else {
            setFormData({
                ...formData,
                [name]: type === 'checkbox' ? checked : value
            });
        }
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.firstName) newErrors.firstName = 'First name is required';
        if (!formData.lastName) newErrors.lastName = 'Last name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
        if (!formData.phone) newErrors.phone = 'Phone number is required';
        if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
        if (!formData.gender) newErrors.gender = 'Gender is required';

        if (formData.insurance.hasInsurance) {
            if (!formData.insurance.provider) newErrors.insuranceProvider = 'Insurance provider is required';
            if (!formData.insurance.policyNumber) newErrors.insurancePolicy = 'Policy number is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = (e) => {
        e.preventDefault();
        if (validate()) {
            onNext({ patientInfo: formData });
        }
    };

    return (
        <div className="step-container">
            <div className="step-header">
                <h3 className="step-title">Patient Information</h3>
                <p className="step-description">
                    Please provide your details to complete the booking
                </p>
            </div>

            <form className="patient-form" onSubmit={handleNext}>
                {Object.keys(errors).length > 0 && (
                    <div className="form-summary-error fade-in">
                        ⚠️ Please correct the errors below to continue.
                    </div>
                )}
                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">First Name</label>
                        <input
                            type="text"
                            name="firstName"
                            className={`form-input ${errors.firstName ? 'error' : ''}`}
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="John"
                        />
                        {errors.firstName && <span className="form-error">{errors.firstName}</span>}
                    </div>
                    <div className="form-group">
                        <label className="form-label">Last Name</label>
                        <input
                            type="text"
                            name="lastName"
                            className={`form-input ${errors.lastName ? 'error' : ''}`}
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="Doe"
                        />
                        {errors.lastName && <span className="form-error">{errors.lastName}</span>}
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Email Address</label>
                        <input
                            type="email"
                            name="email"
                            className={`form-input ${errors.email ? 'error' : ''}`}
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="john.doe@example.com"
                        />
                        {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                    <div className="form-group">
                        <label className="form-label">Phone Number</label>
                        <input
                            type="tel"
                            name="phone"
                            className={`form-input ${errors.phone ? 'error' : ''}`}
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="+1 (555) 000-0000"
                        />
                        {errors.phone && <span className="form-error">{errors.phone}</span>}
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Date of Birth</label>
                        <input
                            type="date"
                            name="dateOfBirth"
                            className={`form-input ${errors.dateOfBirth ? 'error' : ''}`}
                            value={formData.dateOfBirth}
                            onChange={handleChange}
                        />
                        {errors.dateOfBirth && <span className="form-error">{errors.dateOfBirth}</span>}
                    </div>
                    <div className="form-group">
                        <label className="form-label">Gender</label>
                        <select
                            name="gender"
                            className={`form-select ${errors.gender ? 'error' : ''}`}
                            value={formData.gender}
                            onChange={handleChange}
                        >
                            <option value="">Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                            <option value="prefer-not-to-say">Prefer not to say</option>
                        </select>
                        {errors.gender && <span className="form-error">{errors.gender}</span>}
                    </div>
                </div>

                <div className="form-group">
                    <label className="form-label">Address</label>
                    <textarea
                        name="address"
                        className="form-textarea"
                        value={formData.address}
                        onChange={handleChange}
                        placeholder="123 Medical St, Health City, HC 12345"
                    />
                </div>

                <div className="insurance-section">
                    <div className="checkbox-group">
                        <input
                            type="checkbox"
                            id="hasInsurance"
                            name="insurance.hasInsurance"
                            checked={formData.insurance.hasInsurance}
                            onChange={handleChange}
                        />
                        <label htmlFor="hasInsurance">I have medical insurance</label>
                    </div>

                    {formData.insurance.hasInsurance && (
                        <div className="form-row fade-in">
                            <div className="form-group">
                                <label className="form-label">Insurance Provider</label>
                                <input
                                    type="text"
                                    name="insurance.provider"
                                    className={`form-input ${errors.insuranceProvider ? 'error' : ''}`}
                                    value={formData.insurance.provider}
                                    onChange={handleChange}
                                    placeholder="Blue Cross Blue Shield"
                                />
                                {errors.insuranceProvider && <span className="form-error">{errors.insuranceProvider}</span>}
                            </div>
                            <div className="form-group">
                                <label className="form-label">Policy Number</label>
                                <input
                                    type="text"
                                    name="insurance.policyNumber"
                                    className={`form-input ${errors.insurancePolicy ? 'error' : ''}`}
                                    value={formData.insurance.policyNumber}
                                    onChange={handleChange}
                                    placeholder="ABC123456789"
                                />
                                {errors.insurancePolicy && <span className="form-error">{errors.insurancePolicy}</span>}
                            </div>
                        </div>
                    )}
                </div>

                <div className="form-group">
                    <label className="form-label">Additional Notes (Optional)</label>
                    <textarea
                        name="notes"
                        className="form-textarea"
                        value={formData.notes}
                        onChange={handleChange}
                        placeholder="Any specific concerns or information for the doctor..."
                    />
                </div>

                <div className="step-actions">
                    <button type="button" className="btn btn-outline" onClick={onBack}>
                        Back to Date & Time
                    </button>
                    <button type="submit" className="btn btn-primary">
                        Review Appointment
                    </button>
                </div>
            </form>
        </div>
    );
}

export default PatientInformation;
