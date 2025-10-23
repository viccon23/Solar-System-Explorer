/**
 * Sun component - renders the central star of the solar system
 * Displays as a luminous sphere with emissive material and provides scene lighting
 */

import React, { useMemo } from 'react';
import type { Star } from '../types';
import { SCALE_SIZE_FACTOR } from '../utils/constants';

interface SunProps {
  sun: Star;
  scale?: number; // optional size scale multiplier
}

export const Sun: React.FC<SunProps> = React.memo(({ sun, scale = 1 }) => {
  // Calculate scaled radius
  // Sun is much larger than planets, so we use a smaller scale factor
  // Increased to 0.01 for much better visibility (10x larger than planets)
  const scaledRadius = useMemo(() => {
    return sun.radius * SCALE_SIZE_FACTOR * 0.1 * scale;
  }, [sun.radius, scale]);
  
  return (
    <group>
      {/* Main Sun sphere with emissive material */}
      <mesh position={[0, 0, 0]} userData={{ celestialId: 'sun' }}>
        <sphereGeometry args={[scaledRadius, 64, 64]} />
        <meshStandardMaterial
          color={sun.color}
          emissive={sun.color}
          emissiveIntensity={1.0}
          toneMapped={false}
        />
      </mesh>
      
      {/* Glow effect - slightly larger transparent sphere */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[scaledRadius * 1.1, 32, 32]} />
        <meshBasicMaterial
          color={sun.color}
          transparent
          opacity={0.2}
          depthWrite={false}
        />
      </mesh>
      
      {/* Point light at Sun's position to illuminate planets */}
      <pointLight
        position={[0, 0, 0]}
        intensity={2}
        distance={0}
        decay={0}
        color={sun.color}
      />
      
      {/* Ambient light for subtle illumination */}
      <ambientLight intensity={0.1} />
    </group>
  );
});

Sun.displayName = 'Sun';
