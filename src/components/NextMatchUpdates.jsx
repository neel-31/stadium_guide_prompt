import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function NextMatchUpdates() {
  return (
    <section className="next-match-section" style={{ padding: 'var(--spacing-xl) var(--spacing-md)' }}>
      <div className="flex-between" style={{ marginBottom: 'var(--spacing-md)' }}>
        <h2 style={{ fontSize: '1.5rem', textAlign: 'left' }}>Upcoming Matches</h2>
        <a href="#" style={{ fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>View All <ArrowRight size={14} /></a>
      </div>
      
      <div style={{ display: 'flex', overflowX: 'auto', gap: 'var(--spacing-md)', paddingBottom: 'var(--spacing-sm)' }}>
        <div className="glass-panel" style={{ minWidth: '250px', flex: '0 0 auto', padding: 'var(--spacing-md)', textAlign: 'left' }}>
          <p style={{ color: 'var(--color-accent-primary)', fontSize: '0.8rem', fontWeight: 600, marginBottom: 'var(--spacing-xs)' }}>NEXT HOME GAME</p>
          <h3 style={{ fontSize: '1.2rem', marginBottom: 'var(--spacing-sm)' }}>Titans vs. Knights</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: 'var(--spacing-md)' }}>Nov 12, 2026 • 7:00 PM</p>
          <button className="btn-primary" style={{ width: '100%', fontSize: '0.9rem' }}>Get Tickets</button>
        </div>

        <div className="glass-panel" style={{ minWidth: '250px', flex: '0 0 auto', padding: 'var(--spacing-md)', textAlign: 'left', opacity: 0.8 }}>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', fontWeight: 600, marginBottom: 'var(--spacing-xs)' }}>AWAY GAME</p>
          <h3 style={{ fontSize: '1.2rem', marginBottom: 'var(--spacing-sm)' }}>Titans vs. Dragons</h3>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: 'var(--spacing-md)' }}>Nov 19, 2026 • 5:00 PM</p>
          <button className="btn-primary" style={{ width: '100%', fontSize: '0.9rem', background: 'var(--color-bg-tertiary)' }}>Remind Me</button>
        </div>
      </div>
    </section>
  );
}
