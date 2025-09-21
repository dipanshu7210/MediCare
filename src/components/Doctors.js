import React, { useState, useEffect } from 'react';
import '../doctors.css';

const Doctors = () => {
  const [location, setLocation] = useState('Getting your location...');
  const [doctorCount, setDoctorCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [selectedDistance, setSelectedDistance] = useState('10');
  const [doctors, setDoctors] = useState([]);

  const specialties = [
    { value: 'all', label: 'All Specialties' },
    { value: 'cardiology', label: 'Cardiology' },
    { value: 'dermatology', label: 'Dermatology' },
    { value: 'neurology', label: 'Neurology' },
    { value: 'orthopedics', label: 'Orthopedics' },
    { value: 'pediatrics', label: 'Pediatrics' },
    { value: 'gynecology', label: 'Gynecology' },
    { value: 'psychiatry', label: 'Psychiatry' }
  ];

  const sampleDoctors = [
    {
      id: 1,
      name: 'Dr. Sarah Johnson',
      specialty: 'Cardiology',
      rating: 4.8,
      reviews: 124,
      distance: '0.5 km',
      experience: '15 years',
      fees: '$150',
      availability: 'Available today',
      image: 'https://via.placeholder.com/80x80/8B5CF6/FFFFFF?text=SJ'
    },
    {
      id: 2,
      name: 'Dr. Michael Chen',
      specialty: 'Dermatology',
      rating: 4.9,
      reviews: 89,
      distance: '1.2 km',
      experience: '12 years',
      fees: '$120',
      availability: 'Available tomorrow',
      image: 'https://via.placeholder.com/80x80/10B981/FFFFFF?text=MC'
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      specialty: 'Pediatrics',
      rating: 4.7,
      reviews: 156,
      distance: '0.8 km',
      experience: '8 years',
      fees: '$100',
      availability: 'Available today',
      image: 'https://via.placeholder.com/80x80/3B82F6/FFFFFF?text=ER'
    }
  ];

  useEffect(() => {
    // Simulate getting location
    setTimeout(() => {
      setLocation('New York, NY, USA');
      setDoctorCount(sampleDoctors.length);
      setDoctors(sampleDoctors);
    }, 2000);
  }, []);

  const updateLocation = () => {
    setLocation('Getting your location...');
    setTimeout(() => {
      setLocation('New York, NY, USA');
    }, 1000);
  };

  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'all' || 
                            doctor.specialty.toLowerCase() === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  const bookAppointment = (doctorId) => {
    alert(`Booking appointment with doctor ${doctorId}. This would normally redirect to booking page.`);
  };

  return (
    <div className="doctors-page">
      <div className="container">
        {/* Header */}
        <div className="doctors-header">
          <h1 className="doctors-title">Doctors near you</h1>
          <p className="doctors-subtitle">
            Find qualified healthcare providers in your area
          </p>
        </div>

        {/* Location Status */}
        <div className="location-status">
          <div className="location-card">
            <div className="location-info">
              <i className="fas fa-map-marker-alt"></i>
              <div className="location-details">
                <p className="location-address">{location}</p>
                <p className="location-count">{doctorCount} doctors found</p>
              </div>
            </div>
            <button className="update-location-btn" onClick={updateLocation}>
              <i className="fas fa-crosshairs"></i>
              Update
            </button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="search-filters">
          <div className="search-container">
            <div className="search-input-wrapper">
              <i className="fas fa-search"></i>
              <input 
                type="text" 
                placeholder="Search doctors, specialties, or locations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <select 
              className="filter-select"
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
            >
              {specialties.map(specialty => (
                <option key={specialty.value} value={specialty.value}>
                  {specialty.label}
                </option>
              ))}
            </select>

            <select 
              className="filter-select"
              value={selectedDistance}
              onChange={(e) => setSelectedDistance(e.target.value)}
            >
              <option value="5">Within 5 km</option>
              <option value="10">Within 10 km</option>
              <option value="25">Within 25 km</option>
              <option value="50">Within 50 km</option>
            </select>
          </div>
        </div>

        {/* Doctors List */}
        <div className="doctors-list">
          {filteredDoctors.map(doctor => (
            <div key={doctor.id} className="doctor-card">
              <div className="doctor-image">
                <img src={doctor.image} alt={doctor.name} />
              </div>
              <div className="doctor-info">
                <div className="doctor-header">
                  <h3 className="doctor-name">{doctor.name}</h3>
                  <div className="doctor-rating">
                    <i className="fas fa-star"></i>
                    <span>{doctor.rating}</span>
                    <span className="rating-count">({doctor.reviews})</span>
                  </div>
                </div>
                <p className="doctor-specialty">{doctor.specialty}</p>
                <div className="doctor-details">
                  <div className="detail-item">
                    <i className="fas fa-map-marker-alt"></i>
                    <span>{doctor.distance}</span>
                  </div>
                  <div className="detail-item">
                    <i className="fas fa-clock"></i>
                    <span>{doctor.experience}</span>
                  </div>
                  <div className="detail-item">
                    <i className="fas fa-dollar-sign"></i>
                    <span>{doctor.fees}</span>
                  </div>
                </div>
                <div className="doctor-availability">
                  <i className="fas fa-check-circle"></i>
                  <span>{doctor.availability}</span>
                </div>
              </div>
              <div className="doctor-actions">
                <button className="btn btn-primary" onClick={() => bookAppointment(doctor.id)}>
                  Book Appointment
                </button>
                <button className="btn btn-secondary">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredDoctors.length === 0 && (
          <div className="no-doctors">
            <i className="fas fa-search"></i>
            <h3>No doctors found</h3>
            <p>Try adjusting your search criteria or location</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Doctors;
