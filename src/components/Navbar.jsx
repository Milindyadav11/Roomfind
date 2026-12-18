import React from 'react';
import { Home, Heart, Sun, Moon, Plus, Globe } from 'lucide-react';

export default function Navbar({ theme, toggleTheme, wishlistCount, onHostClick }) {
  return (
    <header className="navbar glass">
      {/* Brand Logo */}
      <div className="flex items-center gap-2 cursor-pointer" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <div style={{
          background: 'var(--primary-gradient)',
          borderRadius: '50%',
          width: '2.5rem',
          height: '2.5rem',
          display: 'flex',
          alignItems: 'center',
          justify: 'center',
          justifyContent: 'center',
          color: 'white',
          boxShadow: 'var(--shadow-glow)'
        }}>
          <Home size={20} />
        </div>
        <span style={{
          fontFamily: 'var(--font-headers)',
          fontSize: '1.25rem',
          fontWeight: 800,
          background: 'var(--primary-gradient)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          HavenStay
        </span>
      </div>

      {/* Navigation (Desktop) */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <button 
          onClick={onHostClick}
          className="btn-primary"
          style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
        >
          <Plus size={16} /> Host a Room
        </button>

        {/* Favorites Wishlist Indicator */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
          <Heart size={22} className={wishlistCount > 0 ? 'text-accent' : ''} style={{
            color: wishlistCount > 0 ? 'var(--accent)' : 'var(--text-secondary)',
            fill: wishlistCount > 0 ? 'var(--accent)' : 'none',
            transition: 'all 0.3s ease'
          }} />
          {wishlistCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '-6px',
              right: '-6px',
              background: 'var(--accent)',
              color: 'white',
              fontSize: '0.7rem',
              fontWeight: 'bold',
              borderRadius: '50%',
              width: '16px',
              height: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 5px rgba(244, 63, 94, 0.4)'
            }}>
              {wishlistCount}
            </span>
          )}
        </div>

        {/* Dark/Light Mode Slider Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          {theme === 'dark' ? <Moon size={16} style={{ color: 'var(--text-secondary)' }} /> : <Sun size={16} style={{ color: 'var(--text-secondary)' }} />}
          <label className="theme-switch">
            <input 
              type="checkbox" 
              checked={theme === 'dark'} 
              onChange={toggleTheme} 
            />
            <span className="switch-slider"></span>
          </label>
        </div>

        {/* User Actions */}
        <button style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--text-secondary)',
          fontWeight: 600,
          cursor: 'pointer',
          fontSize: '0.875rem'
        }}>
          Sign In
        </button>
      </nav>
    </header>
  );
}
