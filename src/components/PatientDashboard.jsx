import { useState } from 'react';
import './PatientDashboard.css';

function PatientDashboard({ user, appointments, onUpdateAppointments, onFindDoctor }) {
    // Filter appointments for the current patient
    const patientAppointments = appointments.filter(apt => apt.patientName.includes(user.name) || apt.email === user.email);

    const handleCancel = (id) => {
        const updated = appointments.filter(apt => apt.id !== id);
        onUpdateAppointments(updated);
    };

    return (
        <div className="patient-dashboard fade-in">
            <div className="container">
                <div className="dashboard-header">
                    <div className="welcome-text">
                        <h1>My Appointments</h1>
                        <p>Track your health journey and upcoming visits.</p>
                    </div>
                </div>

                <div className="appointments-grid">
                    {patientAppointments.length > 0 ? (
                        patientAppointments.map((apt) => (
                            <div key={apt.id} className="appointment-card card">
                                <div className="card-header">
                                    <div className="doctor-info">
                                        <div className="doctor-avatar">{apt.avatar}</div>
                                        <div className="doctor-details">
                                            <h3>{apt.doctorName}</h3>
                                            <span>{apt.specialty}</span>
                                        </div>
                                    </div>
                                    <span className={`status-badge ${apt.status.toLowerCase()}`}>
                                        {apt.status}
                                    </span>
                                </div>

                                <div className="card-body">
                                    <div className="info-item">
                                        <span className="info-icon">📅</span>
                                        <div className="info-text">
                                            <span className="label">Date & Time</span>
                                            <span className="value">{apt.date} at {apt.time}</span>
                                        </div>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-icon">📍</span>
                                        <div className="info-text">
                                            <span className="label">Location</span>
                                            <span className="value">{apt.location}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="card-footer">
                                    <button className="btn btn-outline btn-full">View Details</button>
                                    <button
                                        className="btn btn-danger-outline btn-full"
                                        onClick={() => handleCancel(apt.id)}
                                    >
                                        {apt.status === 'Pending' ? 'Cancel Request' : 'Cancel Appointment'}
                                    </button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="no-appointments card">
                            <div className="empty-icon">📅</div>
                            <h3>No Appointments Yet</h3>
                            <p>You haven't booked any appointments. Start by finding a specialist.</p>
                            <button className="btn btn-primary" onClick={onFindDoctor}>Find a Doctor</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default PatientDashboard;
