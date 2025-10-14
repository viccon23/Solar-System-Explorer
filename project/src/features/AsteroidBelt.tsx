/**
 * AsteroidBelt component - renders thousands of procedural asteroids using instanced rendering
 * Uses THREE.InstancedMesh for optimal performance with minimal draw calls
 * 
 * PERFORMANCE CRITICAL: Must maintain 30+ FPS with 2,000-5,000 asteroids
 */

import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { generateProceduralAsteroids } from '../utils/asteroidGeneration';
import { calculateOrbitalPosition } from '../utils/orbitalMechanics';
import { useIsPaused, useTimeScale } from '../store/useAppStore';
import { SCALE_DISTANCE_FACTOR, ASTEROID_SIZE_SCALE } from '../utils/constants';
import type { ProceduralAsteroid } from '../types';

interface AsteroidBeltProps {
  count?: number; // Number of asteroids to generate (default: 2000)
  visible?: boolean; // Toggle visibility (default: true)
}

/**
 * Create irregular asteroid geometry
 * Uses low-poly dodecahedron with vertex displacement for performance
 */
function createAsteroidGeometry(): THREE.BufferGeometry {
  // Start with dodecahedron (12 faces, 32 vertices)
  const geometry = new THREE.DodecahedronGeometry(1, 0);
  
  // Get position attribute
  const positions = geometry.attributes.position;
  
  // Apply random vertex displacement for irregularity
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const y = positions.getY(i);
    const z = positions.getZ(i);
    
    // Calculate normal direction
    const length = Math.sqrt(x * x + y * y + z * z);
    const nx = x / length;
    const ny = y / length;
    const nz = z / length;
    
    // Random displacement along normal (-0.3 to +0.3)
    const displacement = (Math.random() - 0.5) * 0.6;
    
    // Apply displacement
    positions.setXYZ(
      i,
      x + nx * displacement,
      y + ny * displacement,
      z + nz * displacement
    );
  }
  
  // Recalculate normals for proper lighting
  geometry.computeVertexNormals();
  
  return geometry;
}

export const AsteroidBelt: React.FC<AsteroidBeltProps> = React.memo(({ 
  count = 2000, 
  visible = true 
}) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const timeRef = useRef<number>(0);
  
  // Get simulation state
  const isPaused = useIsPaused();
  const timeScale = useTimeScale();
  
  // Generate asteroids once on mount (or when count changes)
  const asteroids = useMemo<ProceduralAsteroid[]>(() => {
    console.log(`[AsteroidBelt] Generating ${count} asteroids...`);
    const start = performance.now();
    const generated = generateProceduralAsteroids(count);
    const duration = performance.now() - start;
    console.log(`[AsteroidBelt] Generated ${count} asteroids in ${duration.toFixed(2)}ms`);
    return generated;
  }, [count]);
  
  // Create geometry and material once
  const geometry = useMemo(() => createAsteroidGeometry(), []);
  
  const material = useMemo(() => new THREE.MeshStandardMaterial({
    color: '#808080', // Neutral gray
    roughness: 0.9, // Very rough, rocky surface
    metalness: 0.1, // Minimal reflection
  }), []);
  
  // Update instance matrices each frame
  useFrame((_state, delta) => {
    if (!meshRef.current || !visible || isPaused) return;
    
    // Update accumulated time
    timeRef.current += delta * timeScale;
    const time = timeRef.current;
    
    // Temporary objects for matrix calculations
    const position = new THREE.Vector3();
    const rotation = new THREE.Quaternion();
    const scale = new THREE.Vector3();
    const matrix = new THREE.Matrix4();
    
    // Update each asteroid instance
    for (let i = 0; i < asteroids.length; i++) {
      const asteroid = asteroids[i];
      
      // Calculate orbital position
      const orbitalPos = calculateOrbitalPosition(
        {
          semiMajorAxis: asteroid.semiMajorAxis,
          eccentricity: asteroid.eccentricity,
          inclination: asteroid.inclination,
          longitudeOfAscendingNode: asteroid.longitudeOfAscendingNode,
          argumentOfPeriapsis: asteroid.argumentOfPeriapsis,
          meanAnomalyAtEpoch: asteroid.meanAnomalyAtEpoch,
          orbitalPeriod: 365.26 * Math.pow(asteroid.semiMajorAxis, 1.5), // Kepler's 3rd law
        },
        time
      );
      
      // Apply scaling for rendering
      position.set(
        orbitalPos.x * SCALE_DISTANCE_FACTOR,
        orbitalPos.y * SCALE_DISTANCE_FACTOR,
        orbitalPos.z * SCALE_DISTANCE_FACTOR
      );
      
      // Scale by asteroid radius (asteroids need much larger scale than planets)
      // Cap large asteroids at 10km equivalent size to prevent them from looking too big
      const cappedRadius = Math.min(asteroid.radius, 10);
      const scaleFactor = cappedRadius * ASTEROID_SIZE_SCALE;
      scale.set(scaleFactor, scaleFactor, scaleFactor);
      
      // No rotation (asteroids don't rotate individually for performance)
      rotation.set(0, 0, 0, 1);
      
      // Compose matrix
      matrix.compose(position, rotation, scale);
      
      // Set instance matrix
      meshRef.current.setMatrixAt(i, matrix);
    }
    
    // Mark matrices as needing update
    meshRef.current.instanceMatrix.needsUpdate = true;
  });
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);
  
  // Don't render if not visible
  if (!visible || count === 0) {
    return null;
  }
  
  return (
    <instancedMesh
      ref={meshRef}
      args={[geometry, material, count]}
      frustumCulled={false} // Don't cull (belt is large)
    >
      {/* Geometry and material are passed via args */}
    </instancedMesh>
  );
});

AsteroidBelt.displayName = 'AsteroidBelt';
