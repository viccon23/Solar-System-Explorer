/**
 * Planet component - renders an orbiting planet
 * Handles orbital animation, hover effects, and click interactions
 */

import React, { useState, useMemo } from 'react';
import { Html } from '@react-three/drei';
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
      
      {/* Label on hover */}
      {hovered && showLabels && meshRef.current && (
        <Html position={[
          meshRef.current.position.x,
          meshRef.current.position.y + scaledRadius + 2,
          meshRef.current.position.z
        ]} center>
          <div className="planet-label">{planet.name}</div>
        </Html>
      )}
    </>
  );
});

Planet.displayName = 'Planet';
