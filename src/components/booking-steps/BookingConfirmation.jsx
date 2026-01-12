import './BookingConfirmation.css';

function BookingConfirmation({ bookingData, onBack, onComplete }) {
    const { specialty, doctor, date, time, patientInfo } = bookingData;

    const formatDate = (dateString) => {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    return (
        <div className="step-container">
            <div className="step-header">
                <h3 className="step-title">Review & Confirm</h3>
                <p className="step-description">
                    Please review your appointment details before confirming
                </p>
            </div>

            <div className="confirmation-summary">
                <div className="summary-section">
                    <h4 className="summary-title">Appointment Details</h4>
                    <div className="summary-card">
                        <div className="summary-item">
                            <span className="summary-label">Specialty:</span>
                            <span className="summary-value">{specialty?.name}</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">Doctor:</span>
                            <span className="summary-value">{doctor?.name}</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">Clinic Address:</span>
                            <span className="summary-value address-value">{doctor?.address}</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">Date:</span>
                            <span className="summary-value">{formatDate(date)}</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">Time:</span>
                            <span className="summary-value">{time}</span>
                        </div>
                    </div>
                </div>

                <div className="summary-section">
                    <h4 className="summary-title">Patient Details</h4>
                    <div className="summary-card">
                        <div className="summary-item">
                            <span className="summary-label">Name:</span>
                            <span className="summary-value">{patientInfo.firstName} {patientInfo.lastName}</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">Email:</span>
                            <span className="summary-value">{patientInfo.email}</span>
                        </div>
                        <div className="summary-item">
                            <span className="summary-label">Phone:</span>
                            <span className="summary-value">{patientInfo.phone}</span>
                        </div>
                        {patientInfo.insurance.hasInsurance && (
                            <div className="summary-item">
                                <span className="summary-label">Insurance:</span>
                                <span className="summary-value">{patientInfo.insurance.provider}</span>
                            </div>
                        )}
                    </div>
                </div>

                {patientInfo.notes && (
                    <div className="summary-section">
                        <h4 className="summary-title">Additional Notes</h4>
                        <div className="summary-card">
                            <p className="summary-notes">{patientInfo.notes}</p>
                        </div>
                    </div>
                )}
            </div>

            <div className="confirmation-notice">
                <p>
                    By clicking "Confirm Booking", you agree to our terms of service and privacy policy.
                    A confirmation email will be sent to <strong>{patientInfo.email}</strong>.
                </p>
            </div>

            <div className="step-actions">
                <button className="btn btn-outline" onClick={onBack}>
                    Back to Information
                </button>
                <button className="btn btn-primary btn-large" onClick={onComplete}>
                    Confirm Booking
                </button>
            </div>
        </div>
    );
}

export default BookingConfirmation;
