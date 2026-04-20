import React from 'react';
import { QrCode, Calendar, Clock, MapPin } from 'lucide-react';

export default function TicketSection() {
  return (
    <section className="ticket-section" style={{ padding: 'var(--spacing-xl) var(--spacing-md)', paddingTop: 'var(--spacing-2xl)' }}>
      <div className="glass-panel animate-slide-in" style={{ position: 'relative', overflow: 'hidden' }}>
        {/* Decorative Top Accent */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, var(--color-accent-primary), var(--color-accent-secondary))' }} />
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-lg)' }}>
          <div style={{ textAlign: 'left' }}>
            <h2 className="gradient-text" style={{ fontSize: '1.8rem', marginBottom: 'var(--spacing-xs)' }}>VIP Pass</h2>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>Section 114 • Row G • Seat 23</p>
          </div>
          <div style={{ background: '#fff', padding: 'var(--spacing-sm)', borderRadius: 'var(--radius-sm)' }}>
            <QrCode size={80} color="#000" />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)', textAlign: 'left', marginTop: 'var(--spacing-md)' }}>
          <div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '4px' }}>Date</p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.95rem' }}>
              <Calendar size={16} /> Oct 24, 2026
            </p>
          </div>
          <div>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '4px' }}>Gate Opens</p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.95rem' }}>
              <Clock size={16} /> 5:00 PM
            </p>
          </div>
          <div style={{ gridColumn: '1 / -1', marginTop: 'var(--spacing-sm)' }}>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem', marginBottom: '4px' }}>Match</p>
            <p style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '1rem', fontWeight: 600 }}>
              Titans vs. Spartans
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
