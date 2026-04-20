import React, { useState } from 'react';
import { Coffee, Pizza, Droplets, CheckCircle2, Clock, ArrowLeft, Plus } from 'lucide-react';

export default function AmenitiesSection() {
  const [activeTab, setActiveTab] = useState('food'); // 'food' or 'washroom'
  const [activeMenu, setActiveMenu] = useState(null); // null, 'Stadium Grill', 'Coffee Bar'

  const menus = {
    'Stadium Grill': [
      { id: 1, name: 'Classic Burger', price: '$8.50' },
      { id: 2, name: 'Loaded Fries', price: '$5.00' },
      { id: 3, name: 'Hotdog', price: '$4.50' }
    ],
    'Coffee Bar': [
      { id: 4, name: 'Espresso', price: '$3.50' },
      { id: 5, name: 'Iced Latte', price: '$4.50' },
      { id: 6, name: 'Chocolate Muffin', price: '$3.00' }
    ]
  };

  const renderMenu = () => (
    <div className="animate-slide-in">
      <button 
        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: 'transparent', color: 'var(--color-accent-primary)', marginBottom: 'var(--spacing-md)', fontSize: '0.9rem', fontWeight: 600 }}
        onClick={() => setActiveMenu(null)}
      >
        <ArrowLeft size={16} /> Back to options
      </button>
      <h3 style={{ marginBottom: 'var(--spacing-sm)' }}>{activeMenu} Menu</h3>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-sm)' }}>
        {menus[activeMenu].map(item => (
          <div key={item.id} className="flex-between" style={{ padding: 'var(--spacing-sm)', background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-md)' }}>
            <div>
              <p style={{ fontWeight: 600 }}>{item.name}</p>
              <p style={{ fontSize: '0.9rem', color: 'var(--color-accent-secondary)' }}>{item.price}</p>
            </div>
            <button className="btn-primary" style={{ padding: '0.4rem', borderRadius: 'var(--radius-md)' }}>
              <Plus size={16} />
            </button>
          </div>
        ))}
      </div>
      <button className="btn-primary" style={{ width: '100%', marginTop: 'var(--spacing-md)' }}>Checkout Cart</button>
    </div>
  );

  return (
    <section className="amenities-section" style={{ padding: 'var(--spacing-xl) var(--spacing-md)' }}>
      <h2 style={{ marginBottom: 'var(--spacing-md)', fontSize: '1.5rem', textAlign: 'left' }}>Amenities</h2>
      
      <div className="glass-panel" style={{ padding: 'var(--spacing-md)' }}>
        <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-md)' }}>
          <button 
            className="btn-primary" 
            style={{ 
              flex: 1, 
              background: activeTab === 'food' ? 'var(--color-bg-tertiary)' : 'transparent',
              border: '1px solid var(--glass-border)',
              display: 'flex', justifyContent: 'center', gap: '0.5rem',
              color: activeTab === 'food' ? '#fff' : 'var(--color-text-secondary)'
            }}
            onClick={() => { setActiveTab('food'); setActiveMenu(null); }}
          >
            <Pizza size={18} /> Food
          </button>
          <button 
            className="btn-primary" 
            style={{ 
              flex: 1, 
              background: activeTab === 'washroom' ? 'var(--color-bg-tertiary)' : 'transparent',
              border: '1px solid var(--glass-border)',
              display: 'flex', justifyContent: 'center', gap: '0.5rem',
              color: activeTab === 'washroom' ? '#fff' : 'var(--color-text-secondary)'
            }}
            onClick={() => { setActiveTab('washroom'); setActiveMenu(null); }}
          >
            <Droplets size={18} /> Washrooms
          </button>
        </div>

        <div style={{ textAlign: 'left' }}>
          {activeTab === 'food' ? (
            activeMenu ? renderMenu() : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                <div style={{ padding: 'var(--spacing-sm)', background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-md)' }}>
                  <div className="flex-between" style={{ marginBottom: '4px' }}>
                    <span style={{ fontWeight: 600 }}>Stadium Grill</span>
                    <span style={{ color: 'var(--color-success)', fontSize: '0.85rem' }}>Open</span>
                  </div>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: 'var(--spacing-sm)' }}>Burgers, Hotdogs, Fries</p>
                  <div className="flex-between">
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}><Clock size={12} style={{ display: 'inline', verticalAlign: 'middle' }}/> 5 min wait</span>
                    <button onClick={() => setActiveMenu('Stadium Grill')} style={{ background: 'transparent', border: 'none', color: 'var(--color-accent-primary)', fontSize: '0.9rem', fontWeight: 600 }}>Order</button>
                  </div>
                </div>

                <div style={{ padding: 'var(--spacing-sm)', background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-md)' }}>
                  <div className="flex-between" style={{ marginBottom: '4px' }}>
                    <span style={{ fontWeight: 600 }}>Coffee Bar</span>
                    <span style={{ color: 'var(--color-success)', fontSize: '0.85rem' }}>Open</span>
                  </div>
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginBottom: 'var(--spacing-sm)' }}>Coffee, Snacks, Drinks</p>
                  <div className="flex-between">
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}><Clock size={12} style={{ display: 'inline', verticalAlign: 'middle' }}/> 2 min wait</span>
                    <button onClick={() => setActiveMenu('Coffee Bar')} style={{ background: 'transparent', border: 'none', color: 'var(--color-accent-primary)', fontSize: '0.9rem', fontWeight: 600 }}>Order</button>
                  </div>
                </div>
              </div>
            )
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
              <div className="flex-between" style={{ padding: 'var(--spacing-sm)', background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-md)' }}>
                <div>
                  <h4 style={{ marginBottom: '4px' }}>Section 114 Washroom</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>50m away</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-success)' }}>
                  <CheckCircle2 size={16} /> <span style={{ fontSize: '0.9rem' }}>Available</span>
                </div>
              </div>
              <div className="flex-between" style={{ padding: 'var(--spacing-sm)', background: 'var(--color-bg-primary)', borderRadius: 'var(--radius-md)' }}>
                <div>
                  <h4 style={{ marginBottom: '4px' }}>Section 116 Washroom</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>120m away</p>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-warning)' }}>
                  <Clock size={16} /> <span style={{ fontSize: '0.9rem' }}>Busy</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
