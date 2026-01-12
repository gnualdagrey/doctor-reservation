import { useState } from 'react';
import './BookingWizard.css';
import SpecialtySelection from './booking-steps/SpecialtySelection';
import DoctorSelection from './booking-steps/DoctorSelection';
import DateTimeSelection from './booking-steps/DateTimeSelection';
import PatientInformation from './booking-steps/PatientInformation';
import BookingConfirmation from './booking-steps/BookingConfirmation';

const STEPS = [
    { id: 1, name: 'Specialty', component: SpecialtySelection },
    { id: 2, name: 'Doctor', component: DoctorSelection },
    { id: 3, name: 'Date & Time', component: DateTimeSelection },
    { id: 4, name: 'Patient Info', component: PatientInformation },
    { id: 5, name: 'Confirmation', component: BookingConfirmation }
];

import { getSpecialtyById } from '../data/specialties';

function BookingWizard({ onClose, initialDoctor, onBookingComplete }) {
    const [currentStep, setCurrentStep] = useState(initialDoctor ? 3 : 1);
    const [bookingData, setBookingData] = useState({
        specialty: initialDoctor ? getSpecialtyById(initialDoctor.specialty) : null,
        doctor: initialDoctor || null,
        date: null,
        time: null,
        patientInfo: {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            dateOfBirth: '',
            gender: '',
            address: '',
            insurance: {
                hasInsurance: false,
                provider: '',
                policyNumber: ''
            },
            notes: ''
        }
    });

    const handleNext = (data) => {
        setBookingData({ ...bookingData, ...data });
        setCurrentStep(currentStep + 1);
    };

    const handleBack = () => {
        setCurrentStep(currentStep - 1);
    };

    const handleComplete = () => {
        console.log('Booking completed:', bookingData);

        // Transform bookingData to match appointment structure
        const newAppointment = {
            doctorName: bookingData.doctor.name,
            specialty: bookingData.specialty.name,
            date: bookingData.date,
            time: bookingData.time,
            patientName: `${bookingData.patientInfo.firstName} ${bookingData.patientInfo.lastName}`,
            email: bookingData.patientInfo.email,
            location: bookingData.doctor.address,
            avatar: '👨‍⚕️', // Default avatar
            type: 'Consultation'
        };

        onBookingComplete(newAppointment);
        alert('Appointment booked successfully! You can view it in your dashboard.');
        onClose();
    };

    const CurrentStepComponent = STEPS[currentStep - 1].component;
    const progress = (currentStep / STEPS.length) * 100;

    return (
        <div className="booking-wizard-overlay">
            <div className="booking-wizard">
                <div className="wizard-header">
                    <h2 className="wizard-title">Book Your Appointment</h2>
                    <button className="close-button" onClick={onClose}>✕</button>
                </div>

                <div className="wizard-progress">
                    <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
                    </div>
                    <div className="progress-steps">
                        {STEPS.map((step) => (
                            <div
                                key={step.id}
                                className={`progress-step ${currentStep >= step.id ? 'active' : ''} ${currentStep === step.id ? 'current' : ''
                                    }`}
                            >
                                <div className="step-number">{step.id}</div>
                                <div className="step-name">{step.name}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="wizard-content">
                    <CurrentStepComponent
                        bookingData={bookingData}
                        onNext={handleNext}
                        onBack={handleBack}
                        onComplete={handleComplete}
                        isFirstStep={currentStep === 1}
                        isLastStep={currentStep === STEPS.length}
                    />
                </div>
            </div>
        </div>
    );
}

export default BookingWizard;
