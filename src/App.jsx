import React from 'react';
import NavigationSection from './components/NavigationSection';
import TicketSection from './components/TicketSection';
import StadiumMap from './components/StadiumMap';
import AmenitiesSection from './components/AmenitiesSection';
import LiveScore from './components/LiveScore';
import EmergencyButton from './components/EmergencyButton';
import NextMatchUpdates from './components/NextMatchUpdates';

function App() {
  return (
    <div className="app-container" style={{ maxWidth: '600px', margin: '0 auto', position: 'relative' }}>
      {/* Header overlay for aesthetic */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '300px', background: 'radial-gradient(circle at 50% -50%, rgba(0, 255, 136, 0.15), transparent 70%)', zIndex: -1 }} />

      <TicketSection />
      
      <LiveScore />

      <NavigationSection />
      
      <StadiumMap />
      
      <AmenitiesSection />
      
      <NextMatchUpdates />
      
      <EmergencyButton />
    </div>
  );
}

export default App;
