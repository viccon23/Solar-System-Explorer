/**
 * PlanetaryRings component - renders ring systems for gas giants
 * Each gas giant has unique ring characteristics (size, opacity, color)
 * Rings are distinguishable from orbit paths (solid disk vs line geometry)
 */

import React, { useMemo } from 'react';
import * as THREE from 'three';
import type { RingSystem } from '../types';
import { RING_SCALE } from '../utils/constants';

interface PlanetaryRingsProps {
  ringSystem: RingSystem;
  planetAxialTilt: number; // in degrees
}

/**
 * Renders a planetary ring system as a flat disk
 * Rings align with planet's equatorial plane (respects axial tilt)
 * Uses transparent material with double-sided rendering
 */
export const PlanetaryRings: React.FC<PlanetaryRingsProps> = React.memo(({
  ringSystem,
  planetAxialTilt,
}) => {
  // Calculate scaled radii (convert km to scene units)
  const { scaledInnerRadius, scaledOuterRadius } = useMemo(() => ({
    scaledInnerRadius: ringSystem.innerRadius * RING_SCALE,
    scaledOuterRadius: ringSystem.outerRadius * RING_SCALE,
  }), [ringSystem.innerRadius, ringSystem.outerRadius]);
  
  // Calculate rotation to align with planet's equatorial plane
  // Base rotation: 90° (makes ring horizontal in XZ plane)
  // Adjust by planet's axial tilt
  const rotation = useMemo((): [number, number, number] => {
    const baseRotation = Math.PI / 2; // 90 degrees
    const tiltAdjustment = THREE.MathUtils.degToRad(planetAxialTilt);
    const additionalTilt = ringSystem.tilt ? THREE.MathUtils.degToRad(ringSystem.tilt) : 0;
    
    return [
      baseRotation - tiltAdjustment + additionalTilt,
      0,
      0
    ];
  }, [planetAxialTilt, ringSystem.tilt]);
  
  return (
    <mesh rotation={rotation}>
      {/* Ring geometry - flat disk with inner and outer radius */}
      <ringGeometry args={[
        scaledInnerRadius,
        scaledOuterRadius,
        64 // segments for smooth appearance
      ]} />
      
      {/* Semi-transparent material */}
      <meshStandardMaterial
        color={ringSystem.color}
        transparent={true}
        opacity={ringSystem.opacity}
        side={THREE.DoubleSide} // visible from both sides
        depthWrite={false} // fix transparency sorting issues
      />
    </mesh>
  );
});

PlanetaryRings.displayName = 'PlanetaryRings';
