/**
 * OrbitPath component - renders the orbital path of a planet
 * Displays as a semi-transparent elliptical line
 */

import React, { useMemo } from 'react';
import { Line } from '@react-three/drei';
import type { Planet } from '../types';
import { generateOrbitPath } from '../utils/orbitalMechanics';
import { useShowOrbits } from '../store/useAppStore';

interface OrbitPathProps {
  planet: Planet;
  opacity?: number; // optional opacity override
}

export const OrbitPath: React.FC<OrbitPathProps> = React.memo(({ planet, opacity = 0.4 }) => {
  const showOrbits = useShowOrbits();
  
  // Generate orbit path points (expensive, so memoize)
  const points = useMemo(() => {
    return generateOrbitPath(
      {
        semiMajorAxis: planet.semiMajorAxis,
        eccentricity: planet.eccentricity,
        orbitalPeriod: planet.orbitalPeriod,
        inclination: planet.inclination,
        longitudeOfAscendingNode: planet.longitudeOfAscendingNode,
        argumentOfPeriapsis: planet.argumentOfPeriapsis,
        meanAnomalyAtEpoch: planet.meanAnomalyAtEpoch,
      },
      128 // 128 points for smooth curve
    );
  }, [planet]);
  
  if (!showOrbits) {
    return null;
  }
  
  return (
    <Line
      points={points}
      color={planet.color}
      lineWidth={1}
      transparent
      opacity={opacity}
    />
  );
});

OrbitPath.displayName = 'OrbitPath';
