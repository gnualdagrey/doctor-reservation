import { useState } from 'react';
import './DoctorDashboard.css';

function DoctorDashboard({ user, appointments, onUpdateAppointments }) {
    // Filter appointments for the current doctor
    const doctorAppointments = appointments.filter(apt => apt.doctorName.includes(user.name));

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newAppointment, setNewAppointment] = useState({
        patientName: '',
        date: '',
        time: '',
        type: 'Consultation',
        email: '',
        phone: ''
    });

    const stats = [
        { label: "Today's Appointments", value: doctorAppointments.filter(a => a.date === '2026-01-10').length.toString(), icon: '📅' },
        { label: 'Total Patients', value: '124', icon: '👥' },
        { label: 'Pending Requests', value: doctorAppointments.filter(a => a.status === 'Pending').length.toString(), icon: '⏳' },
        { label: 'Avg. Rating', value: '4.9', icon: '⭐' }
    ];

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to cancel this appointment?')) {
            const updated = appointments.filter(apt => apt.id !== id);
            onUpdateAppointments(updated);
        }
    };

    const toggleStatus = (id) => {
        const updated = appointments.map(apt => {
            if (apt.id === id) {
                return {
                    ...apt,
                    status: apt.status === 'Confirmed' ? 'Pending' : 'Confirmed'
                };
            }
            return apt;
        });
        onUpdateAppointments(updated);
    };

    const handleAddAppointment = (e) => {
        e.preventDefault();
        const id = Date.now();
        const appointment = {
            ...newAppointment,
            id,
            status: 'Confirmed',
            doctorName: `Dr. ${user.name}`,
            location: 'Clinic Address', // In a real app, this would come from doctor profile
            avatar: '👨‍⚕️'
        };
        onUpdateAppointments([...appointments, appointment]);
        setIsModalOpen(false);
        setNewAppointment({
            patientName: '',
            date: '',
            time: '',
            type: 'Consultation',
            email: '',
            phone: ''
        });
    };

    return (
        <div className="doctor-dashboard fade-in">
            <div className="container">
                <div className="dashboard-header">
                    <div className="welcome-text">
                        <h1>Welcome back, Dr. {user.name}</h1>
                        <p>Here is what's happening with your practice today.</p>
                    </div>
                    <div className="header-actions">
                        <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
                            <span className="btn-icon">+</span>
                            Add Appointment
                        </button>
                    </div>
                </div>

                <div className="stats-grid">
                    {stats.map((stat, index) => (
                        <div key={index} className="stat-card card">
                            <div className="stat-icon">{stat.icon}</div>
                            <div className="stat-info">
                                <span className="stat-value">{stat.value}</span>
                                <span className="stat-label">{stat.label}</span>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="dashboard-content">
                    <div className="appointments-section card">
                        <div className="section-header">
                            <h2>Upcoming Appointments</h2>
                            <button className="btn-link">View All</button>
                        </div>

                        <div className="appointments-table-container">
                            <table className="appointments-table">
                                <thead>
                                    <tr>
                                        <th>Patient</th>
                                        <th>Date & Time</th>
                                        <th>Type</th>
                                        <th>Status</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {doctorAppointments.map((apt) => (
                                        <tr key={apt.id}>
                                            <td>
                                                <div className="patient-info">
                                                    <div className="patient-avatar">{apt.patientName.charAt(0)}</div>
                                                    <div className="patient-details">
                                                        <span className="patient-name">{apt.patientName}</span>
                                                        <span className="patient-contact">{apt.email}</span>
                                                    </div>
                                                </div>
                                            </td>
                                            <td>
                                                <div className="date-time">
                                                    <span className="apt-date">{apt.date}</span>
                                                    <span className="apt-time">{apt.time}</span>
                                                </div>
                                            </td>
                                            <td>{apt.type}</td>
                                            <td>
                                                <span
                                                    className={`status-badge ${apt.status.toLowerCase()}`}
                                                    onClick={() => toggleStatus(apt.id)}
                                                    style={{ cursor: 'pointer' }}
                                                    title="Click to toggle status"
                                                >
                                                    {apt.status}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="table-actions">
                                                    <button className="icon-btn" title="View Details">👁️</button>
                                                    <button className="icon-btn" title="Cancel" onClick={() => handleDelete(apt.id)}>✕</button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="side-content">
                        <div className="notifications-card card">
                            <h3>Recent Activity</h3>
                            <div className="activity-list">
                                <div className="activity-item">
                                    <span className="activity-icon">🆕</span>
                                    <div className="activity-info">
                                        <p>New booking from <b>Sarah Wilson</b></p>
                                        <span className="activity-time">2 mins ago</span>
                                    </div>
                                </div>
                                <div className="activity-item">
                                    <span className="activity-icon">✅</span>
                                    <div className="activity-info">
                                        <p>Appointment with <b>John Doe</b> completed</p>
                                        <span className="activity-time">1 hour ago</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal card fade-in" style={{ maxWidth: '500px', width: '100%', padding: '2rem' }}>
                        <div className="modal-header" style={{ marginBottom: '1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h2 style={{ margin: 0 }}>Add New Appointment</h2>
                            <button className="close-btn" onClick={() => setIsModalOpen(false)}>✕</button>
                        </div>
                        <form onSubmit={handleAddAppointment} className="appointment-form">
                            <div className="form-group" style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Patient Name</label>
                                <input
                                    type="text"
                                    required
                                    className="form-input"
                                    value={newAppointment.patientName}
                                    onChange={(e) => setNewAppointment({ ...newAppointment, patientName: e.target.value })}
                                />
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Date</label>
                                    <input
                                        type="date"
                                        required
                                        className="form-input"
                                        value={newAppointment.date}
                                        onChange={(e) => setNewAppointment({ ...newAppointment, date: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Time</label>
                                    <input
                                        type="time"
                                        required
                                        className="form-input"
                                        value={newAppointment.time}
                                        onChange={(e) => setNewAppointment({ ...newAppointment, time: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="form-group" style={{ marginBottom: '1rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Email</label>
                                <input
                                    type="email"
                                    required
                                    className="form-input"
                                    value={newAppointment.email}
                                    onChange={(e) => setNewAppointment({ ...newAppointment, email: e.target.value })}
                                />
                            </div>
                            <button type="submit" className="btn btn-primary btn-full">Create Appointment</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default DoctorDashboard;
