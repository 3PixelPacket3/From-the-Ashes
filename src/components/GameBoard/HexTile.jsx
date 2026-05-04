// src/components/GameBoard/HexTile.jsx
import React, { useMemo, useState } from 'react';
import * as THREE from 'three';

export default function HexTile({ q, r, biome }) {
  // State to track if the mouse is over the tile or if it has been clicked
  const [isHovered, setIsHovered] = useState(false);
  const [isSelected, setIsSelected] = useState(false);
  const hexSize = 1;

  // Calculate position and visuals based on coordinate and biome type
  const { position, baseColor, height } = useMemo(() => {
    try {
      // Flat-Topped axial coordinate math
      const x = (3 / 2) * hexSize * q;
      const z = Math.sqrt(3) * hexSize * (r + q / 2);
      
      let yOffset = 0;
      let hexColor = '#3CB371'; // Default plains
      
      if (biome === 'water') {
        hexColor = '#1E90FF'; // DodgerBlue
        yOffset = -0.2;       // Sunken
      } else if (biome === 'mountain') {
        hexColor = '#708090'; // SlateGray
        yOffset = 0.5;        // Elevated
      }

      return { position: [x, yOffset, z], baseColor: hexColor, height: 1 + yOffset };
    } catch (error) {
      console.error("Error calculating hex tile geometry:", error);
      return { position: [0, 0, 0], baseColor: 'red', height: 1 };
    }
  }, [q, r, biome]);

  // Create a reusable hexagonal cylinder geometry
  const hexGeometry = useMemo(() => {
    return new THREE.CylinderGeometry(hexSize, hexSize, height, 6);
  }, [height]);

  // Determine the active color based on current interaction state
  const currentColor = isSelected ? '#ffaa00' : (isHovered ? '#ffffff' : baseColor);

  return (
    <mesh 
      position={position} 
      rotation={[0, Math.PI / 6, 0]} 
      geometry={hexGeometry} 
      castShadow 
      receiveShadow
      onPointerOver={(e) => {
        // Stop propagation prevents the laser from hitting objects behind this tile
        e.stopPropagation(); 
        setIsHovered(true);
      }}
      onPointerOut={() => setIsHovered(false)}
      onClick={(e) => {
        e.stopPropagation();
        setIsSelected(!isSelected);
        console.log(`Hex clicked at coordinates: q=${q}, r=${r}, biome=${biome}`);
      }}
    >
      <meshStandardMaterial 
        color={currentColor} 
        roughness={0.8} 
        // Emissive adds a slight inner glow when hovered to make it pop visually
        emissive={isHovered ? new THREE.Color(currentColor) : new THREE.Color(0x000000)}
        emissiveIntensity={isHovered ? 0.2 : 0}
      />
    </mesh>
  );
}