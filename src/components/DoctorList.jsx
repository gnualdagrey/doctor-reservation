import { useState } from 'react';
import { doctors, specialties } from '../data/specialties';
import './DoctorList.css';

function DoctorList({ onClose, onBookDoctor }) {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedSpecialty, setSelectedSpecialty] = useState('all');

    const filteredDoctors = doctors.filter(doctor => {
        const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            doctor.address.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesSpecialty = selectedSpecialty === 'all' || doctor.specialty === selectedSpecialty;
        return matchesSearch && matchesSpecialty;
    });

    const getSpecialtyName = (id) => {
        return specialties.find(s => s.id === id)?.name || id;
    };

    return (
        <div className="doctor-list-overlay">
            <div className="doctor-list-modal fade-in">
                <div className="doctor-list-header">
                    <div className="header-content">
                        <h2>Our Specialists</h2>
                        <p>Find and book the best doctors across all specialties</p>
                    </div>
                    <button className="close-btn" onClick={onClose}>✕</button>
                </div>

                <div className="doctor-list-filters">
                    <div className="search-box">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            placeholder="Search by name or clinic address..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>

                    <div className="specialty-filter">
                        <select
                            value={selectedSpecialty}
                            onChange={(e) => setSelectedSpecialty(e.target.value)}
                            className="filter-select"
                        >
                            <option value="all">All Specialties</option>
                            {specialties.map(s => (
                                <option key={s.id} value={s.id}>{s.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="doctor-list-content">
                    {filteredDoctors.length > 0 ? (
                        <div className="doctors-grid">
                            {filteredDoctors.map(doctor => (
                                <div key={doctor.id} className="doctor-card-expanded card">
                                    <div className="doctor-card-header">
                                        <div className="doctor-avatar-large">
                                            <span>{doctor.image}</span>
                                        </div>
                                        <div className="doctor-badge-specialty">
                                            {getSpecialtyName(doctor.specialty)}
                                        </div>
                                    </div>

                                    <div className="doctor-card-body">
                                        <h3>{doctor.name}</h3>
                                        <div className="doctor-rating-row">
                                            <span className="star">⭐</span>
                                            <span className="rating-val">{doctor.rating}</span>
                                            <span className="reviews-count">({doctor.reviews} reviews)</span>
                                        </div>
                                        <p className="doctor-exp"><b>{doctor.experience}</b> of experience</p>
                                        <p className="doctor-loc">📍 {doctor.address}</p>
                                        <div className="doctor-days">
                                            {doctor.availability.map(day => (
                                                <span key={day} className="day-tag">{day.substring(0, 3)}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="doctor-card-footer">
                                        <button
                                            className="btn btn-primary btn-full"
                                            onClick={() => onBookDoctor(doctor)}
                                        >
                                            Book Appointment
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="no-results">
                            <span className="no-results-icon">🔎</span>
                            <h3>No specialists found</h3>
                            <p>Try adjusting your search or filters to find what you're looking for.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default DoctorList;
