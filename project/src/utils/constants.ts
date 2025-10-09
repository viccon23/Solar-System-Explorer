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
export const SCALE_SIZE_FACTOR = 0.0001;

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
