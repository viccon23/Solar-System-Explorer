# Task: Implement Orbital Mechanics Utilities

**1. Description**

Create pure mathematical functions to calculate planetary positions based on orbital parameters using Kepler's equations. These utilities will be the foundation for animating planet orbits realistically.

**2. Parent Feature**

*   [feature-1/PRD.md](../PRD.md)

**3. Acceptance Criteria**

*   Function exists to calculate orbital position given time, semi-major axis, eccentricity, and orbital period
*   Function returns x, y, z coordinates in 3D space
*   Calculations are mathematically correct for elliptical orbits (verified against known values)
*   Functions are pure (no side effects) and deterministic
*   All orbital mechanics functions have comprehensive unit tests with 100% coverage

**4. Files to be Modified/Created**

*   `src/utils/orbitalMechanics.ts` (CREATE)
*   `src/utils/constants.ts` (CREATE)
*   `src/utils/orbitalMechanics.test.ts` (CREATE)

**5. Dependencies**

*   None - this is the first task and has no dependencies

**6. Low-Level Steps (Ordered, information-dense)**

1.  **Create constants file**
    - File: `src/utils/constants.ts`
    - Algorithm:
        - Export `AU_TO_SCENE_UNITS`: conversion factor from Astronomical Units to Three.js scene units (e.g., 1 AU = 50 units for visibility)
        - Export `EARTH_DAYS_PER_SECOND`: time scale factor (how many Earth days pass per real second, default 1)
        - Export `SCALE_DISTANCE_FACTOR`: logarithmic or linear scaling factor for orbital distances
        - Export `SCALE_SIZE_FACTOR`: scaling factor for planet radii

2.  **Implement mean anomaly calculation**
    - File: `src/utils/orbitalMechanics.ts`
    - Function: `calculateMeanAnomaly(time: number, orbitalPeriod: number, meanAnomalyAtEpoch: number): number`
    - Algorithm:
        - Convert time (in days) to mean anomaly: `M = (2 * PI * time / orbitalPeriod) + meanAnomalyAtEpoch`
        - Normalize to 0-2π range using modulo
        - Return mean anomaly in radians

3.  **Implement eccentric anomaly calculation (Newton-Raphson)**
    - File: `src/utils/orbitalMechanics.ts`
    - Function: `calculateEccentricAnomaly(meanAnomaly: number, eccentricity: number, tolerance = 1e-6): number`
    - Algorithm:
        - Initialize E = meanAnomaly (first guess)
        - Iterate using Newton-Raphson: `E_new = E - (E - e*sin(E) - M) / (1 - e*cos(E))`
        - Continue until `|E_new - E| < tolerance`
        - Return eccentric anomaly E

4.  **Implement true anomaly calculation**
    - File: `src/utils/orbitalMechanics.ts`
    - Function: `calculateTrueAnomaly(eccentricAnomaly: number, eccentricity: number): number`
    - Algorithm:
        - Use formula: `ν = 2 * atan2(sqrt(1 + e) * sin(E/2), sqrt(1 - e) * cos(E/2))`
        - Return true anomaly ν in radians

5.  **Implement orbital radius calculation**
    - File: `src/utils/orbitalMechanics.ts`
    - Function: `calculateOrbitalRadius(semiMajorAxis: number, eccentricity: number, eccentricAnomaly: number): number`
    - Algorithm:
        - Use formula: `r = a * (1 - e * cos(E))`
        - Apply distance scaling: `r_scaled = r * SCALE_DISTANCE_FACTOR * AU_TO_SCENE_UNITS`
        - Return scaled orbital radius

6.  **Implement 3D position calculation**
    - File: `src/utils/orbitalMechanics.ts`
    - Function: `calculateOrbitalPosition(params: OrbitalParams, time: number): Vector3`
    - Types: `OrbitalParams = { semiMajorAxis, eccentricity, orbitalPeriod, inclination, longitudeOfAscendingNode, argumentOfPeriapsis, meanAnomalyAtEpoch }`
    - Algorithm:
        - Calculate mean anomaly M using step 2
        - Calculate eccentric anomaly E using step 3
        - Calculate true anomaly ν using step 4
        - Calculate radius r using step 5
        - Calculate position in orbital plane: `x_orbit = r * cos(ν), y_orbit = r * sin(ν), z_orbit = 0`
        - Apply rotation matrices for inclination, longitude of ascending node, argument of periapsis
        - Return `{ x, y, z }` as Three.js Vector3-compatible object

7.  **Create orbit path points generator**
    - File: `src/utils/orbitalMechanics.ts`
    - Function: `generateOrbitPath(params: OrbitalParams, numPoints = 64): Array<[number, number, number]>`
    - Algorithm:
        - Create array of `numPoints` evenly spaced time values over one orbital period
        - For each time value, calculate position using `calculateOrbitalPosition`
        - Return array of [x, y, z] tuples representing orbit path

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: `calculateMeanAnomaly` with zero time should return meanAnomalyAtEpoch
    *   Test case 2: `calculateMeanAnomaly` with time = orbitalPeriod should return meanAnomalyAtEpoch + 2π
    *   Test case 3: `calculateEccentricAnomaly` with e=0 (circular orbit) should return meanAnomaly
    *   Test case 4: `calculateEccentricAnomaly` with known M=π/2, e=0.5 should converge to correct E (verify against reference)
    *   Test case 5: `calculateTrueAnomaly` with E=0, e=0.5 should return ν=0
    *   Test case 6: `calculateOrbitalRadius` with circular orbit (e=0) should return constant radius = semiMajorAxis
    *   Test case 7: `calculateOrbitalPosition` for Earth (a=1 AU, e=0.0167) at t=0 should return position near (1 AU, 0, 0) after scaling
    *   Test case 8: `calculateOrbitalPosition` for Mercury at t=87.97 days (one orbit) should return to approximately starting position
    *   Test case 9: `generateOrbitPath` should return array of length numPoints
    *   Test case 10: `generateOrbitPath` for circular orbit should create points roughly equidistant from origin

*   **7.2. Isolated Tests:**
    *   Provide data file: `test-data/orbital-test-cases.json` with known orbital parameters and expected positions
    *   Test scenario: For each test case, calculate position and verify it matches expected value within tolerance

*   **7.3. Integration Tests:**
    *   Not applicable for pure utility functions
