// src/components/GameBoard/CameraController.jsx
import React, { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { MapControls } from '@react-three/drei';

export default function CameraController() {
  const { camera, gl } = useThree();

  useEffect(() => {
    try {
      camera.position.set(0, 20, 20);
      camera.lookAt(0, 0, 0);
    } catch (error) {
      console.error("Failed to initialize camera position:", error);
    }
  }, [camera]);

  return (
    <MapControls
      args={[camera, gl.domElement]}
      enableRotate={true}
      enablePan={true}
      enableZoom={true}
      dampingFactor={0.05}
      minDistance={5}
      maxDistance={150}
      maxPolarAngle={Math.PI / 3} 
    />
  );
}