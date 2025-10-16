# Task 1: Rotate Orbital Plane to Horizontal Orientation

**1. Description**

Transform the coordinate system used in orbital mechanics calculations so that planets orbit in a horizontal plane (XZ plane) around the vertical Y-axis, rather than the current vertical orientation. This will make the solar system appear "flat" like a disk when viewed from above, matching users' mental models from traditional solar system diagrams.

**2. Parent Feature**

*   [Feature-3.5 PRD](../PRD.md)

**3. Acceptance Criteria**

*   When the camera is positioned at (0, 100, 0) looking down at the origin, all planet orbits appear as concentric ellipses in a horizontal plane
*   Planetary orbital inclinations are still respected relative to the ecliptic plane (XZ plane)
*   All existing orbital parameters (eccentricity, semi-major axis, inclination, etc.) produce the same relative orbital shapes, just rotated 90 degrees
*   No change to orbital periods or timing - planets should be at the same position in their orbit (just rotated)
*   Performance remains at 60 FPS - no computational overhead from coordinate transformation

**4. Files to be Modified/Created**

*   `src/utils/orbitalMechanics.ts` - Modify `calculateOrbitalPosition()` function
*   `src/utils/orbitalMechanics.test.ts` - Update unit tests to verify new coordinate system

**5. Dependencies**

*   None - this is a foundational change

**6. Low-Level Steps (Ordered, information-dense)**

1. **Analyze Current Coordinate System**
    - File: `src/utils/orbitalMechanics.ts`
    - Review the `calculateOrbitalPosition()` function (lines ~125-180)
    - Current system: Planets orbit in a plane defined by the rotation matrices
    - Identify which axis is currently "up" (perpendicular to orbital plane)
    - Document current behavior: planets appear vertical (moving up/down visually)

2. **Design Coordinate Transformation**
    - Algorithm: Swap Y and Z coordinates in the final output
    - After applying all orbital rotations (Ω, i, ω), transform coordinates:
        - `x_new = x_calculated` (unchanged)
        - `y_new = z_calculated` (what was Z becomes Y - vertical)
        - `z_new = -y_calculated` (what was Y becomes -Z for correct handedness)
    - This transforms from orbital plane around Z-axis to orbital plane around Y-axis
    - Maintains right-handed coordinate system

3. **Implement Coordinate Transformation**
    - File: `src/utils/orbitalMechanics.ts`
    - Function: `calculateOrbitalPosition()`
    - After line ~175 (where x, y, z are calculated from rotation matrices):
        ```typescript
        // Apply coordinate transformation: rotate orbital plane to horizontal (XZ)
        // Original system had orbits around Z-axis, transform to orbits around Y-axis
        return { 
          x: x,      // X unchanged
          y: z,      // Z becomes Y (vertical)
          z: -y      // Y becomes -Z (maintains right-hand rule)
        };
        ```
    - Add JSDoc comment explaining the transformation

4. **Update Orbit Path Generation**
    - File: `src/utils/orbitalMechanics.ts`
    - Function: `generateOrbitPath()`
    - Verify that orbit paths use `calculateOrbitalPosition()` internally
    - If they do, no changes needed (transformation applies automatically)
    - If not, apply same coordinate transformation to path points

5. **Update Moon Orbital Position Calculation**
    - File: `src/utils/orbitalMechanics.ts`
    - Function: `calculateMoonPosition()` (if it exists and doesn't use `calculateOrbitalPosition()`)
    - Apply same coordinate transformation for consistency
    - Ensure moons orbit planets in the same transformed coordinate system

6. **Update Unit Tests**
    - File: `src/utils/orbitalMechanics.test.ts`
    - Update test expectations for `calculateOrbitalPosition()`:
        - Tests checking Y coordinate should now check Z coordinate
        - Tests checking Z coordinate should now check Y coordinate
        - Update expected values based on coordinate swap
    - Add new test: "orbital plane is horizontal (XZ plane)"
        - Generate orbit path for a planet
        - Verify that Y values vary within expected range (inclination)
        - Verify that X and Z values form the primary orbital plane

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: Verify `calculateOrbitalPosition()` returns coordinates in new system (Y is vertical)
    *   Test case 2: Verify orbital inclination still affects Y-coordinate variance
    *   Test case 3: Verify planet at mean anomaly 0° is at expected X-Z position
    *   Test case 4: Verify coordinate transformation maintains distance from origin (no scaling bug)
    *   Test case 5: Verify orbit path generation produces horizontal ellipses

*   **7.2. Visual/Manual Tests:**
    *   Visual check 1: Load application, verify planets orbit in horizontal plane
    *   Visual check 2: Position camera at (0, 100, 0) looking down - should see disk-like orbits
    *   Visual check 3: Verify orbital inclinations still visible (planets slightly above/below plane)
    *   Visual check 4: Verify moons still orbit their planets correctly
    *   Visual check 5: Verify asteroid belt is horizontal

*   **7.3. Integration Tests:**
    *   Integration 1: Verify OrbitPath component renders horizontal ellipses
    *   Integration 2: Verify Planet components move along horizontal orbits
    *   Integration 3: Verify Moon components orbit in correct plane relative to planets
    *   Expected outcome: Entire solar system rotated 90° from original orientation
