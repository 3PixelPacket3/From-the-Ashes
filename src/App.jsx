// src/App.jsx
import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sky } from '@react-three/drei';
import UserManagement from './components/Admin/UserManagement';
import HexGrid from './components/GameBoard/HexGrid';
import CameraController from './components/GameBoard/CameraController';
import Login from './components/Auth/Login';
import './firebase';

export default function App() {
  const [view, setView] = useState('game'); // 'game' or 'admin'
  const [user, setUser] = useState(null);

  try {
    return (
      <div style={{ width: '100vw', height: '100vh', backgroundColor: '#000', display: 'flex', flexDirection: 'column' }}>
        
        {/* Top Navigation Bar */}
        <div style={{ padding: '10px 20px', backgroundColor: '#111', borderBottom: '1px solid #333', display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 10 }}>
          <h1 style={{ color: '#ffaa00', fontFamily: 'sans-serif', margin: 0, fontSize: '1.5rem' }}>From the Ashes</h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <div>
              <button 
                onClick={() => setView('game')}
                style={{ padding: '8px 16px', marginRight: '10px', backgroundColor: view === 'game' ? '#ffaa00' : '#333', color: view === 'game' ? '#000' : '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
              >
                Play Map
              </button>
              {/* Only show Admin Tools if a user is logged in (later we will restrict this to actual admin roles via Firestore) */}
              {user && (
                <button 
                  onClick={() => setView('admin')}
                  style={{ padding: '8px 16px', backgroundColor: view === 'admin' ? '#ffaa00' : '#333', color: view === 'admin' ? '#000' : '#fff', border: 'none', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  Admin Tools
                </button>
              )}
            </div>
            <Login user={user} onAuthChange={setUser} />
          </div>
        </div>

        {/* Main Viewport */}
        <div style={{ flex: 1, position: 'relative' }}>
          {view === 'admin' && user ? (
            <UserManagement />
          ) : (
            <Canvas shadows camera={{ position: [0, 20, 20], fov: 45 }}>
              <Suspense fallback={null}>
                <CameraController />
                <ambientLight intensity={0.5} />
                <directionalLight position={[10, 20, 10]} intensity={1.5} castShadow />
                <Sky sunPosition={[100, 20, 100]} />
                <HexGrid mapRadius={8} />
              </Suspense>
            </Canvas>
          )}
        </div>
      </div>
    );
  } catch (error) {
    console.error("Critical error rendering the main App component:", error);
    return <div style={{ padding: '2rem', color: 'red' }}>Failed to load application environment.</div>;
  }
}