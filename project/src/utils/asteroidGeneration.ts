/**
 * Asteroid generation utilities
 * Pure functions for procedurally generating thousands of asteroids with realistic orbital parameters
 * Used for populating the main asteroid belt (2.2 - 2.8 AU, positioned between Mars and Jupiter)
 */

import type { ProceduralAsteroid } from '../types';

/**
 * Generate a random value with normal (bell curve) distribution
 * Uses Box-Muller transform to create Gaussian distribution
 * 
 * @param min - Minimum value (clamped)
 * @param max - Maximum value (clamped)
 * @param peak - Peak of the distribution (mean)
 * @returns Random value clustered around peak, clamped to [min, max]
 */
export function randomBellCurve(min: number, max: number, peak: number): number {
  // Box-Muller transform for normal distribution
  const u1 = Math.random();
  const u2 = Math.random();
  
  // Standard normal (mean=0, stddev=1)
  const standardNormal = Math.sqrt(-2.0 * Math.log(u1)) * Math.cos(2.0 * Math.PI * u2);
  
  // Scale to our desired range
  // Use ~15% of range as standard deviation to get good spread
  const stddev = (max - min) * 0.15;
  const value = peak + standardNormal * stddev;
  
  // Clamp to [min, max]
  return Math.max(min, Math.min(max, value));
}

/**
 * Generate a random asteroid size following power law distribution
 * 90% tiny (0.1-1 km), 9% small (1-10 km), 0.9% medium (10-50 km), 0.1% large (50-200 km)
 * 
 * @returns Random asteroid radius in kilometers
 */
export function randomPowerLawSize(): number {
  const r = Math.random();
  
  if (r < 0.90) {
    // 90%: tiny asteroids
    return 0.1 + Math.random() * 0.9; // 0.1 - 1 km
  } else if (r < 0.99) {
    // 9%: small asteroids
    return 1 + Math.random() * 9; // 1 - 10 km
  } else if (r < 0.999) {
    // 0.9%: medium asteroids
    return 10 + Math.random() * 40; // 10 - 50 km
  } else {
    // 0.1%: large asteroids
    return 50 + Math.random() * 150; // 50 - 200 km
  }
}

/**
 * Generate procedural asteroids with realistic orbital parameters
 * Asteroids are distributed in the main belt (2.2 - 3.2 AU) with varied orbital elements
 * 
 * @param count - Number of asteroids to generate
 * @returns Array of procedural asteroids with randomized orbital parameters
 */
export function generateProceduralAsteroids(count: number): ProceduralAsteroid[] {
  const asteroids: ProceduralAsteroid[] = [];
  
  for (let i = 0; i < count; i++) {
    // Semi-major axis: bell curve distribution centered at 2.5 AU (main belt)
    // Range: 2.2 - 2.8 AU to position between Mars (~1.5 AU) and Jupiter (~5.2 AU)
    const semiMajorAxis = randomBellCurve(1.8, 2.4, 2.4);
    
    // Eccentricity: mostly very low (nearly circular orbits)
    // 90% have e < 0.1, remaining 10% up to 0.15 (reduced from 0.3)
    const eccentricity = Math.random() < 0.9 
      ? Math.random() * 0.1 
      : 0.1 + Math.random() * 0.05;
    
    // Inclination: mostly low (flat disk), but some outliers
    // 80% have i < 10°, remaining 20% up to 20°
    const inclination = Math.random() < 0.8
      ? Math.random() * 10
      : 10 + Math.random() * 10;
    
    // Longitude of ascending node: uniform distribution 0-360°
    const longitudeOfAscendingNode = Math.random() * 360;
    
    // Argument of periapsis: uniform distribution 0-360°
    const argumentOfPeriapsis = Math.random() * 360;
    
    // Mean anomaly at epoch: uniform distribution 0-360° (for initial positioning)
    const meanAnomalyAtEpoch = Math.random() * 360;
    
    // Radius: power law size distribution
    const radius = randomPowerLawSize();
    
    asteroids.push({
      semiMajorAxis,
      eccentricity,
      inclination,
      longitudeOfAscendingNode,
      argumentOfPeriapsis,
      meanAnomalyAtEpoch,
      radius,
    });
  }
  
  return asteroids;
}

/**
 * Validate that an asteroid has plausible orbital parameters
 * Used for testing and data integrity checks
 * 
 * @param asteroid - The procedural asteroid to validate
 * @returns true if asteroid is valid, false otherwise
 */
export function validateAsteroid(asteroid: ProceduralAsteroid): boolean {
  // Semi-major axis must be in main belt range (2.2 - 2.8 AU)
  if (asteroid.semiMajorAxis < 2.2 || asteroid.semiMajorAxis > 2.8) {
    return false;
  }
  
  // Eccentricity must be in valid range for main belt (0 - 0.15)
  if (asteroid.eccentricity < 0 || asteroid.eccentricity > 0.15) {
    return false;
  }
  
  // Inclination must be non-negative and reasonable (0 - 20°)
  if (asteroid.inclination < 0 || asteroid.inclination > 20) {
    return false;
  }
  
  // Angles must be in valid range (0 - 360°)
  if (asteroid.longitudeOfAscendingNode < 0 || asteroid.longitudeOfAscendingNode > 360) {
    return false;
  }
  if (asteroid.argumentOfPeriapsis < 0 || asteroid.argumentOfPeriapsis > 360) {
    return false;
  }
  if (asteroid.meanAnomalyAtEpoch < 0 || asteroid.meanAnomalyAtEpoch > 360) {
    return false;
  }
  
  // Radius must be positive
  if (asteroid.radius <= 0) {
    return false;
  }
  
  return true;
}
