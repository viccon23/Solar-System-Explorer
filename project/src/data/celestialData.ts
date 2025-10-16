/**
 * Astronomical data for celestial bodies in the solar system
 * 
 * Data Sources:
 * - Planets: NASA Planetary Fact Sheets (https://nssdc.gsfc.nasa.gov/planetary/factsheet/)
 * - Moons: JPL Solar System Dynamics - Satellite Mean Elements (https://ssd.jpl.nasa.gov/sats/elem/)
 * 
 * Orbital Elements Epoch: J2000 (2000-Jan-01 12:00 TT)
 * Retrieved: 2025-10-16
 * 
 * Note: All data is scientifically accurate but some sizes/distances scaled for visualization.
 * Orbital elements (a, e, i, ω, Ω, M) are from authoritative JPL sources.
 */

import type { Star, Planet, Moon, Asteroid } from '../types';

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

// === Gas Giants (Outer Planets) ===

/**
 * Jupiter - the largest planet with a faint ring system
 * Data source: NASA Jupiter Fact Sheet
 */
export const JUPITER: Planet = {
  id: 'jupiter',
  name: 'Jupiter',
  type: 'planet',
  radius: 69_911, // km (11x Earth)
  mass: 1.898e27, // kg
  color: '#C88B3A', // Beige with brown bands
  
  // Orbital parameters
  semiMajorAxis: 5.203, // AU
  eccentricity: 0.0489,
  orbitalPeriod: 4_332.59, // Earth days (11.86 Earth years)
  inclination: 1.31, // degrees
  longitudeOfAscendingNode: 100.47, // degrees
  argumentOfPeriapsis: 273.87, // degrees
  meanAnomalyAtEpoch: 20.02, // degrees at J2000
  
  // Rotation
  rotationPeriod: 0.41, // Earth days (9.9 hours - fastest rotation!)
  axialTilt: 3.13, // degrees (minimal tilt)
  
  // Ring system (very faint, discovered 1979)
  // Jupiter's rings are extremely thin and dust-like, barely visible
  rings: {
    innerRadius: 122_500, // km (closer to planet, narrower band)
    outerRadius: 126_000, // km (much thinner than Saturn's)
    opacity: 0.85, // Extremely faint (reduced from 0.15)
    color: '#fcc47fff', // Dusty brown (darker, less gold)
  },
};

/**
 * Saturn - the ringed planet with spectacular ring system
 * Data source: NASA Saturn Fact Sheet
 */
export const SATURN: Planet = {
  id: 'saturn',
  name: 'Saturn',
  type: 'planet',
  radius: 58_232, // km (9x Earth)
  mass: 5.683e26, // kg
  color: '#F4D47C', // Pale gold
  
  // Orbital parameters
  semiMajorAxis: 9.537, // AU
  eccentricity: 0.0565,
  orbitalPeriod: 10_759.22, // Earth days (29.46 Earth years)
  inclination: 2.49, // degrees
  longitudeOfAscendingNode: 113.66, // degrees
  argumentOfPeriapsis: 339.39, // degrees
  meanAnomalyAtEpoch: 317.02, // degrees at J2000
  
  // Rotation
  rotationPeriod: 0.45, // Earth days (10.7 hours)
  axialTilt: 26.73, // degrees (similar to Earth)
  
  // Ring system (iconic, bright and wide)
  rings: {
    innerRadius: 74_500, // km (D ring inner edge)
    outerRadius: 140_000, // km (A ring outer edge)
    opacity: 0.8, // Very visible
    color: '#FAE5A5', // Pale yellowish (icy)
  },
};

/**
 * Uranus - the tilted ice giant with dark narrow rings
 * Data source: NASA Uranus Fact Sheet
 */
export const URANUS: Planet = {
  id: 'uranus',
  name: 'Uranus',
  type: 'planet',
  radius: 25_362, // km (4x Earth)
  mass: 8.681e25, // kg
  color: '#4FD0E7', // Pale cyan
  
  // Orbital parameters
  semiMajorAxis: 19.191, // AU
  eccentricity: 0.0457,
  orbitalPeriod: 30_688.5, // Earth days (84 Earth years)
  inclination: 0.77, // degrees
  longitudeOfAscendingNode: 74.01, // degrees
  argumentOfPeriapsis: 96.56, // degrees
  meanAnomalyAtEpoch: 142.24, // degrees at J2000
  
  // Rotation
  rotationPeriod: 0.72, // Earth days (17.2 hours)
  axialTilt: 97.77, // degrees (rolls on its side!)
  
  // Ring system (narrow, dark, discovered 1977)
  rings: {
    innerRadius: 42_000, // km (main rings)
    outerRadius: 51_000, // km
    opacity: 0.3, // Moderately visible
    color: '#8BB8C0', // Cyan-gray
  },
};

/**
 * Neptune - the windiest planet with faint arc rings
 * Data source: NASA Neptune Fact Sheet
 */
export const NEPTUNE: Planet = {
  id: 'neptune',
  name: 'Neptune',
  type: 'planet',
  radius: 24_622, // km (3.9x Earth)
  mass: 1.024e26, // kg
  color: '#4166F5', // Deep blue
  
  // Orbital parameters
  semiMajorAxis: 30.069, // AU
  eccentricity: 0.0113, // Nearly circular
  orbitalPeriod: 60_182, // Earth days (164.8 Earth years)
  inclination: 1.77, // degrees
  longitudeOfAscendingNode: 131.78, // degrees
  argumentOfPeriapsis: 276.34, // degrees
  meanAnomalyAtEpoch: 256.23, // degrees at J2000
  
  // Rotation
  rotationPeriod: 0.67, // Earth days (16.1 hours)
  axialTilt: 28.32, // degrees
  
  // Ring system (faint arcs, discovered 1984)
  rings: {
    innerRadius: 53_000, // km
    outerRadius: 63_000, // km
    opacity: 0.1, // Very faint
    color: '#7090B5', // Blue-gray
  },
};

// === Moons ===

// --- Earth's Moon ---

/**
 * Luna - Earth's only natural satellite
 * Data source: JPL DE405/LE405 Mean Elements (Epoch J2000)
 */
export const LUNA: Moon = {
  id: 'luna',
  name: 'Luna (Moon)',
  type: 'moon',
  parentBodyId: 'earth',
  radius: 1_737.4, // km
  mass: 7.342e22, // kg
  color: '#C0C0C0', // Silver
  
  // Orbital parameters (around Earth) - JPL DE405/LE405
  semiMajorAxis: 384_400, // km from Earth
  eccentricity: 0.0554,
  orbitalPeriod: 27.32, // Earth days
  inclination: 5.16, // degrees to ecliptic
  longitudeOfAscendingNode: 125.08, // degrees
  argumentOfPeriapsis: 318.15, // degrees
  meanAnomalyAtEpoch: 135.27, // degrees
  
  // Rotation (tidally locked)
  rotationPeriod: 27.32, // Earth days (same as orbital period)
  axialTilt: 1.54, // degrees
};

// --- Mars' Moons ---

/**
 * Phobos - Mars' larger, inner moon
 * Data source: JPL MAR099 Mean Elements (Epoch J2000)
 * NOTE: Distance and size manually adjusted for visibility (real Phobos is tiny and very close)
 */
export const PHOBOS: Moon = {
  id: 'phobos',
  name: 'Phobos',
  type: 'moon',
  parentBodyId: 'mars',
  radius: 130, // km (scaled up from 11.27 km for visibility - ~7x larger)
  mass: 1.066e16, // kg
  color: '#8C7853', // Gray-brown (rocky)
  
  // Orbital parameters - JPL MAR099
  semiMajorAxis: 25_000, // km from Mars (increased from 9,376 km to keep outside planet)
  eccentricity: 0.0152,
  orbitalPeriod: 0.319, // Earth days (7.66 hours)
  inclination: 26.04, // degrees (to Laplace plane)
  longitudeOfAscendingNode: 164.931, // degrees
  argumentOfPeriapsis: 150.247, // degrees
  meanAnomalyAtEpoch: 92.474, // degrees
  
  // Rotation (tidally locked)
  rotationPeriod: 0.319, // Earth days
  axialTilt: 0, // degrees
};

/**
 * Deimos - Mars' smaller, outer moon
 * Data source: JPL MAR099 Mean Elements (Epoch J2000)
 * NOTE: Distance and size manually adjusted for visibility (real Deimos is extremely tiny)
 */
export const DEIMOS: Moon = {
  id: 'deimos',
  name: 'Deimos',
  type: 'moon',
  parentBodyId: 'mars',
  radius: 100, // km (scaled up from 6.2 km for visibility - ~8x larger)
  mass: 1.476e15, // kg
  color: '#A89E91', // Light brown
  
  // Orbital parameters - JPL MAR099
  semiMajorAxis: 40_000, // km from Mars (increased from 23,463 km for better spacing)
  eccentricity: 0.0003, // Nearly circular
  orbitalPeriod: 1.263, // Earth days (30.3 hours)
  inclination: 27.58, // degrees (to Laplace plane)
  longitudeOfAscendingNode: 24.496, // degrees
  argumentOfPeriapsis: 290.496, // degrees
  meanAnomalyAtEpoch: 296.230, // degrees
  
  // Rotation (tidally locked)
  rotationPeriod: 1.263, // Earth days
  axialTilt: 0, // degrees
};

// --- Jupiter's Galilean Moons ---

/**
 * Io - Jupiter's volcanic moon
 * Data source: JPL JOV/SAT Mean Elements (Epoch J2000)
 */
export const IO: Moon = {
  id: 'io',
  name: 'Io',
  type: 'moon',
  parentBodyId: 'jupiter',
  radius: 1_821.6, // km
  mass: 8.932e22, // kg
  color: '#FFD700', // Golden yellow (sulfur volcanoes)
  
  // Orbital parameters - JPL JOV data
  semiMajorAxis: 421_700, // km from Jupiter
  eccentricity: 0.0041,
  orbitalPeriod: 1.769, // Earth days
  inclination: 2.21, // degrees (to Laplace plane)
  longitudeOfAscendingNode: 43.977, // degrees
  argumentOfPeriapsis: 84.129, // degrees
  meanAnomalyAtEpoch: 342.021, // degrees
  
  // Rotation (tidally locked)
  rotationPeriod: 1.769, // Earth days
  axialTilt: 0, // degrees
};

/**
 * Europa - Jupiter's ice-covered moon
 * Data source: JPL JOV/SAT Mean Elements (Epoch J2000)
 */
export const EUROPA: Moon = {
  id: 'europa',
  name: 'Europa',
  type: 'moon',
  parentBodyId: 'jupiter',
  radius: 1_560.8, // km
  mass: 4.800e22, // kg
  color: '#F5E6D3', // Icy white
  
  // Orbital parameters - JPL JOV data
  semiMajorAxis: 670_900, // km from Jupiter
  eccentricity: 0.0094,
  orbitalPeriod: 3.551, // Earth days
  inclination: 1.79, // degrees (to Laplace plane)
  longitudeOfAscendingNode: 219.106, // degrees
  argumentOfPeriapsis: 88.970, // degrees
  meanAnomalyAtEpoch: 171.016, // degrees
  
  // Rotation (tidally locked)
  rotationPeriod: 3.551, // Earth days
  axialTilt: 0.1, // degrees
};

/**
 * Ganymede - Largest moon in the solar system
 * Data source: JPL JOV/SAT Mean Elements (Epoch J2000)
 */
export const GANYMEDE: Moon = {
  id: 'ganymede',
  name: 'Ganymede',
  type: 'moon',
  parentBodyId: 'jupiter',
  radius: 2_634.1, // km (larger than Mercury!)
  mass: 1.482e23, // kg
  color: '#A89E91', // Dark brown-gray
  
  // Orbital parameters - JPL JOV data
  semiMajorAxis: 1_070_400, // km from Jupiter
  eccentricity: 0.0013,
  orbitalPeriod: 7.155, // Earth days
  inclination: 2.21, // degrees (to Laplace plane)
  longitudeOfAscendingNode: 63.552, // degrees
  argumentOfPeriapsis: 192.417, // degrees
  meanAnomalyAtEpoch: 317.540, // degrees
  
  // Rotation (tidally locked)
  rotationPeriod: 7.155, // Earth days
  axialTilt: 0.33, // degrees
};

/**
 * Callisto - Jupiter's heavily cratered moon
 * Data source: JPL JOV/SAT Mean Elements (Epoch J2000)
 */
export const CALLISTO: Moon = {
  id: 'callisto',
  name: 'Callisto',
  type: 'moon',
  parentBodyId: 'jupiter',
  radius: 2_410.3, // km
  mass: 1.076e23, // kg
  color: '#8B7355', // Dark gray-brown
  
  // Orbital parameters - JPL JOV data
  semiMajorAxis: 1_882_700, // km from Jupiter
  eccentricity: 0.0074,
  orbitalPeriod: 16.689, // Earth days
  inclination: 2.017, // degrees (to Laplace plane)
  longitudeOfAscendingNode: 298.848, // degrees
  argumentOfPeriapsis: 52.643, // degrees
  meanAnomalyAtEpoch: 181.408, // degrees
  
  // Rotation (tidally locked)
  rotationPeriod: 16.689, // Earth days
  axialTilt: 0, // degrees
};

// --- Saturn's Major Moons ---

/**
 * Titan - Saturn's largest moon with thick atmosphere
 * Data source: JPL SAT Mean Elements (Epoch J2000)
 */
export const TITAN: Moon = {
  id: 'titan',
  name: 'Titan',
  type: 'moon',
  parentBodyId: 'saturn',
  radius: 2_574.7, // km (2nd largest moon in solar system)
  mass: 1.345e23, // kg
  color: '#FFA500', // Orange (thick hazy atmosphere)
  
  // Orbital parameters - JPL SAT data
  semiMajorAxis: 1_221_870, // km from Saturn
  eccentricity: 0.0288,
  orbitalPeriod: 15.945, // Earth days
  inclination: 0.28, // degrees (to Laplace plane)
  longitudeOfAscendingNode: 28.06, // degrees
  argumentOfPeriapsis: 180.532, // degrees
  meanAnomalyAtEpoch: 163.244, // degrees
  
  // Rotation (tidally locked)
  rotationPeriod: 15.945, // Earth days
  axialTilt: 0, // degrees
};

/**
 * Enceladus - Saturn's icy moon with water geysers
 * Data source: JPL SAT Mean Elements (Epoch J2000)
 */
export const ENCELADUS: Moon = {
  id: 'enceladus',
  name: 'Enceladus',
  type: 'moon',
  parentBodyId: 'saturn',
  radius: 252.1, // km
  mass: 1.080e20, // kg
  color: '#F0F8FF', // Icy white (very bright surface)
  
  // Orbital parameters - JPL SAT data
  semiMajorAxis: 238_020, // km from Saturn
  eccentricity: 0.0047,
  orbitalPeriod: 1.370, // Earth days
  inclination: 0.00, // degrees (to Laplace plane)
  longitudeOfAscendingNode: 169.5, // degrees
  argumentOfPeriapsis: 178.2, // degrees
  meanAnomalyAtEpoch: 320.1, // degrees
  
  // Rotation (tidally locked)
  rotationPeriod: 1.370, // Earth days
  axialTilt: 0, // degrees
};

/**
 * Mimas - Saturn's "Death Star" moon
 * Data source: JPL SAT Mean Elements (Epoch J2000)
 */
export const MIMAS: Moon = {
  id: 'mimas',
  name: 'Mimas',
  type: 'moon',
  parentBodyId: 'saturn',
  radius: 198.2, // km
  mass: 3.750e19, // kg
  color: '#D3D3D3', // Light gray
  
  // Orbital parameters - JPL SAT data
  semiMajorAxis: 185_520, // km from Saturn
  eccentricity: 0.0196,
  orbitalPeriod: 0.942, // Earth days
  inclination: 1.53, // degrees (to Laplace plane)
  longitudeOfAscendingNode: 139.8, // degrees
  argumentOfPeriapsis: 334.2, // degrees
  meanAnomalyAtEpoch: 57.1, // degrees
  
  // Rotation (tidally locked)
  rotationPeriod: 0.942, // Earth days
  axialTilt: 0, // degrees
};

// --- Uranus' Major Moons ---

/**
 * Titania - Uranus' largest moon
 * Data source: JPL URA Mean Elements (Epoch J2000)
 */
export const TITANIA: Moon = {
  id: 'titania',
  name: 'Titania',
  type: 'moon',
  parentBodyId: 'uranus',
  radius: 788.9, // km
  mass: 3.526e21, // kg
  color: '#C0C0C0', // Gray
  
  // Orbital parameters - JPL URA data
  semiMajorAxis: 435_910, // km from Uranus
  eccentricity: 0.0011,
  orbitalPeriod: 8.706, // Earth days
  inclination: 0.08, // degrees (to Laplace plane)
  longitudeOfAscendingNode: 167.7, // degrees
  argumentOfPeriapsis: 96.3, // degrees
  meanAnomalyAtEpoch: 24.614, // degrees
  
  // Rotation (tidally locked)
  rotationPeriod: 8.706, // Earth days
  axialTilt: 0, // degrees
};

/**
 * Oberon - Uranus' second-largest moon
 * Data source: JPL URA Mean Elements (Epoch J2000)
 */
export const OBERON: Moon = {
  id: 'oberon',
  name: 'Oberon',
  type: 'moon',
  parentBodyId: 'uranus',
  radius: 761.4, // km
  mass: 3.014e21, // kg
  color: '#A9A9A9', // Dark gray
  
  // Orbital parameters - JPL URA data
  semiMajorAxis: 583_520, // km from Uranus
  eccentricity: 0.0014,
  orbitalPeriod: 13.463, // Earth days
  inclination: 0.07, // degrees (to Laplace plane)
  longitudeOfAscendingNode: 104.4, // degrees
  argumentOfPeriapsis: 283.1, // degrees
  meanAnomalyAtEpoch: 283.088, // degrees
  
  // Rotation (tidally locked)
  rotationPeriod: 13.463, // Earth days
  axialTilt: 0, // degrees
};

/**
 * Miranda - Uranus' bizarre patchwork moon
 * Data source: JPL URA Mean Elements (Epoch J2000)
 */
export const MIRANDA: Moon = {
  id: 'miranda',
  name: 'Miranda',
  type: 'moon',
  parentBodyId: 'uranus',
  radius: 235.8, // km
  mass: 6.590e19, // kg
  color: '#DCDCDC', // Light gray
  
  // Orbital parameters - JPL URA data
  semiMajorAxis: 129_390, // km from Uranus
  eccentricity: 0.0013,
  orbitalPeriod: 1.413, // Earth days
  inclination: 4.34, // degrees (to Laplace plane - relatively high)
  longitudeOfAscendingNode: 326.438, // degrees
  argumentOfPeriapsis: 68.312, // degrees
  meanAnomalyAtEpoch: 311.330, // degrees
  
  // Rotation (tidally locked)
  rotationPeriod: 1.413, // Earth days
  axialTilt: 0, // degrees
};

// --- Neptune's Major Moon ---

/**
 * Triton - Neptune's largest moon with retrograde orbit
 * Data source: JPL NEP Mean Elements (Epoch J2000)
 */
export const TRITON: Moon = {
  id: 'triton',
  name: 'Triton',
  type: 'moon',
  parentBodyId: 'neptune',
  radius: 1_353.4, // km
  mass: 2.140e22, // kg
  color: '#FFB6C1', // Pinkish (nitrogen ice)
  
  // Orbital parameters (RETROGRADE!) - JPL NEP data
  semiMajorAxis: 354_759, // km from Neptune
  eccentricity: 0.000016, // Nearly circular
  orbitalPeriod: 5.877, // Earth days
  inclination: 156.84, // degrees (to Laplace plane - retrograde orbit!)
  longitudeOfAscendingNode: 197.19, // degrees
  argumentOfPeriapsis: 220.353, // degrees
  meanAnomalyAtEpoch: 359.341, // degrees
  
  // Rotation (tidally locked)
  rotationPeriod: 5.877, // Earth days
  axialTilt: 0, // degrees
};

// === Named Asteroids ===

/**
 * Ceres - the largest asteroid and only dwarf planet in the asteroid belt
 * Data source: NASA Ceres Fact Sheet (https://nssdc.gsfc.nasa.gov/planetary/factsheet/dwarfplanetfact.html)
 */
export const CERES: Asteroid = {
  id: 'ceres',
  name: 'Ceres',
  type: 'asteroid', // Technically 'dwarf-planet' but classified as asteroid for rendering
  radius: 473, // km (mean radius)
  mass: 9.38e20, // kg
  color: '#B8A896', // Light gray-brown (rocky surface)
  
  // Orbital parameters
  semiMajorAxis: 2.77, // AU
  eccentricity: 0.0758,
  orbitalPeriod: 1682, // Earth days (4.6 years)
  inclination: 10.59, // degrees
  longitudeOfAscendingNode: 80.3, // degrees
  argumentOfPeriapsis: 73.6, // degrees
  meanAnomalyAtEpoch: 95.99, // degrees at J2000
  
  // Rotation
  rotationPeriod: 0.378, // Earth days (9.07 hours)
  axialTilt: 4, // degrees
};

/**
 * Vesta - the second-largest asteroid with a differentiated interior
 * Data source: NASA Vesta Fact Sheet (https://nssdc.gsfc.nasa.gov/planetary/factsheet/asteroidfact.html)
 */
export const VESTA: Asteroid = {
  id: 'vesta',
  name: 'Vesta',
  type: 'asteroid',
  radius: 262.7, // km (mean radius)
  mass: 2.59e20, // kg
  color: '#A8A8A8', // Medium gray (basaltic crust)
  
  // Orbital parameters
  semiMajorAxis: 2.36, // AU
  eccentricity: 0.0887,
  orbitalPeriod: 1325, // Earth days (3.63 years)
  inclination: 7.14, // degrees
  longitudeOfAscendingNode: 103.8, // degrees
  argumentOfPeriapsis: 151.2, // degrees
  meanAnomalyAtEpoch: 205.8, // degrees at J2000
  
  // Rotation
  rotationPeriod: 0.222, // Earth days (5.34 hours)
  axialTilt: 29, // degrees
};

/**
 * Pallas - third-largest asteroid with unusual high inclination orbit
 * Data source: NASA Small Body Database (https://ssd.jpl.nasa.gov/sbdb.cgi)
 */
export const PALLAS: Asteroid = {
  id: 'pallas',
  name: 'Pallas',
  type: 'asteroid',
  radius: 256, // km (mean radius)
  mass: 2.04e20, // kg
  color: '#8C8C8C', // Dark gray (carbonaceous)
  
  // Orbital parameters
  semiMajorAxis: 2.77, // AU
  eccentricity: 0.231,
  orbitalPeriod: 1686, // Earth days (4.62 years)
  inclination: 34.8, // degrees (unusually high!)
  longitudeOfAscendingNode: 173.1, // degrees
  argumentOfPeriapsis: 310.0, // degrees
  meanAnomalyAtEpoch: 78.2, // degrees at J2000
  
  // Rotation
  rotationPeriod: 0.326, // Earth days (7.8 hours)
  axialTilt: 84, // degrees (nearly on its side, like Uranus)
};

/**
 * Hygiea - fourth-largest asteroid, nearly spherical
 * Data source: NASA Small Body Database
 */
export const HYGIEA: Asteroid = {
  id: 'hygiea',
  name: 'Hygiea',
  type: 'asteroid',
  radius: 217, // km (mean radius)
  mass: 8.67e19, // kg
  color: '#6E6E6E', // Charcoal gray (carbonaceous C-type)
  
  // Orbital parameters
  semiMajorAxis: 3.14, // AU
  eccentricity: 0.117,
  orbitalPeriod: 2029, // Earth days (5.56 years)
  inclination: 3.84, // degrees
  longitudeOfAscendingNode: 283.2, // degrees
  argumentOfPeriapsis: 312.4, // degrees
  meanAnomalyAtEpoch: 198.7, // degrees at J2000
  
  // Rotation
  rotationPeriod: 1.151, // Earth days (27.6 hours)
  axialTilt: 0, // degrees (unknown, assumed minimal)
};

/**
 * Eros - near-Earth asteroid, first asteroid orbited by spacecraft (NEAR Shoemaker)
 * Data source: NASA Eros Fact Sheet
 * Note: Not in main belt, included for educational comparison
 */
export const EROS: Asteroid = {
  id: 'eros',
  name: 'Eros',
  type: 'asteroid',
  radius: 8.4, // km (mean radius, highly irregular shape)
  mass: 6.69e15, // kg
  color: '#D4AF37', // Golden (distinctive for visibility)
  
  // Orbital parameters (crosses Mars orbit!)
  semiMajorAxis: 1.458, // AU (closer than main belt)
  eccentricity: 0.223, // High eccentricity
  orbitalPeriod: 643, // Earth days (1.76 years)
  inclination: 10.83, // degrees
  longitudeOfAscendingNode: 304.3, // degrees
  argumentOfPeriapsis: 178.7, // degrees
  meanAnomalyAtEpoch: 320.1, // degrees at J2000
  
  // Rotation (tumbling)
  rotationPeriod: 0.219, // Earth days (5.27 hours)
  axialTilt: 89, // degrees (chaotic tumbling rotation)
};

// === Aggregated Exports ===

/**
 * Array of all inner planets (Mercury, Venus, Earth, Mars)
 * Ordered by distance from the Sun
 */
export const INNER_PLANETS: Planet[] = [MERCURY, VENUS, EARTH, MARS];

/**
 * Array of all gas giants (Jupiter, Saturn, Uranus, Neptune)
 * Ordered by distance from the Sun
 */
export const GAS_GIANTS: Planet[] = [JUPITER, SATURN, URANUS, NEPTUNE];

/**
 * Array of all planets (inner + gas giants)
 * Ordered by distance from the Sun
 */
export const ALL_PLANETS: Planet[] = [...INNER_PLANETS, ...GAS_GIANTS];

/**
 * Array of named asteroids with accurate orbital data
 * These are famous asteroids that will be rendered individually (not instanced)
 * Ordered by size (largest first)
 */
export const NAMED_ASTEROIDS: Asteroid[] = [CERES, VESTA, PALLAS, HYGIEA, EROS];

/**
 * Object containing all celestial bodies for easy lookup
 */
export const CELESTIAL_BODIES = {
  SUN,
  MERCURY,
  VENUS,
  EARTH,
  MARS,
  JUPITER,
  SATURN,
  URANUS,
  NEPTUNE,
} as const;

/**
 * Array of all moons in the solar system
 * Ordered by parent planet, then by distance from parent
 */
export const ALL_MOONS: Moon[] = [
  LUNA,
  PHOBOS,
  DEIMOS,
  IO,
  EUROPA,
  GANYMEDE,
  CALLISTO,
  TITAN,
  ENCELADUS,
  MIMAS,
  TITANIA,
  OBERON,
  MIRANDA,
  TRITON,
];

/**
 * Moons organized by their parent planet
 * Useful for rendering moons with their host planet
 */
export const MOONS_BY_PLANET: Record<string, Moon[]> = {
  earth: [LUNA],
  mars: [PHOBOS, DEIMOS],
  jupiter: [IO, EUROPA, GANYMEDE, CALLISTO],
  saturn: [TITAN, ENCELADUS, MIMAS],
  uranus: [TITANIA, OBERON, MIRANDA],
  neptune: [TRITON],
};

/**
 * Get all moons for a specific planet by planet ID
 * @param planetId - The ID of the planet
 * @returns Array of moons orbiting the planet, or empty array if none
 */
export function getMoonsByPlanet(planetId: string): Moon[] {
  return MOONS_BY_PLANET[planetId] || [];
}

/**
 * Get a celestial body by ID
 * @param id - The ID of the celestial body
 * @returns The celestial body, or undefined if not found
 */
export function getCelestialBody(id: string): Star | Planet | Moon | Asteroid | undefined {
  // Check main bodies
  const mainBody = Object.values(CELESTIAL_BODIES).find(body => body.id === id);
  if (mainBody) return mainBody;
  
  // Check moons
  const moon = ALL_MOONS.find(m => m.id === id);
  if (moon) return moon;
  
  // Check asteroids
  return NAMED_ASTEROIDS.find(a => a.id === id);
}
