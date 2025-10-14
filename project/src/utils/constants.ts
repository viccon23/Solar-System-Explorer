/**
 * Physical and rendering constants for the solar system simulation
 */

// === Rendering Scale Constants ===

/**
 * Conversion factor from Astronomical Units (AU) to Three.js scene units
 * 1 AU ≈ 150 million km (Earth-Sun distance)
 * We use 50 scene units per AU for good visibility
 */
export const AU_TO_SCENE_UNITS = 50;

/**
 * Scaling factor for orbital distances to make inner planets visible
 * Without this, Mercury would be too close to the Sun
 */
export const SCALE_DISTANCE_FACTOR = 1.5;

/**
 * Scaling factor for celestial body radii
 * Exaggerates planet sizes for visibility (true scale would make them invisible)
 */
export const SCALE_SIZE_FACTOR = 0.00014;

/**
 * Scaling factor for gas giant radii (Jupiter, Saturn, Uranus, Neptune)
 * Slightly smaller than terrestrial planets to prevent moons from overlapping with planet surface
 * 30% smaller than SCALE_SIZE_FACTOR to create clearance for close-orbiting moons
 */
export const GAS_GIANT_SIZE_SCALE = 0.00007;

/**
 * Scaling factor for moon orbital distances
 * Moons orbit much closer to planets (measured in km, not AU)
 * This scale makes moon orbits visible around their parent planets
 * Formula: sceneUnits = kilometers * MOON_DISTANCE_SCALE
 * Increased from 0.00003 to provide clearance from gas giant surfaces
 */
export const MOON_DISTANCE_SCALE = 0.000027;

/**
 * Scaling factor for moon sizes
 * Makes moons visible but smaller than planets
 * Slightly smaller than SCALE_SIZE_FACTOR to maintain size hierarchy
 */
export const MOON_SIZE_SCALE = 0.00008;

/**
 * Scaling factor for planetary ring systems
 * Rings are sized relative to planet radii
 * Formula: sceneUnits = kilometers * RING_SCALE
 */
export const RING_SCALE = 0.0001;

/**
 * Scaling factor for asteroid sizes
 * Asteroids are much smaller than planets (0.1-200 km vs 5,000-150,000 km)
 * so they need a much larger scale factor to be visible
 * This makes a 1 km asteroid approximately 0.1 scene units
 */
export const ASTEROID_SIZE_SCALE = 0.1;

/**
 * Camera bounds for viewing the entire solar system
 * These values define how far the camera can zoom out
 */
export const CAMERA_BOUNDS = {
  /** Minimum zoom distance (closest to Sun) */
  minDistance: 10,
  /** Maximum zoom distance (viewing outer planets) */
  maxDistance: 3000, // Expanded to allow travel to Neptune (at ~2,255 scene units)
  /** Maximum polar angle (prevents camera from going below scene) */
  maxPolarAngle: Math.PI / 2,
};

// === Time Simulation Constants ===

/**
 * Default number of Earth days that pass per real second
 * At 1x speed: 1 real second = 1 Earth day
 * This makes orbital motion visible without being too fast
 */
export const EARTH_DAYS_PER_SECOND = 1;

// === Mathematical Constants ===

/**
 * Tolerance for iterative calculations (Newton-Raphson)
 */
export const CALCULATION_TOLERANCE = 1e-6;

/**
 * Maximum iterations for iterative calculations
 */
export const MAX_ITERATIONS = 100;

/**
 * Degrees to radians conversion factor
 */
export const DEG_TO_RAD = Math.PI / 180;

/**
 * Radians to degrees conversion factor
 */
export const RAD_TO_DEG = 180 / Math.PI;
