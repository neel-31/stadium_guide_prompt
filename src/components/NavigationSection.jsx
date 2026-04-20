import React, { useState } from 'react';
import { MapPin, Navigation, Car, ChevronRight } from 'lucide-react';

export default function NavigationSection() {
  const [showFares, setShowFares] = useState(false);

  return (
    <section className="navigation-section" style={{ padding: 'var(--spacing-xl) var(--spacing-md)' }}>
      <h2 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.5rem', textAlign: 'left' }}>Getting There</h2>
      
      <div className="glass-panel" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)', textAlign: 'left' }}>
        <div className="flex-between">
          <div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: 'var(--spacing-xs)' }}>Grand Sports Stadium</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MapPin size={16} /> 123 Arena Boulevard, Metropolis
            </p>
          </div>
          <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Navigation size={18} /> Directions
          </button>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid var(--glass-border)', margin: 'var(--spacing-sm) 0' }} />

        <div className="flex-between">
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: 'var(--spacing-xs)' }}>Need a ride?</h4>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Estimated arrival: 15 mins</p>
          </div>
          <button 
            className="btn-primary" 
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'var(--color-bg-tertiary)' }}
            onClick={() => setShowFares(!showFares)}
          >
            <Car size={18} /> {showFares ? 'Hide Fares' : 'Book Cab'}
          </button>
        </div>

        {showFares && (
          <div className="animate-slide-in" style={{ marginTop: 'var(--spacing-sm)', padding: 'var(--spacing-md)', background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-md)' }}>
            <h5 style={{ marginBottom: 'var(--spacing-sm)' }}>Available Rides</h5>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
              <div className="flex-between" style={{ paddingBottom: 'var(--spacing-xs)', borderBottom: '1px solid var(--glass-border)' }}>
                <div>
                  <p style={{ fontWeight: 600 }}>Auto Rickshaw</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>5 mins away</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 600 }}>$12</span>
                  <ChevronRight size={16} color="var(--color-accent-primary)" />
                </div>
              </div>
              <div className="flex-between" style={{ paddingBottom: 'var(--spacing-xs)', borderBottom: '1px solid var(--glass-border)' }}>
                <div>
                  <p style={{ fontWeight: 600 }}>Mini Car</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>3 mins away</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 600 }}>$18</span>
                  <ChevronRight size={16} color="var(--color-accent-primary)" />
                </div>
              </div>
              <div className="flex-between">
                <div>
                  <p style={{ fontWeight: 600 }}>Premium Sedan</p>
                  <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>7 mins away</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 600 }}>$26</span>
                  <ChevronRight size={16} color="var(--color-accent-primary)" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
