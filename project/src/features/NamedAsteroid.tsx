/**
 * NamedAsteroid component - renders a single famous asteroid (Ceres, Vesta, etc.)
 * These are NOT instanced - only 5 total, so they can be individually clickable
 * Visually distinct from procedural asteroids with emissive glow and better materials
 */

import React, { useState, useMemo } from 'react';
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import type { Asteroid } from '../types';
import { ASTEROID_SIZE_SCALE } from '../utils/constants';
import { useOrbit } from '../hooks/useOrbit';
import { useAppStore, useIsPaused, useTimeScale, useShowLabels } from '../store/useAppStore';

interface NamedAsteroidProps {
  asteroid: Asteroid;
}

/**
 * Create slightly irregular geometry for named asteroids
 * Less irregular than procedural asteroids, but not perfect spheres
 */
function createNamedAsteroidGeometry(): THREE.BufferGeometry {
  // Use icosahedron with low detail
  const geometry = new THREE.IcosahedronGeometry(1, 1);
  
  // Get position attribute
  const positions = geometry.attributes.position;
  
  // Apply slight vertex displacement
  for (let i = 0; i < positions.count; i++) {
    const x = positions.getX(i);
    const y = positions.getY(i);
    const z = positions.getZ(i);
    
    // Calculate normal direction
    const length = Math.sqrt(x * x + y * y + z * z);
    const nx = x / length;
    const ny = y / length;
    const nz = z / length;
    
    // Smaller displacement than procedural asteroids (-0.15 to +0.15)
    const displacement = (Math.random() - 0.5) * 0.3;
    
    // Apply displacement
    positions.setXYZ(
      i,
      x + nx * displacement,
      y + ny * displacement,
      z + nz * displacement
    );
  }
  
  // Recalculate normals
  geometry.computeVertexNormals();
  
  return geometry;
}

export const NamedAsteroid: React.FC<NamedAsteroidProps> = React.memo(({ asteroid }) => {
  const [hovered, setHovered] = useState(false);
  const [labelPosition, setLabelPosition] = useState<[number, number, number]>([0, 0, 0]);
  
  // Get state from store
  const isPaused = useIsPaused();
  const timeScale = useTimeScale();
  const showLabels = useShowLabels();
  const setSelectedBody = useAppStore((state) => state.setSelectedBody);
  
  // Calculate scaled radius - use same scale as procedural asteroids
  // But make them slightly larger (1.5x) to stand out
  const scaledRadius = useMemo(() => {
    return asteroid.radius * ASTEROID_SIZE_SCALE * 1.5;
  }, [asteroid.radius]);
  
  // Create geometry (random seed per asteroid for variety)
  const geometry = useMemo(() => createNamedAsteroidGeometry(), [asteroid.id]);
  
  // Use orbit hook for position updates (treating asteroid as planet-like body)
  const meshRef = useOrbit({ 
    planet: asteroid as any, // Type assertion - asteroid has same orbital properties as planet
    isPaused, 
    timeScale 
  });

  // Update label position every frame to follow the asteroid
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
    setSelectedBody(asteroid.id);
    console.log(`[NamedAsteroid] Selected: ${asteroid.name}`);
  };
  
  return (
    <>
      <mesh
        ref={meshRef}
        geometry={geometry}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshStandardMaterial
          color={asteroid.color}
          roughness={0.6} // More reflective than procedural asteroids (0.9)
          metalness={0.3} // More metallic than procedural asteroids (0.1)
          emissive={asteroid.color} // Always emit subtle glow in asteroid color
          emissiveIntensity={hovered ? 0.5 : 0.2} // Stronger when hovered
        />
      </mesh>
      
      {/* Always show label for named asteroids when labels are on */}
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
            {asteroid.name}
          </div>
        </Html>
      )}
    </>
  );
});

NamedAsteroid.displayName = 'NamedAsteroid';
