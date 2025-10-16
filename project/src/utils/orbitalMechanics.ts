/**
 * Orbital mechanics utilities using Kepler's equations
 * These pure functions calculate planetary positions based on orbital parameters
 */

import {
  AU_TO_SCENE_UNITS,
  SCALE_DISTANCE_FACTOR,
  CALCULATION_TOLERANCE,
  MAX_ITERATIONS,
  DEG_TO_RAD,
  MOON_DISTANCE_SCALE,
} from './constants';
import type { OrbitalParams, Vector3 } from '../types';

/**
 * Calculate mean anomaly at a given time
 * Mean anomaly represents the angular position of a body in its orbit
 * assuming uniform circular motion
 * 
 * @param time - Current simulation time in Earth days
 * @param orbitalPeriod - Orbital period in Earth days
 * @param meanAnomalyAtEpoch - Mean anomaly at J2000 epoch in degrees
 * @returns Mean anomaly in radians (normalized to 0-2π)
 */
export function calculateMeanAnomaly(
  time: number,
  orbitalPeriod: number,
  meanAnomalyAtEpoch: number
): number {
  const M0 = meanAnomalyAtEpoch * DEG_TO_RAD;
  const n = (2 * Math.PI) / orbitalPeriod; // Mean motion (radians per day)
  const M = M0 + n * time;
  
  // Normalize to 0-2π
  return M % (2 * Math.PI);
}

/**
 * Solve Kepler's equation using Newton-Raphson iteration
 * Kepler's equation: M = E - e*sin(E)
 * We need to solve for E (eccentric anomaly) given M and e
 * 
 * @param meanAnomaly - Mean anomaly in radians
 * @param eccentricity - Orbital eccentricity (0 = circular, <1 = ellipse)
 * @param tolerance - Convergence tolerance
 * @returns Eccentric anomaly in radians
 */
export function calculateEccentricAnomaly(
  meanAnomaly: number,
  eccentricity: number,
  tolerance: number = CALCULATION_TOLERANCE
): number {
  // Initial guess
  let E = meanAnomaly;
  
  // Newton-Raphson iteration
  for (let i = 0; i < MAX_ITERATIONS; i++) {
    const f = E - eccentricity * Math.sin(E) - meanAnomaly;
    const fPrime = 1 - eccentricity * Math.cos(E);
    const E_new = E - f / fPrime;
    
    if (Math.abs(E_new - E) < tolerance) {
      return E_new;
    }
    
    E = E_new;
  }
  
  // If we didn't converge, return best approximation
  console.warn('Eccentric anomaly calculation did not converge');
  return E;
}

/**
 * Calculate true anomaly from eccentric anomaly
 * True anomaly is the actual angular position of the body in its orbit
 * 
 * @param eccentricAnomaly - Eccentric anomaly in radians
 * @param eccentricity - Orbital eccentricity
 * @returns True anomaly in radians
 */
export function calculateTrueAnomaly(
  eccentricAnomaly: number,
  eccentricity: number
): number {
  const E = eccentricAnomaly;
  const e = eccentricity;
  
  // Formula: ν = 2 * atan2(sqrt(1+e) * sin(E/2), sqrt(1-e) * cos(E/2))
  const numerator = Math.sqrt(1 + e) * Math.sin(E / 2);
  const denominator = Math.sqrt(1 - e) * Math.cos(E / 2);
  
  return 2 * Math.atan2(numerator, denominator);
}

/**
 * Calculate orbital radius at a given eccentric anomaly
 * 
 * @param semiMajorAxis - Semi-major axis in AU
 * @param eccentricity - Orbital eccentricity
 * @param eccentricAnomaly - Eccentric anomaly in radians
 * @returns Scaled orbital radius in scene units
 */
export function calculateOrbitalRadius(
  semiMajorAxis: number,
  eccentricity: number,
  eccentricAnomaly: number
): number {
  // r = a * (1 - e * cos(E))
  const r_AU = semiMajorAxis * (1 - eccentricity * Math.cos(eccentricAnomaly));
  
  // Apply scaling for scene
  return r_AU * SCALE_DISTANCE_FACTOR * AU_TO_SCENE_UNITS;
}

/**
 * Calculate 3D position of an orbiting body at a given time
 * Uses Kepler's equations and applies orbital element rotations
 * 
 * @param params - Orbital parameters
 * @param time - Current simulation time in Earth days
 * @returns 3D position vector in scene coordinates
 */
export function calculateOrbitalPosition(
  params: OrbitalParams,
  time: number
): Vector3 {
  const {
    semiMajorAxis,
    eccentricity,
    orbitalPeriod,
    inclination,
    longitudeOfAscendingNode,
    argumentOfPeriapsis,
    meanAnomalyAtEpoch,
  } = params;
  
  // Step 1: Calculate mean anomaly
  const M = calculateMeanAnomaly(time, orbitalPeriod, meanAnomalyAtEpoch);
  
  // Step 2: Solve for eccentric anomaly
  const E = calculateEccentricAnomaly(M, eccentricity);
  
  // Step 3: Calculate true anomaly
  const ν = calculateTrueAnomaly(E, eccentricity);
  
  // Step 4: Calculate radius
  const r = calculateOrbitalRadius(semiMajorAxis, eccentricity, E);
  
  // Step 5: Position in orbital plane
  const x_orbital = r * Math.cos(ν);
  const y_orbital = r * Math.sin(ν);
  
  // Step 6: Apply 3D rotations for orbital elements
  // Convert angles to radians
  const i = inclination * DEG_TO_RAD;
  const Ω = longitudeOfAscendingNode * DEG_TO_RAD;
  const ω = argumentOfPeriapsis * DEG_TO_RAD;
  
  // Apply rotation matrices: R_z(Ω) * R_x(i) * R_z(ω)
  // Simplified combined rotation
  const cosΩ = Math.cos(Ω);
  const sinΩ = Math.sin(Ω);
  const cosi = Math.cos(i);
  const sini = Math.sin(i);
  const cosω = Math.cos(ω);
  const sinω = Math.sin(ω);
  
  const x = (cosΩ * cosω - sinΩ * sinω * cosi) * x_orbital +
            (-cosΩ * sinω - sinΩ * cosω * cosi) * y_orbital;
  
  const y = (sinΩ * cosω + cosΩ * sinω * cosi) * x_orbital +
            (-sinΩ * sinω + cosΩ * cosω * cosi) * y_orbital;
  
  const z = (sinω * sini) * x_orbital + (cosω * sini) * y_orbital;
  
  // Apply coordinate transformation: rotate orbital plane to horizontal (XZ)
  // Original system had orbits around Z-axis, transform to orbits around Y-axis
  // This makes the solar system appear "flat" when viewed from above
  return { 
    x: x,      // X unchanged (horizontal component)
    y: z,      // Z becomes Y (vertical - planets orbit around this axis)
    z: -y      // Y becomes -Z (maintains right-hand coordinate system)
  };
}

/**
 * Generate array of points representing the complete orbital path
 * Useful for drawing orbit lines
 * 
 * @param params - Orbital parameters
 * @param numPoints - Number of points to generate (more = smoother curve)
 * @returns Array of [x, y, z] coordinates
 */
export function generateOrbitPath(
  params: OrbitalParams,
  numPoints: number = 128
): Array<[number, number, number]> {
  const points: Array<[number, number, number]> = [];
  const { orbitalPeriod } = params;
  
  for (let i = 0; i < numPoints; i++) {
    const time = (i / numPoints) * orbitalPeriod;
    const pos = calculateOrbitalPosition(params, time);
    points.push([pos.x, pos.y, pos.z]);
  }
  
  // Close the loop
  if (numPoints > 0) {
    const firstPoint = points[0];
    points.push([firstPoint[0], firstPoint[1], firstPoint[2]]);
  }
  
  return points;
}

// === Moon Orbital Mechanics ===

/**
 * Calculate 3D position of a moon orbiting a planet
 * Moons use a hierarchical orbit system: moon position = planet position + moon's relative orbit
 * 
 * Key differences from planet orbits:
 * - Moon's semiMajorAxis is in KILOMETERS (not AU) - passed as semiMajorAxis in params
 * - Position is calculated relative to parent planet, then added to planet's position
 * - Uses a separate scaling factor (MOON_DISTANCE_SCALE) for visibility
 * 
 * @param moonParams - Moon's orbital parameters (semiMajorAxis should be in kilometers)
 * @param parentPosition - Parent planet's current position in scene coordinates
 * @param time - Current simulation time in Earth days
 * @returns 3D position vector in scene coordinates (absolute position)
 */
export function calculateMoonPosition(
  moonParams: OrbitalParams,
  parentPosition: Vector3,
  time: number
): Vector3 {
  const {
    semiMajorAxis, // This is in KILOMETERS for moons (not AU like planets)
    eccentricity,
    orbitalPeriod,
    inclination,
    longitudeOfAscendingNode,
    argumentOfPeriapsis,
    meanAnomalyAtEpoch,
  } = moonParams;
  
  // Step 1: Calculate mean anomaly
  const M = calculateMeanAnomaly(time, orbitalPeriod, meanAnomalyAtEpoch);
  
  // Step 2: Solve for eccentric anomaly
  const E = calculateEccentricAnomaly(M, eccentricity);
  
  // Step 3: Calculate true anomaly
  const ν = calculateTrueAnomaly(E, eccentricity);
  
  // Step 4: Calculate radius in kilometers
  const r_km = semiMajorAxis * (1 - eccentricity * Math.cos(E));
  
  // Step 5: Convert to scene units using moon-specific scale
  const r = r_km * MOON_DISTANCE_SCALE;
  
  // Step 6: Position in orbital plane (relative to parent)
  const x_orbital = r * Math.cos(ν);
  const y_orbital = r * Math.sin(ν);
  
  // Step 7: Apply 3D rotations for orbital elements
  const i = inclination * DEG_TO_RAD;
  const Ω = longitudeOfAscendingNode * DEG_TO_RAD;
  const ω = argumentOfPeriapsis * DEG_TO_RAD;
  
  const cosΩ = Math.cos(Ω);
  const sinΩ = Math.sin(Ω);
  const cosi = Math.cos(i);
  const sini = Math.sin(i);
  const cosω = Math.cos(ω);
  const sinω = Math.sin(ω);
  
  const x_relative = (cosΩ * cosω - sinΩ * sinω * cosi) * x_orbital +
                     (-cosΩ * sinω - sinΩ * cosω * cosi) * y_orbital;
  
  const y_relative = (sinΩ * cosω + cosΩ * sinω * cosi) * x_orbital +
                     (-sinΩ * sinω + cosΩ * cosω * cosi) * y_orbital;
  
  const z_relative = (sinω * sini) * x_orbital + (cosω * sini) * y_orbital;
  
  // Apply coordinate transformation to match horizontal orbital plane
  // (same transformation as calculateOrbitalPosition)
  const x_transformed = x_relative;
  const y_transformed = z_relative;
  const z_transformed = -y_relative;
  
  // Step 8: Add parent planet's position to get absolute position
  return {
    x: parentPosition.x + x_transformed,
    y: parentPosition.y + y_transformed,
    z: parentPosition.z + z_transformed,
  };
}

/**
 * Generate orbit path for a moon around its parent planet
 * Returns absolute positions in scene coordinates
 * 
 * @param moonParams - Moon's orbital parameters (semiMajorAxis should be in kilometers)
 * @param parentPosition - Parent planet's current position
 * @param numPoints - Number of points to generate
 * @returns Array of [x, y, z] coordinates in absolute scene space
 */
export function generateMoonOrbitPath(
  moonParams: OrbitalParams,
  parentPosition: Vector3,
  numPoints: number = 64
): Array<[number, number, number]> {
  const points: Array<[number, number, number]> = [];
  const { orbitalPeriod } = moonParams;
  
  for (let i = 0; i < numPoints; i++) {
    const time = (i / numPoints) * orbitalPeriod;
    const pos = calculateMoonPosition(moonParams, parentPosition, time);
    points.push([pos.x, pos.y, pos.z]);
  }
  
  // Close the loop
  if (numPoints > 0) {
    const firstPoint = points[0];
    points.push([firstPoint[0], firstPoint[1], firstPoint[2]]);
  }
  
  return points;
}
