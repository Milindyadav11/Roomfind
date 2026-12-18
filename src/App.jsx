import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import RoomCard from './components/RoomCard';
import RoomMap from './components/RoomMap';
import RoomDetailModal from './components/RoomDetailModal';
import HostRoomModal from './components/HostRoomModal';
import { Search, SlidersHorizontal, Map, List, Star, ShieldAlert } from 'lucide-react';
import './App.css';

// Initial pre-populated listings with high quality images
const INITIAL_ROOMS = [
  {
    id: 1,
    title: 'The Loft at Downtown Center',
    rent: 1250,
    location: 'Downtown Center, Seattle',
    description: 'Private room in a spacious modern loft. Access to a shared kitchen, high-speed Wi-Fi, and a rooftop terrace with city views. Perfect for young professionals.',
    rating: 4.96,
    verified: true,
    amenities: ['Private Bath', 'In-unit Washer', 'Gym Access', 'Fast WiFi'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBfKTRqH1q60lgXvgkLmGubl_I59t7rJZWxI0gJ4oPn9GDC40N4A2gF9RnzKjMw2gI4f9YBwturO-N8JZ0hioCxYzuypQvyytIEfzKlFHxmsEOMZrT_k0JV0zJJsBXF4VASX-6W2Z1IzLHy7Nqhz1eihLU4OSUqydrp0Yr6kH3JDT7YsrTWoLYc_9xGCLHcIqkJIdyIMY3cyQUBY0AZR_4MH_kLll4g_F7Mail6URCTfowClsmQivJGkVCxzD2X21SLN3OxjZcRIAY',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80'
    ],
    mapCoords: { x: 30, y: 35 }
  },
  {
    id: 2,
    title: 'Sunny Heights Studio',
    rent: 950,
    location: 'Capitol Hill, Seattle',
    description: 'Quiet and secure studio apartment located in a residential neighborhood. Close to public transit and local cafes. Includes all utilities.',
    rating: 4.85,
    verified: false,
    amenities: ['Utilities Included', 'Furnished', 'Fast WiFi', 'Shared Kitchen'],
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXu_pmQPlq2gA7-1X4G0CjkZVvDFe-jg9gke63pkojAiqNqM8w2WmVulHXnadasf-LxKVp7luIf-ZrzzwL_i5htON9XfvFUXHDCoipac3npm2ObEeU4BJv8kk61kPR_D2TlflaRUu-PS_mYBSHHhmUNJOBord1qEV-Fzh4QrU3lzd-_Y05K1nYGk-75tIrZkje6n9FL76fJWD7txe7P2CHFEY6L763x_LcPhYAFur6QGVd0BrzbW533y5gu2j6YsQ4RN_M0nj2ik1Nc',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80'
    ],
    mapCoords: { x: 55, y: 50 }
  },
  {
    id: 3,
    title: 'Greenwood Oasis Flat',
    rent: 1400,
    location: 'Greenwood Village, Seattle',
    description: 'A beautiful private room overlooking the public park with vibrant natural light. Features high-end modern amenities and private parking. Perfect for corporate stays.',
    rating: 4.91,
    verified: true,
    amenities: ['Gym Access', 'Private Bath', 'Parking Space', 'Fast WiFi'],
    images: [
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=600&q=80'
    ],
    mapCoords: { x: 70, y: 30 }
  },
  {
    id: 4,
    title: 'Sunset Penthouse Room',
    rent: 1100,
    location: 'Ballard, Seattle',
    description: 'Private bedroom in a high-rise building with a stunning westward view of the bay. Close to city nightlife and gourmet restaurants.',
    rating: 4.79,
    verified: true,
    amenities: ['Furnished', 'Fast WiFi', 'Private Bath', 'Gym Access'],
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80',
      'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80'
    ],
    mapCoords: { x: 40, y: 75 }
  }
];

export default function App() {
  const [rooms, setRooms] = useState(INITIAL_ROOMS);
  const [favorites, setFavorites] = useState([1]); // Default item favorited
  const [theme, setTheme] = useState('light');
  
  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterVerified, setFilterVerified] = useState(false);
  const [filterUnderPrice, setFilterUnderPrice] = useState(false);
  const [filterWifi, setFilterWifi] = useState(false);
  const [filterFavorites, setFilterFavorites] = useState(false);
  const [sortBy, setSortBy] = useState('default'); // 'default', 'price-asc', 'price-desc', 'rating'

  // Syncing hover state between list and map
  const [activeRoomId, setActiveRoomId] = useState(null);

  // Modals visibility
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [isHostOpen, setIsHostOpen] = useState(false);

  // Toast alert
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  // Mobile layout toggles
  const [showMapOnMobile, setShowMapOnMobile] = useState(false);

  // Sync theme attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Handle toast notification
  const triggerToast = (msg) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleFavoriteToggle = (id) => {
    setFavorites(prev => {
      const isFav = prev.includes(id);
      if (isFav) {
        triggerToast('Removed from your favorites list.');
        return prev.filter(favId => favId !== id);
      } else {
        triggerToast('Saved to your favorites wishlist!');
        return [...prev, id];
      }
    });
  };

  const handleAddRoom = (newRoom) => {
    setRooms(prev => [newRoom, ...prev]);
    triggerToast(`"${newRoom.title}" listing published successfully!`);
  };

  const handleBookingSuccess = (roomTitle) => {
    triggerToast(`Booking request sent for "${roomTitle}"!`);
  };

  // Filter and Sort rooms
  const filteredRooms = rooms
    .filter(room => {
      const query = searchQuery.toLowerCase();
      const matchesSearch = 
        room.title.toLowerCase().includes(query) ||
        room.location.toLowerCase().includes(query) ||
        room.description.toLowerCase().includes(query);
      
      const matchesVerified = !filterVerified || room.verified;
      const matchesPrice = !filterUnderPrice || room.rent < 1200;
      const matchesWifi = !filterWifi || room.amenities.some(a => a.toLowerCase().includes('wifi'));
      const matchesFav = !filterFavorites || favorites.includes(room.id);

      return matchesSearch && matchesVerified && matchesPrice && matchesWifi && matchesFav;
    })
    .sort((a, b) => {
      if (sortBy === 'price-asc') return a.rent - b.rent;
      if (sortBy === 'price-desc') return b.rent - a.rent;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // default order
    });

  return (
    <div className="app-container">
      {/* Navbar section */}
      <Navbar 
        theme={theme} 
        toggleTheme={toggleTheme} 
        wishlistCount={favorites.length}
        onHostClick={() => setIsHostOpen(true)}
      />

      {/* Main split screen area */}
      <main className="main-content">
        
        {/* Left Side: Room Listing Panels */}
        <section 
          className="left-panel"
          style={{ display: showMapOnMobile && window.innerWidth <= 1024 ? 'none' : 'flex' }}
        >
          <div>
            <h1 className="page-title">
              Find Your Next <span className="gradient-text">Vibrant Stay</span>
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', fontWeight: 500 }}>
              Premium room shares and apartments in Seattle. Transparent pricing, verified hosts.
            </p>
            
            {/* Search and Filters box */}
            <div className="search-box-container">
              <div className="search-input-wrapper">
                <Search size={20} />
                <input 
                  type="text" 
                  className="search-input" 
                  placeholder="Search neighborhood, city, features..." 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {/* Filters list row */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                <div className="filters-row">
                  <button 
                    className={`filter-badge ${filterFavorites ? 'active' : ''}`}
                    onClick={() => setFilterFavorites(!filterFavorites)}
                  >
                    Favorites Only
                  </button>
                  <button 
                    className={`filter-badge ${filterVerified ? 'active' : ''}`}
                    onClick={() => setFilterVerified(!filterVerified)}
                  >
                    Verified Only
                  </button>
                  <button 
                    className={`filter-badge ${filterUnderPrice ? 'active' : ''}`}
                    onClick={() => setFilterUnderPrice(!filterUnderPrice)}
                  >
                    Under $1,200
                  </button>
                  <button 
                    className={`filter-badge ${filterWifi ? 'active' : ''}`}
                    onClick={() => setFilterWifi(!filterWifi)}
                  >
                    WiFi Included
                  </button>
                </div>

                {/* Sort selector */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>SORT:</span>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)}
                    style={{
                      padding: '0.35rem 0.75rem',
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-color)',
                      color: 'var(--text-primary)',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      outline: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    <option value="default">Relevance</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Rating</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Listings list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-tertiary)', fontWeight: 600 }}>
                Showing {filteredRooms.length} of {rooms.length} stays
              </span>
            </div>

            {filteredRooms.length > 0 ? (
              <div className="rooms-grid">
                {filteredRooms.map(room => (
                  <RoomCard
                    key={room.id}
                    room={room}
                    isFavorite={favorites.includes(room.id)}
                    onFavoriteToggle={handleFavoriteToggle}
                    onViewDetails={setSelectedRoom}
                    onMouseEnter={setActiveRoomId}
                    onMouseLeave={() => setActiveRoomId(null)}
                  />
                ))}
              </div>
            ) : (
              <div style={{
                textAlign: 'center',
                padding: '3rem 1.5rem',
                background: 'var(--bg-surface)',
                border: '1px dashed var(--border-color)',
                borderRadius: 'var(--radius-lg)',
                color: 'var(--text-secondary)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <ShieldAlert size={48} style={{ color: 'var(--accent)' }} />
                <div>
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.25rem', color: 'var(--text-primary)' }}>No matches found</h3>
                  <p style={{ fontSize: '0.875rem' }}>Try relaxing your search query or filter tags to see more listings.</p>
                </div>
                <button 
                  className="btn-secondary" 
                  onClick={() => {
                    setSearchQuery('');
                    setFilterVerified(false);
                    setFilterUnderPrice(false);
                    setFilterWifi(false);
                    setFilterFavorites(false);
                    setSortBy('default');
                  }}
                  style={{ fontSize: '0.85rem', padding: '0.5rem 1rem' }}
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>

          {/* Left panel footer */}
          <footer className="panel-footer">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h4 style={{ color: 'var(--primary)', fontWeight: 800, fontSize: '1.1rem', marginBottom: '0.25rem' }}>HavenStay</h4>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-tertiary)' }}>© 2026 HavenStay Inc. Premium Room Shares.</p>
              </div>
              <div className="panel-footer-links">
                <a href="#" className="footer-link">Support Hub</a>
                <a href="#" className="footer-link">Terms</a>
                <a href="#" className="footer-link">Careers</a>
                <a href="#" className="footer-link">Privacy Policy</a>
              </div>
            </div>
          </footer>
        </section>

        {/* Right Side: Map Canvas (visible on desktop or when toggled on mobile) */}
        <section 
          className="right-panel"
          style={{ 
            display: showMapOnMobile || window.innerWidth > 1024 ? 'block' : 'none',
            flex: 1
          }}
        >
          <RoomMap
            rooms={filteredRooms}
            activeRoomId={activeRoomId}
            setActiveRoomId={setActiveRoomId}
            onViewDetails={setSelectedRoom}
          />
        </section>

        {/* Floating View Switcher for Mobile */}
        <button
          className="btn-primary glass"
          onClick={() => setShowMapOnMobile(!showMapOnMobile)}
          style={{
            position: 'fixed',
            bottom: '2rem',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 150,
            display: 'inline-flex',
            boxShadow: 'var(--shadow-lg)',
            border: '1px solid var(--border-color)',
            background: 'var(--primary-gradient)'
          }}
        >
          {showMapOnMobile ? (
            <>
              <List size={16} /> Show List View
            </>
          ) : (
            <>
              <Map size={16} /> Show Map View
            </>
          )}
        </button>
      </main>

      {/* Pop-up Modals */}
      {selectedRoom && (
        <RoomDetailModal 
          room={selectedRoom} 
          onClose={() => setSelectedRoom(null)} 
          onBookSuccess={handleBookingSuccess}
        />
      )}

      {isHostOpen && (
        <HostRoomModal
          onClose={() => setIsHostOpen(false)}
          onSubmit={handleAddRoom}
        />
      )}

      {/* Success Notification Toaster Alert */}
      {showToast && (
        <div className="toast-success">
          <div style={{
            background: 'rgba(255, 255, 255, 0.2)',
            borderRadius: '50%',
            width: '1.5rem',
            height: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            ✓
          </div>
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
