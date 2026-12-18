import React, { useState } from 'react';
import { X, Check } from 'lucide-react';

const PRESET_IMAGES = [
  {
    name: 'Modern Penthouse',
    url: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Boho Cozy Studio',
    url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Minimalist Loft',
    url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80'
  },
  {
    name: 'Emerald Forest Flat',
    url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80'
  }
];

export default function HostRoomModal({ onClose, onSubmit }) {
  const [title, setTitle] = useState('');
  const [rent, setRent] = useState('');
  const [location, setLocation] = useState('Capitol Hill, Seattle');
  const [description, setDescription] = useState('');
  const [selectedImg, setSelectedImg] = useState(PRESET_IMAGES[0].url);
  const [customImgUrl, setCustomImgUrl] = useState('');
  const [amenities, setAmenities] = useState([]);

  const amenityOptions = [
    'Fast WiFi', 
    'Gym Access', 
    'Private Bath', 
    'Furnished', 
    'Utilities Included', 
    'Parking Space', 
    'Shared Kitchen'
  ];

  const handleAmenityToggle = (option) => {
    setAmenities(prev => 
      prev.includes(option) 
        ? prev.filter(item => item !== option) 
        : [...prev, option]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !rent || !description) return;

    // Generate random coordinate for the interactive map
    const mapCoords = {
      x: Math.floor(Math.random() * 50) + 25, // between 25 and 75
      y: Math.floor(Math.random() * 50) + 25
    };

    const newRoom = {
      id: Date.now(),
      title,
      rent: parseFloat(rent),
      location,
      description,
      rating: 5.0, // starts verified/perfect
      verified: true,
      images: [customImgUrl || selectedImg],
      amenities,
      mapCoords
    };

    onSubmit(newRoom);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content host-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        <h2 className="form-title">Host a Room on HavenStay</h2>
        <p className="form-subtitle">Share your room listing and start receiving verified bookings.</p>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            
            {/* Title */}
            <div className="form-group form-col-span-2">
              <label>Listing Title</label>
              <input 
                type="text" 
                placeholder="e.g. Sunny Studio near Downtown" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            {/* Rent price */}
            <div className="form-group">
              <label>Monthly Rent ($ USD)</label>
              <input 
                type="number" 
                placeholder="e.g. 1200" 
                value={rent}
                onChange={(e) => setRent(e.target.value)}
                required
              />
            </div>

            {/* Neighborhood */}
            <div className="form-group">
              <label>Neighborhood Location</label>
              <select value={location} onChange={(e) => setLocation(e.target.value)}>
                <option value="Capitol Hill, Seattle">Capitol Hill, Seattle</option>
                <option value="Downtown Center, Seattle">Downtown Center, Seattle</option>
                <option value="Greenwood Village, Seattle">Greenwood Village, Seattle</option>
                <option value="Ballard, Seattle">Ballard, Seattle</option>
                <option value="Fremont, Seattle">Fremont, Seattle</option>
              </select>
            </div>

            {/* Description */}
            <div className="form-group form-col-span-2">
              <label>Description</label>
              <textarea 
                rows="3" 
                placeholder="Tell guests about your room, shared spaces, and surrounding areas..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              ></textarea>
            </div>

            {/* Image Preset Picker */}
            <div className="form-group form-col-span-2">
              <label>Select Room Photography</label>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.5rem', marginTop: '0.25rem' }}>
                {PRESET_IMAGES.map((img, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => {
                      setSelectedImg(img.url);
                      setCustomImgUrl('');
                    }}
                    style={{
                      height: '80px',
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      position: 'relative',
                      cursor: 'pointer',
                      border: selectedImg === img.url && !customImgUrl ? '3px solid var(--primary)' : '1px solid var(--border-color)',
                      boxShadow: selectedImg === img.url && !customImgUrl ? 'var(--shadow-glow)' : 'none',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <img src={img.url} alt={img.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    {selectedImg === img.url && !customImgUrl && (
                      <div style={{
                        position: 'absolute',
                        top: '4px',
                        right: '4px',
                        background: 'var(--primary)',
                        color: 'white',
                        borderRadius: '50%',
                        padding: '2px'
                      }}>
                        <Check size={10} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
              
              <div style={{ marginTop: '0.75rem' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>Or input a custom image URL:</span>
                <input 
                  type="url" 
                  placeholder="https://images.unsplash.com/..." 
                  value={customImgUrl}
                  onChange={(e) => {
                    setCustomImgUrl(e.target.value);
                  }}
                  style={{
                    width: '100%',
                    marginTop: '0.25rem',
                    padding: '0.6rem',
                    fontSize: '0.85rem'
                  }}
                />
              </div>
            </div>

            {/* Amenities Toggle Checks */}
            <div className="form-group form-col-span-2">
              <label>Select Included Amenities</label>
              <div className="checkbox-group">
                {amenityOptions.map((option) => {
                  const isChecked = amenities.includes(option);
                  return (
                    <label 
                      key={option} 
                      className={`checkbox-label ${isChecked ? 'checked' : ''}`}
                      onClick={() => handleAmenityToggle(option)}
                    >
                      <input 
                        type="checkbox" 
                        checked={isChecked}
                        readOnly 
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Form Footer Actions */}
          <div className="form-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Publish Listing
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
