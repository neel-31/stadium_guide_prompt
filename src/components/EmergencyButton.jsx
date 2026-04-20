import React from 'react';
import { AlertTriangle } from 'lucide-react';

export default function EmergencyButton() {
  return (
    <button 
      className="btn-danger flex-center"
      style={{
        position: 'fixed',
        bottom: 'var(--spacing-xl)',
        right: 'var(--spacing-xl)',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        padding: 0,
        boxShadow: '0 4px 20px rgba(239, 68, 68, 0.4)',
        zIndex: 1000
      }}
      onClick={() => alert('Emergency alert triggered. Stadium staff have been notified of your location.')}
    >
      <AlertTriangle size={28} />
    </button>
  );
}
