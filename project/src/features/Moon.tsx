/**
 * Moon component - renders a moon with hierarchical orbital animation
 * Moons orbit their parent planet while the planet orbits the Sun
 * Uses calculateMoonPosition for hierarchical positioning
 */

import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import type { Mesh } from 'three';
import type { Moon as MoonType } from '../types';
import { MOON_SIZE_SCALE, EARTH_DAYS_PER_SECOND } from '../utils/constants';
import { calculateOrbitalPosition, calculateMoonPosition } from '../utils/orbitalMechanics';
import { getCelestialBody } from '../data/celestialData';
import { useAppStore, useIsPaused, useTimeScale, useShowLabels } from '../store/useAppStore';

interface MoonProps {
  moon: MoonType;
  scale?: number; // optional size scale multiplier
}

/**
 * Renders a moon sphere with hierarchical orbital animation
 * Moon position = Parent planet position + Moon's relative orbit
 */
export const Moon: React.FC<MoonProps> = React.memo(({ moon, scale = 1 }) => {
  const meshRef = useRef<Mesh>(null);
  const timeRef = useRef(0);
  const [hovered, setHovered] = useState(false);
  
  // Get state from store
  const isPaused = useIsPaused();
  const timeScale = useTimeScale();
  const showLabels = useShowLabels();
  const setSelectedBody = useAppStore((state) => state.setSelectedBody);
  
  // Get parent planet data
  const parentPlanet = useMemo(() => {
    const parent = getCelestialBody(moon.parentBodyId);
    if (!parent || parent.type === 'star' || parent.type === 'moon') {
      console.error(`Invalid parent planet for moon ${moon.name}: ${moon.parentBodyId}`);
      return null;
    }
    return parent;
  }, [moon.parentBodyId, moon.name]);
  
  // Calculate scaled radius
  const scaledRadius = useMemo(() => {
    return moon.radius * MOON_SIZE_SCALE * scale;
  }, [moon.radius, scale]);
  
  // Update moon position each frame (hierarchical orbit)
  useFrame((_state, delta) => {
    if (!meshRef.current || isPaused || !parentPlanet) return;
    
    // Update simulation time
    const daysElapsed = delta * EARTH_DAYS_PER_SECOND * timeScale;
    timeRef.current += daysElapsed;
    
    // Step 1: Calculate parent planet's position (around Sun)
    const parentPosition = calculateOrbitalPosition(
      {
        semiMajorAxis: parentPlanet.semiMajorAxis,
        eccentricity: parentPlanet.eccentricity,
        orbitalPeriod: parentPlanet.orbitalPeriod,
        inclination: parentPlanet.inclination,
        longitudeOfAscendingNode: parentPlanet.longitudeOfAscendingNode,
        argumentOfPeriapsis: parentPlanet.argumentOfPeriapsis,
        meanAnomalyAtEpoch: parentPlanet.meanAnomalyAtEpoch,
      },
      timeRef.current
    );
    
    // Step 2: Calculate moon's position (relative to parent + parent's position)
    const moonPosition = calculateMoonPosition(
      {
        semiMajorAxis: moon.semiMajorAxis, // in km for moons
        eccentricity: moon.eccentricity,
        orbitalPeriod: moon.orbitalPeriod,
        inclination: moon.inclination,
        longitudeOfAscendingNode: moon.longitudeOfAscendingNode,
        argumentOfPeriapsis: moon.argumentOfPeriapsis,
        meanAnomalyAtEpoch: moon.meanAnomalyAtEpoch,
      },
      parentPosition,
      timeRef.current
    );
    
    // Update mesh position
    meshRef.current.position.set(moonPosition.x, moonPosition.y, moonPosition.z);
  });
  
  // Handle click
  const handleClick = () => {
    setSelectedBody(moon.id);
  };
  
  // Don't render if parent planet not found
  if (!parentPlanet) {
    return null;
  }
  
  return (
    <>
      <mesh
        ref={meshRef}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        userData={{ celestialId: moon.id }}
      >
        <sphereGeometry args={[scaledRadius, 16, 16]} /> {/* Less detail than planets */}
        <meshStandardMaterial
          color={moon.color}
          emissive={hovered ? moon.color : '#000000'}
          emissiveIntensity={hovered ? 0.3 : 0}
        />
      </mesh>
      
      {/* Label on hover */}
      {hovered && showLabels && meshRef.current && (
        <Html position={[
          meshRef.current.position.x,
          meshRef.current.position.y + scaledRadius + 1,
          meshRef.current.position.z
        ]} center>
          <div className="planet-label">{moon.name}</div>
        </Html>
      )}
    </>
  );
});

Moon.displayName = 'Moon';
