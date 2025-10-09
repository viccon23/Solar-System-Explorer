/**
 * Custom hook for calculating orbital positions
 * Handles animation of orbiting bodies using requestAnimationFrame
 */

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Mesh } from 'three';
import type { Planet } from '../types';
import { calculateOrbitalPosition } from '../utils/orbitalMechanics';
import { EARTH_DAYS_PER_SECOND } from '../utils/constants';

interface UseOrbitOptions {
  planet: Planet;
  isPaused: boolean;
  timeScale: number;
}

/**
 * Hook to manage orbital position updates
 * Updates mesh position every frame based on simulation time
 */
export function useOrbit({ planet, isPaused, timeScale }: UseOrbitOptions) {
  const meshRef = useRef<Mesh>(null);
  const timeRef = useRef(0);
  
  useFrame((_state, delta) => {
    if (!meshRef.current || isPaused) return;
    
    // Update simulation time
    // delta is in seconds, convert to Earth days
    const daysElapsed = delta * EARTH_DAYS_PER_SECOND * timeScale;
    timeRef.current += daysElapsed;
    
    // Calculate new position
    const position = calculateOrbitalPosition(
      {
        semiMajorAxis: planet.semiMajorAxis,
        eccentricity: planet.eccentricity,
        orbitalPeriod: planet.orbitalPeriod,
        inclination: planet.inclination,
        longitudeOfAscendingNode: planet.longitudeOfAscendingNode,
        argumentOfPeriapsis: planet.argumentOfPeriapsis,
        meanAnomalyAtEpoch: planet.meanAnomalyAtEpoch,
      },
      timeRef.current
    );
    
    // Update mesh position
    meshRef.current.position.set(position.x, position.y, position.z);
  });
  
  return meshRef;
}
