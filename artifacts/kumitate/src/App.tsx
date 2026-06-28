import React from 'react';
import { TopBar } from './components/TopBar';
import { Sidebar } from './components/Sidebar';
import { MeasurementHUD } from './components/MeasurementHUD';
import { Scene } from './components/Scene';

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh', background: '#0D0D0F', color: '#F0EDE6' }}>
      <TopBar />
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <Sidebar />
        <div style={{ flex: 1, position: 'relative' }}>
          <Scene />
          <MeasurementHUD />
        </div>
      </div>
    </div>
  );
}

export default App;