import { useState } from 'react';
import './DateTimeSelection.css';

function DateTimeSelection({ bookingData, onNext, onBack }) {
    const [selectedDate, setSelectedDate] = useState(bookingData.date || '');
    const [selectedTime, setSelectedTime] = useState(bookingData.time || '');

    // Generate next 14 days for selection
    const getAvailableDates = () => {
        const dates = [];
        const today = new Date();

        for (let i = 1; i <= 14; i++) {
            const date = new Date(today);
            date.setDate(today.getDate() + i);

            const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });

            // Only include dates where the doctor is available
            if (bookingData.doctor?.availability.includes(dayName)) {
                dates.push({
                    fullDate: date.toISOString().split('T')[0],
                    displayDate: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
                    dayName: dayName
                });
            }
        }
        return dates;
    };

    const availableDates = getAvailableDates();

    const handleNext = () => {
        if (selectedDate && selectedTime) {
            onNext({ date: selectedDate, time: selectedTime });
        }
    };

    return (
        <div className="step-container">
            <div className="step-header">
                <h3 className="step-title">Pick Date & Time</h3>
                <p className="step-description">
                    Select a convenient slot for your appointment with {bookingData.doctor?.name}
                </p>
            </div>

            <div className="selection-section">
                <h4 className="section-title">Available Dates</h4>
                {availableDates.length > 0 ? (
                    <div className="dates-grid">
                        {availableDates.map((date) => (
                            <div
                                key={date.fullDate}
                                className={`date-chip ${selectedDate === date.fullDate ? 'active' : ''}`}
                                onClick={() => {
                                    setSelectedDate(date.fullDate);
                                    setSelectedTime(''); // Reset time when date changes
                                }}
                            >
                                <span className="chip-day">{date.dayName.substring(0, 3)}</span>
                                <span className="chip-date">{date.displayDate}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="no-slots-notice">
                        <p>⚠️ No dates available in the next 14 days for this doctor.</p>
                        <button className="btn btn-outline btn-small mt-2" onClick={onBack}>
                            Try another doctor
                        </button>
                    </div>
                )}
            </div>

            {selectedDate && (
                <div className="selection-section fade-in">
                    <h4 className="section-title">Available Time Slots</h4>
                    {bookingData.doctor?.timeSlots && bookingData.doctor.timeSlots.length > 0 ? (
                        <div className="times-grid">
                            {bookingData.doctor.timeSlots.map((time) => (
                                <div
                                    key={time}
                                    className={`time-chip ${selectedTime === time ? 'active' : ''}`}
                                    onClick={() => setSelectedTime(time)}
                                >
                                    {time}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="no-slots-notice">
                            <p>⚠️ No time slots available for this date.</p>
                            <p className="text-small">Please try selecting another date above.</p>
                        </div>
                    )}
                </div>
            )}

            {!selectedDate && (
                <div className="selection-hint">
                    <p>Please select a date to view available time slots.</p>
                </div>
            )}

            <div className="step-actions">
                <button className="btn btn-outline" onClick={onBack}>
                    Back to Doctor
                </button>
                <button
                    className="btn btn-primary"
                    onClick={handleNext}
                    disabled={!selectedDate || !selectedTime}
                >
                    Continue to Patient Info
                </button>
            </div>
        </div>
    );
}

export default DateTimeSelection;
