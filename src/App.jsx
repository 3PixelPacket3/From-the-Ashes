import React, { useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sky } from '@react-three/drei';
import UserManagement from './components/Admin/UserManagement';
import HexGrid from './components/GameBoard/HexGrid';
import './firebase';

function App() {
  const [view, setView] = useState('game'); // 'game' or 'admin'

  return (
    <div style={{ width: '100vw', height: '100vh', backgroundColor: '#000', display: 'flex', flexDirection: 'column' }}>
      
      {/* Top Navigation Bar */}
      <div style={{ padding: '10px 20px', backgroundColor: '#111', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ color: '#ffaa00', fontFamily: 'sans-serif', margin: 0, fontSize: '1.5rem' }}>From the Ashes</h1>
        <div>
          <button 
            onClick={() => setView('game')}
            style={{ padding: '8px 16px', marginRight: '10px', backgroundColor: view === 'game' ? '#ffaa00' : '#333', color: view === 'game' ? '#000' : '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Play Map
          </button>
          <button 
            onClick={() => setView('admin')}
            style={{ padding: '8px 16px', backgroundColor: view === 'admin' ? '#ffaa00' : '#333', color: view === 'admin' ? '#000' : '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
          >
            Admin Tools
          </button>
        </div>
      </div>

      {/* Main Viewport */}
      <div style={{ flex: 1, position: 'relative' }}>
        {view === 'admin' ? (
          <UserManagement />
        ) : (
          <Canvas camera={{ position: [0, 10, 10], fov: 45 }}>
            {/* Environmental Lighting */}
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 20, 10]} intensity={1.5} castShadow />
            <Sky sunPosition={[100, 20, 100]} />
            
            {/* The Hex Map */}
            <HexGrid mapRadius={6} />
            
            {/* Player Camera Controls: allows panning, rotating, and zooming */}
            <OrbitControls 
              enableDamping 
              dampingFactor={0.05} 
              maxPolarAngle={Math.PI / 2.1} // Prevents camera from going under the map
              minDistance={3}
              maxDistance={30}
            />
          </Canvas>
        )}
      </div>
    </div>
  );
}

export default App;