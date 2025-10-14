# Task-5: Update Scaling Constants

**1. Description**

Add new scaling constants to handle the different scale requirements for moons (which orbit in kilometers) versus planets (which orbit in AU). Update the constants file to support flexible scaling for both distance units and object sizes.

**2. Parent Feature**

*   [Feature-2 PRD](../PRD.md)

**3. Acceptance Criteria**

*   `MOON_DISTANCE_SCALE` constant exists for converting km to scene units
*   `GAS_GIANT_SIZE_SCALE` constant exists (gas giants need different scaling than rocky planets)
*   `MOON_SIZE_SCALE` constant exists (moons need to be visible but not oversized)
*   Constants are exported and documented with JSDoc
*   Scale factors maintain realistic proportions between objects
*   Scene remains performant with new scaling (objects visible but not too large)

**4. Files to be Modified/Created**

*   `src/utils/constants.ts` (MODIFY)

**5. Dependencies**

*   Task-1 (Type System) - to understand Moon vs Planet distinction

**6. Low-Level Steps (Ordered, information-dense)**

1.  Analyze existing scaling constants
    - File(s) involved: `src/utils/constants.ts`
    - Algorithm:
        - Read current `DISTANCE_SCALE` (AU to scene units)
        - Read current `SIZE_SCALE` (km to scene units for planets)
        - Understand existing scaling ratios
        - Document current values in comments

2.  Add moon distance scaling constant
    - File(s) involved: `src/utils/constants.ts`
    - Algorithm:
        - Define `MOON_DISTANCE_SCALE`: conversion factor from km to scene units
        - Calculate appropriate value: Moon orbits are 384,400 km avg (Earth-Luna)
        - Need to scale so moons are visible but don't overlap with planet surface
        - Suggested value: `MOON_DISTANCE_SCALE = 0.0001` (1 km = 0.0001 scene units)
        - This makes Luna orbit ~38.4 scene units from Earth
        - Add JSDoc explaining calculation

3.  Add gas giant size scaling constant
    - File(s) involved: `src/utils/constants.ts`
    - Algorithm:
        - Define `GAS_GIANT_SIZE_SCALE`: multiplier for gas giant radii
        - Gas giants are much larger than rocky planets (Jupiter radius = 69,911 km)
        - But need to scale down more than linear to keep scene navigable
        - Suggested value: `GAS_GIANT_SIZE_SCALE = SIZE_SCALE * 0.8`
        - This makes gas giants clearly bigger but not overwhelming
        - Add JSDoc explaining visual balance reasoning

4.  Add moon size scaling constant
    - File(s) involved: `src/utils/constants.ts`
    - Algorithm:
        - Define `MOON_SIZE_SCALE`: multiplier for moon radii
        - Moons are small (Luna = 1,737 km, Phobos = 11 km)
        - Need to exaggerate size so they're visible
        - Suggested value: `MOON_SIZE_SCALE = SIZE_SCALE * 2.0`
        - This makes moons more visible than true scale
        - Add JSDoc explaining visibility requirement

5.  Add camera bounds constant for outer solar system
    - File(s) involved: `src/utils/constants.ts`
    - Algorithm:
        - Define `OUTER_SYSTEM_CAMERA_BOUNDS`: max distance camera can travel
        - Neptune is at ~30 AU, need bounds well beyond that
        - Suggested value: `OUTER_SYSTEM_CAMERA_BOUNDS = 1500` scene units
        - This allows exploration of full outer solar system
        - Add JSDoc explaining coverage

6.  Update JSDoc documentation
    - File(s) involved: `src/utils/constants.ts`
    - Algorithm:
        - Add module-level comment explaining scaling philosophy
        - Document that distance and size use different scales for visual balance
        - Explain AU vs km scaling difference
        - Note that these are NOT scientifically accurate scales (optimized for visualization)

**7. Test Plan**

*   **7.1. Unit Tests:**
    *   Test case 1: Verify `MOON_DISTANCE_SCALE` is a positive number
    *   Test case 2: Verify Luna's orbit (384,400 km * scale) is reasonable scene distance
    *   Test case 3: Verify gas giant sizes are larger than inner planet sizes when scaled
    *   Test case 4: Verify moon sizes are visible (>0.1 scene units for smallest moon)
    *   Test case 5: Calculate example: Jupiter radius * GAS_GIANT_SIZE_SCALE should be > Earth radius * SIZE_SCALE

*   **7.2. Visual/Manual Tests:**
    *   After Task-7, view full solar system and verify:
        - Gas giants are noticeably larger than inner planets
        - Moons are visible but not oversized relative to planets
        - Scene feels balanced (no objects too large or too small)
        - Camera bounds allow reaching Neptune comfortably

*   **7.3. Integration Tests:**
    *   Test that orbital mechanics functions use correct constants
    *   Verify rendering uses correct size constants for each object type
