/**
 * Astronomical data for celestial bodies in the solar system
 * Data sources: NASA Planetary Fact Sheets (https://nssdc.gsfc.nasa.gov/planetary/factsheet/)
 * All data is scientifically accurate but scaled for visualization
 */

import type { Star, Planet } from '../types';

// === The Sun ===

/**
 * The Sun - our star at the center of the solar system
 * Data source: NASA Sun Fact Sheet
 */
export const SUN: Star = {
  id: 'sun',
  name: 'Sun',
  type: 'star',
  radius: 696_000, // km
  mass: 1.989e30, // kg
  color: '#FDB813', // Golden yellow
  luminosity: 1.0, // Reference luminosity
};

// === Inner Planets ===

/**
 * Mercury - the smallest and innermost planet
 * Data source: NASA Mercury Fact Sheet
 */
export const MERCURY: Planet = {
  id: 'mercury',
  name: 'Mercury',
  type: 'planet',
  radius: 2_439.7, // km
  mass: 3.301e23, // kg
  color: '#8C7853', // Gray-brown
  
  // Orbital parameters
  semiMajorAxis: 0.387, // AU
  eccentricity: 0.2056,
  orbitalPeriod: 87.97, // Earth days
  inclination: 7.00, // degrees
  longitudeOfAscendingNode: 48.33, // degrees
  argumentOfPeriapsis: 29.12, // degrees
  meanAnomalyAtEpoch: 174.79, // degrees at J2000
  
  // Rotation
  rotationPeriod: 58.65, // Earth days
  axialTilt: 0.03, // degrees (almost no tilt)
};

/**
 * Venus - the hottest planet with thick atmosphere
 * Data source: NASA Venus Fact Sheet
 */
export const VENUS: Planet = {
  id: 'venus',
  name: 'Venus',
  type: 'planet',
  radius: 6_051.8, // km
  mass: 4.867e24, // kg
  color: '#FFC649', // Pale yellow-orange
  
  // Orbital parameters
  semiMajorAxis: 0.723, // AU
  eccentricity: 0.0068, // Nearly circular
  orbitalPeriod: 224.70, // Earth days
  inclination: 3.39, // degrees
  longitudeOfAscendingNode: 76.68, // degrees
  argumentOfPeriapsis: 54.85, // degrees
  meanAnomalyAtEpoch: 50.45, // degrees at J2000
  
  // Rotation (retrograde!)
  rotationPeriod: 243.02, // Earth days (longer than its year!)
  axialTilt: 177.36, // degrees (retrograde rotation)
};

/**
 * Earth - our home planet
 * Data source: NASA Earth Fact Sheet
 */
export const EARTH: Planet = {
  id: 'earth',
  name: 'Earth',
  type: 'planet',
  radius: 6_371, // km
  mass: 5.972e24, // kg
  color: '#4A90E2', // Blue (oceans)
  
  // Orbital parameters (reference)
  semiMajorAxis: 1.000, // AU (by definition)
  eccentricity: 0.0167,
  orbitalPeriod: 365.26, // Earth days
  inclination: 0.00, // degrees (reference plane)
  longitudeOfAscendingNode: 348.74, // degrees (changes over time)
  argumentOfPeriapsis: 102.94, // degrees
  meanAnomalyAtEpoch: 357.53, // degrees at J2000
  
  // Rotation
  rotationPeriod: 1.00, // Earth days (by definition)
  axialTilt: 23.44, // degrees (causes seasons)
};

/**
 * Mars - the red planet
 * Data source: NASA Mars Fact Sheet
 */
export const MARS: Planet = {
  id: 'mars',
  name: 'Mars',
  type: 'planet',
  radius: 3_389.5, // km
  mass: 6.417e23, // kg
  color: '#CD5C5C', // Rusty red
  
  // Orbital parameters
  semiMajorAxis: 1.524, // AU
  eccentricity: 0.0934, // More elliptical than Earth
  orbitalPeriod: 686.98, // Earth days (1.88 Earth years)
  inclination: 1.85, // degrees
  longitudeOfAscendingNode: 49.56, // degrees
  argumentOfPeriapsis: 286.50, // degrees
  meanAnomalyAtEpoch: 19.39, // degrees at J2000
  
  // Rotation
  rotationPeriod: 1.03, // Earth days (24.6 hours)
  axialTilt: 25.19, // degrees (similar to Earth, has seasons)
};

// === Aggregated Exports ===

/**
 * Array of all inner planets (Mercury, Venus, Earth, Mars)
 * Ordered by distance from the Sun
 */
export const INNER_PLANETS: Planet[] = [MERCURY, VENUS, EARTH, MARS];

/**
 * Object containing all celestial bodies for easy lookup
 */
export const CELESTIAL_BODIES = {
  SUN,
  MERCURY,
  VENUS,
  EARTH,
  MARS,
} as const;

/**
 * Get a celestial body by ID
 */
export function getCelestialBody(id: string): Star | Planet | undefined {
  return Object.values(CELESTIAL_BODIES).find(body => body.id === id);
}
