/**
 * MoonOrbitPath component - renders the orbital path of a moon around its parent planet
 * Path is positioned relative to parent planet and moves with the planet
 * Displays as a semi-transparent elliptical line (thinner/dimmer than planet orbits)
 */

import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import type { Group } from 'three';
import type { Moon } from '../types';
import { generateMoonOrbitPath } from '../utils/orbitalMechanics';
import { calculateOrbitalPosition } from '../utils/orbitalMechanics';
import { getCelestialBody } from '../data/celestialData';
import { useShowOrbits, useIsPaused, useTimeScale } from '../store/useAppStore';
import { EARTH_DAYS_PER_SECOND } from '../utils/constants';

interface MoonOrbitPathProps {
  moon: Moon;
  opacity?: number; // optional opacity override
}

/**
 * Renders a moon's orbital path around its parent planet
 * Path position updates each frame to follow the parent planet
 */
export const MoonOrbitPath: React.FC<MoonOrbitPathProps> = React.memo(({ moon, opacity = 0.25 }) => {
  const groupRef = useRef<Group>(null);
  const timeRef = useRef(0);
  const showOrbits = useShowOrbits();
  const isPaused = useIsPaused();
  const timeScale = useTimeScale();
  
  // Get parent planet data
  const parentPlanet = useMemo(() => {
    const parent = getCelestialBody(moon.parentBodyId);
    if (!parent || parent.type === 'star' || parent.type === 'moon') {
      console.error(`Invalid parent planet for moon ${moon.name}: ${moon.parentBodyId}`);
      return null;
    }
    return parent;
  }, [moon.parentBodyId, moon.name]);
  
  // Generate orbit path points relative to parent (centered at origin)
  // These points will be positioned by the group at parent's location
  const relativePoints = useMemo(() => {
    if (!parentPlanet) return [];
    
    // Generate path at origin (will be positioned by group)
    return generateMoonOrbitPath(
      {
        semiMajorAxis: moon.semiMajorAxis, // in km
        eccentricity: moon.eccentricity,
        orbitalPeriod: moon.orbitalPeriod,
        inclination: moon.inclination,
        longitudeOfAscendingNode: moon.longitudeOfAscendingNode,
        argumentOfPeriapsis: moon.argumentOfPeriapsis,
        meanAnomalyAtEpoch: moon.meanAnomalyAtEpoch,
      },
      { x: 0, y: 0, z: 0 }, // Origin - we'll position the group instead
      64 // 64 points for moon orbits (smoother than needed but still performant)
    );
  }, [moon, parentPlanet]);
  
  // Update group position to follow parent planet
  // IMPORTANT: Always update time/position even when hidden to prevent misalignment
  useFrame((_state, delta) => {
    if (!groupRef.current || !parentPlanet) return;
    
    // Update simulation time (respect pause and time scale)
    if (!isPaused) {
      const daysElapsed = delta * EARTH_DAYS_PER_SECOND * timeScale;
      timeRef.current += daysElapsed;
    }
    
    // Calculate parent planet's position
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
    
    // Position group at parent's location (even when hidden)
    groupRef.current.position.set(parentPosition.x, parentPosition.y, parentPosition.z);
  });
  
  // Don't render visual if orbits are hidden or no parent
  if (!showOrbits || !parentPlanet || relativePoints.length === 0) {
    // Still render the group to keep useFrame hook active, but without visible Line
    return <group ref={groupRef} />;
  }
  
  return (
    <group ref={groupRef}>
      <Line
        points={relativePoints}
        color={moon.color}
        lineWidth={0.5} // Thinner than planet orbits (which use 1)
        transparent
        opacity={opacity} // Dimmer than planet orbits (0.25 vs 0.4)
      />
    </group>
  );
});

MoonOrbitPath.displayName = 'MoonOrbitPath';
