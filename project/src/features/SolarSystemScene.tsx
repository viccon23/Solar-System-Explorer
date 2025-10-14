/**
 * SolarSystemScene - Main 3D scene component
 * Renders the Sun, all 8 planets, 15 moons, rings, and orbit paths within a Three.js canvas
 */

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Sun } from './Sun';
import { Planet } from './Planet';
import { Moon } from './Moon';
import { OrbitPath } from './OrbitPath';
import { MoonOrbitPath } from './MoonOrbitPath';
import { FlyControls } from '../components/FlyControls';
import { SUN, ALL_PLANETS, ALL_MOONS } from '../data/celestialData';
import { CAMERA_BOUNDS } from '../utils/constants';

export const SolarSystemScene: React.FC = () => {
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
    </Canvas>
  );
};

SolarSystemScene.displayName = 'SolarSystemScene';
