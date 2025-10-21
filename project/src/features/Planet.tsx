/**
 * Planet component - renders an orbiting planet
 * Handles orbital animation, hover effects, and click interactions
 */

import React, { useState, useMemo } from 'react';
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import type { Planet as PlanetType } from '../types';
import { SCALE_SIZE_FACTOR, GAS_GIANT_SIZE_SCALE } from '../utils/constants';
import { useOrbit } from '../hooks/useOrbit';
import { useAppStore, useIsPaused, useTimeScale, useShowLabels } from '../store/useAppStore';
import { PlanetaryRings } from './PlanetaryRings';

interface PlanetProps {
  planet: PlanetType;
  scale?: number; // optional size scale multiplier
}

export const Planet: React.FC<PlanetProps> = React.memo(({ planet, scale = 1 }) => {
  const [hovered, setHovered] = useState(false);
  const [labelPosition, setLabelPosition] = useState<[number, number, number]>([0, 0, 0]);
  
  // Get state from store
  const isPaused = useIsPaused();
  const timeScale = useTimeScale();
  const showLabels = useShowLabels();
  const setSelectedBody = useAppStore((state) => state.setSelectedBody);
  
  // Calculate scaled radius (use smaller scale for gas giants)
  const scaledRadius = useMemo(() => {
    // Gas giants use a smaller scale to prevent moons from overlapping with planet surface
    const isGasGiant = ['jupiter', 'saturn', 'uranus', 'neptune'].includes(planet.id);
    const sizeScale = isGasGiant ? GAS_GIANT_SIZE_SCALE : SCALE_SIZE_FACTOR;
    return planet.radius * sizeScale * scale;
  }, [planet.radius, planet.id, scale]);
  
  // Use orbit hook for position updates
  const meshRef = useOrbit({ planet, isPaused, timeScale });
  
  // Update label position every frame to follow the planet
  // Standard label positioning: scaledRadius + 2 units above center
  // This keeps labels close but prevents overlap with geometry
  useFrame(() => {
    if (meshRef.current) {
      setLabelPosition([
        meshRef.current.position.x,
        meshRef.current.position.y + scaledRadius + 2,
        meshRef.current.position.z
      ]);
    }
  });
  
  // Handle click
  const handleClick = () => {
    setSelectedBody(planet.id);
  };
  
  return (
    <>
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        userData={{ celestialId: planet.id }}
      >
        <sphereGeometry args={[scaledRadius, 32, 32]} />
        <meshStandardMaterial
          color={planet.color}
          emissive={hovered ? planet.color : '#000000'}
          emissiveIntensity={hovered ? 0.3 : 0}
        />
        
        {/* Rings (if planet has them - gas giants) */}
        {planet.rings && (
          <PlanetaryRings 
            ringSystem={planet.rings} 
            planetAxialTilt={planet.axialTilt} 
          />
        )}
      </mesh>
      
      {/* Always show label for planets when labels are enabled */}
      {showLabels && meshRef.current && (
        <Html position={labelPosition} center>
          <div 
            style={{
              background: hovered ? 'rgba(0, 0, 0, 0.9)' : 'rgba(0, 0, 0, 0.7)',
              color: 'white',
              padding: '4px 8px',
              borderRadius: '4px',
              fontSize: hovered ? '16px' : '12px',
              fontFamily: 'Arial, sans-serif',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              fontWeight: hovered ? 'bold' : 'normal',
              transition: 'all 0.2s ease',
            }}
          >
            {planet.name}
          </div>
        </Html>
      )}
    </>
  );
});

Planet.displayName = 'Planet';
