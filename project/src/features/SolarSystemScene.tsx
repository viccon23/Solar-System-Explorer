/**
 * SolarSystemScene - Main 3D scene component
 * Renders the Sun, all 8 planets, 15 moons, rings, asteroid belt, and orbit paths
 */

import React, { useMemo, useCallback, useEffect } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { Sun } from './Sun';
import { Planet } from './Planet';
import { Moon } from './Moon';
import { OrbitPath } from './OrbitPath';
import { MoonOrbitPath } from './MoonOrbitPath';
import { AsteroidBelt } from './AsteroidBelt';
import { NamedAsteroid } from './NamedAsteroid';
import { FlyControls } from '../components/FlyControls';
import { SUN, ALL_PLANETS, ALL_MOONS, NAMED_ASTEROIDS } from '../data/celestialData';
import { CAMERA_BOUNDS } from '../utils/constants';
import { useShowAsteroids, useAsteroidDensity, useSelectBody } from '../store/useAppStore';
import { useRaycasting } from '../hooks/useRaycasting';
import { useCameraAnimation } from '../hooks/useCameraAnimation';
import { useCameraFollow } from '../hooks/useCameraFollow';
/**
 * Inner component that has access to useThree hook
 * Handles raycasting for click detection
 */
const SceneContent: React.FC<{ asteroidCount: number }> = ({ asteroidCount }) => {
  const selectBody = useSelectBody();
  const showAsteroids = useShowAsteroids();
  const { gl } = useThree();

  // Handle object click
  const handleObjectClick = useCallback((celestialId: string | null) => {
    console.log('🎯 Object clicked:', celestialId);
    if (celestialId) {
      selectBody(celestialId);
    }
  }, [selectBody]);

  // Initialize raycasting
  const { handleClick } = useRaycasting(handleObjectClick);

  // Initialize camera animation and follow systems
  useCameraAnimation();
  useCameraFollow();

  // Add click event listener to canvas
  useEffect(() => {
    const canvas = gl.domElement;
    console.log('🎨 Canvas element:', canvas);
    console.log('✅ Click detection initialized');

    // Attach mousedown listener (not 'click' to get button info)
    canvas.addEventListener('mousedown', handleClick);

    return () => {
      console.log('🧹 Cleanup click detection');
      canvas.removeEventListener('mousedown', handleClick);
    };
  }, [gl, handleClick]);

  return (
    <>
      {/* Camera controls - WASD to fly, mouse to look around */}
      <FlyControls 
        moveSpeed={50} 
        lookSpeed={0.002} 
        bounds={CAMERA_BOUNDS.maxDistance} 
      />
      
      {/* The Sun */}
      <Sun sun={SUN} />
      
      {/* All 8 Planets (inner + gas giants) with their orbital paths */}
      {ALL_PLANETS.map((planet) => (
        <React.Fragment key={planet.id}>
          {/* Orbit path */}
          <OrbitPath planet={planet} />
          
          {/* Planet with rings (if applicable) */}
          <Planet planet={planet} />
        </React.Fragment>
      ))}
      
      {/* All 15 Moons with their orbit paths */}
      {ALL_MOONS.map((moon) => (
        <React.Fragment key={moon.id}>
          {/* Moon orbit path (around parent planet) */}
          <MoonOrbitPath moon={moon} />
          
          {/* Moon */}
          <Moon moon={moon} />
        </React.Fragment>
      ))}
      
      {/* Asteroid Belt (procedural, instanced rendering) */}
      {showAsteroids && (
        <AsteroidBelt count={asteroidCount} visible={true} />
      )}
      
      {/* Named Asteroids (Ceres, Vesta, Pallas, Hygiea, Eros) */}
      {showAsteroids && NAMED_ASTEROIDS.map((asteroid) => (
        <NamedAsteroid key={asteroid.id} asteroid={asteroid} />
      ))}
    </>
  );
};

export const SolarSystemScene: React.FC = () => {
  // Get asteroid belt state
  const asteroidDensity = useAsteroidDensity();
  
  // Calculate asteroid count from density setting
  const asteroidCount = useMemo(() => {
    switch (asteroidDensity) {
      case 'sparse': return 500;
      case 'normal': return 2000;
      case 'dense': return 5000;
      default: return 2000;
    }
  }, [asteroidDensity]);
  
  return (
    <Canvas
      camera={{
        position: [100, 50, 100],
        fov: 60, // Wider field of view to see more of the solar system
        far: 5000, // Increased render distance to see Neptune and Uranus from center
      }}
      gl={{
        antialias: true,
        alpha: false,
      }}
      style={{
        width: '100%',
        height: '100%',
        background: '#000000',
      }}
    >
      <SceneContent asteroidCount={asteroidCount} />
    </Canvas>
  );
};

SolarSystemScene.displayName = 'SolarSystemScene';
