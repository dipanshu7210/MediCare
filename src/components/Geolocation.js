import React, { useState, useEffect } from 'react';
import '../doctors.css';

const Geolocation = () => {
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [nearbyHospitals, setNearbyHospitals] = useState([]);
  const [searchRadius, setSearchRadius] = useState(10);
  const [mapCenter, setMapCenter] = useState([40.7128, -74.0060]); // Default to NYC
  const [showHospitals, setShowHospitals] = useState(true);

  const getCurrentLocation = async () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by this browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ latitude, longitude });
        setMapCenter([latitude, longitude]);
        
        // Fetch nearby hospitals
        await fetchNearbyHospitals(latitude, longitude, searchRadius);
        setLoading(false);
      },
      (error) => {
        setError('Unable to retrieve your location. Please check your browser permissions.');
        setLoading(false);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000
      }
    );
  };

  const fetchNearbyHospitals = async (lat, lng, radius) => {
    try {
      const response = await fetch('http://localhost:5000/api/nearby-hospitals', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          latitude: lat,
          longitude: lng,
          radius: radius
        })
      });

      if (response.ok) {
        const data = await response.json();
        setNearbyHospitals(data.hospitals || []);
        console.log('Fetched hospitals:', data.hospitals);
      } else {
        console.error('Error fetching hospitals:', response.statusText);
      }
    } catch (error) {
      console.error('Error fetching hospitals:', error);
    }
  };

  const getAddressFromCoords = async (lat, lng) => {
    try {
      // In a real app, you would use a geocoding service like Google Maps API
      return 'New York, NY, USA';
    } catch (err) {
      return 'Location detected';
    }
  };


  const handleRadiusChange = async (newRadius) => {
    setSearchRadius(newRadius);
    if (location) {
      await fetchNearbyHospitals(location.latitude, location.longitude, newRadius);
    }
  };

  const getDirections = (lat, lng) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
    window.open(url, '_blank');
  };

  return (
    <div className="geolocation-page">
      <div className="container">
        {/* Header */}
        <div className="geolocation-header">
          <h1 className="geolocation-title">Hospitals Near You</h1>
          <p className="geolocation-subtitle">
            Use your location to discover hospitals and medical facilities in your area
          </p>
        </div>

        {/* Location Controls */}
        <div className="location-controls">
          <div className="location-card">
            <div className="location-info">
              <i className="fas fa-map-marker-alt"></i>
              <div className="location-details">
                <h3>Your Location</h3>
                {location ? (
                  <p className="location-coords">
                    {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                  </p>
                ) : (
                  <p className="location-placeholder">Location not detected</p>
                )}
              </div>
            </div>
            <button 
              className="location-btn" 
              onClick={getCurrentLocation}
              disabled={loading}
            >
              {loading ? (
                <>
                  <i className="fas fa-spinner fa-spin"></i>
                  Detecting...
                </>
              ) : (
                <>
                  <i className="fas fa-crosshairs"></i>
                  Get My Location
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="error-message">
              <i className="fas fa-exclamation-triangle"></i>
              <p>{error}</p>
            </div>
          )}

          {/* Search Radius */}
          <div className="radius-control">
            <label htmlFor="radius">Search Radius:</label>
            <select 
              id="radius" 
              value={searchRadius} 
              onChange={(e) => handleRadiusChange(Number(e.target.value))}
            >
              <option value={5}>5 km</option>
              <option value={10}>10 km</option>
              <option value={25}>25 km</option>
              <option value={50}>50 km</option>
            </select>
          </div>

          {/* Toggle Controls */}
          <div className="toggle-controls">
            <label className="toggle-label">
              <input 
                type="checkbox" 
                checked={showHospitals}
                onChange={(e) => setShowHospitals(e.target.checked)}
              />
              <span className="toggle-text">Show Hospitals</span>
            </label>
          </div>
        </div>

        {/* Map Placeholder */}
        {location && (
          <div className="map-container">
            <div className="map-header">
              <h3>
                <i className="fas fa-map"></i>
                Hospital Discovery Map
              </h3>
              <p>Your location: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}</p>
              <p>Search radius: {searchRadius} km | Hospitals found: {nearbyHospitals.length}</p>
            </div>
            <div className="map-placeholder">
              <div className="map-info">
                <i className="fas fa-map-marked-alt"></i>
                <h4>Interactive Map View</h4>
                <p>Your location is marked on the map below</p>
                <div className="location-display">
                  <strong>Coordinates:</strong> {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                </div>
                <div className="radius-display">
                  <strong>Search Radius:</strong> {searchRadius} km
                </div>
                <div className="hospitals-count">
                  <strong>Hospitals Found:</strong> {nearbyHospitals.length}
                </div>
                <div className="map-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={() => window.open(`https://www.google.com/maps/@${location.latitude},${location.longitude},13z`)}
                  >
                    <i className="fas fa-external-link-alt"></i>
                    Open in Google Maps
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}


        {/* Nearby Hospitals */}
        {nearbyHospitals.length > 0 ? (
          <div className="nearby-hospitals">
            <h2 className="hospitals-section-title">
              <i className="fas fa-hospital"></i>
              Hospitals Near You ({nearbyHospitals.length})
            </h2>
            
            <div className="hospitals-grid">
              {nearbyHospitals.map((hospital) => (
                <div key={hospital.id} className="hospital-card">
                  <div className="hospital-header">
                    <div className="hospital-icon-large">
                      <i className="fas fa-hospital"></i>
                    </div>
                    <div className="hospital-info">
                      <h3 className="hospital-name" title={hospital.name}>{hospital.name}</h3>
                      <p className="hospital-type">{hospital.type}</p>
                      <div className="hospital-distance">
                        <i className="fas fa-map-marker-alt"></i>
                        <span>{hospital.distance} km away</span>
                      </div>
                    </div>
                    <div className="hospital-tags">
                      {hospital.emergency === 'yes' && (
                        <span className="tag emergency-tag">Emergency</span>
                      )}
                      {hospital.wheelchair === 'yes' && (
                        <span className="tag accessibility-tag">Wheelchair Accessible</span>
                      )}
                    </div>
                  </div>
                  
                  <div className="hospital-details">
                    {hospital.address && (
                      <div className="detail-row">
                        <i className="fas fa-map-marker-alt"></i>
                        <span>{hospital.address}</span>
                      </div>
                    )}
                    {hospital.phone && (
                      <div className="detail-row">
                        <i className="fas fa-phone"></i>
                        <span>{hospital.phone}</span>
                      </div>
                    )}
                    {hospital.website && (
                      <div className="detail-row">
                        <i className="fas fa-globe"></i>
                        <a href={hospital.website} target="_blank" rel="noopener noreferrer">
                          Visit Website
                        </a>
                      </div>
                    )}
                    {hospital.specialties.length > 0 && (
                      <div className="detail-row">
                        <i className="fas fa-stethoscope"></i>
                        <span>Specialties: {hospital.specialties.join(', ')}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="hospital-actions">
                    <button 
                      className="btn btn-primary"
                      onClick={() => getDirections(hospital.lat, hospital.lng)}
                    >
                      <i className="fas fa-directions"></i>
                      Get Directions
                    </button>
                    {hospital.phone && (
                      <button 
                        className="btn btn-secondary"
                        onClick={() => window.open(`tel:${hospital.phone}`)}
                      >
                        <i className="fas fa-phone"></i>
                        Call
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : location && (
          <div className="no-hospitals">
            <div className="no-hospitals-content">
              <i className="fas fa-hospital"></i>
              <h3>No Hospitals Found</h3>
              <p>No hospitals were found within your selected radius of {searchRadius} km.</p>
              <p>Try increasing the search radius or check your location settings.</p>
              <div className="no-hospitals-actions">
                <button 
                  className="btn btn-primary"
                  onClick={() => handleRadiusChange(25)}
                >
                  <i className="fas fa-search-plus"></i>
                  Search 25km Radius
                </button>
                <button 
                  className="btn btn-secondary"
                  onClick={getCurrentLocation}
                >
                  <i className="fas fa-redo"></i>
                  Refresh Location
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Emergency Services */}
        <div className="emergency-section">
          <h2 className="emergency-title">
            <i className="fas fa-ambulance"></i>
            Emergency Services
          </h2>
          <div className="emergency-grid">
            <div className="emergency-card">
              <i className="fas fa-phone-alt"></i>
              <h3>Emergency Hotline</h3>
              <p>112</p>
              <button className="emergency-btn" onClick={() => window.open('tel:112')}>
                Call Now
              </button>
            </div>
            <div className="emergency-card">
              <i className="fas fa-hospital"></i>
              <h3>Nearest Hospital</h3>
              <p>{nearbyHospitals.length > 0 ? nearbyHospitals[0].name : 'No hospitals found'}</p>
              <p className="hospital-distance">
                {nearbyHospitals.length > 0 ? `${nearbyHospitals[0].distance} km away` : 'Please enable location'}
              </p>
              <button 
                className="emergency-btn"
                onClick={() => nearbyHospitals.length > 0 && getDirections(nearbyHospitals[0].lat, nearbyHospitals[0].lng)}
                disabled={nearbyHospitals.length === 0}
              >
                Get Directions
              </button>
            </div>
            <div className="emergency-card">
              <i className="fas fa-first-aid"></i>
              <h3>Urgent Care</h3>
              <p>QuickCare Medical Center</p>
              <button className="emergency-btn">
                Find Location
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Geolocation;
