# Task-4: Implement Moon Orbital Mechanics

**1. Description**

Extend the orbital mechanics utility functions to support hierarchical orbital systems where moons orbit planets that themselves orbit the Sun. Implement functions to calculate moon positions relative to their parent planet and combine with the parent's position to get absolute scene coordinates.

**2. Parent Feature**

*   [Feature-2 PRD](../PRD.md)

**3. Acceptance Criteria**

*   A `calculateMoonPosition` function exists that calculates moon position relative to parent
*   The function accepts parent planet's current position and moon's orbital parameters
*   Moon positions are calculated using the same Kepler equations as planets
*   Distance scaling handles kilometers (for moons) separately from AU (for planets)
*   All functions are pure (no side effects, deterministic output)
*   Unit tests achieve >95% code coverage
*   TDD approach: tests written BEFORE implementation

**4. Files to be Modified/Created**

*   `src/utils/orbitalMechanics.ts` (MODIFY)
*   `src/utils/orbitalMechanics.test.ts` (MODIFY)
*   `src/utils/constants.ts` (READ-ONLY - scaling constants from Task-5)

**5. Dependencies**

*   Task-1 (Type System) - uses `Moon` interface
*   Task-2 (Gas Giant Data) - test data
*   Task-3 (Moon Data) - test data
*   Task-5 (Constants) - scaling factors

**6. Low-Level Steps (Ordered, information-dense)**

1.  Write tests for `calculateMoonPosition` function (TDD)
    - File(s) involved: `src/utils/orbitalMechanics.test.ts`
    - Algorithm:
        - Test case 1: Moon at 0° mean anomaly should be at semiMajorAxis distance on X-axis relative to parent
        - Test case 2: Moon at 90° mean anomaly should be on Y-axis
        - Test case 3: Circular orbit (e=0) should have constant distance from parent
        - Test case 4: Position should change correctly over time
        - Test case 5: Edge case - verify km to scene unit conversion
        - Test case 6: Verify parent position is added to moon's relative position
        - Use Luna orbiting Earth as test data (known values)

2.  Implement `calculateMoonPosition` function
    - File(s) involved: `src/utils/orbitalMechanics.ts`
    - Algorithm:
        ```typescript
        function calculateMoonPosition(
          moonParams: OrbitalParams,
          parentPosition: Vector3,
          time: number,
          scaleFactorKm: number
        ): Vector3
        ```
        - Calculate mean anomaly: `M = meanAnomalyAtEpoch + (360 / orbitalPeriod) * time`
        - Solve Kepler's equation for eccentric anomaly E (Newton-Raphson iteration)
        - Calculate true anomaly: `ν = 2 * atan2(sqrt(1+e)*sin(E/2), sqrt(1-e)*cos(E/2))`
        - Calculate distance: `r = a * (1 - e²) / (1 + e*cos(ν))`
        - Convert km to scene units: `scaledRadius = r * scaleFactorKm`
        - Calculate position in orbital plane (2D)
        - Apply 3D rotation for inclination, LAN, argPeriapsis
        - Add parent position: `moonAbsolutePos = moonRelativePos + parentPosition`
        - Return absolute 3D position

3.  Write tests for distance scaling helper
    - File(s) involved: `src/utils/orbitalMechanics.test.ts`
    - Algorithm:
        - Test case 1: Verify km to scene units conversion matches expected scale
        - Test case 2: Verify AU to scene units conversion (existing functionality)
        - Test case 3: Verify ratio between AU and km scaling maintains realistic proportions

4.  Update `calculateOrbitalPosition` to support both AU and km
    - File(s) involved: `src/utils/orbitalMechanics.ts`
    - Algorithm:
        - Add optional parameter `distanceUnit: 'AU' | 'km'` (default 'AU')
        - If unit is 'km', use `MOON_DISTANCE_SCALE` from constants
        - If unit is 'AU', use existing `DISTANCE_SCALE` from constants
        - Maintain backward compatibility (default to AU)
        - Update JSDoc to document new parameter

5.  Write integration tests
    - File(s) involved: `src/utils/orbitalMechanics.test.ts`
    - Algorithm:
        - Test case 1: Calculate Earth's position and Luna's position, verify Luna orbits Earth
        - Test case 2: Verify moon moves in circle/ellipse around planet as time progresses
        - Test case 3: Verify Galilean moons of Jupiter maintain correct relative distances
        - Test case 4: Verify Triton's retrograde orbit (inclination > 90°)

**7. Test Plan**

*   **7.1. Unit Tests (TDD - write FIRST):**
    *   Test `calculateMoonPosition` with circular orbit (e=0)
    *   Test `calculateMoonPosition` with elliptical orbit (e>0)
    *   Test position changes correctly over time
    *   Test km to scene unit conversion
    *   Test parent position offset is applied correctly
    *   Test edge cases: time=0, very high eccentricity, retrograde orbit
    *   Test numerical stability of Kepler solver
    *   Target coverage: >95%

*   **7.2. Visual/Manual Tests:**
    *   After Task-6, visually verify Luna orbits Earth
    *   Verify Io orbits Jupiter at correct distance
    *   Verify orbital speeds look reasonable

*   **7.3. Integration Tests:**
    *   Test full hierarchical system: Sun → Earth → Luna
    *   Verify multiple moons maintain correct relative positions
    *   Test with different time scales
