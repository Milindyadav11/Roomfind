import React, { useState } from 'react';
import { Heart, Star, ChevronLeft, ChevronRight, ShieldCheck } from 'lucide-react';

export default function RoomCard({ 
  room, 
  isFavorite, 
  onFavoriteToggle, 
  onViewDetails, 
  onMouseEnter, 
  onMouseLeave 
}) {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);

  // Fallback to single image if array doesn't exist
  const imageUrls = Array.isArray(room.images) 
    ? room.images 
    : [room.image || room.src || 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80'];

  const handlePrevImage = (e) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev === 0 ? imageUrls.length - 1 : prev - 1));
  };

  const handleNextImage = (e) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) => (prev === imageUrls.length - 1 ? 0 : prev + 1));
  };

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onFavoriteToggle(room.id);
  };

  return (
    <article 
      className="room-card"
      onMouseEnter={() => onMouseEnter && onMouseEnter(room.id)}
      onMouseLeave={() => onMouseLeave && onMouseLeave()}
      onClick={() => onViewDetails(room)}
    >
      {/* Image and Tag Overlays */}
      <div className="room-card-image-wrapper">
        <img 
          src={imageUrls[currentImgIndex]} 
          alt={room.title} 
          className="room-card-img" 
        />
        
        {/* Status badges */}
        {room.verified && (
          <div className="room-card-badge badge-verified" style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <ShieldCheck size={14} />
            <span>Verified</span>
          </div>
        )}

        {/* Favorite Button */}
        <button 
          className={`room-card-favorite-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavoriteClick}
          aria-label="Add to favorites"
        >
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>

        {/* Carousel buttons (only display if multiple images exist) */}
        {imageUrls.length > 1 && (
          <>
            <button className="carousel-btn prev" onClick={handlePrevImage}>
              <ChevronLeft size={16} />
            </button>
            <button className="carousel-btn next" onClick={handleNextImage}>
              <ChevronRight size={16} />
            </button>
          </>
        )}
      </div>

      {/* Content Details */}
      <div className="room-card-content">
        <div>
          {/* Header row */}
          <div className="room-card-header">
            <h3 className="room-card-title">{room.title}</h3>
            <div className="room-card-rating">
              <Star size={16} />
              <span>{room.rating.toFixed(2)}</span>
            </div>
          </div>

          <p style={{ 
            fontSize: '0.75rem', 
            color: 'var(--text-tertiary)', 
            fontWeight: 600, 
            marginBottom: '0.5rem',
            textTransform: 'uppercase',
            letterSpacing: '0.05em'
          }}>
            {room.location}
          </p>

          <p className="room-card-description">{room.description}</p>
          
          {/* Amenities badges */}
          <div className="room-card-amenities">
            {room.amenities && room.amenities.map((amenity, index) => (
              <span key={index} className="amenity-pill">
                {amenity}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Pricing row */}
        <div className="room-card-footer">
          <div className="room-card-price">
            ${room.rent}<span>/ month</span>
          </div>
          <button 
            className="btn-secondary"
            style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(room);
            }}
          >
            View Details
          </button>
        </div>
      </div>
    </article>
  );
}
