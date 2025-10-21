/**
 * Core type definitions for the 3D Solar System Explorer
 * These types define the data structures for celestial bodies and application state
 */

// === Celestial Body Types ===

/**
 * Base interface for all celestial bodies (stars, planets, moons, etc.)
 */
export interface CelestialBody {
  id: string;
  name: string;
  type: 'star' | 'planet' | 'dwarf-planet' | 'moon' | 'asteroid';
  radius: number; // in kilometers (will be scaled for rendering)
  mass: number; // in kilograms
  color: string; // hex color code
  textureUrl?: string; // optional texture map
}

/**
 * Orbital properties for bodies that orbit around another body
 */
export interface OrbitalBody extends CelestialBody {
  semiMajorAxis: number; // in AU (astronomical units)
  eccentricity: number; // 0 = circular, 0-1 = elliptical
  orbitalPeriod: number; // in Earth days
  inclination: number; // in degrees
  longitudeOfAscendingNode: number; // in degrees
  argumentOfPeriapsis: number; // in degrees
  meanAnomalyAtEpoch: number; // in degrees at J2000 epoch
}

/**
 * Star (non-orbiting central body)
 */
export interface Star extends CelestialBody {
  type: 'star';
  luminosity: number; // relative to Sun (Sun = 1.0)
}

/**
 * Planet with orbital properties
 */
export interface Planet extends OrbitalBody {
  type: 'planet' | 'dwarf-planet';
  rotationPeriod: number; // in Earth days
  axialTilt: number; // in degrees
  rings?: RingSystem; // optional ring system (gas giants only)
}

/**
 * Moon (orbits a planet, not the Sun)
 */
export interface Moon extends OrbitalBody {
  type: 'moon';
  parentBodyId: string; // ID of the planet this moon orbits
  rotationPeriod: number; // in Earth days
  axialTilt: number; // in degrees
}

/**
 * Asteroid (orbits the Sun, typically in the asteroid belt)
 * Named asteroids like Ceres, Vesta, Pallas with accurate orbital data
 * Data source: NASA Small Body Database (https://ssd.jpl.nasa.gov/sbdb.cgi)
 */
export interface Asteroid extends OrbitalBody {
  type: 'asteroid';
  rotationPeriod: number; // in Earth days
  axialTilt: number; // in degrees
}

/**
 * Procedural asteroid for instanced rendering
 * Compact structure for thousands of generated asteroids in the belt
 * Contains only essential orbital parameters to minimize memory usage
 */
export interface ProceduralAsteroid {
  semiMajorAxis: number; // in AU (2.2 - 3.2 for main belt)
  eccentricity: number; // 0.0 - 0.3 (mostly low eccentricity)
  inclination: number; // in degrees (0 - 20, mostly < 10)
  longitudeOfAscendingNode: number; // in degrees (0 - 360)
  argumentOfPeriapsis: number; // in degrees (0 - 360)
  meanAnomalyAtEpoch: number; // in degrees (0 - 360, for initial positioning)
  radius: number; // in kilometers (0.1 - 200, power law distribution)
}

/**
 * Planetary ring system (for gas giants)
 */
export interface RingSystem {
  innerRadius: number; // in kilometers
  outerRadius: number; // in kilometers
  opacity: number; // 0-1 for transparency (0 = invisible, 1 = opaque)
  color: string; // hex color code
  tilt?: number; // optional additional tilt in degrees (beyond planet's axial tilt)
}

// === Orbital Calculation Types ===

/**
 * Parameters needed for orbital position calculations
 */
export interface OrbitalParams {
  semiMajorAxis: number;
  eccentricity: number;
  orbitalPeriod: number;
  inclination: number;
  longitudeOfAscendingNode: number;
  argumentOfPeriapsis: number;
  meanAnomalyAtEpoch: number;
}

/**
 * 3D position vector (compatible with Three.js Vector3)
 */
export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

// === Application State Types ===

/**
 * Camera animation state for interactive selection (Feature-4)
 */
export enum CameraAnimationState {
  FREE = 'free',           // User has free camera control
  FLYING = 'flying',       // Camera is animating to target
  LOCKED = 'locked',       // Camera is locked on selected object
}

/**
 * Camera state for 3D scene
 */
export interface CameraState {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
}

/**
 * Global application state
 */
export interface AppState {
  selectedBody: string | null;
  isPaused: boolean;
  timeScale: number; // simulation speed multiplier
  showOrbits: boolean;
  showLabels: boolean;
  showAsteroids: boolean; // show/hide asteroid belt
  asteroidDensity: 'sparse' | 'normal' | 'dense'; // asteroid count (500/2000/5000)
  cameraState: CameraState;
  
  // Feature-4: Interactive selection and camera animation
  cameraAnimationState: CameraAnimationState;
  cameraTarget: Vector3 | null;
}
