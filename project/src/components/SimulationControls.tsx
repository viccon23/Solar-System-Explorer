/**
 * SimulationControls - UI overlay for controlling the simulation
 * Provides play/pause, speed control, and visibility toggles
 */

import React, { type ChangeEvent } from 'react';
import { useAppStore, useIsPaused, useTimeScale, useShowOrbits, useShowAsteroids } from '../store/useAppStore';
import styles from './SimulationControls.module.css';

export const SimulationControls: React.FC = () => {
  const isPaused = useIsPaused();
  const timeScale = useTimeScale();
  const showOrbits = useShowOrbits();
  const showAsteroids = useShowAsteroids();
  const { togglePause, setTimeScale, toggleShowOrbits, toggleShowAsteroids } = useAppStore();
  
  // Convert timeScale to logarithmic slider value
  const sliderValue = Math.log10(timeScale);
  
  const handleSliderChange = (e: ChangeEvent<HTMLInputElement>) => {
    const logValue = parseFloat(e.target.value);
    const newScale = Math.pow(10, logValue);
    setTimeScale(newScale);
  };
  
  return (
    <div className={styles.controls}>
      {/* Play/Pause Button */}
      <button
        onClick={togglePause}
        className={styles.controlButton}
        aria-label={isPaused ? 'Play simulation' : 'Pause simulation'}
        title={isPaused ? 'Play' : 'Pause'}
      >
        {isPaused ? '▶' : '⏸'}
      </button>
      
      {/* Speed Slider */}
      <div className={styles.sliderContainer}>
        <label htmlFor="speed-slider" className={styles.sliderLabel}>
          Speed:
        </label>
        <input
          id="speed-slider"
          type="range"
          min="-1"
          max="3"
          step="0.1"
          value={sliderValue}
          onChange={handleSliderChange}
          className={styles.slider}
          aria-label="Simulation speed"
        />
        <div className={styles.speedDisplay}>
          {timeScale.toFixed(1)}x
        </div>
      </div>
      
      {/* Orbit Toggle */}
      <button
        onClick={toggleShowOrbits}
        className={styles.controlButton}
        aria-label="Toggle orbit paths"
        title={`${showOrbits ? 'Hide' : 'Show'} orbits`}
      >
        Orbits: {showOrbits ? 'ON' : 'OFF'}
      </button>
      
      {/* Asteroid Belt Toggle (10,000 asteroids) */}
      <button
        onClick={toggleShowAsteroids}
        className={styles.controlButton}
        aria-label="Toggle asteroid belt"
        title={`${showAsteroids ? 'Hide' : 'Show'} asteroid belt (10,000 asteroids)`}
      >
        Asteroids: {showAsteroids ? 'ON' : 'OFF'}
      </button>
    </div>
  );
};

SimulationControls.displayName = 'SimulationControls';
