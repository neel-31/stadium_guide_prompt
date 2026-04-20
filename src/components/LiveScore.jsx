import React from 'react';
import { Activity } from 'lucide-react';

export default function LiveScore() {
  return (
    <div className="live-score glass-panel" style={{ 
      position: 'sticky', 
      top: 'var(--spacing-md)', 
      margin: '0 var(--spacing-md)', 
      zIndex: 100,
      padding: 'var(--spacing-sm) var(--spacing-md)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      border: '1px solid var(--color-accent-primary)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Activity size={18} color="var(--color-accent-primary)" className="animate-pulse" />
        <span style={{ fontSize: '0.8rem', color: 'var(--color-accent-primary)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Live</span>
      </div>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontWeight: 700, fontSize: '1.2rem' }}>
        <span>TIT</span>
        <span style={{ background: 'var(--color-bg-secondary)', padding: '2px 8px', borderRadius: '4px' }}>2</span>
        <span style={{ color: 'var(--color-text-muted)' }}>-</span>
        <span style={{ background: 'var(--color-bg-secondary)', padding: '2px 8px', borderRadius: '4px' }}>1</span>
        <span>SPA</span>
      </div>

      <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
        78'
      </div>
    </div>
  );
}
