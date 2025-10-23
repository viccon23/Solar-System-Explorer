/**
 * InfoPanel - Displays educational information about selected celestial bodies
 * Shows when camera is locked on a selected object
 */

import React, { useEffect, useState, useRef } from 'react';
import { useSelectedBody, useCameraAnimationState, useDeselectBody } from '../store/useAppStore';
import { getCelestialBodyInfo } from '../data/celestialBodyInfo';
import { ALL_PLANETS, ALL_MOONS, NAMED_ASTEROIDS, SUN } from '../data/celestialData';
import { CameraAnimationState } from '../types';
import type { CelestialBody, OrbitalBody, Planet, Moon } from '../types';
import styles from './InfoPanel.module.css';

export const InfoPanel: React.FC = () => {
  const selectedBodyId = useSelectedBody();
  const cameraAnimationState = useCameraAnimationState();
  const deselectBody = useDeselectBody();
  const panelRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Get information and celestial data
  const info = selectedBodyId ? getCelestialBodyInfo(selectedBodyId) : null;
  
  // Find the celestial body data
  const bodyData: CelestialBody | null = selectedBodyId
    ? (selectedBodyId === 'sun' 
        ? SUN 
        : [...ALL_PLANETS, ...ALL_MOONS, ...NAMED_ASTEROIDS].find(obj => obj.id === selectedBodyId) || null)
    : null;

  // Show panel only when camera is locked (after fly-to animation completes)
  useEffect(() => {
    if (cameraAnimationState === CameraAnimationState.LOCKED && selectedBodyId && info) {
      // Small delay after camera arrives for smooth UX
      const timer = setTimeout(() => setIsVisible(true), 300);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [cameraAnimationState, selectedBodyId, info]);

  // ESC key to close panel
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && selectedBodyId) {
        deselectBody();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [selectedBodyId, deselectBody]);

  // Click outside panel to close (but not on UI controls or celestial objects)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      
      // Don't close if clicking on the info panel itself
      if (panelRef.current && panelRef.current.contains(target)) {
        return;
      }
      
      // Don't close if clicking on UI controls (simulation controls)
      // Check if the click is on a button, input, or any control element
      if (target.closest('button') || target.closest('input') || target.closest('[class*="controls"]')) {
        return;
      }
      
      // Don't close if clicking on a celestial body (canvas/3D scene)
      // The selectBody handler will manage the transition
      if (target.tagName === 'CANVAS') {
        return;
      }
      
      // Only close if clicking on the background/empty space
      deselectBody();
    };

    if (isVisible) {
      // Delay adding listener to avoid immediate trigger from selection click
      const timer = setTimeout(() => {
        document.addEventListener('mousedown', handleClickOutside);
      }, 200);

      return () => {
        clearTimeout(timer);
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isVisible, deselectBody]);

  // Don't render if nothing selected or no info available
  if (!isVisible || !info || !bodyData) return null;

  const isOrbitalBody = 'semiMajorAxis' in bodyData;
  const isPlanet = 'rotationPeriod' in bodyData;

  return (
    <div ref={panelRef} className={`${styles.panel} ${isVisible ? styles.visible : ''}`}>
      {/* Close button */}
      <button 
        className={styles.closeButton} 
        onClick={deselectBody}
        aria-label="Close info panel"
      >
        ✕
      </button>

      {/* Header with name and type badge */}
      <div className={styles.header}>
        <h2 className={styles.name}>{info.name}</h2>
        <span className={`${styles.typeBadge} ${styles[info.type]}`}>
          {formatTypeName(info.type)}
        </span>
      </div>

      {/* Description */}
      <p className={styles.description}>{info.description}</p>

      {/* Orbital Data Section (for orbiting bodies) */}
      {isOrbitalBody && (
        <div className={styles.section}>
          <h3>📊 Orbital Characteristics</h3>
          <ul className={styles.dataList}>
            <li>
              <strong>Distance:</strong> {formatDistance(bodyData as OrbitalBody)} from {getParentName(bodyData)}
            </li>
            <li>
              <strong>Orbital Period:</strong> {formatOrbitalPeriod((bodyData as OrbitalBody).orbitalPeriod)}
            </li>
            <li>
              <strong>Eccentricity:</strong> {(bodyData as OrbitalBody).eccentricity.toFixed(3)} ({describeEccentricity((bodyData as OrbitalBody).eccentricity)})
            </li>
            <li>
              <strong>Inclination:</strong> {(bodyData as OrbitalBody).inclination.toFixed(2)}°
            </li>
          </ul>
        </div>
      )}

      {/* Physical Properties Section */}
      <div className={styles.section}>
        <h3>🌍 Physical Properties</h3>
        <ul className={styles.dataList}>
          <li>
            <strong>Radius:</strong> {bodyData.radius.toLocaleString()} km
          </li>
          <li>
            <strong>Mass:</strong> {formatMass(bodyData)}
          </li>
          {isPlanet && 'rotationPeriod' in bodyData && (
            <li>
              <strong>Rotation Period:</strong> {formatRotationPeriod((bodyData as Planet).rotationPeriod)}
            </li>
          )}
          {isPlanet && 'axialTilt' in bodyData && (
            <li>
              <strong>Axial Tilt:</strong> {(bodyData as Planet).axialTilt.toFixed(1)}°
            </li>
          )}
        </ul>
      </div>

      {/* Fun Facts Section */}
      <div className={styles.section}>
        <h3>💡 Interesting Facts</h3>
        <ul className={styles.factsList}>
          {info.funFacts.map((fact, index) => (
            <li key={index}>{fact}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

// === Helper Functions ===

function formatTypeName(type: string): string {
  const typeMap: Record<string, string> = {
    'star': 'Star',
    'planet': 'Planet',
    'dwarf-planet': 'Dwarf Planet',
    'moon': 'Moon',
    'asteroid': 'Asteroid'
  };
  return typeMap[type] || type;
}

function formatDistance(body: OrbitalBody): string {
  if (body.type === 'moon') {
    // Moons use km for distance from parent planet
    return `${body.semiMajorAxis.toLocaleString()} km`;
  }
  // Planets and asteroids use AU for distance from Sun
  return `${body.semiMajorAxis.toFixed(3)} AU`;
}

function formatOrbitalPeriod(days: number): string {
  if (days < 1) {
    const hours = days * 24;
    return `${hours.toFixed(1)} hours`;
  }
  if (days < 365) {
    return `${days.toFixed(1)} Earth days`;
  }
  const years = days / 365.26;
  return `${years.toFixed(2)} Earth years`;
}

function formatRotationPeriod(days: number): string {
  if (days < 1) {
    const hours = days * 24;
    return `${hours.toFixed(1)} hours`;
  }
  return `${days.toFixed(2)} Earth days`;
}

function formatMass(body: CelestialBody): string {
  const earthMass = 5.972e24; // kg
  const ratio = body.mass / earthMass;
  
  if (ratio < 0.01) {
    // Very small objects - show in scientific notation
    return `${body.mass.toExponential(2)} kg`;
  }
  
  if (ratio > 100) {
    // Very large objects - show in Earth masses
    return `${ratio.toLocaleString(undefined, { maximumFractionDigits: 0 })} Earth masses`;
  }
  
  return `${ratio.toFixed(2)} Earth masses`;
}

function describeEccentricity(e: number): string {
  if (e < 0.05) return 'Nearly circular';
  if (e < 0.15) return 'Slightly elliptical';
  if (e < 0.3) return 'Moderately elliptical';
  return 'Highly elliptical';
}

function getParentName(body: CelestialBody): string {
  if (body.type === 'moon' && 'parentBodyId' in body) {
    const parentId = (body as Moon).parentBodyId;
    return parentId.charAt(0).toUpperCase() + parentId.slice(1);
  }
  return 'Sun';
}
