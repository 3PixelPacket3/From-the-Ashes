// src/components/GameBoard/HexGrid.jsx
import React, { useMemo } from 'react';
import HexTile from './HexTile';

// A deterministic pseudo-random generator ensures the map looks the same every time we load it
const generateBiome = (q, r) => {
  const rand = Math.abs(Math.sin(q * 12.9898 + r * 78.233) * 43758.5453) % 1;
  if (rand < 0.25) return 'water';
  if (rand > 0.8) return 'mountain';
  return 'plains';
};

export default function HexGrid({ mapRadius = 8 }) {
  const tiles = useMemo(() => {
    try {
      const grid = [];
      for (let q = -mapRadius; q <= mapRadius; q++) {
        const r1 = Math.max(-mapRadius, -q - mapRadius);
        const r2 = Math.min(mapRadius, -q + mapRadius);
        for (let r = r1; r <= r2; r++) {
          grid.push({ q, r, biome: generateBiome(q, r) });
        }
      }
      return grid;
    } catch (error) {
      console.error("Critical failure during map generation:", error);
      return [];
    }
  }, [mapRadius]);

  return (
    <group>
      {tiles.length > 0 ? (
        tiles.map((tile) => (
          <HexTile key={`${tile.q},${tile.r}`} q={tile.q} r={tile.r} biome={tile.biome} />
        ))
      ) : (
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="red" />
        </mesh>
      )}
    </group>
  );
}