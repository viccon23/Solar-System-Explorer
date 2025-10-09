/**
 * SolarSystemScene - Main 3D scene component
 * Renders the Sun, planets, and orbit paths within a Three.js canvas
 */

import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Sun } from './Sun';
import { Planet } from './Planet';
import { OrbitPath } from './OrbitPath';
import { FlyControls } from '../components/FlyControls';
import { SUN, INNER_PLANETS } from '../data/celestialData';

export const SolarSystemScene: React.FC = () => {
  return (
    <Canvas
      camera={{
        position: [100, 50, 100],
        fov: 50,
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
      <FlyControls moveSpeed={50} lookSpeed={0.002} bounds={500} />
      
      {/* The Sun */}
      <Sun sun={SUN} />
      
      {/* Planets and their orbital paths */}
      {INNER_PLANETS.map((planet) => (
        <React.Fragment key={planet.id}>
          <OrbitPath planet={planet} />
          <Planet planet={planet} />
        </React.Fragment>
      ))}
    </Canvas>
  );
};

SolarSystemScene.displayName = 'SolarSystemScene';
