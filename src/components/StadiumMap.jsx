import React, { useState } from 'react';
import { Map, MapPin, Search, Navigation2, DoorOpen } from 'lucide-react';

export default function StadiumMap() {
  const [activeTab, setActiveTab] = useState('seat'); // 'seat' or 'exit'

  return (
    <section className="stadium-map" style={{ padding: 'var(--spacing-xl) var(--spacing-md)' }}>
      <h2 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.5rem', textAlign: 'left' }}>Stadium Map</h2>
      
      <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
        <div style={{ display: 'flex', borderBottom: '1px solid var(--glass-border)' }}>
          <button 
            style={{ 
              flex: 1, 
              padding: 'var(--spacing-md)', 
              background: activeTab === 'seat' ? 'rgba(255,255,255,0.05)' : 'transparent',
              color: activeTab === 'seat' ? 'var(--color-accent-primary)' : 'var(--color-text-secondary)',
              fontWeight: activeTab === 'seat' ? 600 : 400
            }}
            onClick={() => setActiveTab('seat')}
          >
            Route to Seat
          </button>
          <button 
            style={{ 
              flex: 1, 
              padding: 'var(--spacing-md)', 
              background: activeTab === 'exit' ? 'rgba(255,255,255,0.05)' : 'transparent',
              color: activeTab === 'exit' ? 'var(--color-danger)' : 'var(--color-text-secondary)',
              fontWeight: activeTab === 'exit' ? 600 : 400
            }}
            onClick={() => setActiveTab('exit')}
          >
            Nearest Exits
          </button>
        </div>

        <div style={{ position: 'relative', height: '250px', background: 'var(--color-bg-tertiary)' }}>
          <img src="/stadium_map.png" alt="Stadium Map" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }} />
          
          {/* Overlays */}
          {activeTab === 'seat' ? (
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
               <div className="animate-pulse" style={{ background: 'var(--color-accent-primary)', width: '12px', height: '12px', borderRadius: '50%', boxShadow: '0 0 10px var(--color-accent-primary)' }} />
               <svg style={{ marginTop: '4px' }} width="2" height="40">
                 <line x1="1" y1="0" x2="1" y2="40" stroke="var(--color-accent-primary)" strokeWidth="2" strokeDasharray="4 4" />
               </svg>
               <MapPin size={24} color="var(--color-accent-primary)" />
            </div>
          ) : (
            <div style={{ position: 'absolute', top: '30%', right: '20%', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
               <DoorOpen size={28} color="var(--color-danger)" className="animate-pulse" />
               <span style={{ fontSize: '0.75rem', color: 'var(--color-danger)', fontWeight: 600, background: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: '4px', marginTop: '4px' }}>Exit C</span>
            </div>
          )}
        </div>

        <div style={{ padding: 'var(--spacing-md)', textAlign: 'left' }}>
          {activeTab === 'seat' ? (
            <div>
              <h4 style={{ marginBottom: 'var(--spacing-sm)' }}>Step-by-step</h4>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: 'var(--color-text-secondary)', fontSize: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Navigation2 size={16} /> Enter through Gate B</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Navigation2 size={16} /> Take the escalator to Level 1</li>
                <li style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Navigation2 size={16} /> Turn right towards Section 114</li>
              </ul>
            </div>
          ) : (
            <div>
              <h4 style={{ marginBottom: 'var(--spacing-sm)', color: 'var(--color-danger)' }}>Emergency & Standard Exits</h4>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: 'var(--spacing-sm)' }}>
                Your nearest exit is <strong>Exit C</strong>. In case of emergency, please follow the green lit signs and instructions from stadium staff.
              </p>
              <button className="btn-primary" style={{ width: '100%', background: 'var(--color-bg-secondary)', color: 'var(--color-text-primary)' }}>
                View Evacuation Protocol
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
