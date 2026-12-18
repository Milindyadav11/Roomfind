import React, { useState, useRef, useEffect } from 'react';
import { Plus, Minus, MapPin, Navigation } from 'lucide-react';

export default function RoomMap({ 
  rooms, 
  activeRoomId, 
  setActiveRoomId, 
  onViewDetails 
}) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const mapRef = useRef(null);

  // Zoom handlers
  const handleZoomIn = () => setZoom(prev => Math.min(prev + 0.25, 2.5));
  const handleZoomOut = () => setZoom(prev => Math.max(prev - 0.25, 0.75));
  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  // Dragging handlers for panning
  const handleMouseDown = (e) => {
    // Only drag with left click
    if (e.button !== 0) return;
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setPan({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const handleGlobalMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleGlobalMouseUp);
    return () => window.removeEventListener('mouseup', handleGlobalMouseUp);
  }, []);

  return (
    <div 
      className="map-canvas"
      ref={mapRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      style={{
        cursor: isDragging ? 'grabbing' : 'grab',
        position: 'relative',
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        background: 'var(--map-bg)'
      }}
    >
      {/* Interactive Vector Map Wrapper */}
      <div 
        style={{
          width: '100%',
          height: '100%',
          transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
          transformOrigin: 'center',
          transition: isDragging ? 'none' : 'transform 0.15s ease-out',
          position: 'absolute',
          top: 0,
          left: 0
        }}
      >
        {/* SVG City Map Elements */}
        <svg className="map-svg" viewBox="0 0 800 800" xmlns="http://www.w3.org/2000/svg">
          {/* Water Body / River */}
          <path 
            className="map-water" 
            d="M -50,150 Q 200,100 350,300 T 850,550 L 850,-50 L -50,-50 Z" 
            style={{ transition: 'fill 0.3s ease' }}
          />
          <path 
            className="map-water" 
            d="M 500,850 Q 600,650 750,600 T 900,450 L 900,900 L 500,900 Z" 
            style={{ transition: 'fill 0.3s ease' }}
          />

          {/* Parks & Greenery */}
          <rect className="map-park" x="120" y="250" width="180" height="150" rx="20" style={{ transition: 'fill 0.3s ease' }} />
          <rect className="map-park" x="550" y="100" width="160" height="200" rx="30" style={{ transition: 'fill 0.3s ease' }} />
          <rect className="map-park" x="50" y="600" width="220" height="120" rx="15" style={{ transition: 'fill 0.3s ease' }} />
          <circle className="map-park" cx="450" cy="500" r="70" style={{ transition: 'fill 0.3s ease' }} />

          {/* Grid Blocks / Districts */}
          <g className="map-grid-border">
            {/* Horizontal streets */}
            <line x1="0" y1="80" x2="800" y2="80" className="map-road" strokeWidth="12" />
            <line x1="0" y1="220" x2="800" y2="220" className="map-road" strokeWidth="14" />
            <line x1="0" y1="440" x2="800" y2="440" className="map-road" strokeWidth="12" />
            <line x1="0" y1="580" x2="800" y2="580" className="map-road" strokeWidth="16" />
            <line x1="0" y1="720" x2="800" y2="720" className="map-road" strokeWidth="10" />

            {/* Vertical streets */}
            <line x1="100" y1="0" x2="100" y2="800" className="map-road" strokeWidth="14" />
            <line x1="320" y1="0" x2="320" y2="800" className="map-road" strokeWidth="12" />
            <line x1="480" y1="0" x2="480" y2="800" className="map-road" strokeWidth="16" />
            <line x1="680" y1="0" x2="680" y2="800" className="map-road" strokeWidth="12" />

            {/* Diagonal Highways */}
            <line x1="-50" y1="750" x2="850" y2="150" className="map-road" strokeWidth="18" style={{ stroke: 'var(--border-color)', opacity: 0.5 }} />
          </g>

          {/* Highly stylized road names / indicators */}
          <text x="110" y="40" fill="var(--text-tertiary)" fontSize="10" fontWeight="bold" fontFamily="var(--font-headers)" letterSpacing="1">5TH AVE</text>
          <text x="330" y="420" fill="var(--text-tertiary)" fontSize="10" fontWeight="bold" fontFamily="var(--font-headers)" letterSpacing="1">BROADWAY</text>
          <text x="690" y="690" fill="var(--text-tertiary)" fontSize="10" fontWeight="bold" fontFamily="var(--font-headers)" letterSpacing="1">METRO BLVD</text>
        </svg>

        {/* Absolute HTML overlay pins placed over the map space (800x800) */}
        {rooms.map((room) => {
          // Fallback to random coordinate if not defined
          const x = room.mapCoords?.x ?? 50;
          const y = room.mapCoords?.y ?? 50;
          const isActive = activeRoomId === room.id;

          return (
            <div
              key={room.id}
              className={`map-pin-container ${isActive ? 'active' : ''}`}
              style={{
                left: `${(x / 100) * 800}px`,
                top: `${(y / 100) * 800}px`,
                position: 'absolute'
              }}
              onMouseEnter={() => setActiveRoomId(room.id)}
              onMouseLeave={() => setActiveRoomId(null)}
              onClick={() => onViewDetails(room)}
            >
              <div className="map-pin-bubble">
                <MapPin size={14} style={{ fill: 'currentColor' }} />
                <span>${room.rent}</span>
              </div>
              <div className="map-pin-pulse"></div>
            </div>
          );
        })}
      </div>

      {/* Map Control Overlays */}
      <div className="map-controls">
        <button className="map-control-btn" onClick={handleZoomIn} title="Zoom In">
          <Plus size={18} />
        </button>
        <button className="map-control-btn" onClick={handleZoomOut} title="Zoom Out">
          <Minus size={18} />
        </button>
        <button className="map-control-btn" onClick={handleReset} title="Reset Map" style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>
          <Navigation size={14} style={{ transform: 'rotate(45deg)' }} />
        </button>
      </div>

      {/* Glassy Map Stats Overlay */}
      <div 
        className="glass" 
        style={{
          position: 'absolute',
          top: '1rem',
          left: '1rem',
          padding: '0.65rem 1rem',
          borderRadius: 'var(--radius-md)',
          boxShadow: 'var(--shadow-md)',
          fontSize: '0.8rem',
          fontWeight: 600,
          color: 'var(--text-primary)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.5rem',
          pointerEvents: 'none',
          zIndex: 30
        }}
      >
        <div style={{ width: '8px', height: '8px', background: 'var(--success)', borderRadius: '50%' }}></div>
        <span>Map Live: Seattle Metro Area</span>
      </div>
    </div>
  );
}
