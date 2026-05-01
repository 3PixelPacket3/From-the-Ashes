import React, { useState } from 'react';

export default function HexTile({ position, hexColor = '#2E8B57' }) {
  const [isHovered, setIsHovered] = useState(false);

  try {
    return (
      <mesh
        position={position}
        rotation={[0, Math.PI / 6, 0]} 
        onPointerOver={(e) => {
          e.stopPropagation();
          setIsHovered(true);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setIsHovered(false);
        }}
      >
        <cylinderGeometry args={[1, 1, 0.2, 6]} />
        <meshStandardMaterial color={isHovered ? '#ffaa00' : hexColor} />
      </mesh>
    );
  } catch (error) {
    console.error("Error rendering HexTile geometry:", error);
    return null;
  }
}