import React from 'react';
import HexTile from './HexTile';

export default function HexGrid({ mapRadius = 5 }) {
  const hexes = [];
  const hexSize = 1;

  try {
    for (let q = -mapRadius; q <= mapRadius; q++) {
      const r1 = Math.max(-mapRadius, -q - mapRadius);
      const r2 = Math.min(mapRadius, -q + mapRadius);
      
      for (let r = r1; r <= r2; r++) {
        // Flat-Topped axial coordinate math to perfectly lock the edges together
        const x = (3 / 2) * hexSize * q;
        const z = Math.sqrt(3) * hexSize * (r + q / 2);

        // Procedural biome coloring for visual distinction
        const terrainColors = ['#2E8B57', '#3CB371', '#8FBC8F', '#DEB887']; 
        const randomColor = terrainColors[Math.floor(Math.random() * terrainColors.length)];

        hexes.push(
          <HexTile 
            key={`${q},${r}`} 
            position={[x, 0, z]} 
            hexColor={randomColor} 
          />
        );
      }
    }

    return <group>{hexes}</group>;
  } catch (error) {
    console.error("Error generating HexGrid:", error);
    return null;
  }
}