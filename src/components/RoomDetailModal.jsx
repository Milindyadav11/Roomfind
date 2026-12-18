import React, { useState } from 'react';
import { X, Star, Calendar, ShieldCheck, User, Wifi, Dumbbell, Bath, Car, Utensils, Zap, Send } from 'lucide-react';

export default function RoomDetailModal({ room, onClose, onBookSuccess }) {
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('1');
  const [booked, setBooked] = useState(false);
  const [contactMessage, setContactMessage] = useState('');
  const [sentMessage, setSentMessage] = useState(false);

  if (!room) return null;

  // Icons map for amenities
  const getAmenityIcon = (name) => {
    const n = name.toLowerCase();
    if (n.includes('wifi') || n.includes('internet')) return <Wifi size={16} />;
    if (n.includes('gym') || n.includes('fitness')) return <Dumbbell size={16} />;
    if (n.includes('bath') || n.includes('shower')) return <Bath size={16} />;
    if (n.includes('parking') || n.includes('car')) return <Car size={16} />;
    if (n.includes('kitchen') || n.includes('dining')) return <Utensils size={16} />;
    return <Zap size={16} />;
  };

  // Image arrays
  const imageUrls = Array.isArray(room.images) 
    ? room.images 
    : [room.image || room.src || 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80'];

  // Pad image URLs to 3 elements for the grid
  const galleryImgs = [...imageUrls];
  while (galleryImgs.length < 3) {
    galleryImgs.push('https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80');
  }

  // Calculate pricing breakdown
  const rentVal = room.rent;
  const calculateDays = () => {
    if (!checkIn || !checkOut) return 1;
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const days = calculateDays();
  const baseCost = Math.round((rentVal / 30) * days);
  const cleaningFee = 85;
  const serviceFee = Math.round(baseCost * 0.08);
  const totalCost = baseCost + cleaningFee + serviceFee;

  const handleBooking = (e) => {
    e.preventDefault();
    setBooked(true);
    setTimeout(() => {
      onBookSuccess(room.title);
      onClose();
    }, 1500);
  };

  const handleContactHost = (e) => {
    e.preventDefault();
    if (!contactMessage.trim()) return;
    setSentMessage(true);
    setContactMessage('');
    setTimeout(() => setSentMessage(false), 3000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose}>
          <X size={20} />
        </button>

        {/* Dynamic Gallery Header */}
        <div className="detail-gallery">
          <img src={galleryImgs[0]} alt="Gallery Main" className="gallery-main-img" />
          <div className="gallery-side">
            <img src={galleryImgs[1]} alt="Gallery Thumbnail 1" className="gallery-side-img" />
            <img src={galleryImgs[2]} alt="Gallery Thumbnail 2" className="gallery-side-img" />
          </div>
        </div>

        {/* Details and Booking Grid */}
        <div className="detail-grid">
          
          {/* Left Side: Room Details */}
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div>
                <h2 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: '0.25rem' }}>
                  {room.title}
                </h2>
                <p style={{ color: 'var(--text-tertiary)', fontWeight: 600, fontSize: '0.9rem' }}>
                  {room.location}
                </p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', background: 'var(--bg-surface-container)', padding: '0.4rem 0.75rem', borderRadius: 'var(--radius-md)', fontWeight: 700 }}>
                <Star size={16} style={{ fill: '#eab308', color: '#eab308' }} />
                <span>{room.rating.toFixed(2)}</span>
              </div>
            </div>

            {/* Verified badge */}
            {room.verified && (
              <div style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.35rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                background: 'var(--success-container)',
                color: 'var(--on-success-container)',
                fontWeight: 700,
                fontSize: '0.75rem',
                marginBottom: '1.5rem'
              }}>
                <ShieldCheck size={14} />
                <span>VERIFIED HOST & PROPERTY</span>
              </div>
            )}

            {/* Room description */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>About this space</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, fontSize: '0.95rem' }}>
                {room.description} This property has been personally checked and verified. It offers a spacious living environment, fast internet connectivity, premium fittings, and close proximity to public transportation, shopping hubs, and standard public parks.
              </p>
            </div>

            {/* Amenities Grid */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem', color: 'var(--text-primary)' }}>What this place offers</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
                {room.amenities && room.amenities.map((amenity, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    <div style={{
                      width: '2rem',
                      height: '2rem',
                      borderRadius: 'var(--radius-sm)',
                      background: 'var(--bg-surface-container)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--primary)'
                    }}>
                      {getAmenityIcon(amenity)}
                    </div>
                    <span>{amenity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Host Section & Message box */}
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1rem' }}>
                <div className="review-avatar" style={{ width: '3rem', height: '3rem', fontSize: '1.2rem' }}>
                  H
                </div>
                <div>
                  <h4 style={{ fontWeight: 700, color: 'var(--text-primary)' }}>Hosted by Sarah Jenkins</h4>
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>Joined in 2023 • Response Rate: 98%</p>
                </div>
              </div>

              {/* Host Quick Message */}
              <form onSubmit={handleContactHost} style={{ display: 'flex', gap: '0.5rem' }}>
                <input 
                  type="text" 
                  placeholder="Ask the host a question..." 
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  style={{
                    flex: 1,
                    padding: '0.75rem',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-app)',
                    color: 'var(--text-primary)',
                    borderRadius: 'var(--radius-md)',
                    outline: 'none',
                    fontSize: '0.875rem'
                  }}
                />
                <button type="submit" className="btn-primary" style={{ padding: '0.75rem' }}>
                  <Send size={16} />
                </button>
              </form>
              {sentMessage && (
                <p style={{ color: 'var(--success)', fontSize: '0.8rem', fontWeight: 600, marginTop: '0.5rem' }}>
                  Message sent! Sarah will get back to you shortly.
                </p>
              )}
            </div>

            {/* Testimonials / Reviews */}
            <div className="reviews-section">
              <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>User Reviews</h3>
              
              <div className="review-item">
                <div className="review-user-row">
                  <div className="review-avatar">JD</div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>John Doe</h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                      <div style={{ display: 'flex', color: '#eab308' }}><Star size={10} style={{ fill: 'currentColor' }} /></div>
                      <span>5.0 • June 2026</span>
                    </div>
                  </div>
                </div>
                <p className="review-content">
                  Absolutely amazing room! Extremely clean, the lighting is beautiful, and the host was very friendly. Highly recommended for long stays.
                </p>
              </div>

              <div className="review-item">
                <div className="review-user-row">
                  <div className="review-avatar" style={{ background: '#fbcfe8', color: '#db2777' }}>MS</div>
                  <div>
                    <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>Mila Stone</h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>
                      <div style={{ display: 'flex', color: '#eab308' }}><Star size={10} style={{ fill: 'currentColor' }} /></div>
                      <span>4.8 • May 2026</span>
                    </div>
                  </div>
                </div>
                <p className="review-content">
                  The design of the flat is so modern and vibrant. Fast WiFi made working from home a breeze. Will definitely book again.
                </p>
              </div>
            </div>
          </div>

          {/* Right Side: Booking request widget */}
          <div>
            <div className="booking-card">
              <div className="booking-price-header">
                <div>
                  <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    ${room.rent}
                  </span>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}> / month</span>
                </div>
              </div>

              <form onSubmit={handleBooking}>
                <div className="booking-form-group">
                  <div className="booking-field">
                    <label>Check In</label>
                    <input 
                      type="date" 
                      required 
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                    />
                  </div>
                  <div className="booking-field">
                    <label>Check Out</label>
                    <input 
                      type="date" 
                      required 
                      value={checkOut}
                      onChange={(e) => setCheckOut(e.target.value)}
                    />
                  </div>
                  <div className="booking-field">
                    <label>Guests</label>
                    <input 
                      type="number" 
                      min="1" 
                      max="4" 
                      value={guests} 
                      onChange={(e) => setGuests(e.target.value)}
                      required 
                    />
                  </div>
                </div>

                {/* Calculation Breakdown */}
                {checkIn && checkOut && (
                  <div style={{ marginTop: '1rem' }}>
                    <div className="booking-calc-row">
                      <span>${Math.round(rentVal / 30)} x {days} nights</span>
                      <span>${baseCost}</span>
                    </div>
                    <div className="booking-calc-row">
                      <span>Cleaning fee</span>
                      <span>${cleaningFee}</span>
                    </div>
                    <div className="booking-calc-row">
                      <span>HavenStay service fee</span>
                      <span>${serviceFee}</span>
                    </div>
                    <div className="booking-calc-total">
                      <span>Total</span>
                      <span>${totalCost}</span>
                    </div>
                  </div>
                )}

                <button 
                  type="submit" 
                  disabled={booked}
                  className="btn-accent" 
                  style={{ width: '100%', justifyContent: 'center', padding: '1rem', marginTop: '0.5rem' }}
                >
                  {booked ? 'Processing Payment...' : 'Request to Book'}
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
